export const id = 118;
export const ids = [118];
export const modules = {
  40610: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => bf
    });
    const bf = 3,
      ef = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40613: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      h: () => ef
    });
    let bf = () => null;

    function ef(ff) {
      bf = ff
    }

    function Lf(ff, tf) {
      return bf(ff, tf)
    }
  },
  6953: (ff, tf, If) => {
    If.d(tf, {
      A: () => nf,
      B: () => Ef,
      F: () => lf,
      e: () => Kf,
      f: () => rf,
      j: () => Sf,
      k: () => Af,
      l: () => wf,
      m: () => Of,
      p: () => Jf,
      q: () => Tf,
      t: () => Bf,
      v: () => Qf,
      w: () => Yf,
      x: () => Uf
    });
    var bf = If(6955);
    const ef = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Lf = ef;

    function nf(ff) {
      Lf = null !== ff && void 0 !== ff ? ff : ef
    }

    function Ef() {
      return Lf
    }
    const af = new Set,
      df = new Set;
    let sf = -1;
    const Df = new Set,
      zf = new Set;
    let uf = 0,
      Xf = 0;
    const of = new Set, Cf = new Set;

    function wf(ff) {
      return af.add(ff), () => {
        af.delete(ff)
      }
    }

    function Uf(ff, tf) {
      for (const bf of af) try {
        bf(ff)
      } catch (If) {
        tf(If)
      }
    }

    function Jf(ff) {
      return df.add(ff), () => {
        df.delete(ff)
      }
    }

    function rf(ff, tf) {
      const If = sf < 0 ? 0 : ff - sf;
      sf = ff;
      for (const ef of df) try {
        ef(If)
      } catch (bf) {
        tf(bf)
      }
    }

    function Tf(ff) {
      return Df.add(ff), () => {
        Df.delete(ff)
      }
    }

    function Of(ff) {
      return zf.add(ff), () => {
        zf.delete(ff)
      }
    }
    let kf = 0;

    function Kf(ff) {
      kf += ff
    }

    function lf() {
      const ff = kf;
      return kf = 0, ff
    }

    function Bf(ff) {
      return of.add(ff), () => {
        of.delete(ff)
      }
    }

    function Qf(ff) {
      return Cf.add(ff), () => {
        Cf.delete(ff)
      }
    }

    function Yf() {
      uf = 0, Xf = 0, sf = -1
    }

    function Af(ff, tf) {
      if ("paced" === ff) return Xf += tf, null;
      if ("drawn" !== ff && "skipped" !== ff) return null;
      const If = tf + Xf;
      return Xf = 0, If
    }

    function Sf(ff, tf, If, ef) {
      const Lf = (0, bf.k)(tf),
        nf = ff > 0 ? performance.now() : 0;
      for (let bf = 0; bf < ff; bf++)
        for (const ff of of) try {
          ff()
        } catch (Ef) {
          ef(Ef)
        }
      if (ff > 0 && Kf(performance.now() - nf), null !== If) {
        for (const ff of Df) try {
          ff(If)
        } catch (Ef) {
          ef(Ef)
        }
        uf += If
      }
      if ("drawn" === tf) {
        const ff = uf;
        uf = 0;
        for (const tf of zf) try {
          tf(ff)
        } catch (Ef) {
          ef(Ef)
        }
      }
      for (const bf of Cf) try {
        bf(ff, Lf)
      } catch (Ef) {
        ef(Ef)
      }
    }
  },
  6972: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      d: () => Lf,
      h: () => nf,
      i: () => bf,
      m: () => Ef
    });
    const bf = {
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
      ef = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Lf = {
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
      nf = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Ef = [16]
  },
  6974: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      g: () => nf,
      h: () => df
    });
    var bf = If(3924),
      ef = If(3927);
    const Lf = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function nf(ff) {
      return ff instanceof HTMLElement && (!!(ff.isContentEditable || ff instanceof HTMLTextAreaElement || ff instanceof HTMLSelectElement) || ff instanceof HTMLInputElement && !Lf.has(ff.type))
    }

    function Ef(ff) {
      let tf = null;
      const If = If => {
          const ef = nf(If);
          ef !== tf && (tf = ef, ff(bf.l.UiCapture, bf.x.Keyboard, 0, 0, ef ? bf.x.Keyboard : 0))
        },
        ef = ff => {
          If(ff.target)
        },
        Lf = ff => {
          If(ff.relatedTarget)
        },
        Ef = () => {
          If(document.activeElement)
        },
        af = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", ef, af), document.addEventListener("focusout", Lf, af), document.addEventListener("keydown", Ef, af), If(document.activeElement), () => {
        document.removeEventListener("focusin", ef, af), document.removeEventListener("focusout", Lf, af), document.removeEventListener("keydown", Ef, af)
      }
    }
    const af = new Map;

    function df(ff, tf) {
      var If;
      let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      af.set(bf, (null !== (If = af.get(bf)) && void 0 !== If ? If : 0) & ~ff | tf & ff);
      let Lf = 0;
      for (const ef of af.values()) Lf |= ef;
      return (0, ef.x)(ff, Lf & ff)
    }
  },
  11963: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      e: () => Lf
    });
    var bf = If(11880);
    const ef = "Air",
      Lf = Object.freeze(new bf.d(ef, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);