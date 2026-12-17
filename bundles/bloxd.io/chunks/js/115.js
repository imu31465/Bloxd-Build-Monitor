export const id = 115;
export const ids = [115];
export const modules = {
  42548: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => nU
    });
    const nU = 3,
      FU = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42551: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      f: () => FU
    });
    let nU = () => null;

    function FU(UU) {
      nU = UU
    }

    function OU(UU, jU) {
      return nU(UU, jU)
    }
  },
  7950: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => oU,
      E: () => fU,
      F: () => pU,
      J: () => KU,
      K: () => cU,
      c: () => SU,
      e: () => HU,
      h: () => BU,
      k: () => EU,
      o: () => zU,
      s: () => RU,
      u: () => tU,
      v: () => DU,
      x: () => NU,
      z: () => XU
    });
    var nU = eU(7955);
    const FU = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let OU = FU;

    function pU(UU) {
      OU = null !== UU && void 0 !== UU ? UU : FU
    }

    function KU() {
      return OU
    }
    const TU = new Set,
      wU = new Set;
    let qU = -1;
    const uU = new Set,
      AU = new Set;
    let lU = 0,
      JU = 0;
    const WU = new Set,
      aU = new Set;

    function zU(UU) {
      return TU.add(UU), () => {
        TU.delete(UU)
      }
    }

    function fU(UU, jU) {
      for (const nU of TU) try {
        nU(UU)
      } catch (eU) {
        jU(eU)
      }
    }

    function tU(UU) {
      return wU.add(UU), () => {
        wU.delete(UU)
      }
    }

    function HU(UU, jU) {
      const eU = qU < 0 ? 0 : UU - qU;
      qU = UU;
      for (const FU of wU) try {
        FU(eU)
      } catch (nU) {
        jU(nU)
      }
    }

    function DU(UU) {
      return uU.add(UU), () => {
        uU.delete(UU)
      }
    }

    function RU(UU) {
      return AU.add(UU), () => {
        AU.delete(UU)
      }
    }
    let LU = 0;

    function SU(UU) {
      LU += UU
    }

    function cU() {
      const UU = LU;
      return LU = 0, UU
    }

    function NU(UU) {
      return WU.add(UU), () => {
        WU.delete(UU)
      }
    }

    function XU(UU) {
      return aU.add(UU), () => {
        aU.delete(UU)
      }
    }

    function oU() {
      lU = 0, JU = 0, qU = -1
    }

    function EU(UU, jU) {
      if ("paced" === UU) return JU += jU, null;
      if ("drawn" !== UU && "skipped" !== UU) return null;
      const eU = jU + JU;
      return JU = 0, eU
    }

    function BU(UU, jU, eU, FU) {
      const OU = (0, nU.i)(jU),
        pU = UU > 0 ? performance.now() : 0;
      for (let nU = 0; nU < UU; nU++)
        for (const UU of WU) try {
          UU()
        } catch (KU) {
          FU(KU)
        }
      if (UU > 0 && SU(performance.now() - pU), null !== eU) {
        for (const UU of uU) try {
          UU(eU)
        } catch (KU) {
          FU(KU)
        }
        lU += eU
      }
      if ("drawn" === jU) {
        const UU = lU;
        lU = 0;
        for (const jU of AU) try {
          jU(UU)
        } catch (KU) {
          FU(KU)
        }
      }
      for (const nU of aU) try {
        nU(UU, OU)
      } catch (KU) {
        FU(KU)
      }
    }
  },
  7981: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      g: () => OU,
      i: () => pU,
      m: () => nU,
      q: () => KU
    });
    const nU = {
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
      FU = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      OU = {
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
      pU = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      KU = [16]
  },
  7849: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      f: () => pU,
      g: () => wU
    });
    var nU = eU(4301),
      FU = eU(4307);
    const OU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function pU(UU) {
      return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !OU.has(UU.type))
    }

    function KU(UU) {
      let jU = null;
      const eU = eU => {
          const FU = pU(eU);
          FU !== jU && (jU = FU, UU(nU.j.UiCapture, nU.x.Keyboard, 0, 0, FU ? nU.x.Keyboard : 0))
        },
        FU = UU => {
          eU(UU.target)
        },
        OU = UU => {
          eU(UU.relatedTarget)
        },
        KU = () => {
          eU(document.activeElement)
        },
        TU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", FU, TU), document.addEventListener("focusout", OU, TU), document.addEventListener("keydown", KU, TU), eU(document.activeElement), () => {
        document.removeEventListener("focusin", FU, TU), document.removeEventListener("focusout", OU, TU), document.removeEventListener("keydown", KU, TU)
      }
    }
    const TU = new Map;

    function wU(UU, jU) {
      var eU;
      let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      TU.set(nU, (null !== (eU = TU.get(nU)) && void 0 !== eU ? eU : 0) & ~UU | jU & UU);
      let OU = 0;
      for (const FU of TU.values()) OU |= FU;
      return (0, FU.s)(UU, OU & UU)
    }
  },
  10072: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      d: () => OU
    });
    var nU = eU(9986);
    const FU = "Air",
      OU = Object.freeze(new nU.f(FU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);