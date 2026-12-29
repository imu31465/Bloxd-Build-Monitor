export const id = 111;
export const ids = [111];
export const modules = {
  43151: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      h: () => Xk
    });
    const Xk = 3,
      Sk = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  43160: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      e: () => Sk
    });
    let Xk = () => null;

    function Sk(kk) {
      Xk = kk
    }

    function Tk(kk, ek) {
      return Xk(kk, ek)
    }
  },
  8602: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => ak,
      H: () => ck,
      I: () => wk,
      K: () => ik,
      N: () => nk,
      d: () => pk,
      g: () => yk,
      k: () => bk,
      o: () => qk,
      q: () => xk,
      t: () => Rk,
      u: () => Ak,
      v: () => Uk,
      w: () => fk,
      z: () => Zk
    });
    var Xk = Ck(8607);
    const Sk = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Tk = Sk;

    function wk(kk) {
      Tk = null !== kk && void 0 !== kk ? kk : Sk
    }

    function ik() {
      return Tk
    }
    const Gk = new Set,
      Vk = new Set;
    let Yk = -1;
    const dk = new Set,
      uk = new Set;
    let Kk = 0,
      Qk = 0;
    const Jk = new Set,
      Pk = new Set;

    function xk(kk) {
      return Gk.add(kk), () => {
        Gk.delete(kk)
      }
    }

    function ck(kk, ek) {
      for (const Xk of Gk) try {
        Xk(kk)
      } catch (Ck) {
        ek(Ck)
      }
    }

    function Ak(kk) {
      return Vk.add(kk), () => {
        Vk.delete(kk)
      }
    }

    function yk(kk, ek) {
      const Ck = Yk < 0 ? 0 : kk - Yk;
      Yk = kk;
      for (const Sk of Vk) try {
        Sk(Ck)
      } catch (Xk) {
        ek(Xk)
      }
    }

    function Uk(kk) {
      return dk.add(kk), () => {
        dk.delete(kk)
      }
    }

    function Rk(kk) {
      return uk.add(kk), () => {
        uk.delete(kk)
      }
    }
    let lk = 0;

    function pk(kk) {
      lk += kk
    }

    function nk() {
      const kk = lk;
      return lk = 0, kk
    }

    function fk(kk) {
      return Jk.add(kk), () => {
        Jk.delete(kk)
      }
    }

    function Zk(kk) {
      return Pk.add(kk), () => {
        Pk.delete(kk)
      }
    }

    function ak() {
      Kk = 0, Qk = 0, Yk = -1
    }

    function qk(kk, ek) {
      if ("paced" === kk) return Qk += ek, null;
      if ("drawn" !== kk && "skipped" !== kk) return null;
      const Ck = ek + Qk;
      return Qk = 0, Ck
    }

    function bk(kk, ek, Ck, Sk) {
      const Tk = (0, Xk.d)(ek),
        wk = kk > 0 ? performance.now() : 0;
      for (let Xk = 0; Xk < kk; Xk++)
        for (const kk of Jk) try {
          kk()
        } catch (ik) {
          Sk(ik)
        }
      if (kk > 0 && pk(performance.now() - wk), null !== Ck) {
        for (const kk of dk) try {
          kk(Ck)
        } catch (ik) {
          Sk(ik)
        }
        Kk += Ck
      }
      if ("drawn" === ek) {
        const kk = Kk;
        Kk = 0;
        for (const ek of uk) try {
          ek(kk)
        } catch (ik) {
          Sk(ik)
        }
      }
      for (const Xk of Pk) try {
        Xk(kk, Tk)
      } catch (ik) {
        Sk(ik)
      }
    }
  },
  8623: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk,
      m: () => wk,
      q: () => Xk,
      r: () => ik
    });
    const Xk = {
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
      Sk = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Tk = {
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
        OpenSettingsPage: [],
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
      ik = [16]
  },
  8398: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      f: () => wk,
      h: () => Vk
    });
    var Xk = Ck(4728),
      Sk = Ck(4737);
    const Tk = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function wk(kk) {
      return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !Tk.has(kk.type))
    }

    function ik(kk) {
      let ek = null;
      const Ck = Ck => {
          const Sk = wk(Ck);
          Sk !== ek && (ek = Sk, kk(Xk.g.UiCapture, Xk.x.Keyboard, 0, 0, Sk ? Xk.x.Keyboard : 0))
        },
        Sk = kk => {
          Ck(kk.target)
        },
        Tk = kk => {
          Ck(kk.relatedTarget)
        },
        ik = () => {
          Ck(document.activeElement)
        },
        Gk = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Sk, Gk), document.addEventListener("focusout", Tk, Gk), document.addEventListener("keydown", ik, Gk), Ck(document.activeElement), () => {
        document.removeEventListener("focusin", Sk, Gk), document.removeEventListener("focusout", Tk, Gk), document.removeEventListener("keydown", ik, Gk)
      }
    }
    const Gk = new Map;

    function Vk(kk, ek) {
      var Ck;
      let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Gk.set(Xk, (null !== (Ck = Gk.get(Xk)) && void 0 !== Ck ? Ck : 0) & ~kk | ek & kk);
      let Tk = 0;
      for (const Sk of Gk.values()) Tk |= Sk;
      return (0, Sk.t)(kk, Tk & kk)
    }
  },
  10682: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => Tk
    });
    var Xk = Ck(10602);
    const Sk = "Air",
      Tk = new Xk.h(Sk, 0, "", (0, Xk.u)(""))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);