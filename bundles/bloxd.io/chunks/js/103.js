export const id = 103;
export const ids = [103];
export const modules = {
  5525: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => QX,
      C: () => AX,
      D: () => oX,
      F: () => ZX,
      e: () => WX,
      g: () => uX,
      h: () => MX,
      k: () => VX,
      l: () => bX,
      n: () => SX,
      r: () => TX,
      s: () => jX,
      w: () => JX,
      x: () => pX,
      y: () => BX
    });
    var fX = CX(5532);
    const aX = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let nX = aX;

    function AX(XX) {
      nX = null !== XX && void 0 !== XX ? XX : aX
    }

    function oX() {
      return nX
    }
    const iX = new Set,
      LX = new Set;
    let cX = -1;
    const dX = new Set,
      hX = new Set;
    let PX = 0,
      GX = 0;
    const NX = new Set,
      eX = new Set;

    function bX(XX) {
      return iX.add(XX), () => {
        iX.delete(XX)
      }
    }

    function QX(XX, RX) {
      for (const fX of iX) try {
        fX(XX)
      } catch (CX) {
        RX(CX)
      }
    }

    function TX(XX) {
      return LX.add(XX), () => {
        LX.delete(XX)
      }
    }

    function uX(XX, RX) {
      const CX = cX < 0 ? 0 : XX - cX;
      cX = XX;
      for (const aX of LX) try {
        aX(CX)
      } catch (fX) {
        RX(fX)
      }
    }

    function jX(XX) {
      return dX.add(XX), () => {
        dX.delete(XX)
      }
    }

    function SX(XX) {
      return hX.add(XX), () => {
        hX.delete(XX)
      }
    }
    let zX = 0;

    function WX(XX) {
      zX += XX
    }

    function ZX() {
      const XX = zX;
      return zX = 0, XX
    }

    function JX(XX) {
      return NX.add(XX), () => {
        NX.delete(XX)
      }
    }

    function pX(XX) {
      return eX.add(XX), () => {
        eX.delete(XX)
      }
    }

    function BX() {
      PX = 0, GX = 0, cX = -1
    }

    function VX(XX, RX) {
      if ("paced" === XX) return GX += RX, null;
      if ("drawn" !== XX && "skipped" !== XX) return null;
      const CX = RX + GX;
      return GX = 0, CX
    }

    function MX(XX, RX, CX, aX) {
      const nX = (0, fX.j)(RX),
        AX = XX > 0 ? performance.now() : 0;
      for (let fX = 0; fX < XX; fX++)
        for (const XX of NX) try {
          XX()
        } catch (oX) {
          aX(oX)
        }
      if (XX > 0 && WX(performance.now() - AX), null !== CX) {
        for (const XX of dX) try {
          XX(CX)
        } catch (oX) {
          aX(oX)
        }
        PX += CX
      }
      if ("drawn" === RX) {
        const XX = PX;
        PX = 0;
        for (const RX of hX) try {
          RX(XX)
        } catch (oX) {
          aX(oX)
        }
      }
      for (const fX of eX) try {
        fX(XX, nX)
      } catch (oX) {
        aX(oX)
      }
    }
  },
  42915: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    const fX = {
      stop: () => fX,
      fade: () => fX,
      rate: () => fX,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => fX,
      setPannerAttr: () => fX,
      setPosition: () => fX
    }
  },
  5542: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX,
      i: () => nX,
      k: () => oX
    });
    var fX = CX(3440),
      aX = CX(5548);

    function nX(XX) {
      let {
        action: RX,
        flags: CX
      } = XX;
      return "mid-fire" === RX && 0 !== (CX & fX.e.AltLeftClick)
    }
    const AX = new Set;

    function oX(XX) {
      return AX.add(XX), () => {
        AX.delete(XX)
      }
    }

    function iX(XX) {
      const RX = aX.b[255 & XX];
      if (void 0 === RX) return;
      const CX = XX >>> 8 & 255,
        nX = {
          action: RX,
          down: 0 !== (CX & fX.e.Down),
          flags: CX,
          press: XX >>> 16
        };
      for (const fX of AX) fX(nX)
    }
  },
  5548: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX,
      h: () => AX,
      l: () => fX,
      p: () => oX
    });
    const fX = {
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
      aX = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      nX = {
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
      AX = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      oX = [16]
  },
  42950: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      h: () => LX,
      k: () => iX
    });
    var fX = CX(5538),
      aX = CX(3440),
      nX = CX(5555);
    let AX = !1,
      oX = !1;

    function iX(XX) {
      AX = !0;
      try {
        XX()
      } finally {
        AX = !1
      }
    }

    function LX(XX, RX) {
      if (AX) return !1;
      switch (XX) {
        case fX.O.MouseDown:
        case fX.O.MouseUp:
        case fX.O.TouchStart:
        case fX.O.TouchEnd:
        case fX.O.TouchCancel:
        case fX.O.TouchButton:
          return !0;
        case fX.O.KeyDown:
        case fX.O.KeyUp:
          return 0 === (RX & aX.h.Repeat) && !(0, nX.h)(document.activeElement);
        default:
          return !1
      }
    }

    function cX(XX) {
      oX || (oX = !0, queueMicrotask((() => {
        oX = !1, XX()
      })))
    }
  },
  5555: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => AX,
      l: () => LX
    });
    var fX = CX(3440),
      aX = CX(3442);
    const nX = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function AX(XX) {
      return XX instanceof HTMLElement && (!!(XX.isContentEditable || XX instanceof HTMLTextAreaElement || XX instanceof HTMLSelectElement) || XX instanceof HTMLInputElement && !nX.has(XX.type))
    }

    function oX(XX) {
      let RX = null;
      const CX = CX => {
          const aX = AX(CX);
          aX !== RX && (RX = aX, XX(fX.k.UiCapture, fX.v.Keyboard, 0, 0, aX ? fX.v.Keyboard : 0))
        },
        aX = XX => {
          CX(XX.target)
        },
        nX = XX => {
          CX(XX.relatedTarget)
        },
        oX = () => {
          CX(document.activeElement)
        },
        iX = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aX, iX), document.addEventListener("focusout", nX, iX), document.addEventListener("keydown", oX, iX), CX(document.activeElement), () => {
        document.removeEventListener("focusin", aX, iX), document.removeEventListener("focusout", nX, iX), document.removeEventListener("keydown", oX, iX)
      }
    }
    const iX = new Map;

    function LX(XX, RX) {
      var CX;
      let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      iX.set(fX, (null !== (CX = iX.get(fX)) && void 0 !== CX ? CX : 0) & ~XX | RX & XX);
      let nX = 0;
      for (const aX of iX.values()) nX |= aX;
      return (0, aX.E)(XX, nX & XX)
    }
  },
  43001: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = 2e3
  },
  43010: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      g: () => nX,
      j: () => aX
    });
    let fX = null;

    function aX(XX) {
      fX = XX
    }

    function nX(XX) {
      fX === XX && (fX = null)
    }

    function AX() {
      var XX;
      null === (XX = fX) || void 0 === XX || XX()
    }
  },
  42922: (XX, RX, CX) => {
    function fX(XX, RX) {
      if (!Object.prototype.hasOwnProperty.call(XX, RX)) throw new TypeError("attempted to use private field on non-instance");
      return XX
    }
    CX.d(RX, {
      d: () => fX
    })
  },
  42931: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = 0;

    function aX(XX) {
      return "__private_" + fX++ + "_" + XX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);