export const id = 111;
export const ids = [111];
export const modules = {
  43547: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      startWasmPadGameplay: () => Ce
    });
    Pe(43551);
    var Be = Pe(43560),
      fe = Pe(43573),
      Ee = Pe(2293),
      Ne = Pe(43585),
      Qe = Pe(5949),
      Fe = Pe(5934),
      ge = Pe(43587),
      Ue = Pe(38712),
      Ke = Pe(5959),
      ke = Pe(43636),
      ie = Pe(3506),
      de = Pe(10302),
      me = Pe(43569),
      Oe = Pe(10273),
      Re = Pe(41683);
    const ue = ee => {
        const Me = Ke.e.indexOf(ee);
        if (Me < 0) throw new Error(`No core action "${ee}"`);
        return Me
      },
      Ze = ue("primary-fire"),
      Se = ue("alt-fire"),
      re = ue("mid-fire"),
      Ie = ue("jump"),
      De = ue("ReloadGun"),
      be = ue("SwapCameraZoom"),
      ve = ue("Zoom"),
      ne = ue("TouchAction1"),
      Ae = {
        SpecialAction1: ue("SpecialAction1"),
        SpecialAction2: ue("SpecialAction2")
      },
      ae = (ee, Me) => {
        (0, ie.u)(Qe.G.PadAction, ee, 0, 0, (0, ie.q)(Me, performance.now()))
      },
      oe = ee => {
        ae(ee, Ne.rd.Down)
      },
      we = ee => {
        ae(ee, 0)
      },
      Je = ee => {
        oe(ee), we(ee)
      },
      Xe = () => {
        const ee = (0, Ue.e)();
        return null !== ee && void 0 !== ee && ee.isCoreRunning ? ee : null
      },
      le = ee => Ne.y.playerFlags(ee.api.apiView, 0),
      Ge = ee => null !== ee && Ne.y.targetBlockId(ee.api.apiView, 0) !== Ne.Vc,
      Ve = () => {
        const ee = (0, de.d)(),
          Me = new me.d;
        let Pe = !1;
        const Be = (ee, Me) => {
            (0, ie.u)(Qe.G.PadLook, Ne.Bd.Rate, ee, Me, 0)
          },
          fe = () => {
            Pe = !1, Me.reset(), Be(0, 0)
          };
        return {
          update: (fe, Ee, Fe) => {
            Pe || (ee.discardPending(), Pe = !0);
            const ge = (0, me.o)(Me, fe, Ee, Fe, performance.now());
            Be(ge.yawRadPerSec, ge.pitchRadPerSec);
            const Ue = ee.drainLookDelta();
            0 === Ue.fC && 0 === Ue.gC || (0, ie.u)(Qe.G.PadLook, Ne.Bd.Gyro, Ue.fC, Ue.gC, 0)
          },
          release: fe,
          uninstall: fe
        }
      },
      ye = () => {
        const ee = Xe();
        return null !== ee && 0 !== (le(ee) & Ne.Gd.PadSneakToggled)
      },
      Le = () => {
        const ee = (ee => {
          const Me = ee => function() {
            return (0, ke.d)(), ee(...arguments)
          };
          return {
            primaryFireDown: Me((ee => (ae(Ze, Ne.rd.Down | (ee ? Ne.rd.Repeat : 0)), 0))),
            primaryFireUp: Me((() => {
              we(Ze)
            })),
            altFireDown: Me((() => (oe(Se), 0))),
            altFireUp: Me((() => {
              we(Se)
            })),
            jumpDown: Me((() => {
              Je(Ie)
            })),
            specialActionDown: Me((ee => {
              oe(Ae[ee])
            })),
            specialActionUp: Me((ee => {
              we(Ae[ee])
            })),
            reloadGun: Me((() => {
              Je(De)
            })),
            dropItem: Me((ee => {
              ae(Ne.vd.Drop, Ne.rd.Down | (ee ? Ne.rd.Stack : 0))
            })),
            swapCameraZoom: Me((() => {
              Je(be)
            })),
            zoom: Me((ee => {
              ee ? oe(ve) : we(ve)
            })),
            pickBlock: Me((() => (Je(re), Ge(ee()))))
          }
        })(Xe);
        let Me = !1,
          Pe = null;
        const Be = () => {
          var ee;
          null === (ee = Pe) || void 0 === ee || ee(), Pe = null
        };
        return {
          bodies: () => ee,
          look: Ve(),
          move: (ee, Pe) => {
            var fe;
            Be();
            const {
              bits: Ee,
              flips: Qe
            } = (ee => {
              if (null === ee) return {
                bits: Ne.yd.Peek,
                flips: 0
              };
              const Me = ee.sneakHeld ? Ne.yd.SneakHeld : 0;
              return "hold" === ee.mode ? {
                bits: Me | Ne.yd.SneakHoldMode,
                flips: ee.sneakTogglePressed ? 1 : 0
              } : {
                bits: Me,
                flips: ee.sneakPressed || ee.sneakTogglePressed ? 1 : 0
              }
            })(Pe);
            null !== (fe = Xe()) && void 0 !== fe && fe.padMove(ee.x, ee.y, ee.magnitude, ee.headingOffset, (ee => Ne.yd.Active | (ee.jumpHeld ? Ne.yd.JumpHeld : 0) | (ee.jumpPressed ? Ne.yd.JumpPressed : 0) | (ee.running ? Ne.yd.Running : 0) | (ee.sprintHeld ? Ne.yd.SprintHeld : 0))(ee) | Ee, Qe) && (Me = !0), (0, Oe.i)(ye())
          },
          stopMoving: () => {
            var ee;
            Me && (Me = !(null !== (ee = Xe()) && void 0 !== ee && ee.padMove(0, 0, 0, 0, 0, 0)), Be(), Pe = (0, Fe.r)((() => {
              Be(), (0, Oe.i)(ye())
            })))
          },
          uninstall: Be,
          deviceChanged: ee => {
            var Pe;
            "touch" === ee ? ((0, Oe.i)(!1), null !== (Pe = Xe()) && void 0 !== Pe && Pe.padMove(0, 0, 0, 0, Ne.yd.EndToggle, 0) && (Me = !1)) : "gamepad" === ee && (0, Oe.i)(ye())
          },
          hasPlayer: () => null !== Xe(),
          isPlayerDead: () => {
            var ee;
            return !1 === (null === (ee = Xe()) || void 0 === ee ? void 0 : ee.localPlayerAlive())
          },
          isReplayMode: () => {
            const ee = Xe();
            return null !== ee && 0 !== (le(ee) & Ne.Gd.Replay)
          },
          isFreeCameraOn: () => {
            const ee = Xe();
            return null !== ee && 0 !== (le(ee) & Ne.Gd.FreeCam)
          },
          targetsBlock: () => Ge(Xe()),
          selectedSlotEmpty: () => {
            var ee;
            return !(null !== (ee = Xe()) && void 0 !== ee && ee.items.Gg())
          },
          pickBlockAllowed: () => !!Ee.e.get("creative") && !!Ee.e.get("canPickBlocks"),
          zoomAllowed: () => !!Ee.e.get("canUseZoomKey"),
          scrollHotbar: ee => {
            ae(Ne.vd.Hotbar, Ne.rd.Down | (ee > 0 ? Ne.rd.Next : 0))
          },
          hasFullInventory: ge.l,
          hasLobbyTab: () => (0, Re.e)({
            lobbyLeaderboardInfo: Ee.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Ee.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ee, Me, Pe, Be;
            const fe = Xe();
            return {
              holdingGun: !1 !== (null === fe || void 0 === fe ? void 0 : fe.localPlayerAlive()) && "Gun" === (null === fe || void 0 === fe || null === (ee = fe.items.Gg()) || void 0 === ee || null === (Me = ee.typeObj) || void 0 === Me ? void 0 : Me.type),
              customButtons: null !== (Pe = Ee.e.get("customButtons")) && void 0 !== Pe ? Pe : null,
              touchscreenActionButton: null !== (Be = Ee.e.get("touchscreenActionButton")) && void 0 !== Be ? Be : null
            }
          },
          pressTouchButton: ee => {
            ee ? oe(ne) : we(ne)
          }
        }
      },
      Ce = () => {
        const ee = (0, fe.c)(Le()),
          Me = (0, Be.e)(),
          Pe = null;
        return () => {
          ee(), Me(), null === Pe || void 0 === Pe || Pe()
        }
      }
  },
  5934: (ee, Me, Pe) => {
    Pe.d(Me, {
      C: () => ue,
      D: () => Ne,
      G: () => Qe,
      K: () => ve,
      b: () => be,
      c: () => Se,
      f: () => we,
      h: () => oe,
      k: () => Re,
      l: () => Ie,
      m: () => Ze,
      o: () => re,
      r: () => ne,
      u: () => Ae,
      y: () => ae
    });
    var Be = Pe(5936);
    const fe = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ee = fe;

    function Ne(ee) {
      Ee = null !== ee && void 0 !== ee ? ee : fe
    }

    function Qe() {
      return Ee
    }
    const Fe = new Set,
      ge = new Set;
    let Ue = -1;
    const Ke = new Set,
      ke = new Set;
    let ie = 0,
      de = 0;
    const me = new Set,
      Oe = new Set;

    function Re(ee) {
      return Fe.add(ee), () => {
        Fe.delete(ee)
      }
    }

    function ue(ee, Me) {
      for (const Be of Fe) try {
        Be(ee)
      } catch (Pe) {
        Me(Pe)
      }
    }

    function Ze(ee) {
      return ge.add(ee), () => {
        ge.delete(ee)
      }
    }

    function Se(ee, Me) {
      const Pe = Ue < 0 ? 0 : ee - Ue;
      Ue = ee;
      for (const fe of ge) try {
        fe(Pe)
      } catch (Be) {
        Me(Be)
      }
    }

    function re(ee) {
      return Ke.add(ee), () => {
        Ke.delete(ee)
      }
    }

    function Ie(ee) {
      return ke.add(ee), () => {
        ke.delete(ee)
      }
    }
    let De = 0;

    function be(ee) {
      De += ee
    }

    function ve() {
      const ee = De;
      return De = 0, ee
    }

    function ne(ee) {
      return me.add(ee), () => {
        me.delete(ee)
      }
    }

    function Ae(ee) {
      return Oe.add(ee), () => {
        Oe.delete(ee)
      }
    }

    function ae() {
      ie = 0, de = 0, Ue = -1
    }

    function oe(ee, Me) {
      if ("paced" === ee) return de += Me, null;
      if ("drawn" !== ee && "skipped" !== ee) return null;
      const Pe = Me + de;
      return de = 0, Pe
    }

    function we(ee, Me, Pe, fe) {
      const Ee = (0, Be.d)(Me),
        Ne = ee > 0 ? performance.now() : 0;
      for (let Be = 0; Be < ee; Be++)
        for (const ee of me) try {
          ee()
        } catch (Qe) {
          fe(Qe)
        }
      if (ee > 0 && be(performance.now() - Ne), null !== Pe) {
        for (const ee of Ke) try {
          ee(Pe)
        } catch (Qe) {
          fe(Qe)
        }
        ie += Pe
      }
      if ("drawn" === Me) {
        const ee = ie;
        ie = 0;
        for (const Me of ke) try {
          Me(ee)
        } catch (Qe) {
          fe(Qe)
        }
      }
      for (const Be of Oe) try {
        Be(ee, Ee)
      } catch (Qe) {
        fe(Qe)
      }
    }
  },
  5959: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Ee,
      j: () => Ne,
      n: () => Be,
      o: () => Qe
    });
    const Be = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      fe = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ee = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      Ne = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Qe = [16]
  },
  43636: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      g: () => Ee,
      k: () => fe
    });
    let Be = null;

    function fe(ee) {
      Be = ee
    }

    function Ee(ee) {
      Be === ee && (Be = null)
    }

    function Ne() {
      var ee;
      null === (ee = Be) || void 0 === ee || ee()
    }
  },
  5964: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      f: () => Ne,
      h: () => ge
    });
    var Be = Pe(3501),
      fe = Pe(3506);
    const Ee = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ne(ee) {
      return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !Ee.has(ee.type))
    }

    function Qe(ee) {
      let Me = null;
      const Pe = Pe => {
          const fe = Ne(Pe);
          fe !== Me && (Me = fe, ee(Be.g.UiCapture, Be.A.Keyboard, 0, 0, fe ? Be.A.Keyboard : 0))
        },
        fe = ee => {
          Pe(ee.target)
        },
        Ee = ee => {
          Pe(ee.relatedTarget)
        },
        Qe = () => {
          Pe(document.activeElement)
        },
        Fe = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", fe, Fe), document.addEventListener("focusout", Ee, Fe), document.addEventListener("keydown", Qe, Fe), Pe(document.activeElement), () => {
        document.removeEventListener("focusin", fe, Fe), document.removeEventListener("focusout", Ee, Fe), document.removeEventListener("keydown", Qe, Fe)
      }
    }
    const Fe = new Map;

    function ge(ee, Me) {
      var Pe;
      let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Fe.set(Be, (null !== (Pe = Fe.get(Be)) && void 0 !== Pe ? Pe : 0) & ~ee | Me & ee);
      let Ee = 0;
      for (const fe of Fe.values()) Ee |= fe;
      return (0, fe.B)(ee, Ee & ee)
    }
  },
  39405: (ee, Me, Pe) => {
    function Be(ee) {
      return ee.includes("Leaf Bed")
    }

    function fe(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !Be(ee)
    }

    function Ee(ee) {
      return ee.includes(" Strongbed")
    }

    function Ne(ee) {
      return Be(ee) || fe(ee) || Ee(ee)
    }
    Pe.d(Me, {
      e: () => Ne,
      g: () => Be,
      h: () => Ee,
      i: () => fe
    })
  },
  39400: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge
    });
    var Be = Pe(39405),
      fe = Pe(10699);
    const Ee = [],
      Ne = [],
      Qe = [],
      Fe = [];
    for (const Ue of Object.keys(fe.n))(0, Be.g)(Ue) ? Ee.push(Ue) : (0, Be.i)(Ue) && Ne.push(Ue), (0, Be.h)(Ue) && Qe.push(Ue), (Ue.includes(" Bed Head") || Ue.includes(" Strongbed Head")) && Fe.push(Ue);
    const ge = {
      leafBeds: Ee,
      woolBeds: Ne,
      strongBeds: Qe,
      beds: [...Ee, ...Ne, ...Qe],
      bedHeads: Fe,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7631: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      e: () => fe,
      h: () => Fe,
      j: () => Ee,
      n: () => ge,
      o: () => Be,
      r: () => Qe
    });
    let Be = function(ee) {
        return ee[ee.DEFAULT = 0] = "DEFAULT", ee[ee.BOAT = 1] = "BOAT", ee[ee.GLIDER = 2] = "GLIDER", ee[ee.BALLOON = 3] = "BALLOON", ee[ee.SLEEPING = 4] = "SLEEPING", ee[ee.RIDING_MOB = 5] = "RIDING_MOB", ee[ee.CAR = 6] = "CAR", ee[ee.HOVERCRAFT = 7] = "HOVERCRAFT", ee
      }({}),
      fe = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.OBSIDIAN = 1] = "OBSIDIAN", ee[ee.SPEED = 2] = "SPEED", ee
      }({}),
      Ee = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.IRON = 1] = "IRON", ee[ee.GOLD = 2] = "GOLD", ee[ee.DIAMOND = 3] = "DIAMOND", ee
      }({}),
      Ne = function(ee) {
        return ee[ee.YELLOW = 0] = "YELLOW", ee[ee.WHITE = 1] = "WHITE", ee[ee.RED = 2] = "RED", ee[ee.PURPLE = 3] = "PURPLE", ee[ee.PINK = 4] = "PINK", ee[ee.ORANGE = 5] = "ORANGE", ee[ee.MAGENTA = 6] = "MAGENTA", ee[ee.LIME = 7] = "LIME", ee[ee.LIGHT_GRAY = 8] = "LIGHT_GRAY", ee[ee.LIGHT_BLUE = 9] = "LIGHT_BLUE", ee[ee.GREEN = 10] = "GREEN", ee[ee.GRAY = 11] = "GRAY", ee[ee.CYAN = 12] = "CYAN", ee[ee.BROWN = 13] = "BROWN", ee[ee.BLUE = 14] = "BLUE", ee[ee.BLACK = 15] = "BLACK", ee
      }({}),
      Qe = function(ee) {
        return ee[ee.ROTATION_1 = 0] = "ROTATION_1", ee[ee.ROTATION_2 = 1] = "ROTATION_2", ee[ee.ROTATION_3 = 2] = "ROTATION_3", ee[ee.ROTATION_4 = 3] = "ROTATION_4", ee
      }({}),
      Fe = function(ee) {
        return ee[ee.KART = 0] = "KART", ee[ee.OFF_ROADER = 1] = "OFF_ROADER", ee[ee.CAR = 2] = "CAR", ee[ee.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ee[ee.ARMORED_CAR = 4] = "ARMORED_CAR", ee[ee.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ee[ee.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ee[ee.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ee
      }({});
    Be.DEFAULT, Be.BOAT, fe.SPEED, Be.GLIDER, Ee.DIAMOND, Be.BALLOON, Ne.BLACK, Be.SLEEPING, Qe.ROTATION_4, Be.RIDING_MOB, Be.CAR, Fe.MOONSTONE_MINING_DRILL, Be.HOVERCRAFT;
    let ge = function(ee) {
      return ee[ee.NORMAL = 0] = "NORMAL", ee[ee.GLIDING = 1] = "GLIDING", ee[ee.FLOATING = 2] = "FLOATING", ee
    }({})
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);