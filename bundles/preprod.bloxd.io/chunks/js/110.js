export const id = 110;
export const ids = [110];
export const modules = {
  43541: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      h: () => vF
    });
    let HF = Number.NEGATIVE_INFINITY;

    function oF() {
      HF = performance.now()
    }

    function vF(FF, jF) {
      return jF - HF <= FF
    }
  },
  6058: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => IF,
      E: () => JF,
      G: () => WF,
      H: () => tF,
      J: () => XF,
      e: () => YF,
      h: () => DF,
      i: () => TF,
      m: () => MF,
      q: () => yF,
      r: () => bF,
      t: () => RF,
      v: () => hF,
      x: () => QF,
      z: () => mF
    });
    var HF = pF(6062);
    const oF = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let vF = oF;

    function WF(FF) {
      vF = null !== FF && void 0 !== FF ? FF : oF
    }

    function tF() {
      return vF
    }
    const KF = new Set,
      zF = new Set;
    let CF = -1;
    const qF = new Set,
      gF = new Set;
    let iF = 0,
      lF = 0;
    const sF = new Set,
      ZF = new Set;

    function yF(FF) {
      return KF.add(FF), () => {
        KF.delete(FF)
      }
    }

    function JF(FF, jF) {
      for (const HF of KF) try {
        HF(FF)
      } catch (pF) {
        jF(pF)
      }
    }

    function RF(FF) {
      return zF.add(FF), () => {
        zF.delete(FF)
      }
    }

    function DF(FF, jF) {
      const pF = CF < 0 ? 0 : FF - CF;
      CF = FF;
      for (const oF of zF) try {
        oF(pF)
      } catch (HF) {
        jF(HF)
      }
    }

    function hF(FF) {
      return qF.add(FF), () => {
        qF.delete(FF)
      }
    }

    function bF(FF) {
      return gF.add(FF), () => {
        gF.delete(FF)
      }
    }
    let OF = 0;

    function YF(FF) {
      OF += FF
    }

    function XF() {
      const FF = OF;
      return OF = 0, FF
    }

    function QF(FF) {
      return sF.add(FF), () => {
        sF.delete(FF)
      }
    }

    function mF(FF) {
      return ZF.add(FF), () => {
        ZF.delete(FF)
      }
    }

    function IF() {
      iF = 0, lF = 0, CF = -1
    }

    function MF(FF, jF) {
      if ("paced" === FF) return lF += jF, null;
      if ("drawn" !== FF && "skipped" !== FF) return null;
      const pF = jF + lF;
      return lF = 0, pF
    }

    function TF(FF, jF, pF, oF) {
      const vF = (0, HF.j)(jF),
        WF = FF > 0 ? performance.now() : 0;
      for (let HF = 0; HF < FF; HF++)
        for (const FF of sF) try {
          FF()
        } catch (tF) {
          oF(tF)
        }
      if (FF > 0 && YF(performance.now() - WF), null !== pF) {
        for (const FF of qF) try {
          FF(pF)
        } catch (tF) {
          oF(tF)
        }
        iF += pF
      }
      if ("drawn" === jF) {
        const FF = iF;
        iF = 0;
        for (const jF of gF) try {
          jF(FF)
        } catch (tF) {
          oF(tF)
        }
      }
      for (const HF of ZF) try {
        HF(FF, vF)
      } catch (tF) {
        oF(tF)
      }
    }
  },
  43511: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    const HF = {
      stop: () => HF,
      fade: () => HF,
      rate: () => HF,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => HF,
      setPannerAttr: () => HF,
      setPosition: () => HF
    }
  },
  6076: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => KF,
      c: () => vF,
      g: () => tF
    });
    var HF = pF(3518),
      oF = pF(6079);

    function vF(FF) {
      let {
        action: jF,
        flags: pF
      } = FF;
      return "mid-fire" === jF && 0 !== (pF & HF.c.AltLeftClick)
    }
    const WF = new Set;

    function tF(FF) {
      return WF.add(FF), () => {
        WF.delete(FF)
      }
    }

    function KF(FF) {
      const jF = oF.c[255 & FF];
      if (void 0 === jF) return;
      const pF = FF >>> 8 & 255,
        vF = {
          action: jF,
          down: 0 !== (pF & HF.c.Down),
          flags: pF,
          press: FF >>> 16
        };
      for (const HF of WF) HF(vF)
    }
  },
  6079: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      d: () => vF,
      h: () => WF,
      i: () => HF,
      k: () => tF
    });
    const HF = {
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
      oF = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      vF = {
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
      WF = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      tF = [16]
  },
  43548: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      f: () => zF,
      h: () => KF
    });
    var HF = pF(6070),
      oF = pF(3518),
      vF = pF(6085);
    let WF = !1,
      tF = !1;

    function KF(FF) {
      WF = !0;
      try {
        FF()
      } finally {
        WF = !1
      }
    }

    function zF(FF, jF) {
      if (WF) return !1;
      switch (FF) {
        case HF.N.MouseDown:
        case HF.N.MouseUp:
        case HF.N.TouchStart:
        case HF.N.TouchEnd:
        case HF.N.TouchCancel:
        case HF.N.TouchButton:
          return !0;
        case HF.N.KeyDown:
        case HF.N.KeyUp:
          return 0 === (jF & oF.e.Repeat) && !(0, vF.i)(document.activeElement);
        default:
          return !1
      }
    }

    function CF(FF) {
      tF || (tF = !0, queueMicrotask((() => {
        tF = !1, FF()
      })))
    }
  },
  6085: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      i: () => WF,
      j: () => zF
    });
    var HF = pF(3518),
      oF = pF(3524);
    const vF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function WF(FF) {
      return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !vF.has(FF.type))
    }

    function tF(FF) {
      let jF = null;
      const pF = pF => {
          const oF = WF(pF);
          oF !== jF && (jF = oF, FF(HF.g.UiCapture, HF.u.Keyboard, 0, 0, oF ? HF.u.Keyboard : 0))
        },
        oF = FF => {
          pF(FF.target)
        },
        vF = FF => {
          pF(FF.relatedTarget)
        },
        tF = () => {
          pF(document.activeElement)
        },
        KF = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", oF, KF), document.addEventListener("focusout", vF, KF), document.addEventListener("keydown", tF, KF), pF(document.activeElement), () => {
        document.removeEventListener("focusin", oF, KF), document.removeEventListener("focusout", vF, KF), document.removeEventListener("keydown", tF, KF)
      }
    }
    const KF = new Map;

    function zF(FF, jF) {
      var pF;
      let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      KF.set(HF, (null !== (pF = KF.get(HF)) && void 0 !== pF ? pF : 0) & ~FF | jF & FF);
      let vF = 0;
      for (const oF of KF.values()) vF |= oF;
      return (0, oF.C)(FF, vF & FF)
    }
  },
  43612: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    const HF = 2e3
  },
  43616: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      g: () => vF,
      h: () => oF
    });
    let HF = null;

    function oF(FF) {
      HF = FF
    }

    function vF(FF) {
      HF === FF && (HF = null)
    }

    function WF() {
      var FF;
      null === (FF = HF) || void 0 === FF || FF()
    }
  },
  43515: (FF, jF, pF) => {
    function HF(FF, jF) {
      if (!Object.prototype.hasOwnProperty.call(FF, jF)) throw new TypeError("attempted to use private field on non-instance");
      return FF
    }
    pF.d(jF, {
      c: () => HF
    })
  },
  43521: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = 0;

    function oF(FF) {
      return "__private_" + HF++ + "_" + FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);