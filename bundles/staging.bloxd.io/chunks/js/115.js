export const id = 115;
export const ids = [115];
export const modules = {
  42115: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      c: () => Me
    });
    const Me = 3,
      qe = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42122: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      g: () => qe
    });
    let Me = () => null;

    function qe(ee) {
      Me = ee
    }

    function ye(ee, Pe) {
      return Me(ee, Pe)
    }
  },
  7832: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      C: () => Ye,
      E: () => te,
      G: () => Ke,
      b: () => je,
      d: () => Ve,
      e: () => Je,
      i: () => De,
      m: () => He,
      p: () => Se,
      q: () => de,
      s: () => Fe,
      w: () => ze,
      x: () => We,
      y: () => ke,
      z: () => Xe
    });
    var Me = Ne(7841);
    const qe = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let ye = qe;

    function Ye(ee) {
      ye = null !== ee && void 0 !== ee ? ee : qe
    }

    function te() {
      return ye
    }
    const le = new Set,
      se = new Set;
    let Qe = -1;
    const xe = new Set,
      Re = new Set;
    let Le = 0,
      me = 0;
    const he = new Set,
      ue = new Set;

    function He(ee) {
      return le.add(ee), () => {
        le.delete(ee)
      }
    }

    function Xe(ee, Pe) {
      for (const Me of le) try {
        Me(ee)
      } catch (Ne) {
        Pe(Ne)
      }
    }

    function de(ee) {
      return se.add(ee), () => {
        se.delete(ee)
      }
    }

    function Ve(ee, Pe) {
      const Ne = Qe < 0 ? 0 : ee - Qe;
      Qe = ee;
      for (const qe of se) try {
        qe(Ne)
      } catch (Me) {
        Pe(Me)
      }
    }

    function Fe(ee) {
      return xe.add(ee), () => {
        xe.delete(ee)
      }
    }

    function Se(ee) {
      return Re.add(ee), () => {
        Re.delete(ee)
      }
    }
    let Ze = 0;

    function je(ee) {
      Ze += ee
    }

    function Ke() {
      const ee = Ze;
      return Ze = 0, ee
    }

    function ze(ee) {
      return he.add(ee), () => {
        he.delete(ee)
      }
    }

    function We(ee) {
      return ue.add(ee), () => {
        ue.delete(ee)
      }
    }

    function ke() {
      Le = 0, me = 0, Qe = -1
    }

    function De(ee, Pe) {
      if ("paced" === ee) return me += Pe, null;
      if ("drawn" !== ee && "skipped" !== ee) return null;
      const Ne = Pe + me;
      return me = 0, Ne
    }

    function Je(ee, Pe, Ne, qe) {
      const ye = (0, Me.i)(Pe),
        Ye = ee > 0 ? performance.now() : 0;
      for (let Me = 0; Me < ee; Me++)
        for (const ee of he) try {
          ee()
        } catch (te) {
          qe(te)
        }
      if (ee > 0 && je(performance.now() - Ye), null !== Ne) {
        for (const ee of xe) try {
          ee(Ne)
        } catch (te) {
          qe(te)
        }
        Le += Ne
      }
      if ("drawn" === Pe) {
        const ee = Le;
        Le = 0;
        for (const Pe of Re) try {
          Pe(ee)
        } catch (te) {
          qe(te)
        }
      }
      for (const Me of ue) try {
        Me(ee, ye)
      } catch (te) {
        qe(te)
      }
    }
  },
  7864: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      e: () => ye,
      g: () => Ye,
      k: () => Me,
      m: () => te
    });
    const Me = {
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
      qe = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      ye = {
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
      Ye = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      te = [16]
  },
  7721: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      g: () => Ye,
      i: () => se
    });
    var Me = Ne(4223),
      qe = Ne(4231);
    const ye = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ye(ee) {
      return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !ye.has(ee.type))
    }

    function te(ee) {
      let Pe = null;
      const Ne = Ne => {
          const qe = Ye(Ne);
          qe !== Pe && (Pe = qe, ee(Me.g.UiCapture, Me.u.Keyboard, 0, 0, qe ? Me.u.Keyboard : 0))
        },
        qe = ee => {
          Ne(ee.target)
        },
        ye = ee => {
          Ne(ee.relatedTarget)
        },
        te = () => {
          Ne(document.activeElement)
        },
        le = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", qe, le), document.addEventListener("focusout", ye, le), document.addEventListener("keydown", te, le), Ne(document.activeElement), () => {
        document.removeEventListener("focusin", qe, le), document.removeEventListener("focusout", ye, le), document.removeEventListener("keydown", te, le)
      }
    }
    const le = new Map;

    function se(ee, Pe) {
      var Ne;
      let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      le.set(Me, (null !== (Ne = le.get(Me)) && void 0 !== Ne ? Ne : 0) & ~ee | Pe & ee);
      let ye = 0;
      for (const qe of le.values()) ye |= qe;
      return (0, qe.z)(ee, ye & ee)
    }
  },
  9878: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      g: () => ye
    });
    var Me = Ne(9787);
    const qe = "Air",
      ye = Object.freeze(new Me.g(qe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);