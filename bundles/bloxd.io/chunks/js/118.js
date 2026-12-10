export const id = 118;
export const ids = [118];
export const modules = {
  40599: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      f: () => mr
    });
    const mr = 3,
      xr = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40608: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      i: () => xr
    });
    let mr = () => null;

    function xr(rr) {
      mr = rr
    }

    function Vr(rr, Wr) {
      return mr(rr, Wr)
    }
  },
  6985: (rr, Wr, or) => {
    or.d(Wr, {
      D: () => Lr,
      E: () => Cr,
      G: () => Ar,
      H: () => fr,
      J: () => Dr,
      K: () => Zr,
      N: () => dr,
      Q: () => ar,
      e: () => Fr,
      i: () => Kr,
      l: () => Or,
      n: () => wr,
      r: () => zr,
      v: () => lr,
      z: () => pr
    });
    var mr = or(6992);
    const xr = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Vr = xr;

    function Zr(rr) {
      Vr = null !== rr && void 0 !== rr ? rr : xr
    }

    function dr() {
      return Vr
    }
    const Rr = new Set,
      gr = new Set;
    let Xr = -1;
    const nr = new Set,
      Sr = new Set;
    let Er = 0,
      Br = 0;
    const Nr = new Set,
      Ur = new Set;

    function zr(rr) {
      return Rr.add(rr), () => {
        Rr.delete(rr)
      }
    }

    function Dr(rr, Wr) {
      for (const mr of Rr) try {
        mr(rr)
      } catch (or) {
        Wr(or)
      }
    }

    function pr(rr) {
      return gr.add(rr), () => {
        gr.delete(rr)
      }
    }

    function Kr(rr, Wr) {
      const or = Xr < 0 ? 0 : rr - Xr;
      Xr = rr;
      for (const xr of gr) try {
        xr(or)
      } catch (mr) {
        Wr(mr)
      }
    }

    function Lr(rr) {
      return nr.add(rr), () => {
        nr.delete(rr)
      }
    }

    function lr(rr) {
      return Sr.add(rr), () => {
        Sr.delete(rr)
      }
    }
    let Qr = 0;

    function Fr(rr) {
      Qr += rr
    }

    function ar() {
      const rr = Qr;
      return Qr = 0, rr
    }

    function Cr(rr) {
      return Nr.add(rr), () => {
        Nr.delete(rr)
      }
    }

    function Ar(rr) {
      return Ur.add(rr), () => {
        Ur.delete(rr)
      }
    }

    function fr() {
      Er = 0, Br = 0, Xr = -1
    }

    function wr(rr, Wr) {
      if ("paced" === rr) return Br += Wr, null;
      if ("drawn" !== rr && "skipped" !== rr) return null;
      const or = Wr + Br;
      return Br = 0, or
    }

    function Or(rr, Wr, or, xr) {
      const Vr = (0, mr.i)(Wr),
        Zr = rr > 0 ? performance.now() : 0;
      for (let mr = 0; mr < rr; mr++)
        for (const rr of Nr) try {
          rr()
        } catch (dr) {
          xr(dr)
        }
      if (rr > 0 && Fr(performance.now() - Zr), null !== or) {
        for (const rr of nr) try {
          rr(or)
        } catch (dr) {
          xr(dr)
        }
        Er += or
      }
      if ("drawn" === Wr) {
        const rr = Er;
        Er = 0;
        for (const Wr of Sr) try {
          Wr(rr)
        } catch (dr) {
          xr(dr)
        }
      }
      for (const mr of Ur) try {
        mr(rr, Vr)
      } catch (dr) {
        xr(dr)
      }
    }
  },
  7016: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      e: () => Vr,
      g: () => Zr,
      k: () => mr,
      o: () => dr
    });
    const mr = {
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
      xr = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Vr = {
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
      Zr = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      dr = [16]
  },
  7020: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Zr,
      h: () => gr
    });
    var mr = or(3903),
      xr = or(3911);
    const Vr = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Zr(rr) {
      return rr instanceof HTMLElement && (!!(rr.isContentEditable || rr instanceof HTMLTextAreaElement || rr instanceof HTMLSelectElement) || rr instanceof HTMLInputElement && !Vr.has(rr.type))
    }

    function dr(rr) {
      let Wr = null;
      const or = or => {
          const xr = Zr(or);
          xr !== Wr && (Wr = xr, rr(mr.h.UiCapture, mr.y.Keyboard, 0, 0, xr ? mr.y.Keyboard : 0))
        },
        xr = rr => {
          or(rr.target)
        },
        Vr = rr => {
          or(rr.relatedTarget)
        },
        dr = () => {
          or(document.activeElement)
        },
        Rr = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", xr, Rr), document.addEventListener("focusout", Vr, Rr), document.addEventListener("keydown", dr, Rr), or(document.activeElement), () => {
        document.removeEventListener("focusin", xr, Rr), document.removeEventListener("focusout", Vr, Rr), document.removeEventListener("keydown", dr, Rr)
      }
    }
    const Rr = new Map;

    function gr(rr, Wr) {
      var or;
      let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Rr.set(mr, (null !== (or = Rr.get(mr)) && void 0 !== or ? or : 0) & ~rr | Wr & rr);
      let Vr = 0;
      for (const xr of Rr.values()) Vr |= xr;
      return (0, xr.B)(rr, Vr & rr)
    }
  },
  11969: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      g: () => Vr
    });
    var mr = or(11896);
    const xr = "Air",
      Vr = Object.freeze(new mr.f(xr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);