export const id = 104;
export const ids = [104];
export const modules = {
  42514: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      startWasmPadGameplay: () => OJ
    });
    cJ(42523);
    var eJ = cJ(42527),
      sJ = cJ(42543),
      nJ = cJ(2113),
      WJ = cJ(42561),
      PJ = cJ(5685),
      xJ = cJ(5671),
      FJ = cJ(42569),
      iJ = cJ(42576),
      hJ = cJ(5692),
      SJ = cJ(42636),
      RJ = cJ(3452),
      CJ = cJ(10153),
      tJ = cJ(42536),
      gJ = cJ(10130),
      pJ = cJ(40690);
    const qJ = JJ => {
        const ZJ = hJ.b.indexOf(JJ);
        if (ZJ < 0) throw new Error(`No core action "${JJ}"`);
        return ZJ
      },
      jJ = qJ("primary-fire"),
      IJ = qJ("alt-fire"),
      wJ = qJ("mid-fire"),
      LJ = qJ("jump"),
      AJ = qJ("ReloadGun"),
      bJ = qJ("SwapCameraZoom"),
      EJ = qJ("Zoom"),
      HJ = qJ("TouchAction1"),
      aJ = {
        SpecialAction1: qJ("SpecialAction1"),
        SpecialAction2: qJ("SpecialAction2")
      },
      vJ = (JJ, ZJ) => {
        (0, RJ.v)(PJ.I.PadAction, JJ, 0, 0, (0, RJ.s)(ZJ, performance.now()))
      },
      zJ = JJ => {
        vJ(JJ, WJ.Kd.Down)
      },
      QJ = JJ => {
        vJ(JJ, 0)
      },
      VJ = JJ => {
        zJ(JJ), QJ(JJ)
      },
      GJ = () => {
        const JJ = (0, iJ.f)();
        return null !== JJ && void 0 !== JJ && JJ.isCoreRunning ? JJ : null
      },
      kJ = JJ => WJ.z.playerFlags(JJ.api.apiView, 0),
      dJ = JJ => null !== JJ && WJ.z.targetBlockId(JJ.api.apiView, 0) !== WJ.xd,
      MJ = () => {
        const JJ = (0, CJ.e)(),
          ZJ = new tJ.b;
        let cJ = !1;
        const eJ = (JJ, ZJ) => {
            (0, RJ.v)(PJ.I.PadLook, WJ.Sd.Rate, JJ, ZJ, 0)
          },
          sJ = () => {
            cJ = !1, ZJ.reset(), eJ(0, 0)
          };
        return {
          update: (sJ, nJ, xJ) => {
            cJ || (JJ.discardPending(), cJ = !0);
            const FJ = (0, tJ.m)(ZJ, sJ, nJ, xJ, performance.now());
            eJ(FJ.yawRadPerSec, FJ.pitchRadPerSec);
            const iJ = JJ.drainLookDelta();
            0 === iJ.YG && 0 === iJ.lG || (0, RJ.v)(PJ.I.PadLook, WJ.Sd.Gyro, iJ.YG, iJ.lG, 0)
          },
          release: sJ,
          uninstall: sJ
        }
      },
      YJ = () => {
        const JJ = GJ();
        return null !== JJ && 0 !== (kJ(JJ) & WJ.Vd.PadSneakToggled)
      },
      uJ = () => {
        const JJ = (JJ => {
          const ZJ = JJ => function() {
            return (0, SJ.c)(), JJ(...arguments)
          };
          return {
            primaryFireDown: ZJ((JJ => (vJ(jJ, WJ.Kd.Down | (JJ ? WJ.Kd.Repeat : 0)), 0))),
            primaryFireUp: ZJ((() => {
              QJ(jJ)
            })),
            altFireDown: ZJ((() => (zJ(IJ), 0))),
            altFireUp: ZJ((() => {
              QJ(IJ)
            })),
            jumpDown: ZJ((() => {
              VJ(LJ)
            })),
            specialActionDown: ZJ((JJ => {
              zJ(aJ[JJ])
            })),
            specialActionUp: ZJ((JJ => {
              QJ(aJ[JJ])
            })),
            reloadGun: ZJ((() => {
              VJ(AJ)
            })),
            dropItem: ZJ((JJ => {
              vJ(WJ.Md.Drop, WJ.Kd.Down | (JJ ? WJ.Kd.Stack : 0))
            })),
            swapCameraZoom: ZJ((() => {
              VJ(bJ)
            })),
            zoom: ZJ((JJ => {
              JJ ? zJ(EJ) : QJ(EJ)
            })),
            pickBlock: ZJ((() => (VJ(wJ), dJ(JJ()))))
          }
        })(GJ);
        let ZJ = !1,
          cJ = null;
        const eJ = () => {
          var JJ;
          null === (JJ = cJ) || void 0 === JJ || JJ(), cJ = null
        };
        return {
          bodies: () => JJ,
          look: MJ(),
          move: (JJ, cJ) => {
            var sJ;
            eJ();
            const {
              bits: nJ,
              flips: PJ
            } = (JJ => {
              if (null === JJ) return {
                bits: WJ.Od.Peek,
                flips: 0
              };
              const ZJ = JJ.sneakHeld ? WJ.Od.SneakHeld : 0;
              return "hold" === JJ.mode ? {
                bits: ZJ | WJ.Od.SneakHoldMode,
                flips: JJ.sneakTogglePressed ? 1 : 0
              } : {
                bits: ZJ,
                flips: JJ.sneakPressed || JJ.sneakTogglePressed ? 1 : 0
              }
            })(cJ);
            null !== (sJ = GJ()) && void 0 !== sJ && sJ.padMove(JJ.x, JJ.y, JJ.magnitude, JJ.headingOffset, (JJ => WJ.Od.Active | (JJ.jumpHeld ? WJ.Od.JumpHeld : 0) | (JJ.jumpPressed ? WJ.Od.JumpPressed : 0) | (JJ.running ? WJ.Od.Running : 0) | (JJ.sprintHeld ? WJ.Od.SprintHeld : 0))(JJ) | nJ, PJ) && (ZJ = !0), (0, gJ.d)(YJ())
          },
          stopMoving: () => {
            var JJ;
            ZJ && (ZJ = !(null !== (JJ = GJ()) && void 0 !== JJ && JJ.padMove(0, 0, 0, 0, 0, 0)), eJ(), cJ = (0, xJ.y)((() => {
              eJ(), (0, gJ.d)(YJ())
            })))
          },
          uninstall: eJ,
          deviceChanged: JJ => {
            var cJ;
            "touch" === JJ ? ((0, gJ.d)(!1), null !== (cJ = GJ()) && void 0 !== cJ && cJ.padMove(0, 0, 0, 0, WJ.Od.EndToggle, 0) && (ZJ = !1)) : "gamepad" === JJ && (0, gJ.d)(YJ())
          },
          hasPlayer: () => null !== GJ(),
          isPlayerDead: () => {
            var JJ;
            return !1 === (null === (JJ = GJ()) || void 0 === JJ ? void 0 : JJ.localPlayerAlive())
          },
          isReplayMode: () => {
            const JJ = GJ();
            return null !== JJ && 0 !== (kJ(JJ) & WJ.Vd.Replay)
          },
          isFreeCameraOn: () => {
            const JJ = GJ();
            return null !== JJ && 0 !== (kJ(JJ) & WJ.Vd.FreeCam)
          },
          targetsBlock: () => dJ(GJ()),
          selectedSlotEmpty: () => {
            var JJ;
            return !(null !== (JJ = GJ()) && void 0 !== JJ && JJ.items.xx())
          },
          pickBlockAllowed: () => !!nJ.b.get("creative") && !!nJ.b.get("canPickBlocks"),
          zoomAllowed: () => !!nJ.b.get("canUseZoomKey"),
          scrollHotbar: JJ => {
            vJ(WJ.Md.Hotbar, WJ.Kd.Down | (JJ > 0 ? WJ.Kd.Next : 0))
          },
          hasFullInventory: FJ.l,
          hasLobbyTab: () => (0, pJ.c)({
            lobbyLeaderboardInfo: nJ.b.get("lobbyLeaderboardInfo"),
            lobbyManage: nJ.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var JJ, ZJ, cJ, eJ;
            const sJ = GJ();
            return {
              holdingGun: !1 !== (null === sJ || void 0 === sJ ? void 0 : sJ.localPlayerAlive()) && "Gun" === (null === sJ || void 0 === sJ || null === (JJ = sJ.items.xx()) || void 0 === JJ || null === (ZJ = JJ.typeObj) || void 0 === ZJ ? void 0 : ZJ.type),
              customButtons: null !== (cJ = nJ.b.get("customButtons")) && void 0 !== cJ ? cJ : null,
              touchscreenActionButton: null !== (eJ = nJ.b.get("touchscreenActionButton")) && void 0 !== eJ ? eJ : null
            }
          },
          pressTouchButton: JJ => {
            JJ ? zJ(HJ) : QJ(HJ)
          }
        }
      },
      OJ = () => {
        const JJ = (0, sJ.b)(uJ()),
          ZJ = (0, eJ.c)(),
          cJ = null;
        return () => {
          JJ(), ZJ(), null === cJ || void 0 === cJ || cJ()
        }
      }
  },
  5671: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => vJ,
      D: () => qJ,
      F: () => WJ,
      I: () => PJ,
      J: () => EJ,
      d: () => bJ,
      h: () => IJ,
      j: () => QJ,
      k: () => zJ,
      o: () => pJ,
      q: () => LJ,
      s: () => jJ,
      u: () => wJ,
      y: () => HJ,
      z: () => aJ
    });
    var eJ = cJ(5674);
    const sJ = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let nJ = sJ;

    function WJ(JJ) {
      nJ = null !== JJ && void 0 !== JJ ? JJ : sJ
    }

    function PJ() {
      return nJ
    }
    const xJ = new Set,
      FJ = new Set;
    let iJ = -1;
    const hJ = new Set,
      SJ = new Set;
    let RJ = 0,
      CJ = 0;
    const tJ = new Set,
      gJ = new Set;

    function pJ(JJ) {
      return xJ.add(JJ), () => {
        xJ.delete(JJ)
      }
    }

    function qJ(JJ, ZJ) {
      for (const eJ of xJ) try {
        eJ(JJ)
      } catch (cJ) {
        ZJ(cJ)
      }
    }

    function jJ(JJ) {
      return FJ.add(JJ), () => {
        FJ.delete(JJ)
      }
    }

    function IJ(JJ, ZJ) {
      const cJ = iJ < 0 ? 0 : JJ - iJ;
      iJ = JJ;
      for (const sJ of FJ) try {
        sJ(cJ)
      } catch (eJ) {
        ZJ(eJ)
      }
    }

    function wJ(JJ) {
      return hJ.add(JJ), () => {
        hJ.delete(JJ)
      }
    }

    function LJ(JJ) {
      return SJ.add(JJ), () => {
        SJ.delete(JJ)
      }
    }
    let AJ = 0;

    function bJ(JJ) {
      AJ += JJ
    }

    function EJ() {
      const JJ = AJ;
      return AJ = 0, JJ
    }

    function HJ(JJ) {
      return tJ.add(JJ), () => {
        tJ.delete(JJ)
      }
    }

    function aJ(JJ) {
      return gJ.add(JJ), () => {
        gJ.delete(JJ)
      }
    }

    function vJ() {
      RJ = 0, CJ = 0, iJ = -1
    }

    function zJ(JJ, ZJ) {
      if ("paced" === JJ) return CJ += ZJ, null;
      if ("drawn" !== JJ && "skipped" !== JJ) return null;
      const cJ = ZJ + CJ;
      return CJ = 0, cJ
    }

    function QJ(JJ, ZJ, cJ, sJ) {
      const nJ = (0, eJ.h)(ZJ),
        WJ = JJ > 0 ? performance.now() : 0;
      for (let eJ = 0; eJ < JJ; eJ++)
        for (const JJ of tJ) try {
          JJ()
        } catch (PJ) {
          sJ(PJ)
        }
      if (JJ > 0 && bJ(performance.now() - WJ), null !== cJ) {
        for (const JJ of hJ) try {
          JJ(cJ)
        } catch (PJ) {
          sJ(PJ)
        }
        RJ += cJ
      }
      if ("drawn" === ZJ) {
        const JJ = RJ;
        RJ = 0;
        for (const ZJ of SJ) try {
          ZJ(JJ)
        } catch (PJ) {
          sJ(PJ)
        }
      }
      for (const eJ of gJ) try {
        eJ(JJ, nJ)
      } catch (PJ) {
        sJ(PJ)
      }
    }
  },
  5692: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ,
      i: () => WJ,
      k: () => eJ,
      m: () => PJ
    });
    const eJ = {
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
      sJ = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      nJ = {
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
      WJ = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      PJ = [16]
  },
  42636: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;

    function sJ(JJ) {
      eJ = JJ
    }

    function nJ(JJ) {
      eJ === JJ && (eJ = null)
    }

    function WJ() {
      var JJ;
      null === (JJ = eJ) || void 0 === JJ || JJ()
    }
  },
  5695: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      f: () => WJ,
      h: () => FJ
    });
    var eJ = cJ(3445),
      sJ = cJ(3452);
    const nJ = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function WJ(JJ) {
      return JJ instanceof HTMLElement && (!!(JJ.isContentEditable || JJ instanceof HTMLTextAreaElement || JJ instanceof HTMLSelectElement) || JJ instanceof HTMLInputElement && !nJ.has(JJ.type))
    }

    function PJ(JJ) {
      let ZJ = null;
      const cJ = cJ => {
          const sJ = WJ(cJ);
          sJ !== ZJ && (ZJ = sJ, JJ(eJ.i.UiCapture, eJ.z.Keyboard, 0, 0, sJ ? eJ.z.Keyboard : 0))
        },
        sJ = JJ => {
          cJ(JJ.target)
        },
        nJ = JJ => {
          cJ(JJ.relatedTarget)
        },
        PJ = () => {
          cJ(document.activeElement)
        },
        xJ = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sJ, xJ), document.addEventListener("focusout", nJ, xJ), document.addEventListener("keydown", PJ, xJ), cJ(document.activeElement), () => {
        document.removeEventListener("focusin", sJ, xJ), document.removeEventListener("focusout", nJ, xJ), document.removeEventListener("keydown", PJ, xJ)
      }
    }
    const xJ = new Map;

    function FJ(JJ, ZJ) {
      var cJ;
      let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      xJ.set(eJ, (null !== (cJ = xJ.get(eJ)) && void 0 !== cJ ? cJ : 0) & ~JJ | ZJ & JJ);
      let nJ = 0;
      for (const sJ of xJ.values()) nJ |= sJ;
      return (0, sJ.C)(JJ, nJ & JJ)
    }
  },
  38413: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return JJ.includes("Leaf Bed")
    }

    function sJ(JJ) {
      return / Bed(?: Head)?(?:\||$)/.test(JJ) && !eJ(JJ)
    }

    function nJ(JJ) {
      return JJ.includes(" Strongbed")
    }

    function WJ(JJ) {
      return eJ(JJ) || sJ(JJ) || nJ(JJ)
    }
    cJ.d(ZJ, {
      d: () => WJ,
      f: () => eJ,
      g: () => nJ,
      j: () => sJ
    })
  },
  38407: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ
    });
    var eJ = cJ(38413),
      sJ = cJ(5835);
    const nJ = [],
      WJ = [],
      PJ = [],
      xJ = [];
    for (const iJ of Object.keys(sJ.q))(0, eJ.f)(iJ) ? nJ.push(iJ) : (0, eJ.j)(iJ) && WJ.push(iJ), (0, eJ.g)(iJ) && PJ.push(iJ), (iJ.includes(" Bed Head") || iJ.includes(" Strongbed Head")) && xJ.push(iJ);
    const FJ = {
      leafBeds: nJ,
      woolBeds: WJ,
      strongBeds: PJ,
      beds: [...nJ, ...WJ, ...PJ],
      bedHeads: xJ,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7537: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => sJ,
      f: () => xJ,
      i: () => nJ,
      k: () => FJ,
      o: () => eJ,
      r: () => PJ
    });
    let eJ = function(JJ) {
        return JJ[JJ.DEFAULT = 0] = "DEFAULT", JJ[JJ.BOAT = 1] = "BOAT", JJ[JJ.GLIDER = 2] = "GLIDER", JJ[JJ.BALLOON = 3] = "BALLOON", JJ[JJ.SLEEPING = 4] = "SLEEPING", JJ[JJ.RIDING_MOB = 5] = "RIDING_MOB", JJ[JJ.CAR = 6] = "CAR", JJ[JJ.HOVERCRAFT = 7] = "HOVERCRAFT", JJ
      }({}),
      sJ = function(JJ) {
        return JJ[JJ.WOOD = 0] = "WOOD", JJ[JJ.OBSIDIAN = 1] = "OBSIDIAN", JJ[JJ.SPEED = 2] = "SPEED", JJ
      }({}),
      nJ = function(JJ) {
        return JJ[JJ.WOOD = 0] = "WOOD", JJ[JJ.IRON = 1] = "IRON", JJ[JJ.GOLD = 2] = "GOLD", JJ[JJ.DIAMOND = 3] = "DIAMOND", JJ
      }({}),
      WJ = function(JJ) {
        return JJ[JJ.YELLOW = 0] = "YELLOW", JJ[JJ.WHITE = 1] = "WHITE", JJ[JJ.RED = 2] = "RED", JJ[JJ.PURPLE = 3] = "PURPLE", JJ[JJ.PINK = 4] = "PINK", JJ[JJ.ORANGE = 5] = "ORANGE", JJ[JJ.MAGENTA = 6] = "MAGENTA", JJ[JJ.LIME = 7] = "LIME", JJ[JJ.LIGHT_GRAY = 8] = "LIGHT_GRAY", JJ[JJ.LIGHT_BLUE = 9] = "LIGHT_BLUE", JJ[JJ.GREEN = 10] = "GREEN", JJ[JJ.GRAY = 11] = "GRAY", JJ[JJ.CYAN = 12] = "CYAN", JJ[JJ.BROWN = 13] = "BROWN", JJ[JJ.BLUE = 14] = "BLUE", JJ[JJ.BLACK = 15] = "BLACK", JJ
      }({}),
      PJ = function(JJ) {
        return JJ[JJ.ROTATION_1 = 0] = "ROTATION_1", JJ[JJ.ROTATION_2 = 1] = "ROTATION_2", JJ[JJ.ROTATION_3 = 2] = "ROTATION_3", JJ[JJ.ROTATION_4 = 3] = "ROTATION_4", JJ
      }({}),
      xJ = function(JJ) {
        return JJ[JJ.KART = 0] = "KART", JJ[JJ.OFF_ROADER = 1] = "OFF_ROADER", JJ[JJ.CAR = 2] = "CAR", JJ[JJ.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", JJ[JJ.ARMORED_CAR = 4] = "ARMORED_CAR", JJ[JJ.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", JJ[JJ.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", JJ[JJ.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", JJ
      }({});
    eJ.DEFAULT, eJ.BOAT, sJ.SPEED, eJ.GLIDER, nJ.DIAMOND, eJ.BALLOON, WJ.BLACK, eJ.SLEEPING, PJ.ROTATION_4, eJ.RIDING_MOB, eJ.CAR, xJ.MOONSTONE_MINING_DRILL, eJ.HOVERCRAFT;
    let FJ = function(JJ) {
      return JJ[JJ.NORMAL = 0] = "NORMAL", JJ[JJ.GLIDING = 1] = "GLIDING", JJ[JJ.FLOATING = 2] = "FLOATING", JJ
    }({})
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);