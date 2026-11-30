export const id = 104;
export const ids = [104];
export const modules = {
  43155: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      h: () => Ds
    });
    let Ts = Number.NEGATIVE_INFINITY;

    function ws() {
      Ts = performance.now()
    }

    function Ds(ss, Qs) {
      return Qs - Ts <= ss
    }
  },
  5913: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => ds,
      D: () => es,
      F: () => Ks,
      G: () => ls,
      J: () => hs,
      c: () => ks,
      f: () => Ns,
      g: () => rs,
      j: () => ts,
      k: () => ys,
      o: () => Gs,
      r: () => ns,
      t: () => cs,
      v: () => Zs,
      y: () => Ls
    });
    var Ts = fs(5918);
    const ws = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ds = ws;

    function Ks(ss) {
      Ds = null !== ss && void 0 !== ss ? ss : ws
    }

    function ls() {
      return Ds
    }
    const Fs = new Set,
      vs = new Set;
    let Us = -1;
    const Hs = new Set,
      as = new Set;
    let Bs = 0,
      Os = 0;
    const As = new Set,
      Ms = new Set;

    function ys(ss) {
      return Fs.add(ss), () => {
        Fs.delete(ss)
      }
    }

    function es(ss, Qs) {
      for (const Ts of Fs) try {
        Ts(ss)
      } catch (fs) {
        Qs(fs)
      }
    }

    function ns(ss) {
      return vs.add(ss), () => {
        vs.delete(ss)
      }
    }

    function Ns(ss, Qs) {
      const fs = Us < 0 ? 0 : ss - Us;
      Us = ss;
      for (const ws of vs) try {
        ws(fs)
      } catch (Ts) {
        Qs(Ts)
      }
    }

    function cs(ss) {
      return Hs.add(ss), () => {
        Hs.delete(ss)
      }
    }

    function Gs(ss) {
      return as.add(ss), () => {
        as.delete(ss)
      }
    }
    let Cs = 0;

    function ks(ss) {
      Cs += ss
    }

    function hs() {
      const ss = Cs;
      return Cs = 0, ss
    }

    function Zs(ss) {
      return As.add(ss), () => {
        As.delete(ss)
      }
    }

    function Ls(ss) {
      return Ms.add(ss), () => {
        Ms.delete(ss)
      }
    }

    function ds() {
      Bs = 0, Os = 0, Us = -1
    }

    function ts(ss, Qs) {
      if ("paced" === ss) return Os += Qs, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const fs = Qs + Os;
      return Os = 0, fs
    }

    function rs(ss, Qs, fs, ws) {
      const Ds = (0, Ts.f)(Qs),
        Ks = ss > 0 ? performance.now() : 0;
      for (let Ts = 0; Ts < ss; Ts++)
        for (const ss of As) try {
          ss()
        } catch (ls) {
          ws(ls)
        }
      if (ss > 0 && ks(performance.now() - Ks), null !== fs) {
        for (const ss of Hs) try {
          ss(fs)
        } catch (ls) {
          ws(ls)
        }
        Bs += fs
      }
      if ("drawn" === Qs) {
        const ss = Bs;
        Bs = 0;
        for (const Qs of as) try {
          Qs(ss)
        } catch (ls) {
          ws(ls)
        }
      }
      for (const Ts of Ms) try {
        Ts(ss, Ds)
      } catch (ls) {
        ws(ls)
      }
    }
  },
  43135: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    const Ts = {
      stop: () => Ts,
      fade: () => Ts,
      rate: () => Ts,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ts,
      setPannerAttr: () => Ts,
      setPosition: () => Ts
    }
  },
  5937: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs,
      f: () => Ds,
      i: () => ls
    });
    var Ts = fs(3480),
      ws = fs(5945);

    function Ds(ss) {
      let {
        action: Qs,
        flags: fs
      } = ss;
      return "mid-fire" === Qs && 0 !== (fs & Ts.d.AltLeftClick)
    }
    const Ks = new Set;

    function ls(ss) {
      return Ks.add(ss), () => {
        Ks.delete(ss)
      }
    }

    function Fs(ss) {
      const Qs = ws.d[255 & ss];
      if (void 0 === Qs) return;
      const fs = ss >>> 8 & 255,
        Ds = {
          action: Qs,
          down: 0 !== (fs & Ts.d.Down),
          flags: fs,
          press: ss >>> 16
        };
      for (const Ts of Ks) Ts(Ds)
    }
  },
  5945: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds,
      k: () => Ks,
      o: () => Ts,
      q: () => ls
    });
    const Ts = {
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
      ws = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ds = {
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
      Ks = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      ls = [16]
  },
  43163: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      d: () => vs,
      e: () => Fs
    });
    var Ts = fs(5932),
      ws = fs(3480),
      Ds = fs(5950);
    let Ks = !1,
      ls = !1;

    function Fs(ss) {
      Ks = !0;
      try {
        ss()
      } finally {
        Ks = !1
      }
    }

    function vs(ss, Qs) {
      if (Ks) return !1;
      switch (ss) {
        case Ts.R.MouseDown:
        case Ts.R.MouseUp:
        case Ts.R.TouchStart:
        case Ts.R.TouchEnd:
        case Ts.R.TouchCancel:
        case Ts.R.TouchButton:
          return !0;
        case Ts.R.KeyDown:
        case Ts.R.KeyUp:
          return 0 === (Qs & ws.e.Repeat) && !(0, Ds.d)(document.activeElement);
        default:
          return !1
      }
    }

    function Us(ss) {
      ls || (ls = !0, queueMicrotask((() => {
        ls = !1, ss()
      })))
    }
  },
  5950: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      d: () => Ks,
      h: () => vs
    });
    var Ts = fs(3480),
      ws = fs(3487);
    const Ds = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ks(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Ds.has(ss.type))
    }

    function ls(ss) {
      let Qs = null;
      const fs = fs => {
          const ws = Ks(fs);
          ws !== Qs && (Qs = ws, ss(Ts.g.UiCapture, Ts.A.Keyboard, 0, 0, ws ? Ts.A.Keyboard : 0))
        },
        ws = ss => {
          fs(ss.target)
        },
        Ds = ss => {
          fs(ss.relatedTarget)
        },
        ls = () => {
          fs(document.activeElement)
        },
        Fs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", ws, Fs), document.addEventListener("focusout", Ds, Fs), document.addEventListener("keydown", ls, Fs), fs(document.activeElement), () => {
        document.removeEventListener("focusin", ws, Fs), document.removeEventListener("focusout", Ds, Fs), document.removeEventListener("keydown", ls, Fs)
      }
    }
    const Fs = new Map;

    function vs(ss, Qs) {
      var fs;
      let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Fs.set(Ts, (null !== (fs = Fs.get(Ts)) && void 0 !== fs ? fs : 0) & ~ss | Qs & ss);
      let Ds = 0;
      for (const ws of Fs.values()) Ds |= ws;
      return (0, ws.C)(ss, Ds & ss)
    }
  },
  43228: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    const Ts = 2e3
  },
  43232: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;

    function ws(ss) {
      Ts = ss
    }

    function Ds(ss) {
      Ts === ss && (Ts = null)
    }

    function Ks() {
      var ss;
      null === (ss = Ts) || void 0 === ss || ss()
    }
  },
  43141: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      if (!Object.prototype.hasOwnProperty.call(ss, Qs)) throw new TypeError("attempted to use private field on non-instance");
      return ss
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  43148: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    var Ts = 0;

    function ws(ss) {
      return "__private_" + Ts++ + "_" + ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);