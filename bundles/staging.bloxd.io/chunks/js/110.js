export const id = 110;
export const ids = [110];
export const modules = {
  43525: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      h: () => Kr
    });
    let pr = Number.NEGATIVE_INFINITY;

    function sr() {
      pr = performance.now()
    }

    function Kr(rr, Lr) {
      return Lr - pr <= rr
    }
  },
  6067: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => Hr,
      C: () => Er,
      D: () => vr,
      E: () => Cr,
      H: () => br,
      L: () => fr,
      d: () => lr,
      h: () => xr,
      k: () => Fr,
      o: () => Yr,
      q: () => Zr,
      t: () => gr,
      v: () => wr,
      w: () => jr,
      y: () => ur
    });
    var pr = tr(6074);
    const sr = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Kr = sr;

    function Cr(rr) {
      Kr = null !== rr && void 0 !== rr ? rr : sr
    }

    function br() {
      return Kr
    }
    const kr = new Set,
      Sr = new Set;
    let Rr = -1;
    const Nr = new Set,
      yr = new Set;
    let qr = 0,
      Br = 0;
    const ar = new Set,
      er = new Set;

    function Zr(rr) {
      return kr.add(rr), () => {
        kr.delete(rr)
      }
    }

    function vr(rr, Lr) {
      for (const pr of kr) try {
        pr(rr)
      } catch (tr) {
        Lr(tr)
      }
    }

    function wr(rr) {
      return Sr.add(rr), () => {
        Sr.delete(rr)
      }
    }

    function xr(rr, Lr) {
      const tr = Rr < 0 ? 0 : rr - Rr;
      Rr = rr;
      for (const sr of Sr) try {
        sr(tr)
      } catch (pr) {
        Lr(pr)
      }
    }

    function jr(rr) {
      return Nr.add(rr), () => {
        Nr.delete(rr)
      }
    }

    function gr(rr) {
      return yr.add(rr), () => {
        yr.delete(rr)
      }
    }
    let cr = 0;

    function lr(rr) {
      cr += rr
    }

    function fr() {
      const rr = cr;
      return cr = 0, rr
    }

    function ur(rr) {
      return ar.add(rr), () => {
        ar.delete(rr)
      }
    }

    function Hr(rr) {
      return er.add(rr), () => {
        er.delete(rr)
      }
    }

    function Er() {
      qr = 0, Br = 0, Rr = -1
    }

    function Yr(rr, Lr) {
      if ("paced" === rr) return Br += Lr, null;
      if ("drawn" !== rr && "skipped" !== rr) return null;
      const tr = Lr + Br;
      return Br = 0, tr
    }

    function Fr(rr, Lr, tr, sr) {
      const Kr = (0, pr.e)(Lr),
        Cr = rr > 0 ? performance.now() : 0;
      for (let pr = 0; pr < rr; pr++)
        for (const rr of ar) try {
          rr()
        } catch (br) {
          sr(br)
        }
      if (rr > 0 && lr(performance.now() - Cr), null !== tr) {
        for (const rr of Nr) try {
          rr(tr)
        } catch (br) {
          sr(br)
        }
        qr += tr
      }
      if ("drawn" === Lr) {
        const rr = qr;
        qr = 0;
        for (const Lr of yr) try {
          Lr(rr)
        } catch (br) {
          sr(br)
        }
      }
      for (const pr of er) try {
        pr(rr, Kr)
      } catch (br) {
        sr(br)
      }
    }
  },
  43501: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    const pr = {
      stop: () => pr,
      fade: () => pr,
      rate: () => pr,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => pr,
      setPannerAttr: () => pr,
      setPosition: () => pr
    }
  },
  6089: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      f: () => Kr,
      h: () => br
    });
    var pr = tr(3609),
      sr = tr(6093);

    function Kr(rr) {
      let {
        action: Lr,
        flags: tr
      } = rr;
      return "mid-fire" === Lr && 0 !== (tr & pr.c.AltLeftClick)
    }
    const Cr = new Set;

    function br(rr) {
      return Cr.add(rr), () => {
        Cr.delete(rr)
      }
    }

    function kr(rr) {
      const Lr = sr.e[255 & rr];
      if (void 0 === Lr) return;
      const tr = rr >>> 8 & 255,
        Kr = {
          action: Lr,
          down: 0 !== (tr & pr.c.Down),
          flags: tr,
          press: rr >>> 16
        };
      for (const pr of Cr) pr(Kr)
    }
  },
  6093: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      f: () => Kr,
      i: () => Cr,
      l: () => pr,
      o: () => br
    });
    const pr = {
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
      sr = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Kr = {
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
      Cr = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      br = [16]
  },
  43530: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Rr,
      e: () => Sr,
      g: () => kr
    });
    var pr = tr(6082),
      sr = tr(3609),
      Kr = tr(6096);
    let Cr = !1,
      br = !1;

    function kr(rr) {
      Cr = !0;
      try {
        rr()
      } finally {
        Cr = !1
      }
    }

    function Sr(rr, Lr) {
      if (Cr) return !1;
      switch (rr) {
        case pr.M.MouseDown:
        case pr.M.MouseUp:
        case pr.M.TouchStart:
        case pr.M.TouchEnd:
        case pr.M.TouchCancel:
        case pr.M.TouchButton:
          return !0;
        case pr.M.KeyDown:
        case pr.M.KeyUp:
          return 0 === (Lr & sr.e.Repeat) && !(0, Kr.g)(document.activeElement);
        default:
          return !1
      }
    }

    function Rr(rr) {
      br || (br = !0, queueMicrotask((() => {
        br = !1, rr()
      })))
    }
  },
  6096: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      g: () => Cr,
      i: () => Sr
    });
    var pr = tr(3609),
      sr = tr(3617);
    const Kr = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Cr(rr) {
      return rr instanceof HTMLElement && (!!(rr.isContentEditable || rr instanceof HTMLTextAreaElement || rr instanceof HTMLSelectElement) || rr instanceof HTMLInputElement && !Kr.has(rr.type))
    }

    function br(rr) {
      let Lr = null;
      const tr = tr => {
          const sr = Cr(tr);
          sr !== Lr && (Lr = sr, rr(pr.f.UiCapture, pr.v.Keyboard, 0, 0, sr ? pr.v.Keyboard : 0))
        },
        sr = rr => {
          tr(rr.target)
        },
        Kr = rr => {
          tr(rr.relatedTarget)
        },
        br = () => {
          tr(document.activeElement)
        },
        kr = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sr, kr), document.addEventListener("focusout", Kr, kr), document.addEventListener("keydown", br, kr), tr(document.activeElement), () => {
        document.removeEventListener("focusin", sr, kr), document.removeEventListener("focusout", Kr, kr), document.removeEventListener("keydown", br, kr)
      }
    }
    const kr = new Map;

    function Sr(rr, Lr) {
      var tr;
      let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      kr.set(pr, (null !== (tr = kr.get(pr)) && void 0 !== tr ? tr : 0) & ~rr | Lr & rr);
      let Kr = 0;
      for (const sr of kr.values()) Kr |= sr;
      return (0, sr.D)(rr, Kr & rr)
    }
  },
  43595: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    const pr = 2e3
  },
  43602: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      i: () => Kr,
      k: () => sr
    });
    let pr = null;

    function sr(rr) {
      pr = rr
    }

    function Kr(rr) {
      pr === rr && (pr = null)
    }

    function Cr() {
      var rr;
      null === (rr = pr) || void 0 === rr || rr()
    }
  },
  43505: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      if (!Object.prototype.hasOwnProperty.call(rr, Lr)) throw new TypeError("attempted to use private field on non-instance");
      return rr
    }
    tr.d(Lr, {
      e: () => pr
    })
  },
  43509: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = 0;

    function sr(rr) {
      return "__private_" + pr++ + "_" + rr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);