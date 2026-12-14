export const id = 118;
export const ids = [118];
export const modules = {
  41605: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      e: () => Zp
    });
    const Zp = 3,
      Tp = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  41613: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      i: () => Tp
    });
    let Zp = () => null;

    function Tp(pp) {
      Zp = pp
    }

    function zp(pp, op) {
      return Zp(pp, op)
    }
  },
  7407: (pp, op, gp) => {
    gp.d(op, {
      D: () => sp,
      H: () => Jp,
      I: () => rp,
      K: () => Op,
      L: () => Dp,
      M: () => Ap,
      c: () => Fp,
      e: () => Vp,
      g: () => kp,
      k: () => Lp,
      m: () => Up,
      q: () => Sp,
      r: () => dp,
      v: () => vp,
      z: () => yp
    });
    var Zp = gp(7411);
    const Tp = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let zp = Tp;

    function Op(pp) {
      zp = null !== pp && void 0 !== pp ? pp : Tp
    }

    function Dp() {
      return zp
    }
    const ap = new Set,
      Bp = new Set;
    let Ip = -1;
    const lp = new Set,
      bp = new Set;
    let jp = 0,
      qp = 0;
    const Cp = new Set,
      ip = new Set;

    function Up(pp) {
      return ap.add(pp), () => {
        ap.delete(pp)
      }
    }

    function rp(pp, op) {
      for (const Zp of ap) try {
        Zp(pp)
      } catch (gp) {
        op(gp)
      }
    }

    function dp(pp) {
      return Bp.add(pp), () => {
        Bp.delete(pp)
      }
    }

    function Vp(pp, op) {
      const gp = Ip < 0 ? 0 : pp - Ip;
      Ip = pp;
      for (const Tp of Bp) try {
        Tp(gp)
      } catch (Zp) {
        op(Zp)
      }
    }

    function vp(pp) {
      return lp.add(pp), () => {
        lp.delete(pp)
      }
    }

    function Sp(pp) {
      return bp.add(pp), () => {
        bp.delete(pp)
      }
    }
    let Rp = 0;

    function Fp(pp) {
      Rp += pp
    }

    function Ap() {
      const pp = Rp;
      return Rp = 0, pp
    }

    function yp(pp) {
      return Cp.add(pp), () => {
        Cp.delete(pp)
      }
    }

    function sp(pp) {
      return ip.add(pp), () => {
        ip.delete(pp)
      }
    }

    function Jp() {
      jp = 0, qp = 0, Ip = -1
    }

    function Lp(pp, op) {
      if ("paced" === pp) return qp += op, null;
      if ("drawn" !== pp && "skipped" !== pp) return null;
      const gp = op + qp;
      return qp = 0, gp
    }

    function kp(pp, op, gp, Tp) {
      const zp = (0, Zp.d)(op),
        Op = pp > 0 ? performance.now() : 0;
      for (let Zp = 0; Zp < pp; Zp++)
        for (const pp of Cp) try {
          pp()
        } catch (Dp) {
          Tp(Dp)
        }
      if (pp > 0 && Fp(performance.now() - Op), null !== gp) {
        for (const pp of lp) try {
          pp(gp)
        } catch (Dp) {
          Tp(Dp)
        }
        jp += gp
      }
      if ("drawn" === op) {
        const pp = jp;
        jp = 0;
        for (const op of bp) try {
          op(pp)
        } catch (Dp) {
          Tp(Dp)
        }
      }
      for (const Zp of ip) try {
        Zp(pp, zp)
      } catch (Dp) {
        Tp(Dp)
      }
    }
  },
  7435: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      f: () => zp,
      h: () => Op,
      i: () => Zp,
      k: () => Dp
    });
    const Zp = {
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
      Tp = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      zp = {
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
      Op = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Dp = [16]
  },
  7443: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      g: () => Op,
      k: () => Bp
    });
    var Zp = gp(4213),
      Tp = gp(4220);
    const zp = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Op(pp) {
      return pp instanceof HTMLElement && (!!(pp.isContentEditable || pp instanceof HTMLTextAreaElement || pp instanceof HTMLSelectElement) || pp instanceof HTMLInputElement && !zp.has(pp.type))
    }

    function Dp(pp) {
      let op = null;
      const gp = gp => {
          const Tp = Op(gp);
          Tp !== op && (op = Tp, pp(Zp.f.UiCapture, Zp.q.Keyboard, 0, 0, Tp ? Zp.q.Keyboard : 0))
        },
        Tp = pp => {
          gp(pp.target)
        },
        zp = pp => {
          gp(pp.relatedTarget)
        },
        Dp = () => {
          gp(document.activeElement)
        },
        ap = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Tp, ap), document.addEventListener("focusout", zp, ap), document.addEventListener("keydown", Dp, ap), gp(document.activeElement), () => {
        document.removeEventListener("focusin", Tp, ap), document.removeEventListener("focusout", zp, ap), document.removeEventListener("keydown", Dp, ap)
      }
    }
    const ap = new Map;

    function Bp(pp, op) {
      var gp;
      let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      ap.set(Zp, (null !== (gp = ap.get(Zp)) && void 0 !== gp ? gp : 0) & ~pp | op & pp);
      let zp = 0;
      for (const Tp of ap.values()) zp |= Tp;
      return (0, Tp.B)(pp, zp & pp)
    }
  },
  12488: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      g: () => zp
    });
    var Zp = gp(12404);
    const Tp = "Air",
      zp = Object.freeze(new Zp.g(Tp, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);