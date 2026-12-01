export const id = 104;
export const ids = [104];
export const modules = {
  43512: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      h: () => hx
    });
    let rx = Number.NEGATIVE_INFINITY;

    function Kx() {
      rx = performance.now()
    }

    function hx(xx, Hx) {
      return Hx - rx <= xx
    }
  },
  5939: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => fx,
      F: () => cx,
      J: () => Jx,
      M: () => Fx,
      c: () => Yx,
      e: () => ax,
      h: () => Mx,
      j: () => bx,
      l: () => Ax,
      n: () => zx,
      o: () => Tx,
      q: () => Px,
      r: () => ux,
      v: () => dx,
      x: () => Gx
    });
    var rx = Ox(5948);
    const Kx = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let hx = Kx;

    function cx(xx) {
      hx = null !== xx && void 0 !== xx ? xx : Kx
    }

    function Jx() {
      return hx
    }
    const tx = new Set,
      Sx = new Set;
    let Dx = -1;
    const ox = new Set,
      ix = new Set;
    let Xx = 0,
      Ix = 0;
    const jx = new Set,
      Nx = new Set;

    function Ax(xx) {
      return tx.add(xx), () => {
        tx.delete(xx)
      }
    }

    function fx(xx, Hx) {
      for (const rx of tx) try {
        rx(xx)
      } catch (Ox) {
        Hx(Ox)
      }
    }

    function Tx(xx) {
      return Sx.add(xx), () => {
        Sx.delete(xx)
      }
    }

    function ax(xx, Hx) {
      const Ox = Dx < 0 ? 0 : xx - Dx;
      Dx = xx;
      for (const Kx of Sx) try {
        Kx(Ox)
      } catch (rx) {
        Hx(rx)
      }
    }

    function Px(xx) {
      return ox.add(xx), () => {
        ox.delete(xx)
      }
    }

    function zx(xx) {
      return ix.add(xx), () => {
        ix.delete(xx)
      }
    }
    let Wx = 0;

    function Yx(xx) {
      Wx += xx
    }

    function Fx() {
      const xx = Wx;
      return Wx = 0, xx
    }

    function ux(xx) {
      return jx.add(xx), () => {
        jx.delete(xx)
      }
    }

    function dx(xx) {
      return Nx.add(xx), () => {
        Nx.delete(xx)
      }
    }

    function Gx() {
      Xx = 0, Ix = 0, Dx = -1
    }

    function bx(xx, Hx) {
      if ("paced" === xx) return Ix += Hx, null;
      if ("drawn" !== xx && "skipped" !== xx) return null;
      const Ox = Hx + Ix;
      return Ix = 0, Ox
    }

    function Mx(xx, Hx, Ox, Kx) {
      const hx = (0, rx.i)(Hx),
        cx = xx > 0 ? performance.now() : 0;
      for (let rx = 0; rx < xx; rx++)
        for (const xx of jx) try {
          xx()
        } catch (Jx) {
          Kx(Jx)
        }
      if (xx > 0 && Yx(performance.now() - cx), null !== Ox) {
        for (const xx of ox) try {
          xx(Ox)
        } catch (Jx) {
          Kx(Jx)
        }
        Xx += Ox
      }
      if ("drawn" === Hx) {
        const xx = Xx;
        Xx = 0;
        for (const Hx of ix) try {
          Hx(xx)
        } catch (Jx) {
          Kx(Jx)
        }
      }
      for (const rx of Nx) try {
        rx(xx, hx)
      } catch (Jx) {
        Kx(Jx)
      }
    }
  },
  43485: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    const rx = {
      stop: () => rx,
      fade: () => rx,
      rate: () => rx,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => rx,
      setPannerAttr: () => rx,
      setPosition: () => rx
    }
  },
  5969: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx,
      g: () => hx,
      k: () => Jx
    });
    var rx = Ox(3594),
      Kx = Ox(5978);

    function hx(xx) {
      let {
        action: Hx,
        flags: Ox
      } = xx;
      return "mid-fire" === Hx && 0 !== (Ox & rx.c.AltLeftClick)
    }
    const cx = new Set;

    function Jx(xx) {
      return cx.add(xx), () => {
        cx.delete(xx)
      }
    }

    function tx(xx) {
      const Hx = Kx.b[255 & xx];
      if (void 0 === Hx) return;
      const Ox = xx >>> 8 & 255,
        hx = {
          action: Hx,
          down: 0 !== (Ox & rx.c.Down),
          flags: Ox,
          press: xx >>> 16
        };
      for (const rx of cx) rx(hx)
    }
  },
  5978: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      f: () => hx,
      g: () => cx,
      j: () => rx,
      l: () => Jx
    });
    const rx = {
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
      Kx = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      hx = {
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
      cx = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Jx = [16]
  },
  43521: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      g: () => Sx,
      i: () => tx
    });
    var rx = Ox(5964),
      Kx = Ox(3594),
      hx = Ox(5983);
    let cx = !1,
      Jx = !1;

    function tx(xx) {
      cx = !0;
      try {
        xx()
      } finally {
        cx = !1
      }
    }

    function Sx(xx, Hx) {
      if (cx) return !1;
      switch (xx) {
        case rx.G.MouseDown:
        case rx.G.MouseUp:
        case rx.G.TouchStart:
        case rx.G.TouchEnd:
        case rx.G.TouchCancel:
        case rx.G.TouchButton:
          return !0;
        case rx.G.KeyDown:
        case rx.G.KeyUp:
          return 0 === (Hx & Kx.d.Repeat) && !(0, hx.i)(document.activeElement);
        default:
          return !1
      }
    }

    function Dx(xx) {
      Jx || (Jx = !0, queueMicrotask((() => {
        Jx = !1, xx()
      })))
    }
  },
  5983: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      i: () => cx,
      l: () => Sx
    });
    var rx = Ox(3594),
      Kx = Ox(3602);
    const hx = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function cx(xx) {
      return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !hx.has(xx.type))
    }

    function Jx(xx) {
      let Hx = null;
      const Ox = Ox => {
          const Kx = cx(Ox);
          Kx !== Hx && (Hx = Kx, xx(rx.f.UiCapture, rx.z.Keyboard, 0, 0, Kx ? rx.z.Keyboard : 0))
        },
        Kx = xx => {
          Ox(xx.target)
        },
        hx = xx => {
          Ox(xx.relatedTarget)
        },
        Jx = () => {
          Ox(document.activeElement)
        },
        tx = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Kx, tx), document.addEventListener("focusout", hx, tx), document.addEventListener("keydown", Jx, tx), Ox(document.activeElement), () => {
        document.removeEventListener("focusin", Kx, tx), document.removeEventListener("focusout", hx, tx), document.removeEventListener("keydown", Jx, tx)
      }
    }
    const tx = new Map;

    function Sx(xx, Hx) {
      var Ox;
      let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      tx.set(rx, (null !== (Ox = tx.get(rx)) && void 0 !== Ox ? Ox : 0) & ~xx | Hx & xx);
      let hx = 0;
      for (const Kx of tx.values()) hx |= Kx;
      return (0, Kx.D)(xx, hx & xx)
    }
  },
  43594: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    const rx = 2e3
  },
  43598: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      e: () => hx,
      h: () => Kx
    });
    let rx = null;

    function Kx(xx) {
      rx = xx
    }

    function hx(xx) {
      rx === xx && (rx = null)
    }

    function cx() {
      var xx;
      null === (xx = rx) || void 0 === xx || xx()
    }
  },
  43492: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      if (!Object.prototype.hasOwnProperty.call(xx, Hx)) throw new TypeError("attempted to use private field on non-instance");
      return xx
    }
    Ox.d(Hx, {
      e: () => rx
    })
  },
  43498: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    var rx = 0;

    function Kx(xx) {
      return "__private_" + rx++ + "_" + xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);