export const id = 115;
export const ids = [115];
export const modules = {
  42346: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      f: () => rk
    });
    const rk = 3,
      Yk = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42354: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      e: () => Yk
    });
    let rk = () => null;

    function Yk(kk) {
      rk = kk
    }

    function Qk(kk, Rk) {
      return rk(kk, Rk)
    }
  },
  7786: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => zk,
      E: () => Bk,
      H: () => wk,
      L: () => Tk,
      M: () => Kk,
      c: () => nk,
      f: () => dk,
      g: () => Hk,
      k: () => Fk,
      n: () => bk,
      r: () => Sk,
      s: () => Ik,
      t: () => lk,
      v: () => ak,
      x: () => pk
    });
    var rk = jk(7795);
    const Yk = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Qk = Yk;

    function wk(kk) {
      Qk = null !== kk && void 0 !== kk ? kk : Yk
    }

    function Tk() {
      return Qk
    }
    const ck = new Set,
      yk = new Set;
    let Uk = -1;
    const Ak = new Set,
      Ck = new Set;
    let Ek = 0,
      Gk = 0;
    const Lk = new Set,
      Dk = new Set;

    function bk(kk) {
      return ck.add(kk), () => {
        ck.delete(kk)
      }
    }

    function Bk(kk, Rk) {
      for (const rk of ck) try {
        rk(kk)
      } catch (jk) {
        Rk(jk)
      }
    }

    function Ik(kk) {
      return yk.add(kk), () => {
        yk.delete(kk)
      }
    }

    function dk(kk, Rk) {
      const jk = Uk < 0 ? 0 : kk - Uk;
      Uk = kk;
      for (const Yk of yk) try {
        Yk(jk)
      } catch (rk) {
        Rk(rk)
      }
    }

    function lk(kk) {
      return Ak.add(kk), () => {
        Ak.delete(kk)
      }
    }

    function Sk(kk) {
      return Ck.add(kk), () => {
        Ck.delete(kk)
      }
    }
    let qk = 0;

    function nk(kk) {
      qk += kk
    }

    function Kk() {
      const kk = qk;
      return qk = 0, kk
    }

    function ak(kk) {
      return Lk.add(kk), () => {
        Lk.delete(kk)
      }
    }

    function pk(kk) {
      return Dk.add(kk), () => {
        Dk.delete(kk)
      }
    }

    function zk() {
      Ek = 0, Gk = 0, Uk = -1
    }

    function Fk(kk, Rk) {
      if ("paced" === kk) return Gk += Rk, null;
      if ("drawn" !== kk && "skipped" !== kk) return null;
      const jk = Rk + Gk;
      return Gk = 0, jk
    }

    function Hk(kk, Rk, jk, Yk) {
      const Qk = (0, rk.d)(Rk),
        wk = kk > 0 ? performance.now() : 0;
      for (let rk = 0; rk < kk; rk++)
        for (const kk of Lk) try {
          kk()
        } catch (Tk) {
          Yk(Tk)
        }
      if (kk > 0 && nk(performance.now() - wk), null !== jk) {
        for (const kk of Ak) try {
          kk(jk)
        } catch (Tk) {
          Yk(Tk)
        }
        Ek += jk
      }
      if ("drawn" === Rk) {
        const kk = Ek;
        Ek = 0;
        for (const Rk of Ck) try {
          Rk(kk)
        } catch (Tk) {
          Yk(Tk)
        }
      }
      for (const rk of Dk) try {
        rk(kk, Qk)
      } catch (Tk) {
        Yk(Tk)
      }
    }
  },
  7813: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      c: () => Qk,
      d: () => wk,
      e: () => rk,
      i: () => Tk
    });
    const rk = {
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
      Yk = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Qk = {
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
      wk = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Tk = [16]
  },
  7683: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => wk,
      e: () => yk
    });
    var rk = jk(4281),
      Yk = jk(4290);
    const Qk = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function wk(kk) {
      return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !Qk.has(kk.type))
    }

    function Tk(kk) {
      let Rk = null;
      const jk = jk => {
          const Yk = wk(jk);
          Yk !== Rk && (Rk = Yk, kk(rk.j.UiCapture, rk.w.Keyboard, 0, 0, Yk ? rk.w.Keyboard : 0))
        },
        Yk = kk => {
          jk(kk.target)
        },
        Qk = kk => {
          jk(kk.relatedTarget)
        },
        Tk = () => {
          jk(document.activeElement)
        },
        ck = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Yk, ck), document.addEventListener("focusout", Qk, ck), document.addEventListener("keydown", Tk, ck), jk(document.activeElement), () => {
        document.removeEventListener("focusin", Yk, ck), document.removeEventListener("focusout", Qk, ck), document.removeEventListener("keydown", Tk, ck)
      }
    }
    const ck = new Map;

    function yk(kk, Rk) {
      var jk;
      let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      ck.set(rk, (null !== (jk = ck.get(rk)) && void 0 !== jk ? jk : 0) & ~kk | Rk & kk);
      let Qk = 0;
      for (const Yk of ck.values()) Qk |= Yk;
      return (0, Yk.z)(kk, Qk & kk)
    }
  },
  9791: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      d: () => Qk
    });
    var rk = jk(9713);
    const Yk = "Air",
      Qk = Object.freeze(new rk.e(Yk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);