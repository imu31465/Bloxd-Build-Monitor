export const id = 114;
export const ids = [114];
export const modules = {
  42566: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      h: () => pI
    });
    const pI = 3,
      rI = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42570: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      f: () => rI
    });
    let pI = () => null;

    function rI(II) {
      pI = II
    }

    function mI(II, JI) {
      return pI(II, JI)
    }
  },
  7844: (II, JI, iI) => {
    iI.d(JI, {
      B: () => FI,
      C: () => NI,
      E: () => HI,
      G: () => EI,
      J: () => gI,
      M: () => nI,
      b: () => cI,
      e: () => hI,
      h: () => VI,
      k: () => AI,
      l: () => XI,
      m: () => KI,
      p: () => qI,
      t: () => ZI,
      x: () => CI
    });
    var pI = iI(7850);
    const rI = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let mI = rI;

    function EI(II) {
      mI = null !== II && void 0 !== II ? II : rI
    }

    function gI() {
      return mI
    }
    const wI = new Set,
      MI = new Set;
    let uI = -1;
    const xI = new Set,
      kI = new Set;
    let eI = 0,
      PI = 0;
    const DI = new Set,
      LI = new Set;

    function XI(II) {
      return wI.add(II), () => {
        wI.delete(II)
      }
    }

    function HI(II, JI) {
      for (const pI of wI) try {
        pI(II)
      } catch (iI) {
        JI(iI)
      }
    }

    function qI(II) {
      return MI.add(II), () => {
        MI.delete(II)
      }
    }

    function hI(II, JI) {
      const iI = uI < 0 ? 0 : II - uI;
      uI = II;
      for (const rI of MI) try {
        rI(iI)
      } catch (pI) {
        JI(pI)
      }
    }

    function ZI(II) {
      return xI.add(II), () => {
        xI.delete(II)
      }
    }

    function KI(II) {
      return kI.add(II), () => {
        kI.delete(II)
      }
    }
    let yI = 0;

    function cI(II) {
      yI += II
    }

    function nI() {
      const II = yI;
      return yI = 0, II
    }

    function CI(II) {
      return DI.add(II), () => {
        DI.delete(II)
      }
    }

    function FI(II) {
      return LI.add(II), () => {
        LI.delete(II)
      }
    }

    function NI() {
      eI = 0, PI = 0, uI = -1
    }

    function AI(II, JI) {
      if ("paced" === II) return PI += JI, null;
      if ("drawn" !== II && "skipped" !== II) return null;
      const iI = JI + PI;
      return PI = 0, iI
    }

    function VI(II, JI, iI, rI) {
      const mI = (0, pI.j)(JI),
        EI = II > 0 ? performance.now() : 0;
      for (let pI = 0; pI < II; pI++)
        for (const II of DI) try {
          II()
        } catch (gI) {
          rI(gI)
        }
      if (II > 0 && cI(performance.now() - EI), null !== iI) {
        for (const II of xI) try {
          II(iI)
        } catch (gI) {
          rI(gI)
        }
        eI += iI
      }
      if ("drawn" === JI) {
        const II = eI;
        eI = 0;
        for (const JI of kI) try {
          JI(II)
        } catch (gI) {
          rI(gI)
        }
      }
      for (const pI of LI) try {
        pI(II, mI)
      } catch (gI) {
        rI(gI)
      }
    }
  },
  7873: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      f: () => mI,
      h: () => EI,
      j: () => pI,
      l: () => gI
    });
    const pI = {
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
      rI = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      mI = {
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
      EI = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      gI = [16]
  },
  7724: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      e: () => EI,
      i: () => MI
    });
    var pI = iI(4343),
      rI = iI(4349);
    const mI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function EI(II) {
      return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !mI.has(II.type))
    }

    function gI(II) {
      let JI = null;
      const iI = iI => {
          const rI = EI(iI);
          rI !== JI && (JI = rI, II(pI.f.UiCapture, pI.t.Keyboard, 0, 0, rI ? pI.t.Keyboard : 0))
        },
        rI = II => {
          iI(II.target)
        },
        mI = II => {
          iI(II.relatedTarget)
        },
        gI = () => {
          iI(document.activeElement)
        },
        wI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", rI, wI), document.addEventListener("focusout", mI, wI), document.addEventListener("keydown", gI, wI), iI(document.activeElement), () => {
        document.removeEventListener("focusin", rI, wI), document.removeEventListener("focusout", mI, wI), document.removeEventListener("keydown", gI, wI)
      }
    }
    const wI = new Map;

    function MI(II, JI) {
      var iI;
      let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      wI.set(pI, (null !== (iI = wI.get(pI)) && void 0 !== iI ? iI : 0) & ~II | JI & II);
      let mI = 0;
      for (const rI of wI.values()) mI |= rI;
      return (0, rI.A)(II, mI & II)
    }
  },
  13119: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      f: () => mI
    });
    var pI = iI(13038);
    const rI = "Air",
      mI = Object.freeze(new pI.g(rI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);