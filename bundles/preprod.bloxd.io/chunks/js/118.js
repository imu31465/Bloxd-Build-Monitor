export const id = 118;
export const ids = [118];
export const modules = {
  40803: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      h: () => Kx
    });
    const Kx = 3,
      rx = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40808: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      i: () => rx
    });
    let Kx = () => null;

    function rx(xx) {
      Kx = xx
    }

    function vx(xx, Ex) {
      return Kx(xx, Ex)
    }
  },
  7143: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => nx,
      G: () => wx,
      K: () => dx,
      L: () => Bx,
      P: () => ox,
      Q: () => bx,
      e: () => Ax,
      g: () => ux,
      k: () => Fx,
      l: () => Dx,
      p: () => Sx,
      t: () => Rx,
      v: () => Gx,
      x: () => ax,
      z: () => Qx
    });
    var Kx = Hx(7146);
    const rx = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let vx = rx;

    function Bx(xx) {
      vx = null !== xx && void 0 !== xx ? xx : rx
    }

    function ox() {
      return vx
    }
    const fx = new Set,
      cx = new Set;
    let Tx = -1;
    const px = new Set,
      hx = new Set;
    let Px = 0,
      Zx = 0;
    const jx = new Set,
      Yx = new Set;

    function Sx(xx) {
      return fx.add(xx), () => {
        fx.delete(xx)
      }
    }

    function dx(xx, Ex) {
      for (const Kx of fx) try {
        Kx(xx)
      } catch (Hx) {
        Ex(Hx)
      }
    }

    function Gx(xx) {
      return cx.add(xx), () => {
        cx.delete(xx)
      }
    }

    function ux(xx, Ex) {
      const Hx = Tx < 0 ? 0 : xx - Tx;
      Tx = xx;
      for (const rx of cx) try {
        rx(Hx)
      } catch (Kx) {
        Ex(Kx)
      }
    }

    function ax(xx) {
      return px.add(xx), () => {
        px.delete(xx)
      }
    }

    function Rx(xx) {
      return hx.add(xx), () => {
        hx.delete(xx)
      }
    }
    let tx = 0;

    function Ax(xx) {
      tx += xx
    }

    function bx() {
      const xx = tx;
      return tx = 0, xx
    }

    function Qx(xx) {
      return jx.add(xx), () => {
        jx.delete(xx)
      }
    }

    function nx(xx) {
      return Yx.add(xx), () => {
        Yx.delete(xx)
      }
    }

    function wx() {
      Px = 0, Zx = 0, Tx = -1
    }

    function Dx(xx, Ex) {
      if ("paced" === xx) return Zx += Ex, null;
      if ("drawn" !== xx && "skipped" !== xx) return null;
      const Hx = Ex + Zx;
      return Zx = 0, Hx
    }

    function Fx(xx, Ex, Hx, rx) {
      const vx = (0, Kx.j)(Ex),
        Bx = xx > 0 ? performance.now() : 0;
      for (let Kx = 0; Kx < xx; Kx++)
        for (const xx of jx) try {
          xx()
        } catch (ox) {
          rx(ox)
        }
      if (xx > 0 && Ax(performance.now() - Bx), null !== Hx) {
        for (const xx of px) try {
          xx(Hx)
        } catch (ox) {
          rx(ox)
        }
        Px += Hx
      }
      if ("drawn" === Ex) {
        const xx = Px;
        Px = 0;
        for (const Ex of hx) try {
          Ex(xx)
        } catch (ox) {
          rx(ox)
        }
      }
      for (const Kx of Yx) try {
        Kx(xx, vx)
      } catch (ox) {
        rx(ox)
      }
    }
  },
  7162: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      h: () => vx,
      i: () => Bx,
      m: () => Kx,
      q: () => ox
    });
    const Kx = {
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
      rx = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      vx = {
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
      Bx = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      ox = [16]
  },
  7166: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      e: () => Bx,
      f: () => cx
    });
    var Kx = Hx(3998),
      rx = Hx(4003);
    const vx = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Bx(xx) {
      return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !vx.has(xx.type))
    }

    function ox(xx) {
      let Ex = null;
      const Hx = Hx => {
          const rx = Bx(Hx);
          rx !== Ex && (Ex = rx, xx(Kx.g.UiCapture, Kx.B.Keyboard, 0, 0, rx ? Kx.B.Keyboard : 0))
        },
        rx = xx => {
          Hx(xx.target)
        },
        vx = xx => {
          Hx(xx.relatedTarget)
        },
        ox = () => {
          Hx(document.activeElement)
        },
        fx = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", rx, fx), document.addEventListener("focusout", vx, fx), document.addEventListener("keydown", ox, fx), Hx(document.activeElement), () => {
        document.removeEventListener("focusin", rx, fx), document.removeEventListener("focusout", vx, fx), document.removeEventListener("keydown", ox, fx)
      }
    }
    const fx = new Map;

    function cx(xx, Ex) {
      var Hx;
      let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fx.set(Kx, (null !== (Hx = fx.get(Kx)) && void 0 !== Hx ? Hx : 0) & ~xx | Ex & xx);
      let vx = 0;
      for (const rx of fx.values()) vx |= rx;
      return (0, rx.y)(xx, vx & xx)
    }
  },
  12183: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      h: () => vx
    });
    var Kx = Hx(12101);
    const rx = "Air",
      vx = Object.freeze(new Kx.g(rx, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);