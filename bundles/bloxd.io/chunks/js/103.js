export const id = 103;
export const ids = [103];
export const modules = {
  5581: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => it,
      D: () => Wt,
      H: () => Dt,
      I: () => vt,
      d: () => Nt,
      f: () => zt,
      h: () => ct,
      i: () => Ht,
      j: () => rt,
      k: () => Bt,
      l: () => Rt,
      o: () => lt,
      s: () => Ot,
      v: () => St,
      y: () => Mt
    });
    var dt = bt(5584);
    const qt = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Kt = qt;

    function Wt(tt) {
      Kt = null !== tt && void 0 !== tt ? tt : qt
    }

    function Dt() {
      return Kt
    }
    const Qt = new Set,
      Ct = new Set;
    let Jt = -1;
    const Vt = new Set,
      pt = new Set;
    let It = 0,
      Tt = 0;
    const nt = new Set,
      ot = new Set;

    function rt(tt) {
      return Qt.add(tt), () => {
        Qt.delete(tt)
      }
    }

    function it(tt, jt) {
      for (const dt of Qt) try {
        dt(tt)
      } catch (bt) {
        jt(bt)
      }
    }

    function Rt(tt) {
      return Ct.add(tt), () => {
        Ct.delete(tt)
      }
    }

    function zt(tt, jt) {
      const bt = Jt < 0 ? 0 : tt - Jt;
      Jt = tt;
      for (const qt of Ct) try {
        qt(bt)
      } catch (dt) {
        jt(dt)
      }
    }

    function lt(tt) {
      return Vt.add(tt), () => {
        Vt.delete(tt)
      }
    }

    function Bt(tt) {
      return pt.add(tt), () => {
        pt.delete(tt)
      }
    }
    let Yt = 0;

    function Nt(tt) {
      Yt += tt
    }

    function vt() {
      const tt = Yt;
      return Yt = 0, tt
    }

    function Ot(tt) {
      return nt.add(tt), () => {
        nt.delete(tt)
      }
    }

    function St(tt) {
      return ot.add(tt), () => {
        ot.delete(tt)
      }
    }

    function Mt() {
      It = 0, Tt = 0, Jt = -1
    }

    function Ht(tt, jt) {
      if ("paced" === tt) return Tt += jt, null;
      if ("drawn" !== tt && "skipped" !== tt) return null;
      const bt = jt + Tt;
      return Tt = 0, bt
    }

    function ct(tt, jt, bt, qt) {
      const Kt = (0, dt.i)(jt),
        Wt = tt > 0 ? performance.now() : 0;
      for (let dt = 0; dt < tt; dt++)
        for (const tt of nt) try {
          tt()
        } catch (Dt) {
          qt(Dt)
        }
      if (tt > 0 && Nt(performance.now() - Wt), null !== bt) {
        for (const tt of Vt) try {
          tt(bt)
        } catch (Dt) {
          qt(Dt)
        }
        It += bt
      }
      if ("drawn" === jt) {
        const tt = It;
        It = 0;
        for (const jt of pt) try {
          jt(tt)
        } catch (Dt) {
          qt(Dt)
        }
      }
      for (const dt of ot) try {
        dt(tt, Kt)
      } catch (Dt) {
        qt(Dt)
      }
    }
  },
  42732: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    const dt = {
      stop: () => dt,
      fade: () => dt,
      rate: () => dt,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => dt,
      setPannerAttr: () => dt,
      setPosition: () => dt
    }
  },
  5596: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt,
      h: () => Kt,
      k: () => Dt
    });
    var dt = bt(3329),
      qt = bt(5600);

    function Kt(tt) {
      let {
        action: jt,
        flags: bt
      } = tt;
      return "mid-fire" === jt && 0 !== (bt & dt.b.AltLeftClick)
    }
    const Wt = new Set;

    function Dt(tt) {
      return Wt.add(tt), () => {
        Wt.delete(tt)
      }
    }

    function Qt(tt) {
      const jt = qt.b[255 & tt];
      if (void 0 === jt) return;
      const bt = tt >>> 8 & 255,
        Kt = {
          action: jt,
          down: 0 !== (bt & dt.b.Down),
          flags: bt,
          press: tt >>> 16
        };
      for (const dt of Wt) dt(Kt)
    }
  },
  5600: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt,
      d: () => Kt,
      f: () => Wt,
      g: () => dt,
      h: () => Dt
    });
    const dt = {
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
      qt = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Kt = {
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
      Wt = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Dt = [16]
  },
  42768: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Jt,
      d: () => Ct,
      f: () => Qt
    });
    var dt = bt(5593),
      qt = bt(3329),
      Kt = bt(5609);
    let Wt = !1,
      Dt = !1;

    function Qt(tt) {
      Wt = !0;
      try {
        tt()
      } finally {
        Wt = !1
      }
    }

    function Ct(tt, jt) {
      if (Wt) return !1;
      switch (tt) {
        case dt.J.MouseDown:
        case dt.J.MouseUp:
        case dt.J.TouchStart:
        case dt.J.TouchEnd:
        case dt.J.TouchCancel:
        case dt.J.TouchButton:
          return !0;
        case dt.J.KeyDown:
        case dt.J.KeyUp:
          return 0 === (jt & qt.e.Repeat) && !(0, Kt.g)(document.activeElement);
        default:
          return !1
      }
    }

    function Jt(tt) {
      Dt || (Dt = !0, queueMicrotask((() => {
        Dt = !1, tt()
      })))
    }
  },
  5609: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      g: () => Wt,
      i: () => Ct
    });
    var dt = bt(3329),
      qt = bt(3335);
    const Kt = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Wt(tt) {
      return tt instanceof HTMLElement && (!!(tt.isContentEditable || tt instanceof HTMLTextAreaElement || tt instanceof HTMLSelectElement) || tt instanceof HTMLInputElement && !Kt.has(tt.type))
    }

    function Dt(tt) {
      let jt = null;
      const bt = bt => {
          const qt = Wt(bt);
          qt !== jt && (jt = qt, tt(dt.h.UiCapture, dt.s.Keyboard, 0, 0, qt ? dt.s.Keyboard : 0))
        },
        qt = tt => {
          bt(tt.target)
        },
        Kt = tt => {
          bt(tt.relatedTarget)
        },
        Dt = () => {
          bt(document.activeElement)
        },
        Qt = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", qt, Qt), document.addEventListener("focusout", Kt, Qt), document.addEventListener("keydown", Dt, Qt), bt(document.activeElement), () => {
        document.removeEventListener("focusin", qt, Qt), document.removeEventListener("focusout", Kt, Qt), document.removeEventListener("keydown", Dt, Qt)
      }
    }
    const Qt = new Map;

    function Ct(tt, jt) {
      var bt;
      let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Qt.set(dt, (null !== (bt = Qt.get(dt)) && void 0 !== bt ? bt : 0) & ~tt | jt & tt);
      let Kt = 0;
      for (const qt of Qt.values()) Kt |= qt;
      return (0, qt.D)(tt, Kt & tt)
    }
  },
  42824: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    const dt = 2e3
  },
  42828: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      h: () => Kt,
      k: () => qt
    });
    let dt = null;

    function qt(tt) {
      dt = tt
    }

    function Kt(tt) {
      dt === tt && (dt = null)
    }

    function Wt() {
      var tt;
      null === (tt = dt) || void 0 === tt || tt()
    }
  },
  42740: (tt, jt, bt) => {
    function dt(tt, jt) {
      if (!Object.prototype.hasOwnProperty.call(tt, jt)) throw new TypeError("attempted to use private field on non-instance");
      return tt
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  42748: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt
    });
    var dt = 0;

    function qt(tt) {
      return "__private_" + dt++ + "_" + tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);