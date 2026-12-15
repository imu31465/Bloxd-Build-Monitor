export const id = 118;
export const ids = [118];
export const modules = {
  41478: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      f: () => kO
    });
    const kO = 3,
      LO = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  41483: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      f: () => LO
    });
    let kO = () => null;

    function LO(OO) {
      kO = OO
    }

    function zO(OO, yO) {
      return kO(OO, yO)
    }
  },
  7253: (OO, yO, EO) => {
    EO.d(yO, {
      C: () => vO,
      D: () => JO,
      H: () => pO,
      J: () => UO,
      M: () => nO,
      O: () => dO,
      R: () => ZO,
      b: () => GO,
      f: () => KO,
      j: () => jO,
      l: () => mO,
      p: () => DO,
      s: () => FO,
      v: () => RO,
      z: () => cO
    });
    var kO = EO(7262);
    const LO = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let zO = LO;

    function nO(OO) {
      zO = null !== OO && void 0 !== OO ? OO : LO
    }

    function dO() {
      return zO
    }
    const BO = new Set,
      HO = new Set;
    let QO = -1;
    const hO = new Set,
      VO = new Set;
    let tO = 0,
      gO = 0;
    const wO = new Set,
      bO = new Set;

    function DO(OO) {
      return BO.add(OO), () => {
        BO.delete(OO)
      }
    }

    function UO(OO, yO) {
      for (const kO of BO) try {
        kO(OO)
      } catch (EO) {
        yO(EO)
      }
    }

    function RO(OO) {
      return HO.add(OO), () => {
        HO.delete(OO)
      }
    }

    function KO(OO, yO) {
      const EO = QO < 0 ? 0 : OO - QO;
      QO = OO;
      for (const LO of HO) try {
        LO(EO)
      } catch (kO) {
        yO(kO)
      }
    }

    function cO(OO) {
      return hO.add(OO), () => {
        hO.delete(OO)
      }
    }

    function FO(OO) {
      return VO.add(OO), () => {
        VO.delete(OO)
      }
    }
    let fO = 0;

    function GO(OO) {
      fO += OO
    }

    function ZO() {
      const OO = fO;
      return fO = 0, OO
    }

    function vO(OO) {
      return wO.add(OO), () => {
        wO.delete(OO)
      }
    }

    function JO(OO) {
      return bO.add(OO), () => {
        bO.delete(OO)
      }
    }

    function pO() {
      tO = 0, gO = 0, QO = -1
    }

    function mO(OO, yO) {
      if ("paced" === OO) return gO += yO, null;
      if ("drawn" !== OO && "skipped" !== OO) return null;
      const EO = yO + gO;
      return gO = 0, EO
    }

    function jO(OO, yO, EO, LO) {
      const zO = (0, kO.i)(yO),
        nO = OO > 0 ? performance.now() : 0;
      for (let kO = 0; kO < OO; kO++)
        for (const OO of wO) try {
          OO()
        } catch (dO) {
          LO(dO)
        }
      if (OO > 0 && GO(performance.now() - nO), null !== EO) {
        for (const OO of hO) try {
          OO(EO)
        } catch (dO) {
          LO(dO)
        }
        tO += EO
      }
      if ("drawn" === yO) {
        const OO = tO;
        tO = 0;
        for (const yO of VO) try {
          yO(OO)
        } catch (dO) {
          LO(dO)
        }
      }
      for (const kO of bO) try {
        kO(OO, zO)
      } catch (dO) {
        LO(dO)
      }
    }
  },
  7279: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      f: () => zO,
      i: () => nO,
      k: () => kO,
      n: () => dO
    });
    const kO = {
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
      LO = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      zO = {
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
      nO = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      dO = [16]
  },
  7286: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      e: () => nO,
      f: () => HO
    });
    var kO = EO(4041),
      LO = EO(4050);
    const zO = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function nO(OO) {
      return OO instanceof HTMLElement && (!!(OO.isContentEditable || OO instanceof HTMLTextAreaElement || OO instanceof HTMLSelectElement) || OO instanceof HTMLInputElement && !zO.has(OO.type))
    }

    function dO(OO) {
      let yO = null;
      const EO = EO => {
          const LO = nO(EO);
          LO !== yO && (yO = LO, OO(kO.j.UiCapture, kO.z.Keyboard, 0, 0, LO ? kO.z.Keyboard : 0))
        },
        LO = OO => {
          EO(OO.target)
        },
        zO = OO => {
          EO(OO.relatedTarget)
        },
        dO = () => {
          EO(document.activeElement)
        },
        BO = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", LO, BO), document.addEventListener("focusout", zO, BO), document.addEventListener("keydown", dO, BO), EO(document.activeElement), () => {
        document.removeEventListener("focusin", LO, BO), document.removeEventListener("focusout", zO, BO), document.removeEventListener("keydown", dO, BO)
      }
    }
    const BO = new Map;

    function HO(OO, yO) {
      var EO;
      let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      BO.set(kO, (null !== (EO = BO.get(kO)) && void 0 !== EO ? EO : 0) & ~OO | yO & OO);
      let zO = 0;
      for (const LO of BO.values()) zO |= LO;
      return (0, LO.B)(OO, zO & OO)
    }
  },
  12428: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      h: () => zO
    });
    var kO = EO(12338);
    const LO = "Air",
      zO = Object.freeze(new kO.h(LO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);