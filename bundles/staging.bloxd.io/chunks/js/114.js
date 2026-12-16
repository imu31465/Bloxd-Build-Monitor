export const id = 114;
export const ids = [114];
export const modules = {
  42097: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      f: () => Fw
    });
    const Fw = 3,
      Dw = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42102: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => Dw
    });
    let Fw = () => null;

    function Dw(ww) {
      Fw = ww
    }

    function uw(ww, Pw) {
      return Fw(ww, Pw)
    }
  },
  7761: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => jw,
      E: () => pw,
      G: () => Hw,
      b: () => dw,
      e: () => sw,
      h: () => Bw,
      l: () => fw,
      n: () => gw,
      o: () => Aw,
      q: () => nw,
      r: () => aw,
      s: () => qw,
      u: () => Mw,
      x: () => mw,
      y: () => Ww
    });
    var Fw = Uw(7767);
    const Dw = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let uw = Dw;

    function jw(ww) {
      uw = null !== ww && void 0 !== ww ? ww : Dw
    }

    function pw() {
      return uw
    }
    const ow = new Set,
      Lw = new Set;
    let Kw = -1;
    const tw = new Set,
      ew = new Set;
    let Qw = 0,
      hw = 0;
    const Ew = new Set,
      Zw = new Set;

    function gw(ww) {
      return ow.add(ww), () => {
        ow.delete(ww)
      }
    }

    function Ww(ww, Pw) {
      for (const Fw of ow) try {
        Fw(ww)
      } catch (Uw) {
        Pw(Uw)
      }
    }

    function nw(ww) {
      return Lw.add(ww), () => {
        Lw.delete(ww)
      }
    }

    function sw(ww, Pw) {
      const Uw = Kw < 0 ? 0 : ww - Kw;
      Kw = ww;
      for (const Dw of Lw) try {
        Dw(Uw)
      } catch (Fw) {
        Pw(Fw)
      }
    }

    function aw(ww) {
      return tw.add(ww), () => {
        tw.delete(ww)
      }
    }

    function Aw(ww) {
      return ew.add(ww), () => {
        ew.delete(ww)
      }
    }
    let lw = 0;

    function dw(ww) {
      lw += ww
    }

    function Hw() {
      const ww = lw;
      return lw = 0, ww
    }

    function qw(ww) {
      return Ew.add(ww), () => {
        Ew.delete(ww)
      }
    }

    function Mw(ww) {
      return Zw.add(ww), () => {
        Zw.delete(ww)
      }
    }

    function mw() {
      Qw = 0, hw = 0, Kw = -1
    }

    function fw(ww, Pw) {
      if ("paced" === ww) return hw += Pw, null;
      if ("drawn" !== ww && "skipped" !== ww) return null;
      const Uw = Pw + hw;
      return hw = 0, Uw
    }

    function Bw(ww, Pw, Uw, Dw) {
      const uw = (0, Fw.k)(Pw),
        jw = ww > 0 ? performance.now() : 0;
      for (let Fw = 0; Fw < ww; Fw++)
        for (const ww of Ew) try {
          ww()
        } catch (pw) {
          Dw(pw)
        }
      if (ww > 0 && dw(performance.now() - jw), null !== Uw) {
        for (const ww of tw) try {
          ww(Uw)
        } catch (pw) {
          Dw(pw)
        }
        Qw += Uw
      }
      if ("drawn" === Pw) {
        const ww = Qw;
        Qw = 0;
        for (const Pw of ew) try {
          Pw(ww)
        } catch (pw) {
          Dw(pw)
        }
      }
      for (const Fw of Zw) try {
        Fw(ww, uw)
      } catch (pw) {
        Dw(pw)
      }
    }
  },
  7800: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      f: () => uw,
      i: () => jw,
      m: () => Fw,
      p: () => pw
    });
    const Fw = {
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
      Dw = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      uw = {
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
      jw = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      pw = [16]
  },
  7651: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      c: () => jw,
      f: () => Lw
    });
    var Fw = Uw(4302),
      Dw = Uw(4308);
    const uw = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function jw(ww) {
      return ww instanceof HTMLElement && (!!(ww.isContentEditable || ww instanceof HTMLTextAreaElement || ww instanceof HTMLSelectElement) || ww instanceof HTMLInputElement && !uw.has(ww.type))
    }

    function pw(ww) {
      let Pw = null;
      const Uw = Uw => {
          const Dw = jw(Uw);
          Dw !== Pw && (Pw = Dw, ww(Fw.k.UiCapture, Fw.z.Keyboard, 0, 0, Dw ? Fw.z.Keyboard : 0))
        },
        Dw = ww => {
          Uw(ww.target)
        },
        uw = ww => {
          Uw(ww.relatedTarget)
        },
        pw = () => {
          Uw(document.activeElement)
        },
        ow = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Dw, ow), document.addEventListener("focusout", uw, ow), document.addEventListener("keydown", pw, ow), Uw(document.activeElement), () => {
        document.removeEventListener("focusin", Dw, ow), document.removeEventListener("focusout", uw, ow), document.removeEventListener("keydown", pw, ow)
      }
    }
    const ow = new Map;

    function Lw(ww, Pw) {
      var Uw;
      let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      ow.set(Fw, (null !== (Uw = ow.get(Fw)) && void 0 !== Uw ? Uw : 0) & ~ww | Pw & ww);
      let uw = 0;
      for (const Dw of ow.values()) uw |= Dw;
      return (0, Dw.r)(ww, uw & ww)
    }
  },
  12933: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      c: () => uw
    });
    var Fw = Uw(12857);
    const Dw = "Air",
      uw = Object.freeze(new Fw.g(Dw, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);