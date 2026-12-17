export const id = 115;
export const ids = [115];
export const modules = {
  42182: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      c: () => TO
    });
    const TO = 3,
      SO = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42190: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    let TO = () => null;

    function SO(OO) {
      TO = OO
    }

    function HO(OO, DO) {
      return TO(OO, DO)
    }
  },
  7725: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => pO,
      E: () => IO,
      F: () => uO,
      J: () => AO,
      c: () => sO,
      e: () => CO,
      f: () => iO,
      g: () => yO,
      h: () => XO,
      j: () => KO,
      l: () => wO,
      p: () => ZO,
      r: () => RO,
      v: () => jO,
      z: () => eO
    });
    var TO = MO(7729);
    const SO = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let HO = SO;

    function IO(OO) {
      HO = null !== OO && void 0 !== OO ? OO : SO
    }

    function uO() {
      return HO
    }
    const kO = new Set,
      aO = new Set;
    let QO = -1;
    const LO = new Set,
      gO = new Set;
    let zO = 0,
      EO = 0;
    const PO = new Set,
      xO = new Set;

    function XO(OO) {
      return kO.add(OO), () => {
        kO.delete(OO)
      }
    }

    function pO(OO, DO) {
      for (const TO of kO) try {
        TO(OO)
      } catch (MO) {
        DO(MO)
      }
    }

    function wO(OO) {
      return aO.add(OO), () => {
        aO.delete(OO)
      }
    }

    function CO(OO, DO) {
      const MO = QO < 0 ? 0 : OO - QO;
      QO = OO;
      for (const SO of aO) try {
        SO(MO)
      } catch (TO) {
        DO(TO)
      }
    }

    function ZO(OO) {
      return LO.add(OO), () => {
        LO.delete(OO)
      }
    }

    function KO(OO) {
      return gO.add(OO), () => {
        gO.delete(OO)
      }
    }
    let UO = 0;

    function sO(OO) {
      UO += OO
    }

    function AO() {
      const OO = UO;
      return UO = 0, OO
    }

    function RO(OO) {
      return PO.add(OO), () => {
        PO.delete(OO)
      }
    }

    function jO(OO) {
      return xO.add(OO), () => {
        xO.delete(OO)
      }
    }

    function eO() {
      zO = 0, EO = 0, QO = -1
    }

    function yO(OO, DO) {
      if ("paced" === OO) return EO += DO, null;
      if ("drawn" !== OO && "skipped" !== OO) return null;
      const MO = DO + EO;
      return EO = 0, MO
    }

    function iO(OO, DO, MO, SO) {
      const HO = (0, TO.h)(DO),
        IO = OO > 0 ? performance.now() : 0;
      for (let TO = 0; TO < OO; TO++)
        for (const OO of PO) try {
          OO()
        } catch (uO) {
          SO(uO)
        }
      if (OO > 0 && sO(performance.now() - IO), null !== MO) {
        for (const OO of LO) try {
          OO(MO)
        } catch (uO) {
          SO(uO)
        }
        zO += MO
      }
      if ("drawn" === DO) {
        const OO = zO;
        zO = 0;
        for (const DO of gO) try {
          DO(OO)
        } catch (uO) {
          SO(uO)
        }
      }
      for (const TO of xO) try {
        TO(OO, HO)
      } catch (uO) {
        SO(uO)
      }
    }
  },
  7749: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO,
      f: () => HO,
      g: () => IO,
      i: () => TO,
      l: () => uO
    });
    const TO = {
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
      SO = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      HO = {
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
      IO = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      uO = [16]
  },
  7615: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      h: () => IO,
      k: () => aO
    });
    var TO = MO(4205),
      SO = MO(4209);
    const HO = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function IO(OO) {
      return OO instanceof HTMLElement && (!!(OO.isContentEditable || OO instanceof HTMLTextAreaElement || OO instanceof HTMLSelectElement) || OO instanceof HTMLInputElement && !HO.has(OO.type))
    }

    function uO(OO) {
      let DO = null;
      const MO = MO => {
          const SO = IO(MO);
          SO !== DO && (DO = SO, OO(TO.i.UiCapture, TO.w.Keyboard, 0, 0, SO ? TO.w.Keyboard : 0))
        },
        SO = OO => {
          MO(OO.target)
        },
        HO = OO => {
          MO(OO.relatedTarget)
        },
        uO = () => {
          MO(document.activeElement)
        },
        kO = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", SO, kO), document.addEventListener("focusout", HO, kO), document.addEventListener("keydown", uO, kO), MO(document.activeElement), () => {
        document.removeEventListener("focusin", SO, kO), document.removeEventListener("focusout", HO, kO), document.removeEventListener("keydown", uO, kO)
      }
    }
    const kO = new Map;

    function aO(OO, DO) {
      var MO;
      let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      kO.set(TO, (null !== (MO = kO.get(TO)) && void 0 !== MO ? MO : 0) & ~OO | DO & OO);
      let HO = 0;
      for (const SO of kO.values()) HO |= SO;
      return (0, SO.w)(OO, HO & OO)
    }
  },
  9713: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => HO
    });
    var TO = MO(9620);
    const SO = "Air",
      HO = Object.freeze(new TO.h(SO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);