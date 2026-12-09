export const id = 119;
export const ids = [119];
export const modules = {
  7131: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => jt,
      D: () => lt,
      F: () => qt,
      I: () => bt,
      K: () => Ut,
      L: () => Mt,
      c: () => Dt,
      g: () => It,
      i: () => st,
      l: () => Xt,
      o: () => it,
      q: () => Yt,
      u: () => ot,
      v: () => Qt,
      y: () => Ct
    });
    var Lt = ht(7136);
    const Rt = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let At = Rt;

    function bt(tt) {
      At = null !== tt && void 0 !== tt ? tt : Rt
    }

    function Ut() {
      return At
    }
    const Gt = new Set,
      et = new Set;
    let kt = -1;
    const mt = new Set,
      Tt = new Set;
    let Ot = 0,
      rt = 0;
    const ft = new Set,
      Kt = new Set;

    function it(tt) {
      return Gt.add(tt), () => {
        Gt.delete(tt)
      }
    }

    function qt(tt, pt) {
      for (const Lt of Gt) try {
        Lt(tt)
      } catch (ht) {
        pt(ht)
      }
    }

    function ot(tt) {
      return et.add(tt), () => {
        et.delete(tt)
      }
    }

    function It(tt, pt) {
      const ht = kt < 0 ? 0 : tt - kt;
      kt = tt;
      for (const Rt of et) try {
        Rt(ht)
      } catch (Lt) {
        pt(Lt)
      }
    }

    function Qt(tt) {
      return mt.add(tt), () => {
        mt.delete(tt)
      }
    }

    function Yt(tt) {
      return Tt.add(tt), () => {
        Tt.delete(tt)
      }
    }
    let Bt = 0;

    function Dt(tt) {
      Bt += tt
    }

    function Mt() {
      const tt = Bt;
      return Bt = 0, tt
    }

    function Ct(tt) {
      return ft.add(tt), () => {
        ft.delete(tt)
      }
    }

    function jt(tt) {
      return Kt.add(tt), () => {
        Kt.delete(tt)
      }
    }

    function lt() {
      Ot = 0, rt = 0, kt = -1
    }

    function Xt(tt, pt) {
      if ("paced" === tt) return rt += pt, null;
      if ("drawn" !== tt && "skipped" !== tt) return null;
      const ht = pt + rt;
      return rt = 0, ht
    }

    function st(tt, pt, ht, Rt) {
      const At = (0, Lt.f)(pt),
        bt = tt > 0 ? performance.now() : 0;
      for (let Lt = 0; Lt < tt; Lt++)
        for (const tt of ft) try {
          tt()
        } catch (Ut) {
          Rt(Ut)
        }
      if (tt > 0 && Dt(performance.now() - bt), null !== ht) {
        for (const tt of mt) try {
          tt(ht)
        } catch (Ut) {
          Rt(Ut)
        }
        Ot += ht
      }
      if ("drawn" === pt) {
        const tt = Ot;
        Ot = 0;
        for (const pt of Tt) try {
          pt(tt)
        } catch (Ut) {
          Rt(Ut)
        }
      }
      for (const Lt of Kt) try {
        Lt(tt, At)
      } catch (Ut) {
        Rt(Ut)
      }
    }
  },
  7153: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At,
      d: () => bt,
      f: () => Lt,
      g: () => Ut
    });
    const Lt = {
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
      Rt = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      At = {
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
      bt = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Ut = [16]
  },
  45479: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      g: () => At,
      h: () => Rt
    });
    let Lt = null;

    function Rt(tt) {
      Lt = tt
    }

    function At(tt) {
      Lt === tt && (Lt = null)
    }

    function bt() {
      var tt;
      null === (tt = Lt) || void 0 === tt || tt()
    }
  },
  7160: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      f: () => bt,
      h: () => et
    });
    var Lt = ht(3914),
      Rt = ht(3918);
    const At = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function bt(tt) {
      return tt instanceof HTMLElement && (!!(tt.isContentEditable || tt instanceof HTMLTextAreaElement || tt instanceof HTMLSelectElement) || tt instanceof HTMLInputElement && !At.has(tt.type))
    }

    function Ut(tt) {
      let pt = null;
      const ht = ht => {
          const Rt = bt(ht);
          Rt !== pt && (pt = Rt, tt(Lt.f.UiCapture, Lt.w.Keyboard, 0, 0, Rt ? Lt.w.Keyboard : 0))
        },
        Rt = tt => {
          ht(tt.target)
        },
        At = tt => {
          ht(tt.relatedTarget)
        },
        Ut = () => {
          ht(document.activeElement)
        },
        Gt = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Rt, Gt), document.addEventListener("focusout", At, Gt), document.addEventListener("keydown", Ut, Gt), ht(document.activeElement), () => {
        document.removeEventListener("focusin", Rt, Gt), document.removeEventListener("focusout", At, Gt), document.removeEventListener("keydown", Ut, Gt)
      }
    }
    const Gt = new Map;

    function et(tt, pt) {
      var ht;
      let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Gt.set(Lt, (null !== (ht = Gt.get(Lt)) && void 0 !== ht ? ht : 0) & ~tt | pt & tt);
      let At = 0;
      for (const Rt of Gt.values()) At |= Rt;
      return (0, Rt.x)(tt, At & tt)
    }
  },
  45432: (tt, pt, ht) => {
    ht.d(pt, {
      $: () => ot,
      C: () => Xt,
      F: () => It,
      J: () => Qt,
      N: () => Kt,
      O: () => Ct,
      Q: () => dt,
      U: () => rt,
      V: () => gt,
      Y: () => qt,
      _: () => it,
      ab: () => Yt,
      c: () => Rt,
      f: () => ut,
      g: () => Wt,
      i: () => st,
      k: () => Ot,
      l: () => ft,
      m: () => lt,
      p: () => Dt,
      t: () => Pt,
      w: () => jt,
      x: () => Mt,
      y: () => Bt
    });
    var Lt = ht(3623);
    const Rt = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function At(tt, pt) {
      return !ArrayBuffer.isView(tt) || tt instanceof DataView ? Array.isArray(tt) ? tt.map((tt => pt(tt))) : tt : Array.from(tt, (tt => pt(tt)))
    }

    function bt(tt) {
      if ("string" !== typeof tt) return tt;
      for (let pt = 0; pt < tt.length; pt++) {
        const ht = tt.charCodeAt(pt);
        if (ht >= 55296 && ht <= 57343) return Gt.decode(Ut.encode(tt))
      }
      return tt
    }
    const Ut = new TextEncoder,
      Gt = new TextDecoder;

    function et(tt) {
      return tt
    }
    let kt;

    function mt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [bt(tt.policy), bt(tt.pk)]
    }

    function Tt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [At(tt.hR, et), At(tt.ie, et)]
    }

    function Ot(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.Jk), bt(pt.tm)];
      var pt
    }

    function rt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [pt.id, pt.Ae];
      var pt
    }

    function ft(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [pt.GR, bt(pt.eR), pt.kR, bt(pt.fR), pt.oR, pt.IR, pt.ib, bt(pt.qb), bt(pt.ob)];
      var pt
    }

    function Kt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [At(pt.Hk, et), pt.Vk];
      var pt
    }

    function it(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [At(pt.Ib, (tt => bt(tt))), bt(pt.Qb), pt.Yb];
      var pt
    }

    function qt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [At(pt.qe, et), bt(pt.oe), bt(pt.Ie), pt.Qe];
      var pt
    }

    function ot(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.HL), bt(pt.VL)];
      var pt
    }

    function It(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.ak)];
      var pt
    }

    function Qt(tt) {
      return bt(tt)
    }

    function Yt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.vk), bt(pt.Zk), bt(pt.policy), bt(pt.pk), At(pt.yk, (tt => bt(tt)))];
      var pt
    }

    function Bt(tt) {
      return mt(tt)
    }

    function Dt(tt) {
      return mt(tt)
    }

    function Mt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.ek)];
      var pt
    }

    function Ct(tt) {
      return tt
    }

    function jt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.qk), bt(pt.Ik)];
      var pt
    }

    function lt(tt) {
      return bt(tt)
    }

    function Xt(tt) {
      return Tt(tt)
    }

    function st(tt) {
      return Tt(tt)
    }

    function dt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.nk)];
      var pt
    }

    function Wt(tt) {
      return (kt ??= (0, Lt.f)().map((tt => tt.name)), kt).map((pt => {
        return "string" === typeof(ht = tt[pt]) ? bt(ht) : At(ht, et);
        var ht
      }))
    }

    function ut(tt) {
      return bt(tt)
    }

    function Pt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.te), bt(pt.pe)];
      var pt
    }

    function gt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [pt.Ck, pt.jk, pt.lk];
      var pt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);