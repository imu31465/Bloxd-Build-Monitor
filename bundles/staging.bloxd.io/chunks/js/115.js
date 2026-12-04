export const id = 115;
export const ids = [115];
export const modules = {
  44e3: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      startWasmPadGameplay: () => HF
    });
    IF(44002);
    var KF = IF(44006),
      sF = IF(44022),
      AF = IF(2331),
      uF = IF(44027),
      iF = IF(6512),
      bF = IF(6495),
      oF = IF(44031),
      rF = IF(39086),
      GF = IF(6523),
      kF = IF(44096),
      QF = IF(3740),
      YF = IF(10844),
      zF = IF(44010),
      BF = IF(10826),
      JF = IF(42118);
    const SF = FF => {
        const cF = GF.e.indexOf(FF);
        if (cF < 0) throw new Error(`No core action "${FF}"`);
        return cF
      },
      VF = SF("primary-fire"),
      tF = SF("alt-fire"),
      RF = SF("mid-fire"),
      pF = SF("jump"),
      fF = SF("ReloadGun"),
      MF = SF("SwapCameraZoom"),
      eF = SF("Zoom"),
      DF = SF("TouchAction1"),
      LF = {
        SpecialAction1: SF("SpecialAction1"),
        SpecialAction2: SF("SpecialAction2")
      },
      CF = (FF, cF) => {
        (0, QF.x)(iF.P.PadAction, FF, 0, 0, (0, QF.v)(cF, performance.now()))
      },
      xF = FF => {
        CF(FF, uF.yd.Down)
      },
      aF = FF => {
        CF(FF, 0)
      },
      qF = FF => {
        xF(FF), aF(FF)
      },
      PF = () => {
        const FF = (0, rF.k)();
        return null !== FF && void 0 !== FF && FF.isCoreRunning ? FF : null
      },
      TF = FF => uF.C.playerFlags(FF.api.apiView, 0),
      dF = FF => null !== FF && uF.C.targetBlockId(FF.api.apiView, 0) !== uF.gd,
      XF = () => {
        const FF = (0, YF.b)(),
          cF = new zF.e;
        let IF = !1;
        const KF = (FF, cF) => {
            (0, QF.x)(iF.P.PadLook, uF.Cd.Rate, FF, cF, 0)
          },
          sF = () => {
            IF = !1, cF.reset(), KF(0, 0)
          };
        return {
          update: (sF, AF, bF) => {
            IF || (FF.discardPending(), IF = !0);
            const oF = (0, zF.o)(cF, sF, AF, bF, performance.now());
            KF(oF.yawRadPerSec, oF.pitchRadPerSec);
            const rF = FF.drainLookDelta();
            0 === rF.Jm && 0 === rF.Rm || (0, QF.x)(iF.P.PadLook, uF.Cd.Gyro, rF.Jm, rF.Rm, 0)
          },
          release: sF,
          uninstall: sF
        }
      },
      yF = () => {
        const FF = PF();
        return null !== FF && 0 !== (TF(FF) & uF.Jd.PadSneakToggled)
      },
      lF = () => {
        const FF = (FF => {
          const cF = FF => function() {
            return (0, kF.c)(), FF(...arguments)
          };
          return {
            primaryFireDown: cF((FF => (CF(VF, uF.yd.Down | (FF ? uF.yd.Repeat : 0)), 0))),
            primaryFireUp: cF((() => {
              aF(VF)
            })),
            altFireDown: cF((() => (xF(tF), 0))),
            altFireUp: cF((() => {
              aF(tF)
            })),
            jumpDown: cF((() => {
              qF(pF)
            })),
            specialActionDown: cF((FF => {
              xF(LF[FF])
            })),
            specialActionUp: cF((FF => {
              aF(LF[FF])
            })),
            reloadGun: cF((() => {
              qF(fF)
            })),
            dropItem: cF((FF => {
              CF(uF.Ad.Drop, uF.yd.Down | (FF ? uF.yd.Stack : 0))
            })),
            swapCameraZoom: cF((() => {
              qF(MF)
            })),
            zoom: cF((FF => {
              FF ? xF(eF) : aF(eF)
            })),
            pickBlock: cF((() => (qF(RF), dF(FF()))))
          }
        })(PF);
        let cF = !1,
          IF = null;
        const KF = () => {
          var FF;
          null === (FF = IF) || void 0 === FF || FF(), IF = null
        };
        return {
          bodies: () => FF,
          look: XF(),
          move: (FF, IF) => {
            var sF;
            KF();
            const {
              bits: AF,
              flips: iF
            } = (FF => {
              if (null === FF) return {
                bits: uF.Bd.Peek,
                flips: 0
              };
              const cF = FF.sneakHeld ? uF.Bd.SneakHeld : 0;
              return "hold" === FF.mode ? {
                bits: cF | uF.Bd.SneakHoldMode,
                flips: FF.sneakTogglePressed ? 1 : 0
              } : {
                bits: cF,
                flips: FF.sneakPressed || FF.sneakTogglePressed ? 1 : 0
              }
            })(IF);
            null !== (sF = PF()) && void 0 !== sF && sF.padMove(FF.x, FF.y, FF.magnitude, FF.headingOffset, (FF => uF.Bd.Active | (FF.jumpHeld ? uF.Bd.JumpHeld : 0) | (FF.jumpPressed ? uF.Bd.JumpPressed : 0) | (FF.running ? uF.Bd.Running : 0) | (FF.sprintHeld ? uF.Bd.SprintHeld : 0))(FF) | AF, iF) && (cF = !0), (0, BF.f)(yF())
          },
          stopMoving: () => {
            var FF;
            cF && (cF = !(null !== (FF = PF()) && void 0 !== FF && FF.padMove(0, 0, 0, 0, 0, 0)), KF(), IF = (0, bF.x)((() => {
              KF(), (0, BF.f)(yF())
            })))
          },
          uninstall: KF,
          deviceChanged: FF => {
            var IF;
            "touch" === FF ? ((0, BF.f)(!1), null !== (IF = PF()) && void 0 !== IF && IF.padMove(0, 0, 0, 0, uF.Bd.EndToggle, 0) && (cF = !1)) : "gamepad" === FF && (0, BF.f)(yF())
          },
          hasPlayer: () => null !== PF(),
          isPlayerDead: () => {
            var FF;
            return !1 === (null === (FF = PF()) || void 0 === FF ? void 0 : FF.localPlayerAlive())
          },
          isReplayMode: () => {
            const FF = PF();
            return null !== FF && 0 !== (TF(FF) & uF.Jd.Replay)
          },
          isFreeCameraOn: () => {
            const FF = PF();
            return null !== FF && 0 !== (TF(FF) & uF.Jd.FreeCam)
          },
          targetsBlock: () => dF(PF()),
          selectedSlotEmpty: () => {
            var FF;
            return !(null !== (FF = PF()) && void 0 !== FF && FF.items.nu())
          },
          pickBlockAllowed: () => !!AF.b.get("creative") && !!AF.b.get("canPickBlocks"),
          zoomAllowed: () => !!AF.b.get("canUseZoomKey"),
          scrollHotbar: FF => {
            CF(uF.Ad.Hotbar, uF.yd.Down | (FF > 0 ? uF.yd.Next : 0))
          },
          hasFullInventory: oF.k,
          hasLobbyTab: () => (0, JF.b)({
            lobbyLeaderboardInfo: AF.b.get("lobbyLeaderboardInfo"),
            lobbyManage: AF.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var FF, cF, IF, KF;
            const sF = PF();
            return {
              holdingGun: !1 !== (null === sF || void 0 === sF ? void 0 : sF.localPlayerAlive()) && "Gun" === (null === sF || void 0 === sF || null === (FF = sF.items.nu()) || void 0 === FF || null === (cF = FF.typeObj) || void 0 === cF ? void 0 : cF.type),
              customButtons: null !== (IF = AF.b.get("customButtons")) && void 0 !== IF ? IF : null,
              touchscreenActionButton: null !== (KF = AF.b.get("touchscreenActionButton")) && void 0 !== KF ? KF : null
            }
          },
          pressTouchButton: FF => {
            FF ? xF(DF) : aF(DF)
          }
        }
      },
      HF = () => {
        const FF = (0, sF.e)(lF()),
          cF = (0, KF.c)(),
          IF = null;
        return () => {
          FF(), cF(), null === IF || void 0 === IF || IF()
        }
      }
  },
  6495: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => LF,
      C: () => CF,
      F: () => SF,
      H: () => uF,
      L: () => iF,
      P: () => eF,
      b: () => MF,
      d: () => tF,
      h: () => aF,
      i: () => xF,
      m: () => JF,
      o: () => pF,
      r: () => VF,
      t: () => RF,
      x: () => DF
    });
    var KF = IF(6499);
    const sF = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let AF = sF;

    function uF(FF) {
      AF = null !== FF && void 0 !== FF ? FF : sF
    }

    function iF() {
      return AF
    }
    const bF = new Set,
      oF = new Set;
    let rF = -1;
    const GF = new Set,
      kF = new Set;
    let QF = 0,
      YF = 0;
    const zF = new Set,
      BF = new Set;

    function JF(FF) {
      return bF.add(FF), () => {
        bF.delete(FF)
      }
    }

    function SF(FF, cF) {
      for (const KF of bF) try {
        KF(FF)
      } catch (IF) {
        cF(IF)
      }
    }

    function VF(FF) {
      return oF.add(FF), () => {
        oF.delete(FF)
      }
    }

    function tF(FF, cF) {
      const IF = rF < 0 ? 0 : FF - rF;
      rF = FF;
      for (const sF of oF) try {
        sF(IF)
      } catch (KF) {
        cF(KF)
      }
    }

    function RF(FF) {
      return GF.add(FF), () => {
        GF.delete(FF)
      }
    }

    function pF(FF) {
      return kF.add(FF), () => {
        kF.delete(FF)
      }
    }
    let fF = 0;

    function MF(FF) {
      fF += FF
    }

    function eF() {
      const FF = fF;
      return fF = 0, FF
    }

    function DF(FF) {
      return zF.add(FF), () => {
        zF.delete(FF)
      }
    }

    function LF(FF) {
      return BF.add(FF), () => {
        BF.delete(FF)
      }
    }

    function CF() {
      QF = 0, YF = 0, rF = -1
    }

    function xF(FF, cF) {
      if ("paced" === FF) return YF += cF, null;
      if ("drawn" !== FF && "skipped" !== FF) return null;
      const IF = cF + YF;
      return YF = 0, IF
    }

    function aF(FF, cF, IF, sF) {
      const AF = (0, KF.g)(cF),
        uF = FF > 0 ? performance.now() : 0;
      for (let KF = 0; KF < FF; KF++)
        for (const FF of zF) try {
          FF()
        } catch (iF) {
          sF(iF)
        }
      if (FF > 0 && MF(performance.now() - uF), null !== IF) {
        for (const FF of GF) try {
          FF(IF)
        } catch (iF) {
          sF(iF)
        }
        QF += IF
      }
      if ("drawn" === cF) {
        const FF = QF;
        QF = 0;
        for (const cF of kF) try {
          cF(FF)
        } catch (iF) {
          sF(iF)
        }
      }
      for (const KF of BF) try {
        KF(FF, AF)
      } catch (iF) {
        sF(iF)
      }
    }
  },
  6523: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      g: () => AF,
      h: () => uF,
      j: () => KF,
      k: () => iF
    });
    const KF = {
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
      sF = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      AF = {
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
      uF = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      iF = [16]
  },
  44096: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      f: () => AF,
      j: () => sF
    });
    let KF = null;

    function sF(FF) {
      KF = FF
    }

    function AF(FF) {
      KF === FF && (KF = null)
    }

    function uF() {
      var FF;
      null === (FF = KF) || void 0 === FF || FF()
    }
  },
  6526: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      e: () => uF,
      i: () => oF
    });
    var KF = IF(3736),
      sF = IF(3740);
    const AF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function uF(FF) {
      return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !AF.has(FF.type))
    }

    function iF(FF) {
      let cF = null;
      const IF = IF => {
          const sF = uF(IF);
          sF !== cF && (cF = sF, FF(KF.h.UiCapture, KF.x.Keyboard, 0, 0, sF ? KF.x.Keyboard : 0))
        },
        sF = FF => {
          IF(FF.target)
        },
        AF = FF => {
          IF(FF.relatedTarget)
        },
        iF = () => {
          IF(document.activeElement)
        },
        bF = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sF, bF), document.addEventListener("focusout", AF, bF), document.addEventListener("keydown", iF, bF), IF(document.activeElement), () => {
        document.removeEventListener("focusin", sF, bF), document.removeEventListener("focusout", AF, bF), document.removeEventListener("keydown", iF, bF)
      }
    }
    const bF = new Map;

    function oF(FF, cF) {
      var IF;
      let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      bF.set(KF, (null !== (IF = bF.get(KF)) && void 0 !== IF ? IF : 0) & ~FF | cF & FF);
      let AF = 0;
      for (const sF of bF.values()) AF |= sF;
      return (0, sF.I)(FF, AF & FF)
    }
  },
  39930: (FF, cF, IF) => {
    function KF(FF) {
      return FF.includes("Leaf Bed")
    }

    function sF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !KF(FF)
    }

    function AF(FF) {
      return FF.includes(" Strongbed")
    }

    function uF(FF) {
      return KF(FF) || sF(FF) || AF(FF)
    }
    IF.d(cF, {
      b: () => uF,
      c: () => KF,
      e: () => AF,
      f: () => sF
    })
  },
  39926: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    var KF = IF(39930),
      sF = IF(11284);
    const AF = [],
      uF = [],
      iF = [],
      bF = [];
    for (const rF of Object.keys(sF.n))(0, KF.c)(rF) ? AF.push(rF) : (0, KF.f)(rF) && uF.push(rF), (0, KF.e)(rF) && iF.push(rF), (rF.includes(" Bed Head") || rF.includes(" Strongbed Head")) && bF.push(rF);
    const oF = {
      leafBeds: AF,
      woolBeds: uF,
      strongBeds: iF,
      beds: [...AF, ...uF, ...iF],
      bedHeads: bF,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8275: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      g: () => sF,
      k: () => bF,
      l: () => AF,
      m: () => oF,
      n: () => KF,
      p: () => iF
    });
    let KF = function(FF) {
        return FF[FF.DEFAULT = 0] = "DEFAULT", FF[FF.BOAT = 1] = "BOAT", FF[FF.GLIDER = 2] = "GLIDER", FF[FF.BALLOON = 3] = "BALLOON", FF[FF.SLEEPING = 4] = "SLEEPING", FF[FF.RIDING_MOB = 5] = "RIDING_MOB", FF[FF.CAR = 6] = "CAR", FF[FF.HOVERCRAFT = 7] = "HOVERCRAFT", FF
      }({}),
      sF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.OBSIDIAN = 1] = "OBSIDIAN", FF[FF.SPEED = 2] = "SPEED", FF
      }({}),
      AF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.IRON = 1] = "IRON", FF[FF.GOLD = 2] = "GOLD", FF[FF.DIAMOND = 3] = "DIAMOND", FF
      }({}),
      uF = function(FF) {
        return FF[FF.YELLOW = 0] = "YELLOW", FF[FF.WHITE = 1] = "WHITE", FF[FF.RED = 2] = "RED", FF[FF.PURPLE = 3] = "PURPLE", FF[FF.PINK = 4] = "PINK", FF[FF.ORANGE = 5] = "ORANGE", FF[FF.MAGENTA = 6] = "MAGENTA", FF[FF.LIME = 7] = "LIME", FF[FF.LIGHT_GRAY = 8] = "LIGHT_GRAY", FF[FF.LIGHT_BLUE = 9] = "LIGHT_BLUE", FF[FF.GREEN = 10] = "GREEN", FF[FF.GRAY = 11] = "GRAY", FF[FF.CYAN = 12] = "CYAN", FF[FF.BROWN = 13] = "BROWN", FF[FF.BLUE = 14] = "BLUE", FF[FF.BLACK = 15] = "BLACK", FF
      }({}),
      iF = function(FF) {
        return FF[FF.ROTATION_1 = 0] = "ROTATION_1", FF[FF.ROTATION_2 = 1] = "ROTATION_2", FF[FF.ROTATION_3 = 2] = "ROTATION_3", FF[FF.ROTATION_4 = 3] = "ROTATION_4", FF
      }({}),
      bF = function(FF) {
        return FF[FF.KART = 0] = "KART", FF[FF.OFF_ROADER = 1] = "OFF_ROADER", FF[FF.CAR = 2] = "CAR", FF[FF.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", FF[FF.ARMORED_CAR = 4] = "ARMORED_CAR", FF[FF.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", FF[FF.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", FF[FF.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", FF
      }({});
    KF.DEFAULT, KF.BOAT, sF.SPEED, KF.GLIDER, AF.DIAMOND, KF.BALLOON, uF.BLACK, KF.SLEEPING, iF.ROTATION_4, KF.RIDING_MOB, KF.CAR, bF.MOONSTONE_MINING_DRILL, KF.HOVERCRAFT;
    let oF = function(FF) {
      return FF[FF.NORMAL = 0] = "NORMAL", FF[FF.GLIDING = 1] = "GLIDING", FF[FF.FLOATING = 2] = "FLOATING", FF
    }({})
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);