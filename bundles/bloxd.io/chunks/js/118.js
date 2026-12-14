export const id = 118;
export const ids = [118];
export const modules = {
  41818: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      g: () => lY
    });
    const lY = 3,
      HY = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  41825: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      c: () => HY
    });
    let lY = () => null;

    function HY(YY) {
      lY = YY
    }

    function vY(YY, QY) {
      return lY(YY, QY)
    }
  },
  7443: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => cY,
      B: () => hY,
      D: () => eY,
      G: () => qY,
      H: () => BY,
      L: () => rY,
      c: () => PY,
      d: () => GY,
      e: () => dY,
      i: () => wY,
      k: () => KY,
      m: () => LY,
      p: () => DY,
      t: () => AY,
      x: () => jY
    });
    var lY = bY(7450);
    const HY = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let vY = HY;

    function qY(YY) {
      vY = null !== YY && void 0 !== YY ? YY : HY
    }

    function BY() {
      return vY
    }
    const VY = new Set,
      yY = new Set;
    let pY = -1;
    const ZY = new Set,
      fY = new Set;
    let CY = 0,
      oY = 0;
    const FY = new Set,
      xY = new Set;

    function KY(YY) {
      return VY.add(YY), () => {
        VY.delete(YY)
      }
    }

    function eY(YY, QY) {
      for (const lY of VY) try {
        lY(YY)
      } catch (bY) {
        QY(bY)
      }
    }

    function DY(YY) {
      return yY.add(YY), () => {
        yY.delete(YY)
      }
    }

    function GY(YY, QY) {
      const bY = pY < 0 ? 0 : YY - pY;
      pY = YY;
      for (const HY of yY) try {
        HY(bY)
      } catch (lY) {
        QY(lY)
      }
    }

    function AY(YY) {
      return ZY.add(YY), () => {
        ZY.delete(YY)
      }
    }

    function LY(YY) {
      return fY.add(YY), () => {
        fY.delete(YY)
      }
    }
    let mY = 0;

    function PY(YY) {
      mY += YY
    }

    function rY() {
      const YY = mY;
      return mY = 0, YY
    }

    function jY(YY) {
      return FY.add(YY), () => {
        FY.delete(YY)
      }
    }

    function cY(YY) {
      return xY.add(YY), () => {
        xY.delete(YY)
      }
    }

    function hY() {
      CY = 0, oY = 0, pY = -1
    }

    function wY(YY, QY) {
      if ("paced" === YY) return oY += QY, null;
      if ("drawn" !== YY && "skipped" !== YY) return null;
      const bY = QY + oY;
      return oY = 0, bY
    }

    function dY(YY, QY, bY, HY) {
      const vY = (0, lY.i)(QY),
        qY = YY > 0 ? performance.now() : 0;
      for (let lY = 0; lY < YY; lY++)
        for (const YY of FY) try {
          YY()
        } catch (BY) {
          HY(BY)
        }
      if (YY > 0 && PY(performance.now() - qY), null !== bY) {
        for (const YY of ZY) try {
          YY(bY)
        } catch (BY) {
          HY(BY)
        }
        CY += bY
      }
      if ("drawn" === QY) {
        const YY = CY;
        CY = 0;
        for (const QY of fY) try {
          QY(YY)
        } catch (BY) {
          HY(BY)
        }
      }
      for (const lY of xY) try {
        lY(YY, vY)
      } catch (BY) {
        HY(BY)
      }
    }
  },
  7479: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => vY,
      g: () => qY,
      h: () => lY,
      j: () => BY
    });
    const lY = {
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
      HY = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      vY = {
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
      qY = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      BY = [16]
  },
  7484: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => qY,
      f: () => yY
    });
    var lY = bY(4127),
      HY = bY(4133);
    const vY = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function qY(YY) {
      return YY instanceof HTMLElement && (!!(YY.isContentEditable || YY instanceof HTMLTextAreaElement || YY instanceof HTMLSelectElement) || YY instanceof HTMLInputElement && !vY.has(YY.type))
    }

    function BY(YY) {
      let QY = null;
      const bY = bY => {
          const HY = qY(bY);
          HY !== QY && (QY = HY, YY(lY.i.UiCapture, lY.x.Keyboard, 0, 0, HY ? lY.x.Keyboard : 0))
        },
        HY = YY => {
          bY(YY.target)
        },
        vY = YY => {
          bY(YY.relatedTarget)
        },
        BY = () => {
          bY(document.activeElement)
        },
        VY = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", HY, VY), document.addEventListener("focusout", vY, VY), document.addEventListener("keydown", BY, VY), bY(document.activeElement), () => {
        document.removeEventListener("focusin", HY, VY), document.removeEventListener("focusout", vY, VY), document.removeEventListener("keydown", BY, VY)
      }
    }
    const VY = new Map;

    function yY(YY, QY) {
      var bY;
      let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      VY.set(lY, (null !== (bY = VY.get(lY)) && void 0 !== bY ? bY : 0) & ~YY | QY & YY);
      let vY = 0;
      for (const HY of VY.values()) vY |= HY;
      return (0, HY.x)(YY, vY & YY)
    }
  },
  12684: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      e: () => vY
    });
    var lY = bY(12597);
    const HY = "Air",
      vY = Object.freeze(new lY.g(HY, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);