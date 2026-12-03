export const id = 115;
export const ids = [115];
export const modules = {
  44175: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      startWasmPadGameplay: () => DI
    });
    sI(44177);
    var WI = sI(44181),
      QI = sI(44192),
      TI = sI(2473),
      eI = sI(44198),
      gI = sI(6453),
      MI = sI(6431),
      OI = sI(44202),
      lI = sI(39247),
      AI = sI(6461),
      cI = sI(44273),
      zI = sI(3826),
      JI = sI(10856),
      qI = sI(44187),
      XI = sI(10838),
      wI = sI(42313);
    const EI = II => {
        const RI = AI.d.indexOf(II);
        if (RI < 0) throw new Error(`No core action "${II}"`);
        return RI
      },
      kI = EI("primary-fire"),
      bI = EI("alt-fire"),
      xI = EI("mid-fire"),
      SI = EI("jump"),
      HI = EI("ReloadGun"),
      pI = EI("SwapCameraZoom"),
      vI = EI("Zoom"),
      KI = EI("TouchAction1"),
      rI = {
        SpecialAction1: EI("SpecialAction1"),
        SpecialAction2: EI("SpecialAction2")
      },
      dI = (II, RI) => {
        (0, zI.A)(gI.M.PadAction, II, 0, 0, (0, zI.w)(RI, performance.now()))
      },
      jI = II => {
        dI(II, eI.Zc.Down)
      },
      nI = II => {
        dI(II, 0)
      },
      ZI = II => {
        jI(II), nI(II)
      },
      LI = () => {
        const II = (0, lI.k)();
        return null !== II && void 0 !== II && II.isCoreRunning ? II : null
      },
      CI = II => eI.p.playerFlags(II.api.apiView, 0),
      FI = II => null !== II && eI.p.targetBlockId(II.api.apiView, 0) !== eI.Hc,
      iI = () => {
        const II = (0, JI.d)(),
          RI = new qI.c;
        let sI = !1;
        const WI = (II, RI) => {
            (0, zI.A)(gI.M.PadLook, eI.hd.Rate, II, RI, 0)
          },
          QI = () => {
            sI = !1, RI.reset(), WI(0, 0)
          };
        return {
          update: (QI, TI, MI) => {
            sI || (II.discardPending(), sI = !0);
            const OI = (0, qI.n)(RI, QI, TI, MI, performance.now());
            WI(OI.yawRadPerSec, OI.pitchRadPerSec);
            const lI = II.drainLookDelta();
            0 === lI.jB && 0 === lI.YB || (0, zI.A)(gI.M.PadLook, eI.hd.Gyro, lI.jB, lI.YB, 0)
          },
          release: QI,
          uninstall: QI
        }
      },
      mI = () => {
        const II = LI();
        return null !== II && 0 !== (CI(II) & eI.od.PadSneakToggled)
      },
      VI = () => {
        const II = (II => {
          const RI = II => function() {
            return (0, cI.e)(), II(...arguments)
          };
          return {
            primaryFireDown: RI((II => (dI(kI, eI.Zc.Down | (II ? eI.Zc.Repeat : 0)), 0))),
            primaryFireUp: RI((() => {
              nI(kI)
            })),
            altFireDown: RI((() => (jI(bI), 0))),
            altFireUp: RI((() => {
              nI(bI)
            })),
            jumpDown: RI((() => {
              ZI(SI)
            })),
            specialActionDown: RI((II => {
              jI(rI[II])
            })),
            specialActionUp: RI((II => {
              nI(rI[II])
            })),
            reloadGun: RI((() => {
              ZI(HI)
            })),
            dropItem: RI((II => {
              dI(eI.bd.Drop, eI.Zc.Down | (II ? eI.Zc.Stack : 0))
            })),
            swapCameraZoom: RI((() => {
              ZI(pI)
            })),
            zoom: RI((II => {
              II ? jI(vI) : nI(vI)
            })),
            pickBlock: RI((() => (ZI(xI), FI(II()))))
          }
        })(LI);
        let RI = !1,
          sI = null;
        const WI = () => {
          var II;
          null === (II = sI) || void 0 === II || II(), sI = null
        };
        return {
          bodies: () => II,
          look: iI(),
          move: (II, sI) => {
            var QI;
            WI();
            const {
              bits: TI,
              flips: gI
            } = (II => {
              if (null === II) return {
                bits: eI.dd.Peek,
                flips: 0
              };
              const RI = II.sneakHeld ? eI.dd.SneakHeld : 0;
              return "hold" === II.mode ? {
                bits: RI | eI.dd.SneakHoldMode,
                flips: II.sneakTogglePressed ? 1 : 0
              } : {
                bits: RI,
                flips: II.sneakPressed || II.sneakTogglePressed ? 1 : 0
              }
            })(sI);
            null !== (QI = LI()) && void 0 !== QI && QI.padMove(II.x, II.y, II.magnitude, II.headingOffset, (II => eI.dd.Active | (II.jumpHeld ? eI.dd.JumpHeld : 0) | (II.jumpPressed ? eI.dd.JumpPressed : 0) | (II.running ? eI.dd.Running : 0) | (II.sprintHeld ? eI.dd.SprintHeld : 0))(II) | TI, gI) && (RI = !0), (0, XI.e)(mI())
          },
          stopMoving: () => {
            var II;
            RI && (RI = !(null !== (II = LI()) && void 0 !== II && II.padMove(0, 0, 0, 0, 0, 0)), WI(), sI = (0, MI.v)((() => {
              WI(), (0, XI.e)(mI())
            })))
          },
          uninstall: WI,
          deviceChanged: II => {
            var sI;
            "touch" === II ? ((0, XI.e)(!1), null !== (sI = LI()) && void 0 !== sI && sI.padMove(0, 0, 0, 0, eI.dd.EndToggle, 0) && (RI = !1)) : "gamepad" === II && (0, XI.e)(mI())
          },
          hasPlayer: () => null !== LI(),
          isPlayerDead: () => {
            var II;
            return !1 === (null === (II = LI()) || void 0 === II ? void 0 : II.localPlayerAlive())
          },
          isReplayMode: () => {
            const II = LI();
            return null !== II && 0 !== (CI(II) & eI.od.Replay)
          },
          isFreeCameraOn: () => {
            const II = LI();
            return null !== II && 0 !== (CI(II) & eI.od.FreeCam)
          },
          targetsBlock: () => FI(LI()),
          selectedSlotEmpty: () => {
            var II;
            return !(null !== (II = LI()) && void 0 !== II && II.items.GO())
          },
          pickBlockAllowed: () => !!TI.c.get("creative") && !!TI.c.get("canPickBlocks"),
          zoomAllowed: () => !!TI.c.get("canUseZoomKey"),
          scrollHotbar: II => {
            dI(eI.bd.Hotbar, eI.Zc.Down | (II > 0 ? eI.Zc.Next : 0))
          },
          hasFullInventory: OI.k,
          hasLobbyTab: () => (0, wI.e)({
            lobbyLeaderboardInfo: TI.c.get("lobbyLeaderboardInfo"),
            lobbyManage: TI.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var II, RI, sI, WI;
            const QI = LI();
            return {
              holdingGun: !1 !== (null === QI || void 0 === QI ? void 0 : QI.localPlayerAlive()) && "Gun" === (null === QI || void 0 === QI || null === (II = QI.items.GO()) || void 0 === II || null === (RI = II.typeObj) || void 0 === RI ? void 0 : RI.type),
              customButtons: null !== (sI = TI.c.get("customButtons")) && void 0 !== sI ? sI : null,
              touchscreenActionButton: null !== (WI = TI.c.get("touchscreenActionButton")) && void 0 !== WI ? WI : null
            }
          },
          pressTouchButton: II => {
            II ? jI(KI) : nI(KI)
          }
        }
      },
      DI = () => {
        const II = (0, QI.e)(VI()),
          RI = (0, WI.b)(),
          sI = null;
        return () => {
          II(), RI(), null === sI || void 0 === sI || sI()
        }
      }
  },
  6431: (II, RI, sI) => {
    sI.d(RI, {
      D: () => dI,
      F: () => EI,
      J: () => eI,
      K: () => gI,
      O: () => vI,
      b: () => pI,
      e: () => bI,
      g: () => nI,
      i: () => jI,
      j: () => wI,
      k: () => SI,
      n: () => kI,
      r: () => xI,
      v: () => KI,
      z: () => rI
    });
    var WI = sI(6439);
    const QI = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let TI = QI;

    function eI(II) {
      TI = null !== II && void 0 !== II ? II : QI
    }

    function gI() {
      return TI
    }
    const MI = new Set,
      OI = new Set;
    let lI = -1;
    const AI = new Set,
      cI = new Set;
    let zI = 0,
      JI = 0;
    const qI = new Set,
      XI = new Set;

    function wI(II) {
      return MI.add(II), () => {
        MI.delete(II)
      }
    }

    function EI(II, RI) {
      for (const WI of MI) try {
        WI(II)
      } catch (sI) {
        RI(sI)
      }
    }

    function kI(II) {
      return OI.add(II), () => {
        OI.delete(II)
      }
    }

    function bI(II, RI) {
      const sI = lI < 0 ? 0 : II - lI;
      lI = II;
      for (const QI of OI) try {
        QI(sI)
      } catch (WI) {
        RI(WI)
      }
    }

    function xI(II) {
      return AI.add(II), () => {
        AI.delete(II)
      }
    }

    function SI(II) {
      return cI.add(II), () => {
        cI.delete(II)
      }
    }
    let HI = 0;

    function pI(II) {
      HI += II
    }

    function vI() {
      const II = HI;
      return HI = 0, II
    }

    function KI(II) {
      return qI.add(II), () => {
        qI.delete(II)
      }
    }

    function rI(II) {
      return XI.add(II), () => {
        XI.delete(II)
      }
    }

    function dI() {
      zI = 0, JI = 0, lI = -1
    }

    function jI(II, RI) {
      if ("paced" === II) return JI += RI, null;
      if ("drawn" !== II && "skipped" !== II) return null;
      const sI = RI + JI;
      return JI = 0, sI
    }

    function nI(II, RI, sI, QI) {
      const TI = (0, WI.j)(RI),
        eI = II > 0 ? performance.now() : 0;
      for (let WI = 0; WI < II; WI++)
        for (const II of qI) try {
          II()
        } catch (gI) {
          QI(gI)
        }
      if (II > 0 && pI(performance.now() - eI), null !== sI) {
        for (const II of AI) try {
          II(sI)
        } catch (gI) {
          QI(gI)
        }
        zI += sI
      }
      if ("drawn" === RI) {
        const II = zI;
        zI = 0;
        for (const RI of cI) try {
          RI(II)
        } catch (gI) {
          QI(gI)
        }
      }
      for (const WI of XI) try {
        WI(II, TI)
      } catch (gI) {
        QI(gI)
      }
    }
  },
  6461: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      g: () => TI,
      k: () => eI,
      o: () => WI,
      s: () => gI
    });
    const WI = {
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
      QI = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      TI = {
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
      eI = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      gI = [16]
  },
  44273: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      h: () => TI,
      i: () => QI
    });
    let WI = null;

    function QI(II) {
      WI = II
    }

    function TI(II) {
      WI === II && (WI = null)
    }

    function eI() {
      var II;
      null === (II = WI) || void 0 === II || II()
    }
  },
  6466: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      e: () => eI,
      h: () => OI
    });
    var WI = sI(3823),
      QI = sI(3826);
    const TI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function eI(II) {
      return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !TI.has(II.type))
    }

    function gI(II) {
      let RI = null;
      const sI = sI => {
          const QI = eI(sI);
          QI !== RI && (RI = QI, II(WI.i.UiCapture, WI.x.Keyboard, 0, 0, QI ? WI.x.Keyboard : 0))
        },
        QI = II => {
          sI(II.target)
        },
        TI = II => {
          sI(II.relatedTarget)
        },
        gI = () => {
          sI(document.activeElement)
        },
        MI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", QI, MI), document.addEventListener("focusout", TI, MI), document.addEventListener("keydown", gI, MI), sI(document.activeElement), () => {
        document.removeEventListener("focusin", QI, MI), document.removeEventListener("focusout", TI, MI), document.removeEventListener("keydown", gI, MI)
      }
    }
    const MI = new Map;

    function OI(II, RI) {
      var sI;
      let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      MI.set(WI, (null !== (sI = MI.get(WI)) && void 0 !== sI ? sI : 0) & ~II | RI & II);
      let TI = 0;
      for (const QI of MI.values()) TI |= QI;
      return (0, QI.L)(II, TI & II)
    }
  },
  40078: (II, RI, sI) => {
    function WI(II) {
      return II.includes("Leaf Bed")
    }

    function QI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !WI(II)
    }

    function TI(II) {
      return II.includes(" Strongbed")
    }

    function eI(II) {
      return WI(II) || QI(II) || TI(II)
    }
    sI.d(RI, {
      d: () => eI,
      g: () => WI,
      j: () => TI,
      m: () => QI
    })
  },
  40075: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI
    });
    var WI = sI(40078),
      QI = sI(11309);
    const TI = [],
      eI = [],
      gI = [],
      MI = [];
    for (const lI of Object.keys(QI.t))(0, WI.g)(lI) ? TI.push(lI) : (0, WI.m)(lI) && eI.push(lI), (0, WI.j)(lI) && gI.push(lI), (lI.includes(" Bed Head") || lI.includes(" Strongbed Head")) && MI.push(lI);
    const OI = {
      leafBeds: TI,
      woolBeds: eI,
      strongBeds: gI,
      beds: [...TI, ...eI, ...gI],
      bedHeads: MI,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8205: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      e: () => QI,
      h: () => MI,
      j: () => TI,
      m: () => OI,
      q: () => WI,
      t: () => gI
    });
    let WI = function(II) {
        return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
      }({}),
      QI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
      }({}),
      TI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
      }({}),
      eI = function(II) {
        return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", II[II.LIGHT_BLUE = 9] = "LIGHT_BLUE", II[II.GREEN = 10] = "GREEN", II[II.GRAY = 11] = "GRAY", II[II.CYAN = 12] = "CYAN", II[II.BROWN = 13] = "BROWN", II[II.BLUE = 14] = "BLUE", II[II.BLACK = 15] = "BLACK", II
      }({}),
      gI = function(II) {
        return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
      }({}),
      MI = function(II) {
        return II[II.KART = 0] = "KART", II[II.OFF_ROADER = 1] = "OFF_ROADER", II[II.CAR = 2] = "CAR", II[II.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", II[II.ARMORED_CAR = 4] = "ARMORED_CAR", II[II.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", II[II.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", II[II.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", II
      }({});
    WI.DEFAULT, WI.BOAT, QI.SPEED, WI.GLIDER, TI.DIAMOND, WI.BALLOON, eI.BLACK, WI.SLEEPING, gI.ROTATION_4, WI.RIDING_MOB, WI.CAR, MI.MOONSTONE_MINING_DRILL, WI.HOVERCRAFT;
    let OI = function(II) {
      return II[II.NORMAL = 0] = "NORMAL", II[II.GLIDING = 1] = "GLIDING", II[II.FLOATING = 2] = "FLOATING", II
    }({})
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);