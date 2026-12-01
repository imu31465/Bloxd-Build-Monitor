export const id = 111;
export const ids = [111];
export const modules = {
  43313: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      startWasmPadGameplay: () => nF
    });
    pF(43315);
    var HF = pF(43319),
      oF = pF(43335),
      vF = pF(2247),
      WF = pF(43346),
      tF = pF(6070),
      KF = pF(6058),
      zF = pF(43355),
      CF = pF(38593),
      qF = pF(6079),
      gF = pF(43428),
      iF = pF(3524),
      lF = pF(10387),
      sF = pF(43325),
      ZF = pF(10367),
      yF = pF(41506);
    const JF = FF => {
        const jF = qF.c.indexOf(FF);
        if (jF < 0) throw new Error(`No core action "${FF}"`);
        return jF
      },
      RF = JF("primary-fire"),
      DF = JF("alt-fire"),
      hF = JF("mid-fire"),
      bF = JF("jump"),
      OF = JF("ReloadGun"),
      YF = JF("SwapCameraZoom"),
      XF = JF("Zoom"),
      QF = JF("TouchAction1"),
      mF = {
        SpecialAction1: JF("SpecialAction1"),
        SpecialAction2: JF("SpecialAction2")
      },
      IF = (FF, jF) => {
        (0, iF.u)(tF.N.PadAction, FF, 0, 0, (0, iF.s)(jF, performance.now()))
      },
      MF = FF => {
        IF(FF, WF.Kd.Down)
      },
      TF = FF => {
        IF(FF, 0)
      },
      LF = FF => {
        MF(FF), TF(FF)
      },
      xF = () => {
        const FF = (0, CF.i)();
        return null !== FF && void 0 !== FF && FF.isCoreRunning ? FF : null
      },
      fF = FF => WF.v.playerFlags(FF.api.apiView, 0),
      aF = FF => null !== FF && WF.v.targetBlockId(FF.api.apiView, 0) !== WF.nd,
      VF = () => {
        const FF = (0, lF.b)(),
          jF = new sF.e;
        let pF = !1;
        const HF = (FF, jF) => {
            (0, iF.u)(tF.N.PadLook, WF.Sd.Rate, FF, jF, 0)
          },
          oF = () => {
            pF = !1, jF.reset(), HF(0, 0)
          };
        return {
          update: (oF, vF, KF) => {
            pF || (FF.discardPending(), pF = !0);
            const zF = (0, sF.r)(jF, oF, vF, KF, performance.now());
            HF(zF.yawRadPerSec, zF.pitchRadPerSec);
            const CF = FF.drainLookDelta();
            0 === CF.lV && 0 === CF.sV || (0, iF.u)(tF.N.PadLook, WF.Sd.Gyro, CF.lV, CF.sV, 0)
          },
          release: oF,
          uninstall: oF
        }
      },
      EF = () => {
        const FF = xF();
        return null !== FF && 0 !== (fF(FF) & WF.Vd.PadSneakToggled)
      },
      dF = () => {
        const FF = (FF => {
          const jF = FF => function() {
            return (0, gF.b)(), FF(...arguments)
          };
          return {
            primaryFireDown: jF((FF => (IF(RF, WF.Kd.Down | (FF ? WF.Kd.Repeat : 0)), 0))),
            primaryFireUp: jF((() => {
              TF(RF)
            })),
            altFireDown: jF((() => (MF(DF), 0))),
            altFireUp: jF((() => {
              TF(DF)
            })),
            jumpDown: jF((() => {
              LF(bF)
            })),
            specialActionDown: jF((FF => {
              MF(mF[FF])
            })),
            specialActionUp: jF((FF => {
              TF(mF[FF])
            })),
            reloadGun: jF((() => {
              LF(OF)
            })),
            dropItem: jF((FF => {
              IF(WF.Od.Drop, WF.Kd.Down | (FF ? WF.Kd.Stack : 0))
            })),
            swapCameraZoom: jF((() => {
              LF(YF)
            })),
            zoom: jF((FF => {
              FF ? MF(XF) : TF(XF)
            })),
            pickBlock: jF((() => (LF(hF), aF(FF()))))
          }
        })(xF);
        let jF = !1,
          pF = null;
        const HF = () => {
          var FF;
          null === (FF = pF) || void 0 === FF || FF(), pF = null
        };
        return {
          bodies: () => FF,
          look: VF(),
          move: (FF, pF) => {
            var oF;
            HF();
            const {
              bits: vF,
              flips: tF
            } = (FF => {
              if (null === FF) return {
                bits: WF.Qd.Peek,
                flips: 0
              };
              const jF = FF.sneakHeld ? WF.Qd.SneakHeld : 0;
              return "hold" === FF.mode ? {
                bits: jF | WF.Qd.SneakHoldMode,
                flips: FF.sneakTogglePressed ? 1 : 0
              } : {
                bits: jF,
                flips: FF.sneakPressed || FF.sneakTogglePressed ? 1 : 0
              }
            })(pF);
            null !== (oF = xF()) && void 0 !== oF && oF.padMove(FF.x, FF.y, FF.magnitude, FF.headingOffset, (FF => WF.Qd.Active | (FF.jumpHeld ? WF.Qd.JumpHeld : 0) | (FF.jumpPressed ? WF.Qd.JumpPressed : 0) | (FF.running ? WF.Qd.Running : 0) | (FF.sprintHeld ? WF.Qd.SprintHeld : 0))(FF) | vF, tF) && (jF = !0), (0, ZF.g)(EF())
          },
          stopMoving: () => {
            var FF;
            jF && (jF = !(null !== (FF = xF()) && void 0 !== FF && FF.padMove(0, 0, 0, 0, 0, 0)), HF(), pF = (0, KF.x)((() => {
              HF(), (0, ZF.g)(EF())
            })))
          },
          uninstall: HF,
          deviceChanged: FF => {
            var pF;
            "touch" === FF ? ((0, ZF.g)(!1), null !== (pF = xF()) && void 0 !== pF && pF.padMove(0, 0, 0, 0, WF.Qd.EndToggle, 0) && (jF = !1)) : "gamepad" === FF && (0, ZF.g)(EF())
          },
          hasPlayer: () => null !== xF(),
          isPlayerDead: () => {
            var FF;
            return !1 === (null === (FF = xF()) || void 0 === FF ? void 0 : FF.localPlayerAlive())
          },
          isReplayMode: () => {
            const FF = xF();
            return null !== FF && 0 !== (fF(FF) & WF.Vd.Replay)
          },
          isFreeCameraOn: () => {
            const FF = xF();
            return null !== FF && 0 !== (fF(FF) & WF.Vd.FreeCam)
          },
          targetsBlock: () => aF(xF()),
          selectedSlotEmpty: () => {
            var FF;
            return !(null !== (FF = xF()) && void 0 !== FF && FF.items.dz())
          },
          pickBlockAllowed: () => !!vF.c.get("creative") && !!vF.c.get("canPickBlocks"),
          zoomAllowed: () => !!vF.c.get("canUseZoomKey"),
          scrollHotbar: FF => {
            IF(WF.Od.Hotbar, WF.Kd.Down | (FF > 0 ? WF.Kd.Next : 0))
          },
          hasFullInventory: zF.j,
          hasLobbyTab: () => (0, yF.d)({
            lobbyLeaderboardInfo: vF.c.get("lobbyLeaderboardInfo"),
            lobbyManage: vF.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var FF, jF, pF, HF;
            const oF = xF();
            return {
              holdingGun: !1 !== (null === oF || void 0 === oF ? void 0 : oF.localPlayerAlive()) && "Gun" === (null === oF || void 0 === oF || null === (FF = oF.items.dz()) || void 0 === FF || null === (jF = FF.typeObj) || void 0 === jF ? void 0 : jF.type),
              customButtons: null !== (pF = vF.c.get("customButtons")) && void 0 !== pF ? pF : null,
              touchscreenActionButton: null !== (HF = vF.c.get("touchscreenActionButton")) && void 0 !== HF ? HF : null
            }
          },
          pressTouchButton: FF => {
            FF ? MF(QF) : TF(QF)
          }
        }
      },
      nF = () => {
        const FF = (0, oF.e)(dF()),
          jF = (0, HF.d)(),
          pF = null;
        return () => {
          FF(), jF(), null === pF || void 0 === pF || pF()
        }
      }
  },
  6058: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => IF,
      E: () => JF,
      G: () => WF,
      H: () => tF,
      J: () => XF,
      e: () => YF,
      h: () => DF,
      i: () => TF,
      m: () => MF,
      q: () => yF,
      r: () => bF,
      t: () => RF,
      v: () => hF,
      x: () => QF,
      z: () => mF
    });
    var HF = pF(6062);
    const oF = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let vF = oF;

    function WF(FF) {
      vF = null !== FF && void 0 !== FF ? FF : oF
    }

    function tF() {
      return vF
    }
    const KF = new Set,
      zF = new Set;
    let CF = -1;
    const qF = new Set,
      gF = new Set;
    let iF = 0,
      lF = 0;
    const sF = new Set,
      ZF = new Set;

    function yF(FF) {
      return KF.add(FF), () => {
        KF.delete(FF)
      }
    }

    function JF(FF, jF) {
      for (const HF of KF) try {
        HF(FF)
      } catch (pF) {
        jF(pF)
      }
    }

    function RF(FF) {
      return zF.add(FF), () => {
        zF.delete(FF)
      }
    }

    function DF(FF, jF) {
      const pF = CF < 0 ? 0 : FF - CF;
      CF = FF;
      for (const oF of zF) try {
        oF(pF)
      } catch (HF) {
        jF(HF)
      }
    }

    function hF(FF) {
      return qF.add(FF), () => {
        qF.delete(FF)
      }
    }

    function bF(FF) {
      return gF.add(FF), () => {
        gF.delete(FF)
      }
    }
    let OF = 0;

    function YF(FF) {
      OF += FF
    }

    function XF() {
      const FF = OF;
      return OF = 0, FF
    }

    function QF(FF) {
      return sF.add(FF), () => {
        sF.delete(FF)
      }
    }

    function mF(FF) {
      return ZF.add(FF), () => {
        ZF.delete(FF)
      }
    }

    function IF() {
      iF = 0, lF = 0, CF = -1
    }

    function MF(FF, jF) {
      if ("paced" === FF) return lF += jF, null;
      if ("drawn" !== FF && "skipped" !== FF) return null;
      const pF = jF + lF;
      return lF = 0, pF
    }

    function TF(FF, jF, pF, oF) {
      const vF = (0, HF.j)(jF),
        WF = FF > 0 ? performance.now() : 0;
      for (let HF = 0; HF < FF; HF++)
        for (const FF of sF) try {
          FF()
        } catch (tF) {
          oF(tF)
        }
      if (FF > 0 && YF(performance.now() - WF), null !== pF) {
        for (const FF of qF) try {
          FF(pF)
        } catch (tF) {
          oF(tF)
        }
        iF += pF
      }
      if ("drawn" === jF) {
        const FF = iF;
        iF = 0;
        for (const jF of gF) try {
          jF(FF)
        } catch (tF) {
          oF(tF)
        }
      }
      for (const HF of ZF) try {
        HF(FF, vF)
      } catch (tF) {
        oF(tF)
      }
    }
  },
  6079: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      d: () => vF,
      h: () => WF,
      i: () => HF,
      k: () => tF
    });
    const HF = {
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
      oF = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      vF = {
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
      WF = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      tF = [16]
  },
  43428: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      d: () => vF,
      h: () => oF
    });
    let HF = null;

    function oF(FF) {
      HF = FF
    }

    function vF(FF) {
      HF === FF && (HF = null)
    }

    function WF() {
      var FF;
      null === (FF = HF) || void 0 === FF || FF()
    }
  },
  6085: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      i: () => WF,
      j: () => zF
    });
    var HF = pF(3518),
      oF = pF(3524);
    const vF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function WF(FF) {
      return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !vF.has(FF.type))
    }

    function tF(FF) {
      let jF = null;
      const pF = pF => {
          const oF = WF(pF);
          oF !== jF && (jF = oF, FF(HF.g.UiCapture, HF.u.Keyboard, 0, 0, oF ? HF.u.Keyboard : 0))
        },
        oF = FF => {
          pF(FF.target)
        },
        vF = FF => {
          pF(FF.relatedTarget)
        },
        tF = () => {
          pF(document.activeElement)
        },
        KF = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", oF, KF), document.addEventListener("focusout", vF, KF), document.addEventListener("keydown", tF, KF), pF(document.activeElement), () => {
        document.removeEventListener("focusin", oF, KF), document.removeEventListener("focusout", vF, KF), document.removeEventListener("keydown", tF, KF)
      }
    }
    const KF = new Map;

    function zF(FF, jF) {
      var pF;
      let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      KF.set(HF, (null !== (pF = KF.get(HF)) && void 0 !== pF ? pF : 0) & ~FF | jF & FF);
      let vF = 0;
      for (const oF of KF.values()) vF |= oF;
      return (0, oF.C)(FF, vF & FF)
    }
  },
  39274: (FF, jF, pF) => {
    function HF(FF) {
      return FF.includes("Leaf Bed")
    }

    function oF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !HF(FF)
    }

    function vF(FF) {
      return FF.includes(" Strongbed")
    }

    function WF(FF) {
      return HF(FF) || oF(FF) || vF(FF)
    }
    pF.d(jF, {
      c: () => WF,
      f: () => HF,
      i: () => vF,
      l: () => oF
    })
  },
  39268: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(39274),
      oF = pF(10797);
    const vF = [],
      WF = [],
      tF = [],
      KF = [];
    for (const CF of Object.keys(oF.n))(0, HF.f)(CF) ? vF.push(CF) : (0, HF.l)(CF) && WF.push(CF), (0, HF.i)(CF) && tF.push(CF), (CF.includes(" Bed Head") || CF.includes(" Strongbed Head")) && KF.push(CF);
    const zF = {
      leafBeds: vF,
      woolBeds: WF,
      strongBeds: tF,
      beds: [...vF, ...WF, ...tF],
      bedHeads: KF,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7759: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      g: () => oF,
      h: () => KF,
      j: () => vF,
      l: () => zF,
      o: () => HF,
      s: () => tF
    });
    let HF = function(FF) {
        return FF[FF.DEFAULT = 0] = "DEFAULT", FF[FF.BOAT = 1] = "BOAT", FF[FF.GLIDER = 2] = "GLIDER", FF[FF.BALLOON = 3] = "BALLOON", FF[FF.SLEEPING = 4] = "SLEEPING", FF[FF.RIDING_MOB = 5] = "RIDING_MOB", FF[FF.CAR = 6] = "CAR", FF[FF.HOVERCRAFT = 7] = "HOVERCRAFT", FF
      }({}),
      oF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.OBSIDIAN = 1] = "OBSIDIAN", FF[FF.SPEED = 2] = "SPEED", FF
      }({}),
      vF = function(FF) {
        return FF[FF.WOOD = 0] = "WOOD", FF[FF.IRON = 1] = "IRON", FF[FF.GOLD = 2] = "GOLD", FF[FF.DIAMOND = 3] = "DIAMOND", FF
      }({}),
      WF = function(FF) {
        return FF[FF.YELLOW = 0] = "YELLOW", FF[FF.WHITE = 1] = "WHITE", FF[FF.RED = 2] = "RED", FF[FF.PURPLE = 3] = "PURPLE", FF[FF.PINK = 4] = "PINK", FF[FF.ORANGE = 5] = "ORANGE", FF[FF.MAGENTA = 6] = "MAGENTA", FF[FF.LIME = 7] = "LIME", FF[FF.LIGHT_GRAY = 8] = "LIGHT_GRAY", FF[FF.LIGHT_BLUE = 9] = "LIGHT_BLUE", FF[FF.GREEN = 10] = "GREEN", FF[FF.GRAY = 11] = "GRAY", FF[FF.CYAN = 12] = "CYAN", FF[FF.BROWN = 13] = "BROWN", FF[FF.BLUE = 14] = "BLUE", FF[FF.BLACK = 15] = "BLACK", FF
      }({}),
      tF = function(FF) {
        return FF[FF.ROTATION_1 = 0] = "ROTATION_1", FF[FF.ROTATION_2 = 1] = "ROTATION_2", FF[FF.ROTATION_3 = 2] = "ROTATION_3", FF[FF.ROTATION_4 = 3] = "ROTATION_4", FF
      }({}),
      KF = function(FF) {
        return FF[FF.KART = 0] = "KART", FF[FF.OFF_ROADER = 1] = "OFF_ROADER", FF[FF.CAR = 2] = "CAR", FF[FF.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", FF[FF.ARMORED_CAR = 4] = "ARMORED_CAR", FF[FF.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", FF[FF.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", FF[FF.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", FF
      }({});
    HF.DEFAULT, HF.BOAT, oF.SPEED, HF.GLIDER, vF.DIAMOND, HF.BALLOON, WF.BLACK, HF.SLEEPING, tF.ROTATION_4, HF.RIDING_MOB, HF.CAR, KF.MOONSTONE_MINING_DRILL, HF.HOVERCRAFT;
    let zF = function(FF) {
      return FF[FF.NORMAL = 0] = "NORMAL", FF[FF.GLIDING = 1] = "GLIDING", FF[FF.FLOATING = 2] = "FLOATING", FF
    }({})
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);