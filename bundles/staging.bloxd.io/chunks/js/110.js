export const id = 110;
export const ids = [110];
export const modules = {
  43742: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Ee
    });
    let Be = Number.NEGATIVE_INFINITY;

    function fe() {
      Be = performance.now()
    }

    function Ee(ee, Me) {
      return Me - Be <= ee
    }
  },
  5934: (ee, Me, Pe) => {
    Pe.d(Me, {
      C: () => ue,
      D: () => Ne,
      G: () => Qe,
      K: () => ve,
      b: () => be,
      c: () => Se,
      f: () => we,
      h: () => oe,
      k: () => Re,
      l: () => Ie,
      m: () => Ze,
      o: () => re,
      r: () => ne,
      u: () => Ae,
      y: () => ae
    });
    var Be = Pe(5936);
    const fe = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ee = fe;

    function Ne(ee) {
      Ee = null !== ee && void 0 !== ee ? ee : fe
    }

    function Qe() {
      return Ee
    }
    const Fe = new Set,
      ge = new Set;
    let Ue = -1;
    const Ke = new Set,
      ke = new Set;
    let ie = 0,
      de = 0;
    const me = new Set,
      Oe = new Set;

    function Re(ee) {
      return Fe.add(ee), () => {
        Fe.delete(ee)
      }
    }

    function ue(ee, Me) {
      for (const Be of Fe) try {
        Be(ee)
      } catch (Pe) {
        Me(Pe)
      }
    }

    function Ze(ee) {
      return ge.add(ee), () => {
        ge.delete(ee)
      }
    }

    function Se(ee, Me) {
      const Pe = Ue < 0 ? 0 : ee - Ue;
      Ue = ee;
      for (const fe of ge) try {
        fe(Pe)
      } catch (Be) {
        Me(Be)
      }
    }

    function re(ee) {
      return Ke.add(ee), () => {
        Ke.delete(ee)
      }
    }

    function Ie(ee) {
      return ke.add(ee), () => {
        ke.delete(ee)
      }
    }
    let De = 0;

    function be(ee) {
      De += ee
    }

    function ve() {
      const ee = De;
      return De = 0, ee
    }

    function ne(ee) {
      return me.add(ee), () => {
        me.delete(ee)
      }
    }

    function Ae(ee) {
      return Oe.add(ee), () => {
        Oe.delete(ee)
      }
    }

    function ae() {
      ie = 0, de = 0, Ue = -1
    }

    function oe(ee, Me) {
      if ("paced" === ee) return de += Me, null;
      if ("drawn" !== ee && "skipped" !== ee) return null;
      const Pe = Me + de;
      return de = 0, Pe
    }

    function we(ee, Me, Pe, fe) {
      const Ee = (0, Be.d)(Me),
        Ne = ee > 0 ? performance.now() : 0;
      for (let Be = 0; Be < ee; Be++)
        for (const ee of me) try {
          ee()
        } catch (Qe) {
          fe(Qe)
        }
      if (ee > 0 && be(performance.now() - Ne), null !== Pe) {
        for (const ee of Ke) try {
          ee(Pe)
        } catch (Qe) {
          fe(Qe)
        }
        ie += Pe
      }
      if ("drawn" === Me) {
        const ee = ie;
        ie = 0;
        for (const Me of ke) try {
          Me(ee)
        } catch (Qe) {
          fe(Qe)
        }
      }
      for (const Be of Oe) try {
        Be(ee, Ee)
      } catch (Qe) {
        fe(Qe)
      }
    }
  },
  43714: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    const Be = {
      stop: () => Be,
      fade: () => Be,
      rate: () => Be,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Be,
      setPannerAttr: () => Be,
      setPosition: () => Be
    }
  },
  5951: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      i: () => Ee,
      k: () => Qe
    });
    var Be = Pe(3501),
      fe = Pe(5959);

    function Ee(ee) {
      let {
        action: Me,
        flags: Pe
      } = ee;
      return "mid-fire" === Me && 0 !== (Pe & Be.d.AltLeftClick)
    }
    const Ne = new Set;

    function Qe(ee) {
      return Ne.add(ee), () => {
        Ne.delete(ee)
      }
    }

    function Fe(ee) {
      const Me = fe.e[255 & ee];
      if (void 0 === Me) return;
      const Pe = ee >>> 8 & 255,
        Ee = {
          action: Me,
          down: 0 !== (Pe & Be.d.Down),
          flags: Pe,
          press: ee >>> 16
        };
      for (const Be of Ne) Be(Ee)
    }
  },
  5959: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Ee,
      j: () => Ne,
      n: () => Be,
      o: () => Qe
    });
    const Be = {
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
      fe = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ee = {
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
      Ne = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Qe = [16]
  },
  43749: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ue,
      d: () => ge,
      g: () => Fe
    });
    var Be = Pe(5949),
      fe = Pe(3501),
      Ee = Pe(5964);
    let Ne = !1,
      Qe = !1;

    function Fe(ee) {
      Ne = !0;
      try {
        ee()
      } finally {
        Ne = !1
      }
    }

    function ge(ee, Me) {
      if (Ne) return !1;
      switch (ee) {
        case Be.G.MouseDown:
        case Be.G.MouseUp:
        case Be.G.TouchStart:
        case Be.G.TouchEnd:
        case Be.G.TouchCancel:
        case Be.G.TouchButton:
          return !0;
        case Be.G.KeyDown:
        case Be.G.KeyUp:
          return 0 === (Me & fe.f.Repeat) && !(0, Ee.f)(document.activeElement);
        default:
          return !1
      }
    }

    function Ue(ee) {
      Qe || (Qe = !0, queueMicrotask((() => {
        Qe = !1, ee()
      })))
    }
  },
  5964: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      f: () => Ne,
      h: () => ge
    });
    var Be = Pe(3501),
      fe = Pe(3506);
    const Ee = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ne(ee) {
      return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !Ee.has(ee.type))
    }

    function Qe(ee) {
      let Me = null;
      const Pe = Pe => {
          const fe = Ne(Pe);
          fe !== Me && (Me = fe, ee(Be.g.UiCapture, Be.A.Keyboard, 0, 0, fe ? Be.A.Keyboard : 0))
        },
        fe = ee => {
          Pe(ee.target)
        },
        Ee = ee => {
          Pe(ee.relatedTarget)
        },
        Qe = () => {
          Pe(document.activeElement)
        },
        Fe = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", fe, Fe), document.addEventListener("focusout", Ee, Fe), document.addEventListener("keydown", Qe, Fe), Pe(document.activeElement), () => {
        document.removeEventListener("focusin", fe, Fe), document.removeEventListener("focusout", Ee, Fe), document.removeEventListener("keydown", Qe, Fe)
      }
    }
    const Fe = new Map;

    function ge(ee, Me) {
      var Pe;
      let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Fe.set(Be, (null !== (Pe = Fe.get(Be)) && void 0 !== Pe ? Pe : 0) & ~ee | Me & ee);
      let Ee = 0;
      for (const fe of Fe.values()) Ee |= fe;
      return (0, fe.B)(ee, Ee & ee)
    }
  },
  43808: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    const Be = 2e3
  },
  43812: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      e: () => Ee,
      h: () => fe
    });
    let Be = null;

    function fe(ee) {
      Be = ee
    }

    function Ee(ee) {
      Be === ee && (Be = null)
    }

    function Ne() {
      var ee;
      null === (ee = Be) || void 0 === ee || ee()
    }
  },
  43718: (ee, Me, Pe) => {
    function Be(ee, Me) {
      if (!Object.prototype.hasOwnProperty.call(ee, Me)) throw new TypeError("attempted to use private field on non-instance");
      return ee
    }
    Pe.d(Me, {
      c: () => Be
    })
  },
  43727: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe
    });
    var Be = 0;

    function fe(ee) {
      return "__private_" + Be++ + "_" + ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);