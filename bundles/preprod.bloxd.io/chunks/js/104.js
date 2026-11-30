export const id = 104;
export const ids = [104];
export const modules = {
  43271: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      d: () => PC
    });
    let oC = Number.NEGATIVE_INFINITY;

    function aC() {
      oC = performance.now()
    }

    function PC(CC, DC) {
      return DC - oC <= CC
    }
  },
  5912: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => XC,
      C: () => AC,
      F: () => KC,
      G: () => jC,
      d: () => uC,
      e: () => EC,
      f: () => UC,
      g: () => ZC,
      j: () => iC,
      m: () => nC,
      p: () => RC,
      s: () => xC,
      v: () => SC,
      x: () => BC,
      z: () => sC
    });
    var oC = lC(5920);
    const aC = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let PC = aC;

    function AC(CC) {
      PC = null !== CC && void 0 !== CC ? CC : aC
    }

    function KC() {
      return PC
    }
    const LC = new Set,
      vC = new Set;
    let bC = -1;
    const cC = new Set,
      hC = new Set;
    let kC = 0,
      QC = 0;
    const rC = new Set,
      yC = new Set;

    function iC(CC) {
      return LC.add(CC), () => {
        LC.delete(CC)
      }
    }

    function XC(CC, DC) {
      for (const oC of LC) try {
        oC(CC)
      } catch (lC) {
        DC(lC)
      }
    }

    function RC(CC) {
      return vC.add(CC), () => {
        vC.delete(CC)
      }
    }

    function EC(CC, DC) {
      const lC = bC < 0 ? 0 : CC - bC;
      bC = CC;
      for (const aC of vC) try {
        aC(lC)
      } catch (oC) {
        DC(oC)
      }
    }

    function xC(CC) {
      return cC.add(CC), () => {
        cC.delete(CC)
      }
    }

    function nC(CC) {
      return hC.add(CC), () => {
        hC.delete(CC)
      }
    }
    let wC = 0;

    function uC(CC) {
      wC += CC
    }

    function jC() {
      const CC = wC;
      return wC = 0, CC
    }

    function SC(CC) {
      return rC.add(CC), () => {
        rC.delete(CC)
      }
    }

    function BC(CC) {
      return yC.add(CC), () => {
        yC.delete(CC)
      }
    }

    function sC() {
      kC = 0, QC = 0, bC = -1
    }

    function ZC(CC, DC) {
      if ("paced" === CC) return QC += DC, null;
      if ("drawn" !== CC && "skipped" !== CC) return null;
      const lC = DC + QC;
      return QC = 0, lC
    }

    function UC(CC, DC, lC, aC) {
      const PC = (0, oC.e)(DC),
        AC = CC > 0 ? performance.now() : 0;
      for (let oC = 0; oC < CC; oC++)
        for (const CC of rC) try {
          CC()
        } catch (KC) {
          aC(KC)
        }
      if (CC > 0 && uC(performance.now() - AC), null !== lC) {
        for (const CC of cC) try {
          CC(lC)
        } catch (KC) {
          aC(KC)
        }
        kC += lC
      }
      if ("drawn" === DC) {
        const CC = kC;
        kC = 0;
        for (const DC of hC) try {
          DC(CC)
        } catch (KC) {
          aC(KC)
        }
      }
      for (const oC of yC) try {
        oC(CC, PC)
      } catch (KC) {
        aC(KC)
      }
    }
  },
  43247: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC
    });
    const oC = {
      stop: () => oC,
      fade: () => oC,
      rate: () => oC,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => oC,
      setPannerAttr: () => oC,
      setPosition: () => oC
    }
  },
  5940: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC,
      e: () => PC,
      h: () => KC
    });
    var oC = lC(3533),
      aC = lC(5943);

    function PC(CC) {
      let {
        action: DC,
        flags: lC
      } = CC;
      return "mid-fire" === DC && 0 !== (lC & oC.b.AltLeftClick)
    }
    const AC = new Set;

    function KC(CC) {
      return AC.add(CC), () => {
        AC.delete(CC)
      }
    }

    function LC(CC) {
      const DC = aC.e[255 & CC];
      if (void 0 === DC) return;
      const lC = CC >>> 8 & 255,
        PC = {
          action: DC,
          down: 0 !== (lC & oC.b.Down),
          flags: lC,
          press: CC >>> 16
        };
      for (const oC of AC) oC(PC)
    }
  },
  5943: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      h: () => PC,
      l: () => AC,
      n: () => oC,
      o: () => KC
    });
    const oC = {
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
      aC = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      PC = {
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
      AC = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      KC = [16]
  },
  43280: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => bC,
      g: () => vC,
      k: () => LC
    });
    var oC = lC(5932),
      aC = lC(3533),
      PC = lC(5949);
    let AC = !1,
      KC = !1;

    function LC(CC) {
      AC = !0;
      try {
        CC()
      } finally {
        AC = !1
      }
    }

    function vC(CC, DC) {
      if (AC) return !1;
      switch (CC) {
        case oC.M.MouseDown:
        case oC.M.MouseUp:
        case oC.M.TouchStart:
        case oC.M.TouchEnd:
        case oC.M.TouchCancel:
        case oC.M.TouchButton:
          return !0;
        case oC.M.KeyDown:
        case oC.M.KeyUp:
          return 0 === (DC & aC.c.Repeat) && !(0, PC.d)(document.activeElement);
        default:
          return !1
      }
    }

    function bC(CC) {
      KC || (KC = !0, queueMicrotask((() => {
        KC = !1, CC()
      })))
    }
  },
  5949: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => AC,
      h: () => vC
    });
    var oC = lC(3533),
      aC = lC(3541);
    const PC = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function AC(CC) {
      return CC instanceof HTMLElement && (!!(CC.isContentEditable || CC instanceof HTMLTextAreaElement || CC instanceof HTMLSelectElement) || CC instanceof HTMLInputElement && !PC.has(CC.type))
    }

    function KC(CC) {
      let DC = null;
      const lC = lC => {
          const aC = AC(lC);
          aC !== DC && (DC = aC, CC(oC.f.UiCapture, oC.v.Keyboard, 0, 0, aC ? oC.v.Keyboard : 0))
        },
        aC = CC => {
          lC(CC.target)
        },
        PC = CC => {
          lC(CC.relatedTarget)
        },
        KC = () => {
          lC(document.activeElement)
        },
        LC = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aC, LC), document.addEventListener("focusout", PC, LC), document.addEventListener("keydown", KC, LC), lC(document.activeElement), () => {
        document.removeEventListener("focusin", aC, LC), document.removeEventListener("focusout", PC, LC), document.removeEventListener("keydown", KC, LC)
      }
    }
    const LC = new Map;

    function vC(CC, DC) {
      var lC;
      let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      LC.set(oC, (null !== (lC = LC.get(oC)) && void 0 !== lC ? lC : 0) & ~CC | DC & CC);
      let PC = 0;
      for (const aC of LC.values()) PC |= aC;
      return (0, aC.u)(CC, PC & CC)
    }
  },
  43335: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    const oC = 2e3
  },
  43337: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      e: () => PC,
      f: () => aC
    });
    let oC = null;

    function aC(CC) {
      oC = CC
    }

    function PC(CC) {
      oC === CC && (oC = null)
    }

    function AC() {
      var CC;
      null === (CC = oC) || void 0 === CC || CC()
    }
  },
  43255: (CC, DC, lC) => {
    function oC(CC, DC) {
      if (!Object.prototype.hasOwnProperty.call(CC, DC)) throw new TypeError("attempted to use private field on non-instance");
      return CC
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  43260: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    var oC = 0;

    function aC(CC) {
      return "__private_" + oC++ + "_" + CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);