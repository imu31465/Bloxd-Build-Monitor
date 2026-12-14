export const id = 118;
export const ids = [118];
export const modules = {
  40582: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      e: () => dT
    });
    const dT = 3,
      yT = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40589: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      f: () => yT
    });
    let dT = () => null;

    function yT(TT) {
      dT = TT
    }

    function rT(TT, wT) {
      return dT(TT, wT)
    }
  },
  7235: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => gT,
      D: () => AT,
      G: () => xT,
      K: () => YT,
      M: () => UT,
      b: () => XT,
      e: () => MT,
      g: () => LT,
      j: () => eT,
      k: () => ST,
      l: () => fT,
      n: () => DT,
      r: () => uT,
      v: () => lT,
      w: () => bT
    });
    var dT = NT(7241);
    const yT = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let rT = yT;

    function xT(TT) {
      rT = null !== TT && void 0 !== TT ? TT : yT
    }

    function YT() {
      return rT
    }
    const GT = new Set,
      oT = new Set;
    let VT = -1;
    const hT = new Set,
      mT = new Set;
    let WT = 0,
      BT = 0;
    const FT = new Set,
      RT = new Set;

    function ST(TT) {
      return GT.add(TT), () => {
        GT.delete(TT)
      }
    }

    function AT(TT, wT) {
      for (const dT of GT) try {
        dT(TT)
      } catch (NT) {
        wT(NT)
      }
    }

    function DT(TT) {
      return oT.add(TT), () => {
        oT.delete(TT)
      }
    }

    function MT(TT, wT) {
      const NT = VT < 0 ? 0 : TT - VT;
      VT = TT;
      for (const yT of oT) try {
        yT(NT)
      } catch (dT) {
        wT(dT)
      }
    }

    function uT(TT) {
      return hT.add(TT), () => {
        hT.delete(TT)
      }
    }

    function fT(TT) {
      return mT.add(TT), () => {
        mT.delete(TT)
      }
    }
    let kT = 0;

    function XT(TT) {
      kT += TT
    }

    function UT() {
      const TT = kT;
      return kT = 0, TT
    }

    function lT(TT) {
      return FT.add(TT), () => {
        FT.delete(TT)
      }
    }

    function bT(TT) {
      return RT.add(TT), () => {
        RT.delete(TT)
      }
    }

    function gT() {
      WT = 0, BT = 0, VT = -1
    }

    function eT(TT, wT) {
      if ("paced" === TT) return BT += wT, null;
      if ("drawn" !== TT && "skipped" !== TT) return null;
      const NT = wT + BT;
      return BT = 0, NT
    }

    function LT(TT, wT, NT, yT) {
      const rT = (0, dT.i)(wT),
        xT = TT > 0 ? performance.now() : 0;
      for (let dT = 0; dT < TT; dT++)
        for (const TT of FT) try {
          TT()
        } catch (YT) {
          yT(YT)
        }
      if (TT > 0 && XT(performance.now() - xT), null !== NT) {
        for (const TT of hT) try {
          TT(NT)
        } catch (YT) {
          yT(YT)
        }
        WT += NT
      }
      if ("drawn" === wT) {
        const TT = WT;
        WT = 0;
        for (const wT of mT) try {
          wT(TT)
        } catch (YT) {
          yT(YT)
        }
      }
      for (const dT of RT) try {
        dT(TT, rT)
      } catch (YT) {
        yT(YT)
      }
    }
  },
  7258: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      f: () => rT,
      g: () => xT,
      i: () => dT,
      k: () => YT
    });
    const dT = {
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
      yT = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      rT = {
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
      xT = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      YT = [16]
  },
  7264: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      f: () => xT,
      i: () => oT
    });
    var dT = NT(4046),
      yT = NT(4050);
    const rT = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function xT(TT) {
      return TT instanceof HTMLElement && (!!(TT.isContentEditable || TT instanceof HTMLTextAreaElement || TT instanceof HTMLSelectElement) || TT instanceof HTMLInputElement && !rT.has(TT.type))
    }

    function YT(TT) {
      let wT = null;
      const NT = NT => {
          const yT = xT(NT);
          yT !== wT && (wT = yT, TT(dT.f.UiCapture, dT.t.Keyboard, 0, 0, yT ? dT.t.Keyboard : 0))
        },
        yT = TT => {
          NT(TT.target)
        },
        rT = TT => {
          NT(TT.relatedTarget)
        },
        YT = () => {
          NT(document.activeElement)
        },
        GT = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", yT, GT), document.addEventListener("focusout", rT, GT), document.addEventListener("keydown", YT, GT), NT(document.activeElement), () => {
        document.removeEventListener("focusin", yT, GT), document.removeEventListener("focusout", rT, GT), document.removeEventListener("keydown", YT, GT)
      }
    }
    const GT = new Map;

    function oT(TT, wT) {
      var NT;
      let dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      GT.set(dT, (null !== (NT = GT.get(dT)) && void 0 !== NT ? NT : 0) & ~TT | wT & TT);
      let rT = 0;
      for (const yT of GT.values()) rT |= yT;
      return (0, yT.z)(TT, rT & TT)
    }
  },
  12192: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      f: () => rT
    });
    var dT = NT(12105);
    const yT = "Air",
      rT = Object.freeze(new dT.f(yT, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);