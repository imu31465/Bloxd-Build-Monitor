export const id = 212;
export const ids = [212];
export const modules = {
  13836: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik
    });
    var Xk = Ck(21),
      Sk = Ck(1510),
      Tk = Ck(11241),
      wk = Ck(1402);

    function ik(kk) {
      let {
        note: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)(), {
        clientEscMenuOptions: ik
      } = (0, Xk.r)(["clientEscMenuOptions"]);
      return (0, wk.jsx)(Tk.d, {
        label: Ck("touchSettings:actionButtons"),
        checked: ik.touchActionButtons,
        onClick: kk => {
          Xk.b.setClientEscMenuOptions({
            touchActionButtons: kk
          })
        },
        circleInfoText: Ck("touchSettings:actionButtonsInfo"),
        note: ek
      })
    }
  },
  13825: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => VX,
      f: () => GX
    });
    var Xk = Ck(1510),
      Sk = Ck(62),
      Tk = Ck(2728),
      wk = Ck(2736),
      ik = Ck(1363),
      Gk = Ck.n(ik),
      Vk = Ck(1579),
      Yk = Ck(2007),
      dk = Ck(21),
      uk = Ck(116),
      Kk = Ck(769),
      Qk = Ck(11241),
      Jk = Ck(4762),
      Pk = Ck(2741),
      xk = Ck(2748),
      ck = Ck(13828),
      Ak = Ck(13836),
      yk = Ck(447),
      Uk = Ck(1402);
    const Rk = {
      floating: "settingsMenu:joystickFloating",
      fixed_shown: "settingsMenu:joystickFixed",
      fixed_hidden: "settingsMenu:joystickHidden"
    };

    function lk() {
      const {
        t: kk
      } = (0, Xk.D)(), {
        joystickMode: ek,
        touchSpeedCurve: Ck,
        autorun: Sk,
        jumpLock: Tk,
        touchEdgeGuard: wk
      } = (0, dk.r)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Uk.jsxs)(Uk.Fragment, {
        children: [(0, Uk.jsx)(Qk.g, {
          label: kk("settingsMenu:joystick"),
          options: yk.Vb.map((ek => ({
            value: ek,
            label: kk(Rk[ek])
          }))),
          value: ek,
          onChange: kk => {
            dk.b.setClientEscMenuOptions({
              joystickMode: kk
            })
          },
          circleInfoText: kk("settingsMenu:joystickInfo")
        }), (0, Uk.jsx)(Qk.d, {
          label: kk("settingsMenu:preciseWalking"),
          checked: Ck,
          onClick: kk => {
            dk.b.setClientEscMenuOptions({
              touchSpeedCurve: kk
            })
          },
          circleInfoText: kk("settingsMenu:preciseWalkingInfo")
        }), (0, Uk.jsx)(Qk.d, {
          label: kk("settingsMenu:autoRun"),
          checked: Sk,
          onClick: kk => {
            dk.b.setClientEscMenuOptions({
              autorun: kk
            })
          },
          circleInfoText: kk("settingsMenu:autoRunInfo")
        }), (0, Uk.jsx)(Qk.d, {
          label: kk("settingsMenu:jumpLock"),
          checked: Tk,
          onClick: kk => {
            dk.b.setClientEscMenuOptions({
              jumpLock: kk
            })
          },
          circleInfoText: kk("settingsMenu:jumpLockInfo")
        }), (0, Uk.jsx)(Qk.d, {
          label: kk("touchSettings:stopAtEdges"),
          checked: wk,
          onClick: kk => {
            dk.b.setClientEscMenuOptions({
              touchEdgeGuard: kk
            })
          },
          circleInfoText: kk("touchSettings:stopAtEdgesInfo")
        })]
      })
    }
    var pk = Ck(2043),
      nk = Ck(13844),
      fk = Ck(4823),
      Zk = Ck(4919);

    function ak() {
      const {
        t: kk
      } = (0, Xk.D)(), {
        gameState: ek
      } = (0, dk.r)(["gameState"]), Ck = (0, nk.m)((0, Jk.i)("runningSpeed"), (0, Jk.i)("walkingSpeed")), Sk = !(0, fk.z)((0, Zk.h)().hudElements, "sprint");
      return "inGame" !== ek || Ck ? (0, Uk.jsx)(Qk.d, {
        label: kk("touchSettings:sprintKey"),
        checked: Sk,
        onClick: kk => {
          (0, fk.eb)("sprint", !kk), (0, pk.reportAnalyticsClick)({
            id: "touch_settings.sprint_key",
            value: kk ? "show" : "hide"
          })
        },
        circleInfoText: kk("touchSettings:sprintKeyInfo")
      }) : null
    }
    var qk = Ck(13848);

    function bk() {
      const {
        t: kk
      } = (0, Xk.D)(), {
        clientEscMenuOptions: ek
      } = (0, dk.r)(["clientEscMenuOptions"]);
      return (0, qk.e)() ? (0, Uk.jsx)(Qk.d, {
        label: kk("settingsMenu:vibration"),
        checked: ek.vibration,
        onClick: kk => {
          dk.b.setClientEscMenuOptions({
            vibration: kk
          })
        },
        circleInfoText: kk("settingsMenu:vibrationInfo")
      }) : null
    }
    var rk = Ck(83),
      Mk = Ck(13854),
      jk = Ck(1917),
      Lk = Ck(1876),
      zk = Ck(1954),
      hk = Ck(8443);

    function Dk(kk) {
      let {
        className: ek,
        keepPlace: Ck
      } = kk;
      return Ck ? (0, Uk.jsx)("div", {
        className: Gk()(ek, "Placeholder")
      }) : null
    }

    function Ek(kk) {
      let {
        id: ek,
        elements: Ck,
        actionButtons: Sk,
        keyNames: Tk,
        className: wk,
        keepPlace: ik,
        onHidden: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Xk.D)();
      if (!hk.i[ek].hide) return (0, Uk.jsx)(Dk, {
        className: wk,
        keepPlace: ik
      });
      const dk = (0, fk.z)(Ck, ek);
      return (0, Uk.jsx)(Yk._, {
        className: wk,
        ariaLabel: Vk(dk ? "hudLayout:showElement" : "hudLayout:hideElement", {
          name: (0, hk.x)(ek, Sk, Vk, Tk)
        }),
        pressed: !dk,
        onClick: () => {
          Gk(ek, !dk)
        },
        children: (0, Uk.jsx)(jk.c, {
          name: dk ? "eye-slash" : "eye"
        })
      })
    }

    function sk(kk) {
      var ek, Ck;
      let {
        id: Sk,
        elements: Tk,
        actionButtons: wk,
        keyNames: ik,
        className: Gk,
        keepPlace: Vk,
        onlyWhenMoved: dk,
        locked: uk,
        sizeOnly: Kk = !1,
        onReset: Qk
      } = kk;
      const {
        t: Jk
      } = (0, Xk.D)(), Pk = Kk ? 1 === (null !== (ek = null === (Ck = Tk[Sk]) || void 0 === Ck ? void 0 : Ck[2]) && void 0 !== ek ? ek : 1) : (0, fk.R)(Tk[Sk]);
      return dk && Pk ? (0, Uk.jsx)(Dk, {
        className: Gk,
        keepPlace: Vk
      }) : (0, Uk.jsx)(Yk._, {
        className: Gk,
        disabled: Pk || uk,
        ariaLabel: Jk("hudLayout:resetElement", {
          name: (0, hk.x)(Sk, wk, Jk, ik)
        }),
        analyticsClick: {
          id: "hud_layout.reset_element",
          value: Sk
        },
        onClick: kk => {
          dk && Wk(kk.currentTarget), Qk(Sk)
        },
        children: (0, Uk.jsx)(jk.c, {
          name: "rotate-left"
        })
      })
    }

    function Ik(kk) {
      let {
        id: ek,
        actionButtons: Ck,
        keyNames: Sk,
        className: Tk,
        keepPlace: wk,
        locked: ik,
        lockable: Gk,
        onLocked: Vk
      } = kk;
      const {
        t: dk
      } = (0, Xk.D)();
      return Gk || ik ? (0, Uk.jsx)(Yk._, {
        className: Tk,
        ariaLabel: dk(ik ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
          name: (0, hk.x)(ek, Ck, dk, Sk)
        }),
        pressed: ik,
        active: ik,
        analyticsClick: {
          id: "hud_layout.edit",
          value: `${ik?"unlock":"lock"}:${ek}`
        },
        onClick: () => {
          Vk(ek, !ik)
        },
        children: (0, Uk.jsx)(jk.c, {
          name: ik ? "lock" : "lock-open"
        })
      }) : (0, Uk.jsx)(Dk, {
        className: Tk,
        keepPlace: wk
      })
    }

    function tk(kk) {
      let {
        className: ek,
        open: Ck,
        name: Sk,
        onToggle: Tk
      } = kk;
      const {
        t: wk
      } = (0, Xk.D)();
      return (0, Uk.jsx)(Yk._, {
        className: ek,
        ariaLabel: wk(Ck ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
          name: Sk
        }),
        pressed: Ck,
        analyticsClick: {
          id: "hud_layout.children",
          value: Ck ? "close" : "open"
        },
        onClick: () => {
          Tk(!Ck)
        },
        children: (0, Uk.jsx)(jk.c, {
          name: Ck ? "angle-up" : "angle-down"
        })
      })
    }

    function Wk(kk) {
      const ek = kk.closest("[data-hud-row]"),
        Ck = null === ek || void 0 === ek ? void 0 : ek.querySelector(".HudElementRowName");
      ek && Ck && function(kk, ek) {
        var Ck;
        kk.contains(document.activeElement) && ek.focus({
          preventScroll: !0
        }), null === (Ck = (0, zk.e)()) || void 0 === Ck || Ck.handOverPadFocus(kk, ek)
      }(ek, Ck)
    }

    function Hk() {
      const {
        t: kk
      } = (0, Xk.D)();
      return (0, Uk.jsx)(Yk._, {
        className: "HudFixJoystickButton",
        analyticsClick: {
          id: "hud_layout.fix_joystick"
        },
        onClick: kk => {
          Wk(kk.currentTarget), dk.b.setClientEscMenuOptions({
            joystickMode: "fixed_shown"
          })
        },
        children: kk("hudLayout:fixJoystick")
      })
    }
    var vk = Ck(1596),
      mk = Ck(5620),
      Ok = Ck(6367),
      gk = Ck(8418),
      Nk = Ck(8439);
    const Bk = 1.65,
      Fk = .68,
      ke = 1,
      ee = 14,
      Ce = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
      Xe = 5,
      Se = ["Above", "Below", "Left", "Right"],
      oe = (kk, ek) => kk.left <= ek.left && kk.top <= ek.top && kk.right >= ek.right && kk.bottom >= ek.bottom;
    var Te = Ck(4911),
      we = Ck(4924),
      ie = Ck(6772),
      Ge = Ck(156),
      Ve = Ck(2019),
      Ye = Ck(8432),
      de = Ck(4812);
    const ue = kk => ({
      [hk.f]: kk
    });

    function Ke(kk) {
      let {
        id: ek,
        slot: Ck,
        icon: Xk,
        label: Tk,
        hidden: wk,
        className: ik,
        face: Vk
      } = kk;
      const Yk = (0, Sk.useRef)(null);
      return (0, Sk.useLayoutEffect)((() => {
        Vk && Yk.current && (0, Ye.k)(Yk.current, Vk)
      }), [Vk]), (0, Uk.jsxs)("div", {
        className: Gk()("TouchKeyHit", `TouchSlot${Ck}`, ik, {
          HudPreviewGhost: wk.has(ek)
        }),
        ...ue(ek),
        children: [Vk && (0, Uk.jsx)("div", {
          ref: Yk,
          className: Gk()("TouchKey", {
            Labelled: Vk.classList.contains("Labelled")
          })
        }), !Vk && (0, Uk.jsxs)("div", {
          className: Gk()("TouchKey", {
            Labelled: void 0 !== Tk
          }),
          children: [Xk && (0, Uk.jsx)(jk.c, {
            name: Xk
          }), void 0 !== Tk && (0, Uk.jsx)("span", {
            className: "TouchKeyLabel",
            children: Tk
          })]
        })]
      })
    }

    function Qe(kk) {
      let {
        item: ek,
        selected: Ck
      } = kk;
      const Xk = (0, Sk.useRef)(null);
      return (0, Sk.useLayoutEffect)((() => {
        Xk.current && (0, Ye.k)(Xk.current, ek)
      }), [ek]), (0, Uk.jsx)("div", {
        ref: Xk,
        className: Gk()("InvenItem", {
          Selected: Ck
        })
      })
    }
    const Je = {
      emotes: "face-smile",
      perspective: "video",
      settings: "gear",
      menuChat: "comment-dots",
      social: "user-group"
    };

    function Pe(kk) {
      let {
        id: ek,
        hidden: Ck,
        parked: Xk,
        unslotted: Sk
      } = kk;
      return (0, Uk.jsx)("div", {
        className: Gk()("TopRightIcon", we.m[ek], {
          HudPreviewGhost: Ck.has(ek),
          [Te.b]: void 0 !== Xk,
          [Te.c]: Sk
        }),
        style: void 0 === Xk ? void 0 : {
          "--parked": Xk
        },
        children: (0, Uk.jsx)("div", {
          className: "UiItemIcon SmallTextBold",
          ...ue(ek),
          children: (0, Uk.jsx)("div", {
            className: "ScaleOnHover",
            children: (0, Uk.jsx)(jk.c, {
              name: Je[ek]
            })
          })
        })
      })
    }

    function xe(kk) {
      let {
        portraitPhone: ek,
        hidden: Ck,
        moved: Xk
      } = kk;
      const Sk = [...fk.M].reverse(),
        Tk = Sk.filter((kk => Ck.has(kk) && !Xk.has(kk))),
        wk = (0, de.e)();
      return (0, Uk.jsx)("div", {
        className: Gk()("TopRightIcons TouchInGame", {
          Column: ek
        }),
        children: Sk.map((kk => {
          const ek = Tk.indexOf(kk);
          return [(0, Uk.jsx)(Pe, {
            id: kk,
            hidden: Ck,
            parked: ek < 0 ? void 0 : ek,
            unslotted: Ck.has(kk) && Xk.has(kk)
          }, kk), "settings" === kk && wk && (0, Uk.jsx)("div", {
            className: "TopRightIcon TopRightPlayerList",
            children: (0, Uk.jsx)("div", {
              className: "UiItemIcon SmallTextBold",
              children: (0, Uk.jsx)("div", {
                className: "ScaleOnHover",
                children: (0, Uk.jsx)(jk.c, {
                  name: "list"
                })
              })
            })
          }, "playerList")]
        }))
      })
    }

    function ce(kk) {
      let {
        social: ek,
        hidden: Ck,
        moved: Xk
      } = kk;
      const Sk = fk.$.filter((kk => ek || "social" !== kk)),
        Tk = Sk.filter((kk => Ck.has(kk) && !Xk.has(kk)));
      return (0, Uk.jsx)("div", {
        className: "LeftMenuButtons",
        ...ue("menuRow"),
        children: Sk.map((kk => {
          const ek = Tk.indexOf(kk);
          return (0, Uk.jsxs)("div", {
            className: Gk()("SecondaryButton LeftMenuButton", we.m[kk], {
              HudPreviewGhost: Ck.has(kk),
              [Te.b]: ek >= 0
            }),
            style: ek < 0 ? void 0 : {
              "--parked": ek
            },
            ...ue(kk),
            children: ["settings" === kk && (0, Uk.jsx)(Ve.b, {
              showFace: !0,
              faceHat: !1,
              loading: !1
            }), "settings" !== kk && (0, Uk.jsx)(jk.c, {
              name: Je[kk]
            })]
          }, kk)
        }))
      })
    }

    function Ae() {
      return (0, Uk.jsx)("div", {
        className: "SocialBarContainer",
        children: (0, Uk.jsx)("div", {
          className: "SocialBarOuter",
          children: (0, Uk.jsx)("div", {
            className: "SocialBar",
            children: (0, Uk.jsx)("div", {
              className: "CondensedSocialBarInner",
              children: (0, Uk.jsx)("div", {
                className: "CondensedSectionsContainer",
                children: (0, Uk.jsxs)("div", {
                  className: "CondensedSections",
                  children: [(0, Uk.jsxs)("div", {
                    className: "CondensedSection CondensedSectionFriendRequests",
                    children: [(0, Uk.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Uk.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Uk.jsx)(jk.c, {
                        name: "user-clock"
                      })
                    })]
                  }), (0, Uk.jsx)("div", {
                    className: "SocialBarDividerContainer",
                    children: (0, Uk.jsx)("div", {
                      className: "SocialBarDivider"
                    })
                  }), (0, Uk.jsxs)("div", {
                    className: "CondensedSection CondensedSectionOnlineFriends",
                    children: [(0, Uk.jsx)("div", {
                      className: "CondensedSectionValue",
                      children: "0"
                    }), (0, Uk.jsx)("div", {
                      className: "CondensedSectionIcon",
                      children: (0, Uk.jsx)(jk.c, {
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
    const ye = [{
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

    function Ue(kk) {
      let {
        ghost: ek
      } = kk;
      const {
        t: Ck
      } = (0, Xk.D)();
      return (0, Uk.jsx)("div", {
        className: Gk()("EffectInfosWrapper", {
          HudPreviewGhost: ek
        }),
        ...ue("effects"),
        children: ye.map((kk => {
          let {
            icon: ek,
            labelKey: Xk,
            level: Sk,
            leftMs: Tk
          } = kk;
          return (0, Uk.jsxs)("div", {
            className: "EffectInfo",
            children: [(0, Uk.jsx)("span", {
              className: "EffectInfoIcon HudPreviewEffectIcon",
              children: (0, Uk.jsx)(jk.c, {
                name: ek
              })
            }), (0, Uk.jsxs)("div", {
              className: Gk()("EffectInfoRightSide", {
                Untimed: null === Tk
              }),
              children: [(0, Uk.jsxs)("div", {
                className: "EffectInfoNameWrapper",
                children: [(0, Uk.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: Ck(Xk)
                }), Sk > 1 && (0, Uk.jsx)("div", {
                  className: "EffectInfoName SmallTextBold",
                  children: (0, Ge.C)(Sk)
                })]
              }), null !== Tk && (0, Uk.jsx)("div", {
                className: "EffectInfoDuration SmallTextLight",
                children: (0, Ge.$)(Tk)
              })]
            })]
          }, Xk)
        }))
      })
    }
    var Re = Ck(7606),
      le = Ck(7323);
    const pe = {
        J: "JumpKey",
        C: "CrouchKey"
      },
      ne = {
        P: {
          icon: "crosshairs",
          labelKey: "touchKeys:scope"
        },
        X: {
          icon: "feather-pointed",
          labelKey: "touchKeys:fly"
        }
      },
      fe = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      Ze = {
        0: "swords",
        1: "hammer",
        2: "cube",
        3: "cubes",
        5: "cookie"
      };

    function ae(kk) {
      let {
        presence: ek,
        portraitPhone: Ck,
        hidden: Sk,
        actionButtons: Tk,
        joystickFixed: wk,
        keysAbove: ik,
        auraBar: Yk,
        moved: dk,
        newHud: Kk = !1
      } = kk;
      const {
        t: Qk
      } = (0, Xk.D)(), {
        faces: Jk,
        items: Pk
      } = ek, xk = kk => ({
        HudPreviewGhost: (0, hk.G)(kk, Kk).some((kk => Sk.has(kk)))
      }), ck = (0, Uk.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, Uk.jsx)("div", {
          className: "InGameHeaderLogo",
          children: "bloxd.io"
        }), (0, Uk.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, Uk.jsx)("div", {
          className: "InGameHeaderGameName",
          children: Qk("hudLayout:previewGameName")
        })]
      });
      return (0, Uk.jsxs)("div", {
        className: Gk()("InGameUi HudPreviewInGameUi", {
          [Re.e]: Kk
        }),
        children: [Kk && (0, Uk.jsxs)("div", {
          className: le.p,
          children: [ck, (0, Uk.jsx)(ce, {
            social: uk.featureFlags.useSocialFeatures,
            hidden: Sk,
            moved: dk
          })]
        }), !Kk && (0, Uk.jsx)("div", {
          className: "InGameHeaderContainer Touchscreen",
          children: ck
        }), (0, Uk.jsx)("div", {
          className: "TopLeftElements",
          children: (0, Uk.jsx)("div", {
            className: "InGameHeaderAndChat",
            children: (0, Uk.jsxs)("div", {
              className: Gk()("Chat", {
                MinTouchText: Kk
              }),
              children: [(0, Uk.jsx)("div", {
                className: "ChatMessages HideScrollbar",
                children: [Qk("hudLayout:previewChatLine"), Qk("hudLayout:previewChatJoined", {
                  name: "Arthur"
                }), Qk("hudLayout:previewChatJoined", {
                  name: "Alex"
                })].map((kk => (0, Uk.jsx)("div", {
                  className: "MessageWrapper",
                  children: (0, Uk.jsx)("div", {
                    className: "TextFromServer",
                    children: (0, Uk.jsx)("div", {
                      className: "IndividualText",
                      children: kk
                    })
                  })
                }, kk)))
              }), !Kk && (0, Uk.jsxs)("div", {
                className: "ChatIcons",
                children: [(0, Uk.jsx)("button", {
                  type: "button",
                  tabIndex: -1,
                  className: Gk()("ChatIconWrapper SmallTextLight", xk("chat")),
                  ...ue("chat"),
                  children: (0, Uk.jsx)(jk.c, {
                    name: "comment-dots",
                    className: "ChatIcon"
                  })
                }), (0, Uk.jsx)("div", {
                  className: "QuickChat",
                  children: (0, Uk.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    className: Gk()("QuickChatIconWrapper SmallTextLight", xk("quickChat")),
                    ...ue("quickChat"),
                    children: (0, Uk.jsx)(jk.c, {
                      name: "message-lines",
                      className: "QuickChatIcon"
                    })
                  })
                })]
              })]
            })
          })
        }), !Kk && (0, Uk.jsx)("div", {
          className: "RightElements RightElementsTouchscreen",
          children: (0, Uk.jsxs)("div", {
            className: "TopRightElements",
            children: [(0, Uk.jsx)("div", {
              className: "TopRightElementsLeft",
              children: (0, Uk.jsx)("div", {
                className: "TopRightIconsContainer",
                ...ue("menu"),
                children: (0, Uk.jsx)(xe, {
                  portraitPhone: Ck,
                  hidden: Sk,
                  moved: dk
                })
              })
            }), uk.featureFlags.useSocialFeatures && (0, Uk.jsx)("div", {
              className: "TopRightElementsRight",
              children: (0, Uk.jsx)(Ae, {})
            })]
          })
        }), (0, Uk.jsx)("div", {
          className: "HudPreviewCrosshair"
        }), (0, Uk.jsx)("div", {
          className: "TouchInteractHit HudPreviewInteract",
          children: (0, Uk.jsxs)("div", {
            className: "TouchInteractKey",
            ...ue("interact"),
            children: [(0, Uk.jsx)("div", {
              className: "TouchInteractIcon",
              children: (0, Uk.jsx)(jk.c, {
                name: "hand-back-point-up"
              })
            }), (0, Uk.jsx)("div", {
              children: Qk("hudLayout:previewInteract")
            })]
          })
        }), (0, Uk.jsx)("div", {
          className: "BottomCentre",
          children: (0, Uk.jsxs)("div", {
            className: "BottomElements",
            children: [(0, Uk.jsx)("div", {
              className: "BottomLeftElements Touch",
              children: (0, Uk.jsx)(Ue, {
                ghost: Sk.has("effects")
              })
            }), (0, Uk.jsxs)("div", {
              className: "BottomMiddleElements",
              children: [(0, Uk.jsx)("div", {
                className: "BottomScreenStatBarList",
                ...ue("hotbar"),
                children: (0, Uk.jsx)("div", {
                  className: "BottomScreenStatBarWrapper",
                  children: (0, Uk.jsxs)("div", {
                    className: "BottomScreenStatBarBackground",
                    children: [(0, Uk.jsx)("div", {
                      className: "BottomScreenStatBar HealthBar",
                      style: {
                        transform: "scaleX(0.8)",
                        transformOrigin: "left center"
                      }
                    }), (0, Uk.jsxs)("div", {
                      className: "BottomScreenStatBarText SmallTextBold",
                      children: [(0, Uk.jsx)(jk.c, {
                        name: "heart"
                      }), " 80/100"]
                    })]
                  })
                })
              }), Yk && (0, Uk.jsxs)("div", {
                className: "AuraBarWrapper",
                children: [(0, Uk.jsxs)("div", {
                  className: "AuraBarLabel SmallTextBold",
                  children: [(0, Uk.jsx)("img", {
                    className: "AuraBarLabelImage",
                    src: (0, ie.g)("glint"),
                    alt: ""
                  }), (0, Uk.jsx)("div", {
                    className: "AuraBarLabelText",
                    children: "0"
                  })]
                }), (0, Uk.jsx)(Vk.e, {
                  level: 2,
                  surface: "page",
                  className: "AuraBar",
                  children: (0, Uk.jsx)("div", {
                    className: "AuraBarBackground",
                    style: {
                      width: "40%"
                    }
                  })
                })]
              }), (0, Uk.jsx)("div", {
                className: "HotBarRow",
                children: (0, Uk.jsx)("div", {
                  className: Gk()("HotBarContainer Touch", {
                    KeysAbove: ik
                  }),
                  children: (0, Uk.jsxs)("div", {
                    className: "HotBar",
                    ...ue("hotbar"),
                    children: [(0, Uk.jsxs)("div", {
                      className: Gk()("TouchInventoryKeys", {
                        NoAuraBar: !Yk
                      }),
                      children: [(0, Uk.jsx)("div", {
                        className: Gk()("TouchInventoryKey ShopKey", xk("shop"), {
                          Hidden: !ek.shop
                        }),
                        ...ue("shop"),
                        children: (0, Uk.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Uk.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Uk.jsx)(jk.c, {
                              name: "cart-shopping"
                            })
                          })
                        })
                      }), (0, Uk.jsx)("div", {
                        className: Gk()("TouchInventoryKey BagKey", xk("bag"), {
                          Hidden: !ek.bag
                        }),
                        ...ue("bag"),
                        children: (0, Uk.jsx)("div", {
                          className: "UiItemIcon SmallTextBold",
                          children: (0, Uk.jsx)("div", {
                            className: "ScaleOnHover",
                            children: (0, Uk.jsx)(jk.c, {
                              name: "backpack"
                            })
                          })
                        })
                      })]
                    }), (0, Uk.jsxs)("div", {
                      className: "HotBarGameItemsContainer",
                      children: [null !== Pk && Pk.map(((kk, ek) => (0, Uk.jsx)(Qe, {
                        item: kk,
                        selected: kk.classList.contains("Selected")
                      }, ek))), null === Pk && fe.map((kk => {
                        const ek = Ze[kk];
                        return (0, Uk.jsx)("div", {
                          className: Gk()("InvenItem", {
                            Selected: 0 === kk
                          }),
                          children: ek && (0, Uk.jsx)("div", {
                            className: "HudPreviewItem",
                            children: (0, Uk.jsx)(jk.c, {
                              name: ek
                            })
                          })
                        }, kk)
                      }))]
                    })]
                  })
                })
              })]
            }), (0, Uk.jsx)("div", {
              className: "BottomRightElements",
              children: (0, Uk.jsxs)("div", {
                className: "TouchComponentsButtons",
                children: [null !== Jk && Ye.i.map((kk => {
                  const ek = Jk[kk];
                  return !ek && "U" === kk && Tk && Jk.A ? (0, Uk.jsx)(Ke, {
                    id: "use",
                    slot: kk,
                    icon: "hand-back-point-up",
                    className: "HudPreviewContextSlot",
                    hidden: Sk
                  }, kk) : ek && (0, Uk.jsx)(Ke, {
                    id: Ye.f[kk],
                    slot: kk,
                    face: ek,
                    className: pe[kk],
                    hidden: Sk
                  }, kk)
                })), (0, Ye.p)(ek, Tk).map((kk => (0, Uk.jsx)(Ke, {
                  id: Ye.f[kk],
                  slot: kk,
                  icon: ne[kk].icon,
                  label: Qk(ne[kk].labelKey),
                  className: "HudPreviewContextSlot",
                  hidden: Sk
                }, kk))), null === Jk && (0, Uk.jsxs)(Uk.Fragment, {
                  children: [(0, Uk.jsx)(Ke, {
                    id: "jump",
                    slot: "J",
                    icon: "arrow-up-from-line",
                    className: "JumpKey",
                    hidden: Sk
                  }), (0, Uk.jsx)(Ke, {
                    id: "crouch",
                    slot: "C",
                    icon: "arrow-down-to-line",
                    className: "CrouchKey",
                    hidden: Sk
                  }), Tk && (0, Uk.jsxs)(Uk.Fragment, {
                    children: [(0, Uk.jsx)(Ke, {
                      id: "attack",
                      slot: "A",
                      icon: "swords",
                      hidden: Sk
                    }), (0, Uk.jsx)(Ke, {
                      id: "use",
                      slot: "U",
                      icon: "hand-back-point-up",
                      hidden: Sk
                    })]
                  }), (0, Ye.j)(Tk).map((kk => (0, Uk.jsx)(Ke, {
                    id: Ye.f[kk],
                    slot: kk,
                    icon: ne[kk].icon,
                    label: Qk(ne[kk].labelKey),
                    hidden: Sk
                  }, kk))), (0, Uk.jsx)(Ke, {
                    id: "game",
                    slot: "G",
                    icon: "bolt",
                    hidden: Sk
                  }), (0, Uk.jsx)(Ke, {
                    id: "zoom",
                    slot: "Z",
                    icon: "magnifying-glass-plus",
                    hidden: Sk
                  }), (0, Uk.jsx)(Ke, {
                    id: "drop",
                    slot: "D",
                    icon: "hand-holding-box",
                    hidden: Sk
                  })]
                })]
              })
            })]
          })
        }), (0, Uk.jsxs)("div", {
          className: "TouchMovementWrapper",
          children: [(0, Uk.jsx)("div", {
            className: "JoystickZone HudPreviewJoystickZone",
            children: (0, Uk.jsxs)("div", {
              className: Gk()("Joystick Resting HudPreviewJoystick", {
                Floating: !wk
              }),
              ...ue("joystick"),
              children: [(0, Uk.jsx)("div", {
                className: "JoystickBase"
              }), (0, Uk.jsx)("div", {
                className: "JoystickKnob"
              })]
            })
          }), ek.sprint && (0, Uk.jsx)("div", {
            className: Gk()("TouchSprintHit", xk("sprint"), {
              AtHome: !wk
            }),
            ...ue("sprint"),
            children: (0, Uk.jsx)("div", {
              className: "TouchKey TouchSprintKey Lit",
              children: (0, Uk.jsx)(jk.c, {
                name: "person-running"
              })
            })
          })]
        })]
      })
    }
    var qe = Ck(1411),
      be = Ck(7597),
      re = Ck(7615);
    const Me = "HudPreviewDoc",
      je = {
        hotbar: "TouchHotbar",
        keysAbove: "TouchHotbarKeysAbove",
        bagOnly: "TouchHotbarBagOnly",
        hasShop: "TouchHotbarHasShop",
        hasBag: "TouchHotbarHasBag"
      },
      Le = new Set([Me, ...Object.values(je), ...Object.values(re.b)]),
      ze = new Set(fk.D.map(we.z)),
      he = new Set(we.h),
      De = 'style, link[rel="stylesheet"]';

    function Ee(kk, ek, Ck, Xk) {
      const Sk = new Map,
        Tk = new Set,
        wk = new URL(kk.baseURI).origin,
        ik = ek => {
          var Ck;
          if ("LINK" !== ek.nodeName) return !0;
          const Xk = null === (Ck = ek.getAttribute("href")) || void 0 === Ck ? void 0 : Ck.trim();
          if (!Xk) return !1;
          try {
            return new URL(Xk, kk.baseURI).origin === wk
          } catch {
            return !1
          }
        };
      let Gk = null;
      const Vk = () => {
          Gk !== (0 === Tk.size) && (Gk = 0 === Tk.size, null === Xk || void 0 === Xk || Xk(Gk))
        },
        Yk = kk => {
          const ek = kk.cloneNode(!0);
          if ("LINK" === ek.tagName) {
            Tk.add(ek);
            const kk = () => {
              Tk.delete(ek), Vk()
            };
            ek.addEventListener("load", kk), ek.addEventListener("error", kk), Ck && ek.addEventListener("load", Ck)
          }
          return ek
        },
        dk = () => {
          const Xk = function(kk) {
              const ek = [...kk.body.children].filter((kk => kk.matches(De)));
              return [...kk.head.querySelectorAll(De), ...ek]
            }(kk).filter(ik),
            wk = new Set(Xk);
          for (const [kk, ek] of Sk) wk.has(kk) || (ek.remove(), Sk.delete(kk), Tk.delete(ek));
          let Gk = null;
          for (let kk = Xk.length - 1; kk >= 0; kk--) {
            const Tk = Xk[kk];
            let wk = Sk.get(Tk);
            wk ? "STYLE" === Tk.tagName && wk.textContent !== Tk.textContent && (wk.textContent = Tk.textContent, null === Ck || void 0 === Ck || Ck()) : (wk = Yk(Tk), Sk.set(Tk, wk), ek.head.insertBefore(wk, Gk)), Gk = wk
          }
          Vk()
        };
      dk();
      const uk = new MutationObserver(dk);
      return uk.observe(kk.head, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), uk.observe(kk.body, {
        childList: !0
      }), () => {
        uk.disconnect()
      }
    }

    function se(kk, ek, Ck) {
      const Xk = [...kk.documentElement.classList].filter((kk => !Le.has(kk) && !he.has(kk))),
        Sk = [...ek.documentElement.classList].filter((kk => he.has(kk))),
        Tk = [Me, je.hotbar, je.hasShop, je.hasBag, ...Object.values(re.b)];
      "above" === Ck ? Tk.push(je.keysAbove) : "bagOnly" === Ck && Tk.push(je.bagOnly), ek.documentElement.className = [...Xk, ...Tk, ...Sk].join(" ")
    }
    const Ie = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
      te = Object.values(re.c);

    function We(kk, ek, Ck, Xk, Sk) {
      let Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const wk = (0, fk.G)(Ck, Xk, "joystick"),
        ik = (0, we.C)((0, we.U)(Ck, Xk, Sk), Xk),
        Gk = ik.classes.filter((kk => !ze.has(kk))),
        Vk = ek.documentElement,
        Yk = Ck.hudLayouts[Xk].hudSafe,
        dk = (0, we.J)(Yk, window.innerWidth, window.innerHeight, He(), Yk ? (0, we.V)(ek) : 0);
      (0, we.X)({
        ...ik,
        classes: Gk
      }, {
        vars: Vk,
        safe: Vk,
        classes: Vk
      }), Vk.style.setProperty("--preview-joystick-shift-left", `${dk[3]}px`), Vk.style.setProperty("--preview-joystick-shift-bottom", `${dk[2]}px`), Vk.style.setProperty("--preview-joystick-scale", String(wk[2])), (0, be.d)(Vk, ek, Ck, Xk, Tk);
      for (const uk of Ie) Vk.style.setProperty(uk, kk.documentElement.style.getPropertyValue(uk) || "0px");
      for (const uk of te) Vk.style.setProperty(uk, kk.documentElement.style.getPropertyValue(uk))
    }

    function He() {
      return (0, we.S)(dk.b.get("notchSize"), window.innerWidth, window.innerHeight)
    }

    function ve(kk) {
      return (0, we.t)(He(), (0, we.V)(kk))
    }

    function me(kk, ek, Ck) {
      const Xk = kk.documentElement.style,
        Sk = (0, we.R)(ek),
        Tk = Xk.getPropertyValue(Sk);
      try {
        return Ck((kk => {
          Xk.setProperty(Sk, String(kk))
        }))
      } finally {
        "" === Tk ? Xk.removeProperty(Sk) : Xk.setProperty(Sk, Tk)
      }
    }

    function Oe(kk, ek) {
      const [Ck, Xk] = me(kk, "hotbar", (ek => {
        const Ck = Ck => {
          var Xk, Sk;
          return ek(Ck), null !== (Xk = null === (Sk = kk.querySelector(".HotBarGameItemsContainer")) || void 0 === Sk ? void 0 : Sk.getBoundingClientRect().width) && void 0 !== Xk ? Xk : 0
        };
        return [Ck(1), Ck(fk.l)]
      }));
      return Ck <= 0 ? fk.l : Math.min(fk.l, Math.max(1, Math.floor(Xk / Ck / ek + 1e-6) * ek))
    }
    const ge = 3,
      Ne = .5,
      Be = kk => kk.right - kk.left;
    const Fe = (kk, ek) => Math.abs((0, gk.b)(kk).x - (0, gk.b)(ek).x) + Math.abs((0, gk.b)(kk).y - (0, gk.b)(ek).y) + Math.abs(Be(kk) - Be(ek));

    function kC(kk, ek, Ck, Xk, Sk) {
      let {
        canKeep: Tk = () => !0,
        passes: wk = ge,
        before: ik
      } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
      const Gk = ek.hudLayouts[Ck].hudLocked.filter(Tk);
      if (0 === Gk.length) return ek;
      const Vk = [...hk.d].filter((Xk => !Gk.includes(Xk) && (0, fk.G)(kk, Ck, Xk).join() === (0, fk.G)(ek, Ck, Xk).join())),
        Yk = kk => {
          const ek = (0, gk.P)(Vk.flatMap((ek => kk[ek] ? [kk[ek]] : [])));
          return {
            ...kk,
            cluster: null !== ek && void 0 !== ek ? ek : void 0
          }
        };
      let dk = null;
      const uk = kk => {
          dk = kk;
          const ek = Sk(kk);
          return ek && {
            ...ek,
            boxes: Yk(ek.boxes)
          }
        },
        Kk = ik ? {
          ...ik,
          boxes: Yk(ik.boxes)
        } : uk(kk),
        Qk = Kk && uk(ek);
      if (!Kk || !Qk) return ek;
      const Jk = Kk.boxes;
      let Pk = Qk.boxes;
      const xk = Kk.keysAbove !== Qk.keysAbove,
        ck = xk || Boolean(Kk.shopAlone) !== Boolean(Qk.shopAlone),
        Ak = new Set(Gk.filter((kk => !(0, hk.A)(kk) || !("bag" === kk ? xk : ck))));
      let yk = ek;
      for (let lk = 0; lk < wk && Ak.size > 0; lk++) {
        var Uk, Rk;
        const kk = new Map;
        for (const ek of Ak) {
          const Sk = Jk[ek],
            Tk = Pk[ek],
            wk = Sk && Tk ? eC((0, fk.G)(yk, Ck, ek), Sk, Tk, Xk) : null;
          wk ? kk.set(ek, wk) : Ak.delete(ek)
        }
        if (0 === kk.size) break;
        let Sk = yk;
        for (const [ek, Xk] of kk) Sk = (0, fk.qb)(Sk, Ck, ek, Xk);
        const Tk = null === (Uk = uk(Sk)) || void 0 === Uk ? void 0 : Uk.boxes;
        if (!Tk) return ek;
        let wk = yk;
        for (const [ek, Xk] of kk) {
          const kk = Tk[ek];
          kk && Fe(Jk[ek], kk) < Fe(Jk[ek], Pk[ek]) - Ne ? wk = (0, fk.qb)(wk, Ck, ek, Xk) : Ak.delete(ek)
        }
        if (wk === yk) break;
        const ik = [...kk.keys()].every((kk => Ak.has(kk)));
        yk = ik ? Sk : wk;
        const Gk = ik ? Tk : null === (Rk = uk(yk)) || void 0 === Rk ? void 0 : Rk.boxes;
        if (!Gk) return ek;
        Pk = Gk
      }
      return dk !== yk && Sk(yk), yk
    }

    function eC(kk, ek, Ck, Xk) {
      let [Sk, Tk, wk] = kk;
      const ik = {};
      Be(Ck) > 0 && Math.abs(Be(ek) - Be(Ck)) > Ne && (ik.scale = Math.max(fk.n, Math.min(fk.l, wk * Be(ek) / Be(Ck))));
      const Gk = (0, gk.b)(ek).x - (0, gk.b)(Ck).x,
        Vk = (0, gk.b)(ek).y - (0, gk.b)(Ck).y;
      return (Math.abs(Gk) > Ne || Math.abs(Vk) > Ne) && (ik.dx = Sk + Gk / Xk.width, ik.dy = Tk + Vk / Xk.height), void 0 === ik.scale && void 0 === ik.dx ? null : ik
    }
    const CC = 40,
      XC = 5,
      SC = 6,
      oC = CC / 2,
      TC = 8;
    let wC = 0;

    function iC() {
      return wC > 0
    }
    const GC = kk => 0 === kk.dx && 0 === kk.dy,
      VC = .001,
      YC = kk => Math.abs(kk.dx) >= 5e-4 || Math.abs(kk.dy) >= 5e-4 ? kk : {
        dx: kk.dx,
        dy: kk.dy < 0 ? -.001 : VC
      };

    function dC(kk) {
      let {
        preview: ek,
        stageRef: Ck,
        ringRef: Xk,
        centreLineRef: Tk,
        snapCentre: wk,
        ready: ik,
        measure: Gk,
        k: Vk,
        viewport: Yk,
        boxes: dk,
        pieces: uk,
        selected: Kk,
        insets: Qk,
        layout: Jk,
        canMove: Pk,
        onSelect: xk,
        onMove: ck,
        newHud: Ak = !1
      } = kk;
      const yk = (0, Sk.useRef)(null),
        Uk = (0, Sk.useCallback)((() => null !== yk.current), []),
        Rk = (kk, ek) => {
          if (!ek) return null;
          const Ck = (0, gk.b)(kk.origin),
            Xk = (0, gk.b)(ek),
            Sk = (kk.to.dx - kk.from.dx) * Yk.width,
            Tk = (kk.to.dy - kk.from.dy) * Yk.height,
            wk = ek.right - ek.left,
            ik = ek.bottom - ek.top;
          return {
            skew: {
              x: Xk.x - Ck.x - Sk,
              y: Xk.y - Ck.y - Tk
            },
            box: {
              left: Ck.x - wk / 2,
              top: Ck.y - ik / 2,
              right: Ck.x + wk / 2,
              bottom: Ck.y + ik / 2
            }
          }
        },
        lk = (kk, Ck) => {
          var Sk;
          const wk = yk.current;
          if (!wk || wk.pointerId !== kk.pointerId) return;
          yk.current = null, null === (Sk = Tk.current) || void 0 === Sk || Sk.classList.remove("Shown", "Snapped");
          const ik = Xk.current;
          if (ik && null !== wk.ringStyle && ik.setAttribute("style", wk.ringStyle), Ck && wk.moved) {
            const kk = GC(wk.to) ? null : Gk(wk.id),
              ek = kk ? (0, gk.L)(kk, (0, gk.I)(Yk.width, Yk.height, Qk)) : {
                x: 0,
                y: 0
              },
              Ck = {
                dx: wk.to.dx + ek.x / Yk.width,
                dy: wk.to.dy + ek.y / Yk.height
              },
              Xk = GC(wk.to) ? Ck : YC(Ck);
            ck(wk.id, Xk.dx, Xk.dy)
          } else ek(wk.id, null), Ck && wk.tapPick && xk(wk.tapPick)
        };
      return {
        busy: Uk,
        handlers: {
          onPointerDown: kk => {
            var ek;
            if (!ik || yk.current || !kk.target.closest(".HudPreviewHandle")) return;
            const Xk = Ck.current.getBoundingClientRect(),
              Sk = {
                x: (kk.clientX - Xk.left) / Vk,
                y: (kk.clientY - Xk.top) / Vk
              },
              Tk = (0, gk.C)(Sk, uk, CC / Vk),
              wk = null !== Kk ? hk.o.get(Kk) : void 0,
              Gk = void 0 !== wk && null !== (0, gk.C)(Sk, uk.filter((kk => {
                let {
                  id: ek
                } = kk;
                return wk.has(ek)
              })), CC / Vk),
              Yk = null !== Kk && (0, fk.X)(Kk) ? dk[Kk] : void 0,
              Qk = void 0 !== Yk && (0, gk.f)(Yk, Sk) && (Tk === Kk || null !== Tk && (0, Te.n)(Tk, Jk.hudElements[Tk], Ak)),
              ck = Gk || Qk ? Kk : null,
              Uk = null !== ck,
              Rk = null !== ck && void 0 !== ck ? ck : Tk;
            if (!Rk) return;
            if (function(kk) {
                wC++;
                const ek = Ck => {
                  Ck.pointerId === kk && (wC = Math.max(0, wC - 1), window.removeEventListener("pointerup", ek, !0), window.removeEventListener("pointercancel", ek, !0))
                };
                window.addEventListener("pointerup", ek, !0), window.addEventListener("pointercancel", ek, !0)
              }(kk.pointerId), !Pk(Rk)) return void xk(Uk && Tk ? Tk : Rk);
            xk(Rk);
            const [lk, pk] = null !== (ek = Jk.hudElements[Rk]) && void 0 !== ek ? ek : [0, 0], nk = {
              dx: lk,
              dy: pk
            }, Zk = {
              skew: {
                x: 0,
                y: 0
              },
              box: dk[Rk]
            };
            yk.current = {
              id: Rk,
              pointerId: kk.pointerId,
              startX: kk.clientX,
              startY: kk.clientY,
              origin: dk[Rk],
              from: nk,
              to: nk,
              moved: !1,
              home: GC(nk) ? {
                centre: (0, gk.b)(dk[Rk]),
                anchor: Zk
              } : null,
              away: GC(nk) ? null : Zk,
              anchor: Zk,
              ringStyle: null,
              tapPick: Uk ? Tk : null
            }, kk.currentTarget.setPointerCapture(kk.pointerId)
          },
          onPointerMove: kk => {
            const Ck = yk.current;
            if (!Ck || Ck.pointerId !== kk.pointerId) return;
            const Sk = kk.clientX - Ck.startX,
              ik = kk.clientY - Ck.startY;
            if (!Ck.moved && Math.hypot(Sk, ik) < XC) return;
            const dk = !Ck.moved;
            var uk, Kk;
            (Ck.moved = !0, dk) && (Ck.ringStyle = null !== (uk = null === (Kk = Xk.current) || void 0 === Kk ? void 0 : Kk.getAttribute("style")) && void 0 !== uk ? uk : null);
            const Jk = (0, gk.I)(Yk.width, Yk.height, Qk);
            if (!Ck.home) {
              var Pk;
              Ck.to = {
                dx: 0,
                dy: 0
              }, ek(Ck.id, Ck.to);
              const kk = Gk(Ck.id),
                Xk = null !== (Pk = Rk(Ck, kk)) && void 0 !== Pk ? Pk : {
                  skew: {
                    x: 0,
                    y: 0
                  },
                  box: Ck.origin
                },
                Sk = (0, gk.b)(Ck.origin);
              Ck.home = {
                centre: kk ? (0, gk.b)(kk) : {
                  x: Sk.x - Ck.from.dx * Yk.width,
                  y: Sk.y - Ck.from.dy * Yk.height
                },
                anchor: Xk
              }
            }
            const xk = Ck.home;
            let ck = !1;
            const Uk = kk => {
                ck = !1;
                let Xk = (0, gk.o)(kk.box, Sk / Vk, ik / Vk, Jk);
                const Tk = Yk.width / 2;
                if (wk && Math.abs((0, gk.b)(Ck.origin).x + Xk.x - Tk) <= TC / Vk) {
                  const ek = Tk - (0, gk.b)(Ck.origin).x,
                    Sk = (0, gk.o)(kk.box, ek, Xk.y, Jk);
                  ck = Math.abs(Sk.x - ek) < .01, ck && (Xk = Sk)
                }
                const Gk = (0, gk.w)(Ck.from, Xk.x - kk.skew.x, Xk.y - kk.skew.y, Yk.width, Yk.height);
                Ck.to = YC(Gk), Ck.anchor = kk, ek(Ck.id, Ck.to)
              },
              lk = (0, gk.o)(xk.anchor.box, Sk / Vk, ik / Vk, Jk),
              pk = Tk.current,
              nk = (0, gk.b)(Ck.origin),
              Zk = ((0, fk.W)(Ck.id, Ak) ? oC : SC) / Vk;
            if (Math.abs(nk.x + lk.x - xk.centre.x) <= Zk && Math.abs(nk.y + lk.y - xk.centre.y) <= Zk) Ck.to = {
              dx: 0,
              dy: 0
            }, Ck.anchor = xk.anchor, ck = wk && Math.abs(xk.centre.x - Yk.width / 2) < 1, ek(Ck.id, Ck.to);
            else if (Ck.away) Uk(Ck.away);
            else {
              var ak;
              Uk(xk.anchor), Ck.away = null !== (ak = Rk(Ck, Gk(Ck.id))) && void 0 !== ak ? ak : xk.anchor, Uk(Ck.away)
            }
            null === pk || void 0 === pk || pk.classList.add("Shown"), null === pk || void 0 === pk || pk.classList.toggle("Snapped", ck), (kk => {
              const ek = Xk.current;
              if (ek) {
                const {
                  skew: Ck,
                  box: Xk
                } = kk.anchor;
                ek.style.left = Xk.left * Vk + "px", ek.style.top = Xk.top * Vk + "px", ek.style.width = (Xk.right - Xk.left) * Vk + "px", ek.style.height = (Xk.bottom - Xk.top) * Vk + "px", ek.style.translate = `${((kk.to.dx-kk.from.dx)*Yk.width+Ck.x)*Vk}px ${((kk.to.dy-kk.from.dy)*Yk.height+Ck.y)*Vk}px`
              }
            })(Ck)
          },
          onPointerUp: kk => {
            lk(kk, !0)
          },
          onPointerCancel: kk => {
            lk(kk, !1)
          }
        }
      }
    }
    var uC = Ck(11266),
      KC = Ck(8454),
      QC = Ck(8414),
      JC = Ck(8460),
      PC = Ck(8467);
    const xC = "<!DOCTYPE html><html><head></head><body></body></html>";

    function cC(kk) {
      return kk.map((kk => {
        let {
          id: ek,
          box: Ck
        } = kk;
        return `${ek}:${Ck.left},${Ck.top},${Ck.right},${Ck.bottom}`
      })).join(";")
    }

    function AC(kk) {
      const ek = [],
        Ck = ek => (0, fk.W)(ek) && !kk.documentElement.classList.contains((0, we.F)(ek));
      for (const ik of kk.querySelectorAll(`[${hk.f}]`)) {
        if (ik.matches(".TouchInventoryKey.Hidden")) continue;
        const kk = Ck(ik.getAttribute(hk.f)) ? ik.querySelector(".ScaleOnHover") : null,
          Xk = (null !== kk && void 0 !== kk ? kk : ik).getBoundingClientRect();
        (Xk.width > 0 || Xk.height > 0) && ek.push({
          id: ik.getAttribute(hk.f),
          box: (0, gk.g)(Xk)
        })
      }
      const Xk = kk => (0, gk.P)(ek.filter((ek => {
          let {
            id: Ck
          } = ek;
          return kk(Ck)
        })).map((kk => {
          let {
            box: ek
          } = kk;
          return ek
        }))),
        Sk = {};
      for (const ik of new Set(ek.map((kk => kk.id)))) Sk[ik] = Xk((kk => kk === ik));
      for (const [ik, Gk] of hk.o) {
        const kk = Xk((kk => Gk.has(kk)));
        kk && (Sk[ik] = kk)
      }
      const Tk = kk.querySelector(".TouchInventoryKeys"),
        wk = Tk ? (0, gk.g)(Tk.getBoundingClientRect()) : null;
      return {
        boxes: Sk,
        pieces: ek,
        pairHome: wk
      }
    }

    function yC(kk, ek, Ck) {
      const Xk = ek.right - ek.left,
        Sk = ek.bottom - ek.top;
      return me(kk, "cluster", (ek => {
        const Tk = Ck => {
            ek(Ck);
            const Xk = [...kk.querySelectorAll(`[${hk.f}]:not(.HudPreviewGhost)`)].filter((kk => hk.d.has(kk.getAttribute(hk.f)))).map((kk => (0, gk.g)(kk.getBoundingClientRect()))),
              Sk = (0, gk.P)(Xk);
            return Sk ? {
              w: Sk.right - Sk.left,
              h: Sk.bottom - Sk.top
            } : null
          },
          wk = kk => !kk || kk.w <= Xk && kk.h <= Sk,
          ik = Tk(1),
          Gk = Tk(fk.l);
        if (!ik || wk(Gk)) return fk.l;
        const Vk = (kk, ek, Ck) => ek > kk ? 1 + (Ck - kk) * (fk.l - 1) / (ek - kk) : fk.l;
        let Yk = Math.floor(Math.min(fk.l, Vk(ik.w, Gk.w, Xk), Vk(ik.h, Gk.h, Sk)) / Ck + 1e-6) * Ck;
        for (; Yk > 1 && !wk(Tk(Yk));) Yk = Math.round(100 * (Yk - Ck)) / 100;
        return Math.max(1, Yk)
      }))
    }

    function UC(kk) {
      se(document, kk, "ends");
      const ek = (0, PC.g)(kk);
      return se(document, kk, ek), (0, QC.h)(kk, {
        inGame: !1
      }), ek
    }

    function RC(kk) {
      return "above" === UC(kk)
    }

    function lC(kk) {
      const ek = kk.querySelector(".TouchInventoryKey.ShopKey");
      return null !== ek && "1" === getComputedStyle(ek).getPropertyValue("--touch-shop-above").trim()
    }

    function pC(kk, ek) {
      let {
        layout: Ck,
        orientation: Xk,
        viewport: Tk,
        replicaKey: wk,
        joystickFixed: ik,
        newHud: Gk = !1,
        busy: Vk
      } = ek;
      const [Yk, dk] = (0, Sk.useState)(null), [uk, Kk] = (0, Sk.useState)({
        boxes: {},
        pieces: []
      }), [Qk, Jk] = (0, Sk.useState)({
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }), [Pk, xk] = (0, Sk.useState)("ends"), [ck, Ak] = (0, Sk.useState)(!1), [yk, Uk] = (0, Sk.useState)(!1), Rk = (0, Sk.useCallback)((kk => {
        Ak(kk), kk && Uk(!0)
      }), []), lk = Ck.hudLayouts[Xk].hudSafe;
      (0, Sk.useLayoutEffect)((() => function(kk, ek) {
        const Ck = kk.contentDocument;
        try {
          Ck.open(), Ck.write(xC), Ck.close()
        } catch {
          const Ck = () => {
            const Xk = kk.contentDocument;
            "about:srcdoc" === (null === Xk || void 0 === Xk ? void 0 : Xk.URL) && "complete" === Xk.readyState && (kk.removeEventListener("load", Ck), ek(Xk))
          };
          return kk.addEventListener("load", Ck), kk.srcdoc = xC, () => {
            kk.removeEventListener("load", Ck)
          }
        }
        return ek(Ck), () => {}
      }(kk.current, dk)), [kk]);
      const pk = (0, Sk.useCallback)((() => {
          Yk && ((0, Te.q)(Yk), function(kk) {
            const ek = kk.querySelector(`.${le.p}`),
              Ck = ek ? `${ek.offsetHeight}px` : "",
              Xk = kk.documentElement.style;
            Xk.getPropertyValue(le.j) !== Ck && Xk.setProperty(le.j, Ck)
          }(Yk), Kk(AC(Yk)), Jk(function(kk, ek) {
            const Ck = ve(kk),
              [Xk, Sk, Tk, wk] = ek ? (0, we.v)(ek, window.innerWidth, window.innerHeight, Ck) : Ck;
            return {
              top: Xk,
              right: Sk,
              bottom: Tk,
              left: wk
            }
          }(Yk, lk)))
        }), [Yk, lk]),
        nk = (0, Sk.useCallback)((() => {
          Yk && xk(UC(Yk))
        }), [Yk]),
        fk = (0, Sk.useRef)((() => {}));
      return fk.current = () => {
        nk(), Vk() || pk()
      }, (0, Sk.useLayoutEffect)((() => {
        if (Yk) return Ee(document, Yk, (() => {
          fk.current()
        }), Rk)
      }), [Yk, Rk]), (0, Sk.useLayoutEffect)(nk, [nk, Tk]), (0, Sk.useLayoutEffect)((() => {
        Yk && (se(document, Yk, Pk), We(document, Yk, Ck, Xk, ik, Gk), nk(), pk())
      }), [Yk, Ck, Xk, Pk, wk, ik, Gk, Tk, pk, nk]), (0, Sk.useEffect)((() => {
        var kk;
        if (!Yk) return;
        const ek = new ResizeObserver((() => {
          Vk() || pk()
        }));
        for (const Ck of Yk.querySelectorAll(`[${hk.f}]`)) ek.observe(Ck);
        return null === (kk = Yk.fonts) || void 0 === kk || kk.ready.then(pk), () => {
          ek.disconnect()
        }
      }), [Yk, pk, Vk, wk]), {
        doc: Yk,
        boxes: uk.boxes,
        pieces: uk.pieces,
        insets: Qk,
        keysAbove: "above" === Pk,
        ready: ck,
        settled: yk
      }
    }
    const nC = 250;

    function fC(kk) {
      var ek;
      const {
        layout: Ck,
        orientation: Tk,
        selected: wk,
        onSelect: ik,
        onMove: Vk,
        canMove: Yk,
        actionButtons: dk,
        joystickFixed: uk,
        presence: Kk,
        keyNames: Qk,
        maxHeight: Pk,
        apiRef: xk,
        newHud: ck
      } = kk, {
        t: Ak
      } = (0, Xk.D)(), yk = function() {
        const [kk, ek] = (0, mk.d)();
        return (0, Sk.useMemo)((() => ({
          width: kk,
          height: ek
        })), [kk, ek])
      }(), Rk = (null !== (ek = (0, Jk.e)("maxAuraLevel")) && void 0 !== ek ? ek : 0) > 0, lk = Ck.hudLayouts[Tk], pk = (0, Sk.useRef)(null), nk = (0, Sk.useRef)(null), Zk = (0, Sk.useRef)(null), ak = (0, Sk.useRef)(null), qk = (0, Sk.useRef)(null), bk = (0, Sk.useRef)(null), Mk = (0, Ok.d)(pk).width, Lk = Mk > 0 ? (0, gk.G)(Mk, yk.width, yk.height, Pk) : 0, zk = (0, Sk.useRef)((() => !1)), Dk = (0, Sk.useCallback)((() => zk.current()), []), Ek = `${dk}:${uk}:${Rk}:${ck}`, {
        doc: sk,
        boxes: Ik,
        pieces: tk,
        insets: Wk,
        keysAbove: Hk,
        ready: vk,
        settled: ie
      } = pC(Zk, {
        layout: Ck,
        orientation: Tk,
        viewport: yk,
        replicaKey: Ek,
        joystickFixed: uk,
        newHud: ck,
        busy: Dk
      }), Ge = (0, Sk.useCallback)((function(kk) {
        sk && function(kk, ek, Ck, Xk, Sk) {
          We(document, kk, ek, Ck, Xk, arguments.length > 5 && void 0 !== arguments[5] && arguments[5]), "shop" === Sk ? RC(kk) : ("bag" !== Sk && "inventory" !== Sk && "hotbar" !== Sk || (0, KC.c)(kk), (0, JC.n)(kk))
        }(sk, kk, Tk, uk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, ck)
      }), [sk, Tk, uk, ck]), Ve = (0, Sk.useCallback)((kk => {
        if (!sk || !ie) return null;
        Ge(kk);
        const ek = RC(sk),
          Ck = function(kk, ek) {
            let {
              boxes: Ck,
              pieces: Xk,
              pairHome: Sk
            } = kk;
            const Tk = Xk.find((kk => hk.m.has(kk.id)));
            if (!Tk || !Sk) return Ck;
            const wk = (0, gk.b)(Sk),
              ik = ek(Tk.id),
              Gk = Be(Tk.box) / ik / 2,
              Vk = (Tk.box.bottom - Tk.box.top) / ik / 2;
            return {
              ...Ck,
              inventory: {
                left: wk.x - Gk,
                top: wk.y - Vk,
                right: wk.x + Gk,
                bottom: wk.y + Vk
              }
            }
          }(AC(sk), (ek => (0, fk.G)(kk, Tk, ek)[2]));
        return {
          boxes: Ck,
          keysAbove: ek,
          shopAlone: lC(sk)
        }
      }), [sk, ie, Ge, Tk]), Ye = (0, Sk.useRef)(null), de = (0, Sk.useRef)(null), ue = (0, Sk.useRef)(Ck);
      ue.current = Ck;
      const Ke = (0, Sk.useCallback)((() => {
        null !== Ye.current && (cancelAnimationFrame(Ye.current), Ye.current = null)
      }), []);
      (0, Sk.useEffect)((() => Ke), [Ck, Ke]);
      const Qe = (0, Sk.useRef)(-1 / 0),
        {
          lockable: Je
        } = kk,
        Pe = (0, Sk.useCallback)((function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          if (Ge(kk, ek), Qe.current = performance.now(), !ie || 0 === Ck.hudLayouts[Tk].hudLocked.length) return;
          const Xk = Ck;
          Ke(), Ye.current = requestAnimationFrame((() => {
            var Ck;
            if (Ye.current = null, ue.current !== Xk) return;
            const Sk = (null === (Ck = de.current) || void 0 === Ck ? void 0 : Ck.from) === Xk ? de.current.measured : Ve(Xk);
            Sk && (de.current = {
              from: Xk,
              measured: Sk
            }), Ge(Sk ? kC(Xk, kk, Tk, yk, Ve, {
              canKeep: Je,
              passes: 1,
              before: Sk
            }) : kk, ek)
          }))
        }), [Ge, ie, Ck, Tk, yk, Ve, Je, Ke]),
        xe = dC({
          preview: (kk, ek) => {
            ek ? Pe((0, fk.qb)(Ck, Tk, kk, ek), kk) : (Ke(), Ge(Ck, kk))
          },
          stageRef: nk,
          ringRef: ak,
          centreLineRef: qk,
          snapCentre: Ck.hudSnapCentre,
          ready: ie,
          measure: kk => {
            const ek = sk && vk ? AC(sk).boxes[kk] : void 0;
            return ek && (0, gk.j)(ek, yk.width, yk.height) ? ek : null
          },
          k: Lk,
          viewport: yk,
          boxes: Ik,
          pieces: tk,
          selected: wk,
          insets: Wk,
          layout: lk,
          canMove: Yk,
          onSelect: ik,
          onMove: (kk, ek, Ck) => {
            Ke(), Vk(kk, ek, Ck)
          },
          newHud: ck
        });
      (0, Sk.useLayoutEffect)((() => {
        zk.current = xe.busy
      }), [xe.busy]);
      const ce = (0, Sk.useRef)([]),
        Ae = (0, Sk.useRef)(lk.hudElements);
      (0, Sk.useEffect)((() => {
        for (const Sk of Object.keys(lk.hudElements)) {
          var kk, ek, Ck, Xk;
          (null !== (kk = null === (ek = lk.hudElements[Sk]) || void 0 === ek ? void 0 : ek[2]) && void 0 !== kk ? kk : 1) > (null !== (Ck = null === (Xk = Ae.current[Sk]) || void 0 === Xk ? void 0 : Xk[2]) && void 0 !== Ck ? Ck : 1) && Yk(Sk) && !(0, Te.n)(Sk, lk.hudElements[Sk], ck) && ce.current.push(...(0, hk.D)(Sk, Hk, Yk))
        }
        Ae.current = lk.hudElements
      }), [lk.hudElements, Yk, Hk, ck]), (0, Sk.useEffect)((() => {
        if (!vk) return;
        const kk = (0, gk.I)(yk.width, yk.height, Wk);
        for (const Ck of (0, hk.B)(ce.current.splice(0), Ik, kk, Yk)) {
          const Xk = Ik[Ck];
          if (!Xk || xe.busy() || !(0, gk.j)(Xk, yk.width, yk.height)) continue;
          const Sk = (0, gk.L)(Xk, kk);
          if (0 !== Sk.x || 0 !== Sk.y) {
            var ek;
            const [kk, Xk] = null !== (ek = lk.hudElements[Ck]) && void 0 !== ek ? ek : [0, 0];
            Vk(Ck, kk + Sk.x / yk.width, Xk + Sk.y / yk.height, !0)
          }
        }
      }), [Ik, vk]), (0, Sk.useImperativeHandle)(xk, (() => ({
        setScale: (kk, ek) => {
          Pe((0, fk.qb)(Ck, Tk, kk, {
            scale: ek
          }))
        },
        setKeyStyle: kk => {
          Ge({
            ...Ck,
            ...kk
          })
        },
        keepLocks: (kk, ek) => (Ke(), kC(kk, ek, Tk, yk, Ve, {
          canKeep: Je
        })),
        setSafe: kk => {
          const ek = (0, we.v)(kk, yk.width, yk.height, ve(null !== sk && void 0 !== sk ? sk : document));
          Pe((0, fk.vb)(Ck, Tk, kk)), bk.current && (bk.current.style.inset = ek.map((kk => kk * Lk + "px")).join(" "))
        }
      })), [Ge, Pe, Ve, Ke, Je, sk, Ck, Tk, yk, Lk]);
      const ye = (0, fk.w)(lk.hudElements),
        Ue = wk ? Ik[wk] : void 0,
        Re = wk ? (0, hk.x)(wk, dk, Ak, Qk) : "",
        le = Math.max(11, .8 * parseFloat(getComputedStyle(document.documentElement).fontSize)),
        pe = wk && Ue ? function(kk, ek, Ck, Xk, Sk, Tk, wk) {
          var ik;
          let Gk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
          const Vk = (ek.left + ek.right) / 2,
            Yk = (ek.top + ek.bottom) / 2,
            dk = ([...Ck].reduce(((kk, ek) => kk + (Ce.test(ek) ? ke : Fk)), 0) * wk + ee) / Sk,
            uk = Bk * wk / Sk,
            Kk = Xe / Sk,
            Qk = {
              Above: {
                left: Vk - dk / 2,
                top: ek.top - Kk - uk,
                right: Vk + dk / 2,
                bottom: ek.top - Kk
              },
              Below: {
                left: Vk - dk / 2,
                top: ek.bottom + Kk,
                right: Vk + dk / 2,
                bottom: ek.bottom + Kk + uk
              },
              Left: {
                left: ek.left - Kk - dk,
                top: Yk - uk / 2,
                right: ek.left - Kk,
                bottom: Yk + uk / 2
              },
              Right: {
                left: ek.right + Kk,
                top: Yk - uk / 2,
                right: ek.right + Kk + dk,
                bottom: Yk + uk / 2
              }
            },
            Jk = (0, hk.r)(kk, Gk),
            Pk = Xk.filter((Ck => {
              let {
                id: Xk,
                box: Sk
              } = Ck;
              return Xk !== kk && !(Jk.includes(Xk) && oe(Sk, ek))
            }));
          return null !== (ik = Se.find((kk => {
            const ek = Qk[kk];
            return ek.left >= 0 && ek.top >= 0 && ek.right <= Tk.width && ek.bottom <= Tk.height && !Pk.some((kk => {
              let {
                box: Ck
              } = kk;
              return (0, gk.k)(ek, Ck, 0)
            }))
          }))) && void 0 !== ik ? ik : null
        }(wk, Ue, Re, tk, Lk, yk, le, ck) : null,
        ne = wk ? (0, Nk.g)(wk, tk, lk, ck) : [],
        fe = new Set((0, Te.m)(lk.hudElements, ck)),
        Ze = ne.join(),
        be = (0, Sk.useRef)(kk.onReady);
      be.current = kk.onReady, (0, Sk.useEffect)((() => {
        var kk;
        null === (kk = be.current) || void 0 === kk || kk.call(be, ie)
      }), [ie]);
      const re = (0, Sk.useRef)(kk.onMeasured);
      (0, Sk.useLayoutEffect)((() => {
        re.current = kk.onMeasured
      }));
      const Me = (0, Sk.useRef)({
          layout: null,
          input: "",
          caps: {}
        }),
        je = [cC(tk), yk.width, yk.height, Wk.top, Wk.right, Wk.bottom, Wk.left, vk, Ek].join("|");
      (0, Sk.useEffect)((() => {
        const kk = Ze ? Ze.split(",") : [],
          ek = () => {
            var ek;
            null === (ek = re.current) || void 0 === ek || ek.call(re, Ik, kk, Me.current.caps)
          };
        let Ck;
        const Xk = () => {
          const kk = ue.current;
          if (!sk || kk === Me.current.layout && je === Me.current.input) return !1;
          const Sk = Qe.current + nC - performance.now();
          return kk === Me.current.layout && (Sk > 0 || Dk()) ? (Ck = setTimeout((() => {
            Xk() && ek()
          }), Math.max(Sk, nC / 4)), !1) : (Me.current = {
            layout: kk,
            input: je,
            caps: {
              hotbar: Oe(sk, fk.r),
              cluster: yC(sk, (0, gk.I)(yk.width, yk.height, Wk), fk.r)
            }
          }, !0)
        };
        return Xk(), ek(), () => {
          clearTimeout(Ck)
        }
      }), [Ik, Ze, sk, yk, Wk, je, Dk]);
      const Le = kk => ({
        left: kk.left * Lk,
        top: kk.top * Lk,
        width: (kk.right - kk.left) * Lk,
        height: (kk.bottom - kk.top) * Lk
      });
      return (0, Uk.jsx)("div", {
        ref: pk,
        className: "HudPreviewBox",
        style: {
          height: yk.height * Lk
        },
        children: (0, Uk.jsxs)("div", {
          ref: nk,
          className: "HudPreviewStage",
          style: {
            width: yk.width * Lk,
            height: yk.height * Lk
          },
          children: [(0, Uk.jsx)("iframe", {
            ref: Zk,
            className: "HudPreviewFrame",
            title: Ak("hudLayout:preview"),
            "aria-hidden": !0,
            tabIndex: -1,
            style: {
              width: yk.width,
              height: yk.height,
              transform: `scale(${Lk})`
            }
          }), sk && (0, rk.createPortal)((0, Uk.jsx)(ae, {
            presence: Kk,
            portraitPhone: (0, qe.o)(yk.width, yk.height),
            hidden: ye,
            actionButtons: dk,
            joystickFixed: uk,
            keysAbove: Hk,
            auraBar: Rk,
            moved: fe,
            newHud: ck
          }), sk.body), (0, Uk.jsxs)("div", {
            className: "HudPreviewOverlay",
            ...xe.handlers,
            ...uC.b,
            children: [(0, Uk.jsx)("div", {
              ref: bk,
              className: "HudPreviewSafeZone",
              style: {
                top: Wk.top * Lk,
                right: Wk.right * Lk,
                bottom: Wk.bottom * Lk,
                left: Wk.left * Lk
              }
            }), tk.map(((kk, ek) => {
              let {
                id: Ck,
                box: Xk
              } = kk;
              return (0, Uk.jsx)("div", {
                className: "HudPreviewHandle",
                style: Le((0, gk.q)(Xk, CC / Lk))
              }, `${Ck}:${ek}`)
            })), lk.hudLocked.filter((kk => !(0, Te.j)(kk, ck))).map((kk => {
              const ek = Ik[kk];
              return ek && (0, Uk.jsx)("span", {
                className: "HudPreviewLockBadge",
                style: {
                  left: ek.right * Lk,
                  top: ek.top * Lk
                },
                children: (0, Uk.jsx)(jk.c, {
                  name: "lock"
                })
              }, kk)
            })), (0, Uk.jsx)("div", {
              ref: qk,
              className: "HudPreviewCentreLine",
              style: {
                left: yk.width / 2 * Lk
              }
            }), wk && Ue && (0, Uk.jsx)("div", {
              ref: ak,
              className: Gk()("HudPreviewRing", {
                Fixed: !Yk(wk),
                Overlap: ne.length > 0
              }),
              style: Le(Ue),
              children: pe && (0, Uk.jsx)("span", {
                className: Gk()("HudPreviewRingLabel", pe),
                children: Re
              })
            })]
          })]
        })
      })
    }
    var ZC = Ck(6373),
      aC = Ck(2002);
    const qC = "hudFullScreen";

    function bC(kk) {
      let {
        onClose: ek,
        onUndo: Ck,
        undoSteps: Tk,
        closePopup: wk,
        children: ik,
        ...Vk
      } = kk;
      const {
        t: dk
      } = (0, Xk.D)(), uk = (0, Sk.useRef)(null);
      (0, vk.n)("popup", uk, ek),
      function(kk) {
        const ek = (0, Sk.useRef)(kk);
        ek.current = kk, (0, Sk.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [qC]: !0
          }, "");
          let kk = !1;
          const Ck = () => {
            kk = !0, ek.current()
          };
          return window.addEventListener("popstate", Ck), () => {
            var ek;
            window.removeEventListener("popstate", Ck), !kk && null !== (ek = window.history.state) && void 0 !== ek && ek[qC] && window.history.back()
          }
        }), [])
      }(ek), (0, Sk.useEffect)((() => {
        function kk(kk) {
          if ("Escape" === kk.key) {
            if (kk.stopPropagation(), kk.repeat) return;
            (null !== wk && void 0 !== wk ? wk : ek)()
          }
        }
        return window.addEventListener("keydown", kk, !0), () => {
          window.removeEventListener("keydown", kk, !0)
        }
      }), [ek, wk]);
      const [Kk, Qk] = (0, Sk.useState)(!1), {
        onReady: Jk
      } = Vk, Pk = (0, Sk.useCallback)((kk => {
        Qk(kk), null === Jk || void 0 === Jk || Jk(kk)
      }), [Jk]), xk = (0, Sk.useRef)(null), ck = (0, Sk.useRef)(null);
      (0, ZC.d)(xk, !Kk), (0, ZC.d)(ck, !Kk);
      const Ak = (0, Sk.useRef)(null),
        yk = (0, Ok.d)(Ak).height;
      return (0, rk.createPortal)((0, Uk.jsxs)("div", {
        ref: uk,
        className: Gk()("HudFullScreenEditor TooltipLayer", {
          Upright: "portrait" === Vk.orientation
        }),
        children: [(0, Uk.jsxs)("div", {
          className: "HudEditorSide",
          children: [(0, Uk.jsxs)("div", {
            className: "HudEditorHead",
            children: [(0, Uk.jsx)("div", {
              ref: xk,
              children: (0, Uk.jsx)(Yk._, {
                className: "HudEditorUndo",
                disabled: 0 === Tk,
                analyticsClick: {
                  id: "hud_layout.undo"
                },
                onClick: Ck,
                children: dk("hudLayout:undo")
              })
            }), (0, Uk.jsx)(Yk.d, {
              className: "HudEditorDone",
              onClick: ek,
              padDefaultFocus: !0,
              children: dk("hudLayout:done")
            })]
          }), (0, Uk.jsx)("div", {
            ref: ck,
            className: "HudEditorScroll",
            children: ik
          })]
        }), (0, Uk.jsx)("div", {
          ref: Ak,
          className: "HudEditorStage",
          children: yk > 0 && (0, Uk.jsx)(fC, {
            ...Vk,
            maxHeight: yk,
            onReady: Pk
          })
        })]
      }), (0, aC.d)())
    }
    var rC = Ck(13863);
    const MC = [{
        colour: Ck(4828).b,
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
      jC = 250;

    function LC(kk) {
      let {
        colour: ek,
        previewApi: Ck,
        flushRef: Tk
      } = kk;
      const {
        t: wk
      } = (0, Xk.D)(), [ik, Gk] = (0, Sk.useState)(null), Vk = (0, Sk.useRef)(null), Yk = (0, Sk.useRef)(), dk = (0, Sk.useRef)(!1), uk = (0, Sk.useCallback)((() => {
        clearTimeout(Yk.current), null !== Vk.current && ((0, fk.fb)(Vk.current), Vk.current = null)
      }), []);
      (0, Sk.useEffect)((() => uk), [uk]);
      const Kk = (0, Sk.useCallback)((() => {
        uk(), Gk(null)
      }), [uk]);
      return (0, Sk.useImperativeHandle)(Tk, (() => Kk), [Kk]), (0, Uk.jsx)(rC.e, {
        label: wk("hudLayout:keyColour"),
        value: null !== ik && void 0 !== ik ? ik : ek,
        swatches: MC.map((kk => ({
          colour: kk.colour,
          label: wk(`hudLayout:keyColour_${kk.name}`)
        }))),
        customLabel: wk("hudLayout:keyColourCustom"),
        onChange: kk => {
          var ek;
          Vk.current = kk, Gk(kk), null === (ek = Ck.current) || void 0 === ek || ek.setKeyStyle({
            hudKeyColour: kk
          }), clearTimeout(Yk.current), Yk.current = setTimeout(Kk, jC), dk.current || (dk.current = !0, (0, pk.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: "colour"
          }))
        }
      })
    }
    const zC = ".HudEditorScroll",
      hC = 150,
      DC = 1500;
    const EC = kk => `${Math.round(100*kk)}%`;

    function sC(kk) {
      let {
        info: ek,
        tuple: Ck,
        props: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Xk.D)();
      return (0, Uk.jsx)(Qk.j, {
        name: Tk("hudLayout:size"),
        min: fk.n,
        max: fk.l,
        step: fk.r,
        initValue: Ck[2],
        disabled: Sk.locked.has(ek.id),
        selectableMax: Sk.scaleCaps[ek.id],
        cappedNote: Tk("hudLayout:sizeCapped"),
        format: EC,
        onChange: kk => {
          Sk.onScalePreview(ek.id, kk)
        },
        onChangeComplete: kk => {
          Sk.onScale(ek.id, kk)
        }
      })
    }

    function IC(kk) {
      const {
        t: ek
      } = (0, Xk.D)(), {
        present: Ck,
        elements: Tk,
        selected: wk,
        onSelect: ik,
        onHidden: Vk,
        onReset: Yk,
        note: dk,
        actionButtons: uk,
        keyNames: Kk,
        locked: Qk,
        lockable: Jk,
        onLocked: Pk
      } = kk, {
        rowIconsOpen: xk,
        onRowIconsOpen: ck,
        newHud: Ak = !1
      } = kk, yk = (0, Sk.useRef)(null), Rk = null !== wk && (xk || !(0, fk.W)(wk, Ak));
      return (0, Sk.useEffect)((() => {
        var kk;
        const ek = wk ? null === (kk = yk.current) || void 0 === kk ? void 0 : kk.querySelector(`[data-hud-row="${wk}"]`) : null;
        if (!ek) return;
        const Ck = ek.closest(zC),
          Xk = performance.now();
        let Sk = null;
        const Tk = () => {
            clearInterval(Gk), null === Ck || void 0 === Ck || Ck.removeEventListener("scroll", ik)
          },
          ik = () => {
            iC() || Tk()
          },
          Gk = setInterval((() => {
            const kk = performance.now();
            kk - Xk > DC ? Tk() : iC() ? Sk = null : null === Sk ? Sk = kk : kk - Sk >= hC && (Tk(), function(kk) {
              const ek = kk.closest(zC);
              if (!ek) return;
              const {
                top: Ck,
                bottom: Xk
              } = ek.getBoundingClientRect(), Sk = Ck + 8, Tk = Xk - 8, wk = kk.getBoundingClientRect();
              wk.top < Sk ? ek.scrollBy({
                top: wk.top - Sk,
                behavior: "smooth"
              }) : wk.bottom > Tk && ek.scrollBy({
                top: Math.min(wk.bottom - Tk, wk.top - Sk),
                behavior: "smooth"
              })
            }(ek))
          }), 50);
        return null === Ck || void 0 === Ck || Ck.addEventListener("scroll", ik, {
          passive: !0
        }), Tk
      }), [wk, Rk]), (0, Uk.jsx)("div", {
        ref: yk,
        className: "SettingBoxGroup HudElementList",
        children: (0, hk.u)(Ak).filter((kk => Ck.has(kk.id) && (xk || !(0, fk.W)(kk.id, Ak)))).map((Ck => {
          const Xk = (0, fk.I)(Tk, Ck.id),
            Sk = (0, fk.z)(Tk, Ck.id),
            yk = Ck.id === wk,
            Rk = dk(Ck.id, yk);
          return (0, Uk.jsxs)("div", {
            "data-hud-row": Ck.id,
            className: Gk()("SettingBox HudElementRow", {
              Open: yk,
              Hidden: Sk,
              Child: void 0 !== Ck.parent,
              Grandchild: (0, hk.r)(Ck.id, Ak).length > 1
            }),
            children: [(0, Uk.jsxs)("div", {
              className: "HudElementRowHead",
              children: [(0, Uk.jsx)("button", {
                type: "button",
                className: "HudElementRowName",
                "aria-expanded": yk,
                onClick: () => {
                  ik(Ck.id)
                },
                children: (0, Uk.jsxs)("span", {
                  className: "HudElementRowLabel",
                  children: [(0, hk.x)(Ck.id, uk, ek, Kk), 1 !== Xk[2] && !yk && (0, Uk.jsxs)(Uk.Fragment, {
                    children: [" ", (0, Uk.jsx)("span", {
                      className: "HudElementRowSize",
                      children: EC(Xk[2])
                    })]
                  }), " ", (0, Uk.jsx)("span", {
                    className: "HudElementRowChevron",
                    children: "\u25be"
                  })]
                })
              }), (0, Uk.jsx)(Ik, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Ck.id,
                actionButtons: uk,
                keyNames: Kk,
                locked: Qk.has(Ck.id),
                lockable: Jk(Ck.id),
                onLocked: Pk
              }), (0, fk.X)(Ck.id) && (0, Uk.jsx)(tk, {
                className: "HudElementRowIcon",
                open: xk,
                name: (0, hk.x)(Ck.id, uk, ek, Kk),
                onToggle: ck
              }), !(0, fk.X)(Ck.id) && (0, Uk.jsx)(Ek, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                id: Ck.id,
                elements: Tk,
                actionButtons: uk,
                keyNames: Kk,
                onHidden: Vk
              }), (0, Uk.jsx)(sk, {
                className: "HudElementRowIcon",
                keepPlace: !0,
                onlyWhenMoved: !0,
                locked: Qk.has(Ck.id),
                sizeOnly: (0, Te.j)(Ck.id, Ak),
                id: Ck.id,
                elements: Tk,
                actionButtons: uk,
                keyNames: Kk,
                onReset: Yk
              })]
            }), yk && (0, Uk.jsx)(sC, {
              info: Ck,
              tuple: Xk,
              props: kk
            }), Rk && (0, Uk.jsx)("div", {
              className: "HudElementNote",
              children: Rk
            })]
          }, Ck.id)
        }))
      })
    }
    var tC = Ck(7594);
    const WC = 2,
      HC = kk => {
        const ek = we.n * ("sides" === kk ? window.innerWidth : window.innerHeight);
        return Math.min(64, Math.floor(ek / WC) * WC)
      };

    function vC(kk, ek, Ck) {
      const [Xk, Sk, Tk, wk] = kk;
      return "sides" === ek ? [Xk, Ck, Tk, Ck] : [Ck, Sk, Ck, wk]
    }
    const mC = [null, null, null, null],
      OC = kk => `${kk}px`;

    function gC(kk) {
      let {
        safe: ek,
        onPreview: Ck,
        onCommit: Tk
      } = kk;
      const {
        t: wk
      } = (0, Xk.D)(), ik = (0, we.v)(null !== ek && void 0 !== ek ? ek : mC, window.innerWidth, window.innerHeight, ve(document).map(Math.round)), Gk = (0, Sk.useRef)(null !== ek && void 0 !== ek ? ek : mC);
      Gk.current = null !== ek && void 0 !== ek ? ek : mC;
      const Vk = kk => {
        const ek = Math.min(HC(kk), "sides" === kk ? Math.max(ik[1], ik[3]) : Math.max(ik[0], ik[2]));
        return (0, Uk.jsx)(Qk.j, {
          name: wk("sides" === kk ? "hudLayout:safeSides" : "hudLayout:safeEnds"),
          min: 0,
          max: HC(kk),
          step: WC,
          initValue: ek,
          format: OC,
          onChange: ek => {
            Ck(vC(Gk.current, kk, ek))
          },
          onChangeComplete: Xk => {
            if (Xk === ek) return void Ck(Gk.current);
            const Sk = vC(Gk.current, kk, Xk);
            Gk.current = Sk, Tk(Sk), (0, pk.reportAnalyticsClick)({
              id: "hud_layout.safe_zone",
              value: kk
            })
          }
        })
      };
      return (0, Uk.jsxs)("div", {
        className: "SettingBoxGroup HudSafeZone",
        children: [(0, Uk.jsxs)("div", {
          className: "SettingBox HudSafeZoneHeader",
          children: [(0, Uk.jsx)("div", {
            children: wk("hudLayout:safeZone")
          }), (0, Uk.jsx)(Yk._, {
            active: null === ek,
            pressed: null === ek,
            onClick: () => {
              Tk(null)
            },
            children: wk("hudLayout:safeZoneAuto")
          })]
        }), Vk("sides"), Vk("ends")]
      })
    }
    const NC = 50;
    const BC = {
      cluster: "hudLayout:clusterNote",
      inventory: "hudLayout:inventoryNote",
      menu: "hudLayout:menuNote",
      menuRow: "hudLayout:menuNote",
      sprint: "hudLayout:sprintNote",
      effects: "hudLayout:effectsNote",
      zoom: "hudLayout:zoomNote",
      drop: "hudLayout:dropNote"
    };

    function FC(kk) {
      let {
        onClose: ek
      } = kk;
      const {
        t: Ck
      } = (0, Xk.D)(), Tk = (0, fk.ob)(), {
        clientEscMenuOptions: wk
      } = (0, dk.r)(["clientEscMenuOptions"]), ik = (0, Zk.i)(), Gk = wk.experimentalNewHud, Vk = Tk.hudLayouts[ik], [uk, Kk] = (0, Sk.useState)(null), {
        rowIconsOpen: Jk,
        onRowIconsOpen: Pk,
        select: xk
      } = function(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const [Xk, Tk] = (0, Sk.useState)((() => (0, fk.db)(Ck).some((ek => void 0 !== kk.hudElements[ek] || kk.hudLocked.includes(ek))))), wk = (0, Sk.useCallback)((kk => {
          ek(kk), (0, fk.W)(kk, Ck) && Tk(!0)
        }), [ek, Ck]);
        return {
          rowIconsOpen: Xk,
          onRowIconsOpen: Tk,
          select: wk
        }
      }(Vk, Kk, Gk), [ck, Ak] = (0, Sk.useState)([]), [yk, Rk] = (0, Sk.useState)(null), [lk, nk] = function() {
        const [kk, ek] = (0, Sk.useState)({}), Ck = (0, Sk.useCallback)((kk => {
          ek((ek => [...new Set([...Object.keys(ek), ...Object.keys(kk)])].every((Ck => ek[Ck] === kk[Ck])) ? ek : kk))
        }), []);
        return [kk, Ck]
      }(), ak = (0, Sk.useCallback)(((kk, ek, Ck) => {
        Ak(ek), nk(Ck);
        const Xk = Object.keys(kk);
        Rk((kk => (null === kk || void 0 === kk ? void 0 : kk.size) === Xk.length && Xk.every((ek => kk.has(ek))) ? kk : new Set(Xk)))
      }), [nk]), {
        gameState: qk
      } = (0, dk.r)(["gameState"]), [bk] = (0, Sk.useState)((() => "inGame" === qk ? (0, Ye.v)(document) : Ye.d)), rk = (0, Sk.useRef)(null), Mk = (0, tC.o)(wk.joystickMode), Lk = wk.touchActionButtons, zk = (0, Sk.useMemo)((() => (0, Ye.s)(bk, Lk)), [bk, Lk]), Dk = (0, Sk.useMemo)((() => new Set((0, Ye.p)(bk, Lk).map((kk => Ye.f[kk])))), [bk, Lk]);
      (0, Sk.useEffect)((() => {
        (0, pk.reportAnalyticsClick)({
          id: "hud_layout.open"
        })
      }), []);
      const Ek = function(kk, ek) {
          const Ck = (0, Sk.useRef)([]),
            Xk = (0, Sk.useRef)(kk),
            [Tk, wk] = (0, Sk.useState)(0),
            ik = (0, Sk.useCallback)((kk => {
              kk !== Xk.current && (Ck.current.push(Xk.current), Ck.current.length > NC && Ck.current.shift(), Xk.current = kk, wk(Ck.current.length))
            }), []);
          (0, Sk.useEffect)((() => {
            ik((0, fk.t)())
          }), [kk, ik]), (0, Sk.useEffect)((() => {
            Ck.current = [], wk(0)
          }), [ek]);
          const Gk = (0, Sk.useCallback)((kk => {
            ik((0, fk.t)()), kk() && (Xk.current = (0, fk.t)())
          }), [ik]);
          return {
            steps: Tk,
            onUndo: (0, Sk.useCallback)((() => {
              ik((0, fk.t)());
              const kk = Ck.current.pop();
              wk(Ck.current.length), kk && Gk((() => (0, fk.lb)(kk)))
            }), [ik, Gk]),
            amend: Gk
          }
        }(Tk, ik),
        sk = (0, Sk.useRef)(null),
        [Ik, tk] = (0, Sk.useState)(!1),
        Wk = (0, Sk.useCallback)((() => {
          tk(!1)
        }), []),
        vk = (0, Sk.useMemo)((() => new Set(Vk.hudLocked.filter((kk => !(0, Te.j)(kk, Gk))))), [Vk.hudLocked, Gk]),
        mk = kk => {
          var ek, Ck;
          const Xk = (0, fk.t)(),
            Sk = kk(Xk);
          return (0, fk.lb)(null !== (ek = null === (Ck = rk.current) || void 0 === Ck ? void 0 : Ck.keepLocks(Xk, Sk)) && void 0 !== ek ? ek : Sk)
        },
        Ok = (kk, ek) => mk((Ck => (0, fk.qb)(Ck, ik, kk, ek))),
        gk = kk => ("joystick" !== kk || Mk) && !(0, Te.n)(kk, Vk.hudElements[kk], Gk),
        Nk = kk => ("joystick" !== kk || Mk) && !vk.has(kk) && !(0, Te.j)(kk, Gk),
        Bk = new Set((0, hk.u)(Gk).map((kk => kk.id)).filter((kk => {
          const ek = fk.C[kk].hiddenByDefault && !(0, Ye.n)(bk, kk);
          return null === yk || yk.has(kk) || (0, fk.z)(Vk.hudElements, kk) && !ek
        }))),
        Fk = {
          present: Bk,
          actionButtons: Lk,
          keyNames: zk,
          scaleCaps: lk,
          elements: Vk.hudElements,
          selected: uk,
          onSelect: xk,
          rowIconsOpen: Jk,
          onRowIconsOpen: Pk,
          newHud: Gk,
          onScalePreview: (kk, ek) => {
            var Ck;
            null === (Ck = rk.current) || void 0 === Ck || Ck.setScale(kk, ek)
          },
          onScale: (kk, ek) => {
            Ok(kk, {
              scale: ek
            }), (0, pk.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `size:${kk}`
            })
          },
          onHidden: (kk, ek) => {
            Ok(kk, {
              hidden: ek
            }), (0, pk.reportAnalyticsClick)({
              id: "hud_layout.edit",
              value: `${ek?"hide":"show"}:${kk}`
            })
          },
          onReset: kk => {
            Ok(kk, (0, Te.j)(kk, Gk) ? {
              scale: 1
            } : fk.e)
          },
          locked: vk,
          lockable: gk,
          onLocked: (kk, ek) => {
            mk((Ck => (0, fk.ub)(Ck, ik, kk, ek)))
          },
          note: (kk, ek) => {
            const Xk = ek && ck.length > 0 ? (0, Uk.jsxs)("span", {
              className: "HudElementOverlap",
              children: [(0, Uk.jsx)(jk.c, {
                name: "triangle-exclamation"
              }), Ck("hudLayout:overlapsNote", {
                names: (0, hk.w)(ck, Lk, Ck, zk)
              })]
            }) : null;
            if (ek && function(kk, ek) {
                return "joystick" === kk && !ek
              }(kk, Mk)) return (0, Uk.jsxs)(Uk.Fragment, {
              children: [Xk, (0, Uk.jsx)("span", {
                children: Ck("hudLayout:floatingJoystickNote")
              }), (0, Uk.jsx)(Hk, {})]
            });
            if (Xk) return Xk;
            const Sk = ek && vk.has(kk) ? Ck("hudLayout:lockedNote") : null,
              Tk = ek && Dk.has(kk) ? Ck("hudLayout:contextSlotNote") : null;
            if (Sk || Tk) return (0, Uk.jsxs)(Uk.Fragment, {
              children: [Sk && (0, Uk.jsx)("span", {
                children: Sk
              }), Tk && (0, Uk.jsx)("span", {
                children: Tk
              })]
            });
            if (ek && (0, Te.n)(kk, Vk.hudElements[kk], Gk) && Nk(kk)) return Ck("hudLayout:rowIconNote");
            const wk = (0, Te.j)(kk, Gk) ? "hudLayout:menuKeyNote" : BC[kk];
            return ek && wk ? Ck(wk) : (0, hk.A)(kk) && (0, fk.z)(Vk.hudElements, kk) ? Ck("hudLayout:inventoryHiddenNote", {
              name: (0, hk.x)(kk, Lk, Ck, zk)
            }) : null
          }
        };
      return (0, Uk.jsxs)(bC, {
        layout: Tk,
        orientation: ik,
        selected: uk,
        onSelect: xk,
        onMove: function(kk, ek, Ck) {
          arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? Ek.amend((() => Ok(kk, {
            dx: ek,
            dy: Ck
          }))) : (Ok(kk, {
            dx: ek,
            dy: Ck
          }), (0, pk.reportAnalyticsClick)({
            id: "hud_layout.edit",
            value: `move:${kk}`
          }))
        },
        canMove: Nk,
        actionButtons: Lk,
        joystickFixed: Mk,
        presence: bk,
        keyNames: zk,
        apiRef: rk,
        onMeasured: ak,
        lockable: gk,
        newHud: Gk,
        onClose: ek,
        onUndo: () => {
          var kk;
          null === (kk = sk.current) || void 0 === kk || kk.call(sk), Ek.onUndo()
        },
        undoSteps: Ek.steps,
        closePopup: Ik ? Wk : null,
        children: [(0, Uk.jsxs)("div", {
          className: "HudLayoutSettings",
          children: [(0, Uk.jsx)("div", {
            className: "HudLayoutHint",
            children: Ck("hudLayout:editorHint")
          }), (0, Uk.jsx)("div", {
            className: "HudLayoutOrientation",
            children: Ck("landscape" === ik ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
          }), (0, Uk.jsx)(IC, {
            ...Fk
          }), (0, Uk.jsx)("div", {
            className: "HudLayoutHeading",
            children: Ck("hudLayout:lookHeading")
          }), (0, Uk.jsx)(LC, {
            colour: Tk.hudKeyColour,
            flushRef: sk,
            previewApi: rk
          }), (0, Uk.jsx)(Qk.j, {
            name: Ck("hudLayout:opacity"),
            min: fk.h,
            max: 1,
            step: .05,
            initValue: Tk.hudKeyOpacity,
            format: kk => `${Math.round(100*kk)}%`,
            circleInfoText: Ck("hudLayout:opacityInfo"),
            onChange: kk => {
              var ek;
              null === (ek = rk.current) || void 0 === ek || ek.setKeyStyle({
                hudKeyOpacity: kk
              })
            },
            onChangeComplete: kk => {
              (0, fk.gb)(kk), (0, pk.reportAnalyticsClick)({
                id: "hud_layout.edit",
                value: "opacity"
              })
            }
          }), (0, Uk.jsx)(Qk.g, {
            label: Ck("hudLayout:shape"),
            options: fk.P.map((kk => ({
              value: kk,
              label: Ck(`hudLayout:shape_${kk}`)
            }))),
            value: Tk.hudShape,
            onChange: kk => {
              mk((ek => ({
                ...ek,
                hudShape: kk
              }))), (0, pk.reportAnalyticsClick)({
                id: "hud_layout.shape",
                value: kk
              })
            }
          }), (0, Uk.jsx)("div", {
            className: "HudLayoutHeading",
            children: Ck("hudLayout:layoutHeading")
          }), (0, Uk.jsx)(gC, {
            safe: Vk.hudSafe,
            onCommit: kk => {
              mk((ek => (0, fk.vb)(ek, ik, kk)))
            },
            onPreview: kk => {
              var ek;
              null === (ek = rk.current) || void 0 === ek || ek.setSafe(kk)
            }
          }), (0, Uk.jsx)(Qk.d, {
            label: Ck("hudLayout:snapCentre"),
            checked: Tk.hudSnapCentre,
            onClick: kk => {
              (0, fk.jb)(kk)
            },
            circleInfoText: Ck("hudLayout:snapCentreInfo")
          }), (0, Uk.jsx)(Yk.S, {
            className: "HudLayoutResetAll",
            analyticsClick: {
              id: "hud_layout.reset_all"
            },
            onClick: () => {
              tk(!0)
            },
            children: Ck("hudLayout:resetAll")
          })]
        }), Ik && (0, Uk.jsx)(kX, {
          close: Wk
        })]
      })
    }

    function kX(kk) {
      let {
        close: ek
      } = kk;
      return (0, rk.createPortal)((0, Uk.jsx)(Lk.d, {
        close: ek,
        disableExitButton: !0,
        body: (0, Uk.jsx)(Lk.n, {
          title: "hudLayout:resetAllTitle",
          subtitle: "hudLayout:resetAllSubtitle",
          tone: "destructive",
          confirm: {
            text: "hudLayout:resetAllConfirm",
            onClick: () => {
              ek(), (0, fk.ab)()
            }
          },
          cancel: {
            text: "general:cancel",
            onClick: ek
          }
        })
      }), (0, aC.d)())
    }

    function eX() {
      const {
        t: kk
      } = (0, Xk.D)(), [ek, Ck] = (0, Sk.useState)(!1), Tk = (0, Sk.useCallback)((() => {
        Ck(!1)
      }), []);
      return (0, Uk.jsxs)(Uk.Fragment, {
        children: [(0, Uk.jsx)(Mk.d, {
          icon: "arrows-up-down-left-right",
          title: kk("hudLayout:title"),
          sub: kk("hudLayout:entrySub"),
          onClick: () => {
            Ck(!0)
          }
        }), ek && (0, Uk.jsx)(FC, {
          onClose: Tk
        })]
      })
    }

    function CX() {
      return (0, Uk.jsxs)(Uk.Fragment, {
        children: [(0, Uk.jsx)(eX, {}), (0, Uk.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Uk.jsx)(ak, {}), (0, Uk.jsx)(lk, {}), (0, Uk.jsx)(Ak.d, {}), (0, Uk.jsx)(bk, {})]
        })]
      })
    }
    var XX = Ck(13700),
      SX = Ck(13692),
      oX = Ck(2391);

    function TX() {
      const {
        t: kk
      } = (0, Xk.D)(), ek = (0, XX.o)(), Ck = SX.f.filter((kk => void 0 !== ek[kk])).length;
      return (0, Uk.jsx)("div", {
        className: "ControlsContainer QuickChatPhrasesSection",
        children: (0, Uk.jsxs)(VX, {
          title: kk("quickChat:settingsTitle"),
          defaultOpen: !1,
          children: [SX.f.map(((kk, Ck) => (0, Uk.jsx)(wX, {
            phraseKey: kk,
            number: Ck + 1,
            custom: ek[kk]
          }, kk))), Ck > 1 && (0, Uk.jsx)(Yk.S, {
            className: "QuickChatPhrasesResetAll",
            onClick: XX.h,
            children: kk("quickChat:resetAll")
          })]
        })
      })
    }

    function wX(kk) {
      let {
        phraseKey: ek,
        number: Ck,
        custom: Tk
      } = kk;
      const {
        t: wk
      } = (0, Xk.D)(), ik = wk(ek), Gk = null !== Tk && void 0 !== Tk ? Tk : ik, dk = (0, Sk.useRef)(null);
      return (0, Sk.useEffect)((() => {
        const kk = dk.current;
        return () => {
          var Ck;
          kk && (null !== (Ck = (0, XX.d)()[ek]) && void 0 !== Ck ? Ck : ik) === Gk && (0, XX.l)(ek, kk.value, ik)
        }
      }), [ek, ik, Gk]), (0, Uk.jsxs)(Vk.e, {
        level: 3,
        surface: "panel",
        className: "ControlRow QuickChatPhraseRow",
        "data-replay-mask-input": !0,
        children: [(0, Uk.jsx)(oX.c, {
          domRef: dk,
          className: "QuickChatPhraseInput",
          defaultValue: Gk,
          maxLength: Ge.Gc,
          ariaLabel: wk("quickChat:phraseNumber", {
            number: Ck
          }),
          onEnter: () => {
            var kk;
            null === (kk = dk.current) || void 0 === kk || kk.blur()
          },
          onBlur: () => {
            var kk;
            const Ck = dk.current;
            Ck && ((0, XX.l)(ek, Ck.value, ik), Ck.value = null !== (kk = (0, XX.d)()[ek]) && void 0 !== kk ? kk : ik)
          }
        }, Gk), (0, Uk.jsx)(Yk._, {
          className: "QuickChatPhraseReset",
          disabled: void 0 === Tk,
          ariaLabel: wk("quickChat:resetPhrase", {
            number: Ck
          }),
          onClick: () => {
            (0, XX.i)(ek)
          },
          children: (0, Uk.jsx)(jk.c, {
            name: "rotate-left"
          })
        })]
      })
    }
    var iX = Ck(7497);

    function GX() {
      const {
        t: kk
      } = (0, Xk.D)(), {
        isTouchScreen: ek,
        clientEscMenuOptions: Ck,
        gameState: wk
      } = (0, dk.r)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), ik = (0, Jk.i)("ezBridging"), Gk = (0, Jk.i)("ezTowering"), Vk = "inGame" !== wk || !0 === ik, Pk = "inGame" !== wk || !0 === Gk, [, xk] = (0, Sk.useReducer)((kk => kk + 1), 0), Ak = (0, ck.d)(), [yk, Rk] = (0, Sk.useState)(iX.h);
      return (0, Uk.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Ak && (0, Uk.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Uk.jsx)("div", {
            children: kk("controller:settingsControlsNote")
          }), (0, Uk.jsx)(Yk._, {
            onClick: () => {
              dk.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: kk("controller:settingsOpenController")
          })]
        }), (0, uk.isTouchscreen)() && !(0, uk.isMobile)() && (0, Uk.jsx)(Qk.d, {
          label: kk("settingsMenu:useTouchControls"),
          checked: yk,
          onClick: kk => {
            (0, iX.e)(kk), Rk(kk)
          }
        }), ek && (0, Uk.jsx)(CX, {}), "mouseOnly" !== (0, Kk.c)() && (0, Uk.jsx)(Qk.j, {
          name: kk("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Ck.touchscreenSensitivity,
          onChange: kk => {
            dk.b.setClientEscMenuOptions({
              touchscreenSensitivity: kk
            })
          }
        }), !(0, uk.isMobile)() && (0, Uk.jsx)(Qk.j, {
          name: kk("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Ck.mouseSensitivity,
          onChange: kk => {
            dk.b.setClientEscMenuOptions({
              mouseSensitivity: kk
            })
          }
        }), (0, Uk.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Vk && (0, Uk.jsx)(Qk.d, {
            label: kk("settingsMenu:ezBridging"),
            checked: Ck.ezBridging,
            onClick: kk => {
              dk.b.setClientEscMenuOptions({
                ezBridging: kk
              })
            },
            circleInfoText: kk("settingsMenu:ezBridgingInfo")
          }), Pk && (0, Uk.jsx)(Qk.d, {
            label: kk("settingsMenu:ezTowering"),
            checked: Ck.ezTowering,
            onClick: kk => {
              dk.b.setClientEscMenuOptions({
                ezTowering: kk
              })
            },
            circleInfoText: kk("settingsMenu:ezToweringInfo")
          }), (0, Uk.jsx)(Qk.d, {
            label: kk("settingsMenu:disableBunnyHopping"),
            checked: Ck.disableBunnyHopping,
            onClick: kk => {
              dk.b.setClientEscMenuOptions({
                disableBunnyHopping: kk
              })
            }
          }), (0, Uk.jsx)(Qk.d, {
            label: kk("settingsMenu:crouchToggle"),
            checked: Ck.crouchIsToggle,
            onClick: kk => {
              dk.b.setClientEscMenuOptions({
                crouchIsToggle: kk
              })
            },
            circleInfoText: kk("settingsMenu:crouchToggleInfo")
          }), (0, Uk.jsx)(Qk.d, {
            label: kk("settingsMenu:hideUiToggle"),
            checked: Ck.hideUiIsToggle,
            onClick: kk => {
              dk.b.setClientEscMenuOptions({
                hideUiIsToggle: kk
              })
            },
            circleInfoText: kk("settingsMenu:hideUiToggleInfo")
          })]
        }), (ek || Ak) && (0, Uk.jsx)(TX, {}), !(0, uk.isMobile)() && (0, Uk.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Uk.jsx)("div", {
            className: "SliderText",
            children: kk("settingsMenu:keyBindings")
          }), Tk.f.map((ek => (0, Uk.jsx)(VX, {
            title: kk(ek.name.translationKey, ek.name.params),
            defaultOpen: Tk.g.has(ek.id),
            children: ek.actions.map((kk => (0, Uk.jsx)(YX, {
              noaAction: kk,
              forceUpdate: xk,
              clashesWith: ek.clashesWith,
              showPadGlyph: Ak
            }, kk)))
          }, ek.name.translationKey))), (0, Uk.jsx)(Yk.S, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Tk.D)(), xk()
            },
            children: kk("controls:resetBindings")
          })]
        })]
      })
    }

    function VX(kk) {
      let {
        title: ek,
        defaultOpen: Ck,
        children: Xk
      } = kk;
      const [Tk, wk] = (0, Sk.useState)(Ck);
      return (0, Uk.jsxs)("div", {
        className: Gk()("ControlsSection", {
          Collapsed: !Tk
        }),
        children: [(0, Uk.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            wk(!Tk)
          },
          children: [(0, Uk.jsx)("div", {
            className: "ControlsSectionTitle",
            children: ek
          }), (0, Uk.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), Tk && (0, Uk.jsx)("div", {
          className: "ControlsSectionRows",
          children: Xk
        })]
      })
    }

    function YX(kk) {
      let {
        noaAction: ek,
        forceUpdate: Ck,
        clashesWith: ik,
        showPadGlyph: dk
      } = kk;
      const {
        t: uk
      } = (0, Xk.D)(), Kk = (0, xk.e)(ek), [Qk, Jk] = (0, Sk.useState)(!1), [ck, Ak] = (0, Sk.useState)("controls:clickToEnterNewBinding"), [yk, Rk] = (0, Sk.useState)(null), [lk, pk] = (0, Sk.useState)(null), nk = (0, Sk.useRef)(null);
      (0, Sk.useEffect)((() => {
        Qk && nk.current && nk.current.focus()
      }), [Qk]);
      const fk = Tk.t[ek].filter((kk => wk.h[kk]));
      let Zk = null;
      const ak = [],
        qk = ik.flatMap((kk => {
          var ek, Ck;
          return null !== (ek = null === (Ck = Tk.f.find((ek => ek.id === kk))) || void 0 === Ck ? void 0 : Ck.actions) && void 0 !== ek ? ek : []
        }));
      for (const Xk of qk) {
        if (Xk === ek) continue;
        const kk = Tk.t[Xk];
        for (const ek of kk) fk.includes(ek) && ak.push(uk(Tk.u[Xk].translationKey, Tk.u[Xk].params))
      }
      ak.length > 0 && (Zk = uk("controls:sharedBindingsWarning") + " ", Zk += ak.join(", "));
      const bk = () => {
          Jk(!1), Rk(null), Ak("controls:clickToEnterNewBinding"), pk(null)
        },
        rk = () => "BindingInput_" + ek;
      return (0, Uk.jsxs)(Vk.e, {
        level: 3,
        surface: "panel",
        className: Gk()("ControlRow", {
          WarningBorder: null !== Zk
        }),
        children: [(0, Uk.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Uk.jsxs)("div", {
            className: "ControlName",
            children: [uk(Tk.u[ek].translationKey, Tk.u[ek].params), dk && Kk && (0, Uk.jsx)(Pk.b, {
              glyph: Kk,
              className: "ControlPadGlyph"
            })]
          }), (0, Uk.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Uk.jsxs)("div", {
              className: "ControlBindingsList",
              children: [fk.map((kk => (0, Uk.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Uk.jsx)("div", {
                  children: (0, Tk.l)(kk)
                }), (0, Uk.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Xk = (0, Tk.w)(ek, kk);
                    Xk.isError() ? pk(Xk.asError().message) : pk(null), Ck()
                  },
                  children: "\xd7"
                })]
              }, kk))), !Qk && (0, Uk.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                "data-click-sound": "on",
                onClick: () => {
                  Jk(!0), pk(null)
                },
                children: (0, Uk.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Qk && (0, Uk.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Uk.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Uk.jsx)("div", {
                  className: "InputOverlay",
                  children: yk ? (0, Tk.l)(yk) : (0, Uk.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: uk(ck)
                  })
                }), (0, Uk.jsx)("input", {
                  ref: nk,
                  id: rk(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: kk => {
                    if ("Escape" === kk.code) return bk(), kk.preventDefault(), void kk.stopPropagation();
                    const ek = kk.code;
                    wk.e.includes(ek) ? (pk(null), Rk(ek)) : (pk("controls:keyIsReserved"), Rk(null)), kk.preventDefault(), kk.stopPropagation()
                  },
                  onMouseDown: kk => {
                    const ek = "Mouse" + (kk.button + 1);
                    document.activeElement && document.activeElement.id === rk() ? wk.e.includes(ek) ? (pk(null), Rk(ek)) : (pk("controls:keyIsReserved"), Rk(null)) : Ak("controls:enterNewBinding"), kk.stopPropagation()
                  },
                  onBlur: () => {
                    Ak("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Uk.jsx)(Yk.d, {
                onPointerDown: kk => {
                  kk.preventDefault()
                },
                onClick: () => {
                  (0, Tk.d)(ek, yk), Ck(), bk()
                },
                className: "ControlBindingAddButton",
                disabled: null === yk,
                children: uk("general:add")
              }), (0, Uk.jsx)("div", {
                className: "ControlBindingAddCancel",
                "data-click-sound": "on",
                onClick: () => {
                  bk()
                },
                children: "\xd7"
              })]
            }), lk && (0, Uk.jsx)("div", {
              className: "ControlBindingError",
              children: uk(lk)
            })]
          })]
        }), Zk && (0, Uk.jsx)("div", {
          className: "ControlRowWarning",
          children: Zk
        })]
      })
    }
  },
  13854: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk
    });
    var Xk = Ck(62),
      Sk = Ck(1917),
      Tk = Ck(1402);
    const wk = (0, Xk.forwardRef)((function(kk, ek) {
      let {
        icon: Ck,
        title: Xk,
        sub: wk,
        expanded: ik,
        onClick: Gk
      } = kk;
      return (0, Tk.jsxs)("button", {
        ref: ek,
        type: "button",
        className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
        "aria-expanded": ik,
        onClick: Gk,
        children: [(0, Tk.jsx)(Sk.c, {
          name: Ck,
          className: "FeaturedSettingsEntryIcon"
        }), (0, Tk.jsxs)("span", {
          className: "FeaturedSettingsEntryText",
          children: [(0, Tk.jsx)("span", {
            className: "FeaturedSettingsEntryTitle",
            children: Xk
          }), (0, Tk.jsx)("span", {
            className: "FeaturedSettingsEntrySub",
            children: wk
          })]
        }), (0, Tk.jsx)("span", {
          className: "FeaturedSettingsEntryChevron",
          children: "\u25be"
        })]
      })
    }))
  },
  13863: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1402);

    function wk(kk) {
      let {
        label: ek,
        value: Ck,
        swatches: Xk,
        customLabel: wk,
        onChange: ik
      } = kk;
      const Gk = !Xk.some((kk => kk.colour === Ck));
      return (0, Tk.jsxs)("div", {
        className: "SettingBox SettingsColourRow",
        children: [(0, Tk.jsx)("div", {
          className: "SliderText",
          children: ek
        }), (0, Tk.jsxs)("div", {
          className: "SettingsSwatches",
          role: "radiogroup",
          "aria-label": ek,
          children: [Xk.map((kk => (0, Tk.jsx)("button", {
            type: "button",
            role: "radio",
            "aria-checked": kk.colour === Ck,
            "aria-label": kk.label,
            "data-pad-focusable": !0,
            className: Sk()("SettingsSwatch", {
              Selected: kk.colour === Ck
            }),
            style: {
              background: kk.colour
            },
            onClick: () => {
              ik(kk.colour)
            }
          }, kk.colour))), (0, Tk.jsx)("label", {
            className: Sk()("SettingsSwatch SettingsSwatchCustom", {
              Selected: Gk
            }),
            style: Gk ? {
              background: Ck
            } : void 0,
            title: wk,
            "data-pad-focusable": !0,
            children: (0, Tk.jsx)("input", {
              type: "color",
              "aria-label": wk,
              value: Ck,
              onChange: kk => {
                ik(kk.target.value)
              }
            })
          })]
        })]
      })
    }
  },
  11241: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => xk,
      g: () => lk,
      j: () => ck,
      k: () => Rk
    });
    var Xk = Ck(62),
      Sk = Ck(11247),
      Tk = Ck(7495),
      wk = Ck(1884),
      ik = Ck(5670),
      Gk = Ck(1363),
      Vk = Ck.n(Gk),
      Yk = Ck(21),
      dk = Ck(2251),
      uk = Ck(1874),
      Kk = Ck(2501),
      Qk = Ck(11233),
      Jk = Ck(11266),
      Pk = Ck(1402);

    function xk(kk) {
      let {
        label: ek,
        onClick: Ck,
        checked: Xk,
        circleInfoText: Sk,
        className: ik,
        disabled: Gk,
        note: Yk
      } = kk;
      return (0, Pk.jsxs)("div", {
        "aria-disabled": Gk || void 0,
        "data-pad-focusable": !0,
        className: Vk()("SettingBox CheckboxContainer", {
          [ik]: ik,
          SettingBoxDisabled: Gk
        }),
        onClick: () => {
          Gk || Ck(!Xk)
        },
        children: [(0, Pk.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Pk.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Pk.jsx)(Tk.b, {
              className: "SettingsCheckbox",
              checked: Xk,
              disabled: Gk,
              onChange: () => {}
            })
          }), (0, Pk.jsxs)("div", {
            className: "CheckboxText",
            children: [ek, Sk && (0, Pk.jsx)("span", {
              onClick: kk => kk.stopPropagation(),
              children: (0, Pk.jsx)(wk.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Sk
              })
            })]
          })]
        }), Yk && (0, Pk.jsx)("div", {
          className: "SettingNote",
          children: Yk
        })]
      })
    }

    function ck(kk) {
      let {
        name: ek,
        onChange: Ck,
        min: Sk,
        max: Tk,
        step: ik,
        initValue: Gk,
        circleInfoText: Yk,
        format: dk,
        formatLabel: uk = dk,
        className: Kk,
        padStep: Qk,
        disabled: Jk = !1,
        selectableMax: xk,
        cappedNote: ck,
        cappedNoteOnPush: Ak = !1,
        note: yk,
        onChangeComplete: Rk,
        labelAction: lk
      } = kk;
      const [pk, nk] = (0, Xk.useState)(Gk), fk = (0, Xk.useRef)(Gk), [Zk, ak] = (0, Xk.useState)(!1);
      (0, Xk.useEffect)((() => {
        Gk !== fk.current && ak(!1), fk.current = Gk, nk(Gk)
      }), [Gk]), (0, Xk.useEffect)((() => {
        ak(!1)
      }), [xk]);
      const qk = void 0 !== xk && xk < Tk,
        bk = qk ? {
          "--slider-selectable": (xk - Sk) / (Tk - Sk)
        } : void 0,
        rk = qk && ck && (!Ak || Zk) ? ck : yk,
        Mk = (0, Pk.jsxs)("div", {
          className: "SliderText",
          children: [`${ek}: ${uk?uk(pk):pk}`, Yk && (0, Pk.jsx)(wk.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Yk
          })]
        });
      return (0, Pk.jsxs)("div", {
        className: Vk()("SettingBox SettingsSliderDiv", {
          [Kk]: Kk,
          SettingBoxDisabled: Jk,
          SliderCapped: qk
        }),
        style: bk,
        children: [void 0 === lk && Mk, void 0 !== lk && (0, Pk.jsxs)("div", {
          className: "SliderHeader",
          children: [Mk, lk]
        }), (0, Pk.jsx)("div", {
          className: "SliderDiv",
          children: (0, Pk.jsx)(Uk, {
            value: pk,
            min: Sk,
            max: Tk,
            step: ik,
            onChange: kk => {
              if (qk && kk > xk && ak(!0), qk && kk >= xk && pk === xk) return;
              const ek = qk ? Math.min(kk, xk) : kk;
              qk && ek < xk && ak(!1), fk.current = ek, nk(ek), Ck(ek)
            },
            onChangeComplete: Rk && (() => {
              Rk(fk.current)
            }),
            format: dk,
            padStep: Qk,
            disabled: Jk
          })
        }), rk && (0, Pk.jsx)("div", {
          className: "SettingNote",
          children: rk
        })]
      })
    }
    const Ak = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function yk(kk) {
      var ek;
      return (null !== (ek = String(kk).split(".")[1]) && void 0 !== ek ? ek : "").length
    }

    function Uk(kk) {
      let {
        value: ek,
        min: Ck,
        max: Tk,
        step: wk,
        onChange: ik,
        orientation: Gk,
        reverse: Vk,
        setIsChanging: Yk,
        tooltip: dk,
        labels: uk,
        handleLabel: Kk,
        format: xk,
        onChangeStart: ck,
        onChangeComplete: Uk,
        padStep: Rk,
        disabled: lk = !1
      } = kk;
      const pk = (0, Xk.useRef)(null),
        nk = (0, Xk.useRef)(null);
      (0, Xk.useLayoutEffect)((() => {
        var kk, ek, Ck;
        const Xk = null !== (kk = null === (ek = pk.current) || void 0 === ek ? void 0 : ek.querySelector(".rangeslider")) && void 0 !== kk ? kk : null;
        null === Xk || void 0 === Xk || Xk.setAttribute("data-pad-slider", ""), null === Xk || void 0 === Xk || Xk.setAttribute("data-pad-focusable", ""), null === Xk || void 0 === Xk || null === (Ck = Xk.querySelector(".rangeslider__handle")) || void 0 === Ck || Ck.setAttribute("data-pad-slider-handle", ""), nk.current = Xk
      }), []), (0, Xk.useLayoutEffect)((() => {
        var kk, ek;
        lk ? null === (kk = nk.current) || void 0 === kk || kk.setAttribute("aria-disabled", "true") : null === (ek = nk.current) || void 0 === ek || ek.removeAttribute("aria-disabled")
      }), [lk]);
      const fk = Math.max(yk(wk), yk(Ck)),
        Zk = kk => {
          if (kk >= Tk) return Tk;
          if (kk <= Ck) return Ck;
          const ek = Number((Math.round((kk - Ck) / wk) * wk + Ck).toFixed(fk));
          return Math.min(Tk, Math.max(Ck, ek))
        },
        ak = (0, Xk.useRef)(Uk);
      ak.current = Uk, (0, Xk.useEffect)((() => {
        const kk = pk.current;
        if (!kk) return;
        const ek = kk => {
          var ek;
          Ak.has(kk.key) && (null === (ek = ak.current) || void 0 === ek || ek.call(ak))
        };
        return kk.addEventListener("keyup", ek), () => {
          kk.removeEventListener("keyup", ek)
        }
      }), []);
      const qk = (0, Xk.useRef)(null),
        bk = (0, Xk.useRef)((() => {}));
      bk.current = () => {
        null === Yk || void 0 === Yk || Yk(!1), null === Uk || void 0 === Uk || Uk()
      }, (0, Xk.useLayoutEffect)((() => {
        const kk = qk.current,
          ek = pk.current;
        let Ck = !1;
        const Xk = () => {
            kk.state.active && kk.handleEnd()
          },
          Sk = kk => {
            Ck = Array.from(kk.touches).some((kk => kk.target instanceof Node && ek.contains(kk.target))), "touchcancel" !== kk.type || Ck || Xk()
          },
          Tk = () => {
            Ck || document.hasFocus() || Xk()
          },
          wk = kk => {
            Ck || kk.buttons !== 1 << [0, 2, 1][kk.button] || Xk()
          };
        return ek.addEventListener("touchstart", Sk, !0), ek.addEventListener("touchend", Sk, !0), ek.addEventListener("touchcancel", Sk, !0), window.addEventListener("blur", Tk), document.addEventListener("mousedown", wk, !0), () => {
          ek.removeEventListener("touchstart", Sk, !0), ek.removeEventListener("touchend", Sk, !0), ek.removeEventListener("touchcancel", Sk, !0), window.removeEventListener("blur", Tk), document.removeEventListener("mousedown", wk, !0), document.removeEventListener("mousemove", kk.handleDrag), document.removeEventListener("mouseup", kk.handleEnd), kk.state.active && bk.current()
        }
      }), []);
      const rk = (0, Xk.useRef)(!1);
      return (0, Qk.f)(nk, {
        adjust: kk => {
          if (lk) return;
          const Xk = null !== Rk && void 0 !== Rk ? Rk : Math.max(wk, Math.round((Tk - Ck) / 20 / wk) * wk),
            Sk = Zk(ek + kk * Xk * (Vk ? -1 : 1));
          Sk !== ek && (null === ck || void 0 === ck || ck(), ik(Sk), null === Uk || void 0 === Uk || Uk())
        },
        setFraction: kk => {
          if (lk) return;
          const Xk = Zk(Ck + (Vk ? 1 - kk : kk) * (Tk - Ck));
          Xk !== ek && (rk.current || (rk.current = !0, null === ck || void 0 === ck || ck()), ik(Xk))
        },
        endDrag: () => {
          rk.current && (rk.current = !1, null === Uk || void 0 === Uk || Uk())
        }
      }), (0, Pk.jsx)("div", {
        ref: pk,
        style: {
          display: "contents"
        },
        ...Jk.b,
        children: (0, Pk.jsx)(Sk.d, {
          ref: qk,
          value: ek,
          min: Ck,
          max: Tk,
          step: wk,
          onChange: (kk, ek) => {
            if ("keydown" !== ek.type) {
              if ("mousemove" === ek.type && 0 === ek.buttons) return void qk.current.handleEnd();
              if (qk.current.state.limit <= 0) return
            }
            ik(Zk(kk))
          },
          orientation: Gk,
          reverse: Vk,
          tooltip: dk,
          labels: uk,
          handleLabel: Kk,
          format: xk,
          onChangeStart: () => {
            null === ck || void 0 === ck || ck(), null === Yk || void 0 === Yk || Yk(!0)
          },
          onChangeComplete: () => {
            bk.current()
          }
        })
      })
    }
    async function Rk() {
      const kk = uk.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: "",
        unlockPointerKey: "reloadToApplyPopup",
        padStartsOn: "inGame" !== Yk.b.get("gameState") || (0, dk.t)() ? "confirm" : "cancel"
      });
      !0 === await kk.getResult() && (0, Kk.reloadBloxd)()
    }

    function lk(kk) {
      let {
        label: ek,
        options: Ck,
        value: Xk,
        onChange: Sk,
        circleInfoText: Tk,
        note: Gk
      } = kk;
      return (0, Pk.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Pk.jsxs)("div", {
          className: "SliderText",
          children: [ek, Tk && (0, Pk.jsx)(wk.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Tk
          })]
        }), (0, Pk.jsx)(ik.e, {
          ariaLabel: ek,
          options: Ck,
          value: Xk,
          onChange: Sk
        }), Gk && (0, Pk.jsx)("div", {
          className: "SettingNote",
          children: Gk
        })]
      })
    }
  },
  13562: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => xk,
      d: () => Pk,
      g: () => Yk,
      i: () => ck,
      j: () => Ak,
      l: () => uk
    });
    var Xk = Ck(2372),
      Sk = Ck(7623);
    const Tk = kk => kk >= 56320 && kk <= 57343,
      wk = kk => kk >= 55296 && kk <= 56319,
      ik = (kk, ek) => ek >= 2 && Tk(kk.charCodeAt(ek - 1)) && wk(kk.charCodeAt(ek - 2)) ? ek - 2 : Math.max(0, ek - 1),
      Gk = (kk, ek) => {
        let Ck;
        var Xk, Sk;
        return Ck = kk.start !== kk.end ? ek < 0 ? kk.start : kk.end : ek < 0 ? ik(kk.value, kk.start) : (Xk = kk.value, (Sk = kk.start) + 1 < Xk.length && wk(Xk.charCodeAt(Sk)) && Tk(Xk.charCodeAt(Sk + 1)) ? Sk + 2 : Math.min(Xk.length, Sk + 1)), {
          value: kk.value,
          start: Ck,
          end: Ck
        }
      },
      Vk = ["text", "search", "url", "email", "tel", "password", "number"],
      Yk = kk => !(!(0, Sk.f)(kk) || kk.isContentEditable || kk.hasAttribute("data-pad-no-osk")) && (kk instanceof HTMLTextAreaElement || kk instanceof HTMLInputElement && Vk.includes(kk.type)),
      dk = kk => null !== kk.selectionStart,
      uk = kk => {
        var ek, Ck;
        const {
          value: Xk
        } = kk;
        return {
          value: Xk,
          start: null !== (ek = kk.selectionStart) && void 0 !== ek ? ek : Xk.length,
          end: null !== (Ck = kk.selectionEnd) && void 0 !== Ck ? Ck : Xk.length
        }
      },
      Kk = (kk, ek, Ck) => {
        if (kk.readOnly) return;
        const Sk = kk instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(Sk, "value").set.call(kk, ek.value), dk(kk) && kk.setSelectionRange(ek.start, ek.end), (0, Xk.e)(kk, new InputEvent("input", {
          bubbles: !0,
          inputType: Ck
        }))
      };
    let Qk = !1;
    const Jk = (kk, ek) => !!document.execCommand(kk, !1, ek) || (Qk || (Qk = !0, console.warn(`execCommand("${kk}") failed; the on-screen keyboard is setting the value directly`)), !1),
      Pk = (kk, ek) => {
        Jk("insertText", ek) || Kk(kk, function(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
          const Xk = kk.value.slice(0, kk.start),
            Sk = kk.value.slice(kk.end);
          let Tk = Ck < 0 ? ek.length : Math.max(0, Ck - Xk.length - Sk.length);
          Tk > 0 && Tk < ek.length && wk(ek.charCodeAt(Tk - 1)) && Tk--;
          const ik = ek.slice(0, Tk),
            Gk = Xk.length + ik.length;
          return {
            value: Xk + ik + Sk,
            start: Gk,
            end: Gk
          }
        }(uk(kk), ek, kk.maxLength), "insertText")
      },
      xk = kk => {
        Jk("delete") || Kk(kk, (kk => {
          const ek = kk.start === kk.end ? ik(kk.value, kk.start) : kk.start;
          return {
            value: kk.value.slice(0, ek) + kk.value.slice(kk.end),
            start: ek,
            end: ek
          }
        })(uk(kk)), "deleteContentBackward")
      },
      ck = (kk, ek) => {
        if (!dk(kk)) return;
        const Ck = Gk(uk(kk), ek);
        kk.setSelectionRange(Ck.start, Ck.end)
      },
      Ak = kk => {
        dk(kk) && 0 === kk.selectionStart && 0 === kk.selectionEnd && kk.setSelectionRange(kk.value.length, kk.value.length)
      }
  },
  13805: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk,
      d: () => Tk,
      f: () => wk,
      i: () => Sk,
      j: () => ik
    });
    var Xk = Ck(2794);
    const Sk = "controllerPadShopOpen",
      Tk = kk => Xk.r.includes(kk),
      wk = kk => Object.values(kk).some((kk => !1 !== kk.canBuy && !kk.isRewardedAd)),
      ik = (kk, ek, Ck) => {
        var Xk, Sk, wk, ik;
        const Gk = kk.filter((kk => !Tk(kk))),
          Vk = null !== ek && kk.includes(ek) ? ek : null;
        return null !== Vk && !Tk(Vk) && Ck(Vk) ? Vk : null !== (Xk = null !== (Sk = null !== (wk = null !== (ik = Gk.find(Ck)) && void 0 !== ik ? ik : Gk[0]) && void 0 !== wk ? wk : Vk) && void 0 !== Sk ? Sk : kk[0]) && void 0 !== Xk ? Xk : null
      },
      Gk = kk => kk.userInput || kk.isRewardedAd || "boolean" === typeof kk.isSelected ? null : JSON.stringify([kk.image, kk.cost, kk.currency, kk.amount, kk.customTitle, kk.buyButtonText, kk.description, kk.canBuy])
  },
  13828: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk,
      d: () => Yk
    });
    var Xk = Ck(62),
      Sk = Ck(1994),
      Tk = Ck(2754),
      wk = Ck(1954),
      ik = Ck(1979),
      Gk = Ck(1402);
    const Vk = () => {
        const kk = (0, wk.r)();
        if ((0, Xk.useEffect)((() => {
            (0, wk.j)()
          }), []), !kk) return null;
        const {
          ControllerCategory: ek
        } = kk;
        return (0, Gk.jsx)(ik.b, {
          children: (0, Gk.jsx)(ek, {})
        })
      },
      Yk = () => {
        var kk;
        const ek = (0, wk.r)(),
          [, Ck] = (0, Xk.useReducer)((kk => kk + 1), 0);
        return (0, Sk.h)(Tk.c, Ck), null !== (kk = null === ek || void 0 === ek ? void 0 : ek.hasActivePad()) && void 0 !== kk && kk
      }
  },
  13551: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => Zk,
      H: () => lk,
      L: () => pk,
      P: () => xk,
      T: () => Vk,
      X: () => dk,
      d: () => ck,
      f: () => fk,
      g: () => Rk,
      k: () => Uk,
      l: () => Jk,
      o: () => Pk,
      r: () => Kk,
      u: () => Qk,
      w: () => nk,
      z: () => Yk
    });
    var Xk = Ck(26),
      Sk = Ck(2372),
      Tk = Ck(13559),
      wk = Ck(13562),
      ik = Ck(3346),
      Gk = Ck(2388);
    const Vk = kk => (0, wk.g)(kk),
      Yk = kk => {
        const ek = kk.getBoundingClientRect();
        return {
          x: ek.left + ek.width / 2,
          y: ek.top + ek.height / 2
        }
      },
      dk = (kk, ek, Ck) => ({
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        view: window,
        clientX: kk.x,
        clientY: kk.y,
        screenX: kk.x,
        screenY: kk.y,
        button: ek,
        buttons: Ck,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: !0
      }),
      uk = (kk, ek) => {
        (0, Sk.e)(kk, ek)
      },
      Kk = function(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Xk = 0 === Ck ? 1 : 2;
        uk(kk, new PointerEvent("pointerdown", dk(ek, Ck, Xk))), uk(kk, new MouseEvent("mousedown", dk(ek, Ck, Xk)))
      },
      Qk = function(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        uk(kk, new PointerEvent("pointerup", dk(ek, Ck, 0))), uk(kk, new MouseEvent("mouseup", dk(ek, Ck, 0)))
      },
      Jk = function(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        Kk(kk, ek, Ck), Qk(kk, ek, Ck), uk(kk, 0 === Ck ? new MouseEvent("click", dk(ek, 0, 0)) : new MouseEvent("contextmenu", dk(ek, 2, 0)))
      },
      Pk = function(kk, ek, Ck) {
        let {
          leaveBelow: Xk = null,
          enterBelow: Sk = null
        } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        if (kk !== ek) {
          if (null !== kk && void 0 !== kk && kk.isConnected) {
            const Sk = {
              ...dk(Ck, 0, 0),
              relatedTarget: ek
            };
            uk(kk, new PointerEvent("pointerout", Sk)), uk(kk, new MouseEvent("mouseout", Sk));
            const Tk = kk => !!ek && kk.contains(ek) || !!Xk && kk.contains(Xk);
            for (let ek = kk; ek && !Tk(ek); ek = ek.parentElement) uk(ek, new PointerEvent("pointerleave", {
              ...Sk,
              bubbles: !1
            })), uk(ek, new MouseEvent("mouseleave", {
              ...Sk,
              bubbles: !1
            }))
          }
          if (ek) {
            const Xk = {
              ...dk(Ck, 0, 0),
              relatedTarget: kk
            };
            uk(ek, new PointerEvent("pointerover", Xk)), uk(ek, new MouseEvent("mouseover", Xk));
            const Tk = [],
              wk = ek => !(null === kk || void 0 === kk || !kk.isConnected) && ek.contains(kk) || !!Sk && ek.contains(Sk);
            for (let kk = ek; kk && !wk(kk); kk = kk.parentElement) Tk.push(kk);
            for (const kk of Tk.reverse()) uk(kk, new PointerEvent("pointerenter", {
              ...Xk,
              bubbles: !1
            })), uk(kk, new MouseEvent("mouseenter", {
              ...Xk,
              bubbles: !1
            }));
            uk(ek, new PointerEvent("pointermove", dk(Ck, 0, 0))), uk(ek, new MouseEvent("mousemove", dk(Ck, 0, 0)))
          }
        } else ek && (uk(ek, new PointerEvent("pointermove", dk(Ck, 0, 0))), uk(ek, new MouseEvent("mousemove", dk(Ck, 0, 0))))
      },
      xk = kk => {
        Xk.k.Xd(Tk.c, kk)
      },
      ck = kk => {
        if (Vk(kk)) return void xk(kk);
        const ek = kk.hasAttribute("data-pad-focusable") ? kk.querySelector("a[href]") : null,
          Ck = null !== ek && void 0 !== ek ? ek : kk;
        Jk(Ck, Yk(Ck))
      },
      Ak = ".Dropdown-root.is-open",
      yk = kk => {
        const ek = kk.querySelector(".Dropdown-control");
        return (0, Gk.g)((() => {
          ck(ek)
        })), ek
      },
      Uk = kk => {
        var ek;
        const Ck = null !== (ek = kk.closest(Ak)) && void 0 !== ek ? ek : kk.querySelector(Ak);
        return Ck ? yk(Ck) : null
      },
      Rk = kk => {
        for (const ek of document.querySelectorAll(Ak)) ek.contains(kk) || yk(ek)
      },
      lk = kk => null !== kk.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
      pk = kk => {
        const ek = kk ? document.elementFromPoint(kk.x, kk.y) : null;
        return !(null === ek || void 0 === ek || !ek.closest("[data-pad-repeat]"))
      },
      nk = kk => {
        var ek;
        return null !== (ek = [...kk.querySelectorAll("[data-pad-back]")].find(ik.r)) && void 0 !== ek ? ek : null
      },
      fk = kk => {
        const ek = nk(kk);
        return !!ek && (ck(ek), !0)
      },
      Zk = kk => {
        var ek, Ck, Xk, Sk;
        return null !== (ek = null !== (Ck = null !== (Xk = kk.getAttribute("data-pad-key")) && void 0 !== Xk ? Xk : kk.getAttribute("href")) && void 0 !== Ck ? Ck : null === (Sk = kk.querySelector("a[href]")) || void 0 === Sk ? void 0 : Sk.getAttribute("href")) && void 0 !== ek ? ek : null
      }
  },
  11233: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      f: () => wk
    });
    var Xk = Ck(62);
    const Sk = new WeakMap,
      Tk = kk => {
        var ek;
        const Ck = kk.closest("[data-pad-slider]");
        return Ck && null !== (ek = Sk.get(Ck)) && void 0 !== ek ? ek : null
      },
      wk = (kk, ek) => {
        const Ck = (0, Xk.useRef)(ek);
        Ck.current = ek, (0, Xk.useEffect)((() => {
          if (kk.current) return ((kk, ek) => (Sk.set(kk, ek), () => {
            Sk.get(kk) === ek && Sk.delete(kk)
          }))(kk.current, {
            adjust: kk => {
              Ck.current.adjust(kk)
            },
            setFraction: kk => {
              Ck.current.setFraction(kk)
            },
            endDrag: () => {
              Ck.current.endDrag()
            }
          })
        }), [kk])
      }
  },
  13770: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      f: () => Sk
    });
    let Xk = null;

    function Sk() {
      Xk = performance.now()
    }

    function Tk() {
      return Xk
    }
  },
  13844: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      f: () => wk,
      j: () => ik,
      m: () => Gk
    });
    var Xk = Ck(26);
    const Sk = "touchSprintChanged";
    let Tk = !0;

    function wk() {
      return Tk
    }

    function ik(kk) {
      kk !== Tk && (Tk = kk, Xk.k.Xd(Sk, kk))
    }

    function Gk(kk, ek) {
      return null !== kk && null !== ek && kk > ek
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);