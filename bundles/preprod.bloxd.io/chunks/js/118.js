export const id = 118;
export const ids = [118];
export const modules = {
  6805: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => eb,
      B: () => Kb,
      E: () => ab,
      G: () => Sb,
      K: () => rb,
      N: () => gb,
      c: () => Pb,
      f: () => Nb,
      g: () => Mb,
      j: () => pb,
      k: () => ib,
      n: () => xb,
      o: () => lb,
      s: () => sb,
      w: () => Jb
    });
    var Yb = Qb(6811);
    const Vb = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Hb = Vb;

    function Sb(bb) {
      Hb = null !== bb && void 0 !== bb ? bb : Vb
    }

    function rb() {
      return Hb
    }
    const fb = new Set,
      mb = new Set;
    let Ab = -1;
    const Fb = new Set,
      wb = new Set;
    let Xb = 0,
      Gb = 0;
    const Tb = new Set,
      kb = new Set;

    function ib(bb) {
      return fb.add(bb), () => {
        fb.delete(bb)
      }
    }

    function ab(bb, Lb) {
      for (const Yb of fb) try {
        Yb(bb)
      } catch (Qb) {
        Lb(Qb)
      }
    }

    function lb(bb) {
      return mb.add(bb), () => {
        mb.delete(bb)
      }
    }

    function Nb(bb, Lb) {
      const Qb = Ab < 0 ? 0 : bb - Ab;
      Ab = bb;
      for (const Vb of mb) try {
        Vb(Qb)
      } catch (Yb) {
        Lb(Yb)
      }
    }

    function sb(bb) {
      return Fb.add(bb), () => {
        Fb.delete(bb)
      }
    }

    function xb(bb) {
      return wb.add(bb), () => {
        wb.delete(bb)
      }
    }
    let zb = 0;

    function Pb(bb) {
      zb += bb
    }

    function gb() {
      const bb = zb;
      return zb = 0, bb
    }

    function Jb(bb) {
      return Tb.add(bb), () => {
        Tb.delete(bb)
      }
    }

    function eb(bb) {
      return kb.add(bb), () => {
        kb.delete(bb)
      }
    }

    function Kb() {
      Xb = 0, Gb = 0, Ab = -1
    }

    function pb(bb, Lb) {
      if ("paced" === bb) return Gb += Lb, null;
      if ("drawn" !== bb && "skipped" !== bb) return null;
      const Qb = Lb + Gb;
      return Gb = 0, Qb
    }

    function Mb(bb, Lb, Qb, Vb) {
      const Hb = (0, Yb.j)(Lb),
        Sb = bb > 0 ? performance.now() : 0;
      for (let Yb = 0; Yb < bb; Yb++)
        for (const bb of Tb) try {
          bb()
        } catch (rb) {
          Vb(rb)
        }
      if (bb > 0 && Pb(performance.now() - Sb), null !== Qb) {
        for (const bb of Fb) try {
          bb(Qb)
        } catch (rb) {
          Vb(rb)
        }
        Xb += Qb
      }
      if ("drawn" === Lb) {
        const bb = Xb;
        Xb = 0;
        for (const Lb of wb) try {
          Lb(bb)
        } catch (rb) {
          Vb(rb)
        }
      }
      for (const Yb of kb) try {
        Yb(bb, Hb)
      } catch (rb) {
        Vb(rb)
      }
    }
  },
  6830: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb,
      i: () => Sb,
      k: () => Yb,
      n: () => rb
    });
    const Yb = {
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
      Vb = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Hb = {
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
      Sb = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      rb = [16]
  },
  44832: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      i: () => Hb,
      j: () => Vb
    });
    let Yb = null;

    function Vb(bb) {
      Yb = bb
    }

    function Hb(bb) {
      Yb === bb && (Yb = null)
    }

    function Sb() {
      var bb;
      null === (bb = Yb) || void 0 === bb || bb()
    }
  },
  6832: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Sb,
      i: () => mb
    });
    var Yb = Qb(3789),
      Vb = Qb(3796);
    const Hb = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Sb(bb) {
      return bb instanceof HTMLElement && (!!(bb.isContentEditable || bb instanceof HTMLTextAreaElement || bb instanceof HTMLSelectElement) || bb instanceof HTMLInputElement && !Hb.has(bb.type))
    }

    function rb(bb) {
      let Lb = null;
      const Qb = Qb => {
          const Vb = Sb(Qb);
          Vb !== Lb && (Lb = Vb, bb(Yb.f.UiCapture, Yb.t.Keyboard, 0, 0, Vb ? Yb.t.Keyboard : 0))
        },
        Vb = bb => {
          Qb(bb.target)
        },
        Hb = bb => {
          Qb(bb.relatedTarget)
        },
        rb = () => {
          Qb(document.activeElement)
        },
        fb = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Vb, fb), document.addEventListener("focusout", Hb, fb), document.addEventListener("keydown", rb, fb), Qb(document.activeElement), () => {
        document.removeEventListener("focusin", Vb, fb), document.removeEventListener("focusout", Hb, fb), document.removeEventListener("keydown", rb, fb)
      }
    }
    const fb = new Map;

    function mb(bb, Lb) {
      var Qb;
      let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fb.set(Yb, (null !== (Qb = fb.get(Yb)) && void 0 !== Qb ? Qb : 0) & ~bb | Lb & bb);
      let Hb = 0;
      for (const Vb of fb.values()) Hb |= Vb;
      return (0, Vb.x)(bb, Hb & bb)
    }
  },
  44786: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      $: () => Ob,
      C: () => gb,
      E: () => zb,
      G: () => pb,
      K: () => Nb,
      O: () => sb,
      S: () => kb,
      T: () => Jb,
      X: () => ob,
      Y: () => Gb,
      cb: () => ab,
      e: () => Vb,
      gb: () => ib,
      h: () => Ib,
      i: () => jb,
      ib: () => lb,
      jb: () => xb,
      k: () => Mb,
      m: () => Xb,
      o: () => Tb,
      r: () => Kb,
      t: () => Pb,
      v: () => Eb,
      z: () => eb
    });
    var Yb = Qb(3493);
    const Vb = {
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

    function Hb(bb, Lb) {
      return !ArrayBuffer.isView(bb) || bb instanceof DataView ? Array.isArray(bb) ? bb.map((bb => Lb(bb))) : bb : Array.from(bb, (bb => Lb(bb)))
    }

    function Sb(bb) {
      if ("string" !== typeof bb) return bb;
      for (let Lb = 0; Lb < bb.length; Lb++) {
        const Qb = bb.charCodeAt(Lb);
        if (Qb >= 55296 && Qb <= 57343) return fb.decode(rb.encode(bb))
      }
      return bb
    }
    const rb = new TextEncoder,
      fb = new TextDecoder;

    function mb(bb) {
      return bb
    }
    let Ab;

    function Fb(bb) {
      return null === bb || "object" !== typeof bb ? bb : [Sb(bb.policy), Sb(bb.Pm)]
    }

    function wb(bb) {
      return null === bb || "object" !== typeof bb ? bb : [Hb(bb.QL, mb), Hb(bb.sr, mb)]
    }

    function Xb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.Nm), Sb(Lb.sm)];
      var Lb
    }

    function Gb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Lb.id, Lb.sA];
      var Lb
    }

    function Tb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Lb.XL, Sb(Lb.GL), Lb.TL, Sb(Lb.aL), Lb.xL, Lb.zL, Lb.SS, Sb(Lb.rS), Sb(Lb.fS)];
      var Lb
    }

    function kb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Hb(Lb.FA, mb), Lb.wA];
      var Lb
    }

    function ib(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Hb(Lb.iA, (bb => Sb(bb))), Sb(Lb.aA), Lb.lA];
      var Lb
    }

    function ab(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Hb(Lb.uS, mb), Sb(Lb.cS), Sb(Lb.yS), Lb.WS];
      var Lb
    }

    function lb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.qV), Sb(Lb.uV)];
      var Lb
    }

    function Nb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.PA)];
      var Lb
    }

    function sb(bb) {
      return Sb(bb)
    }

    function xb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.xm), Sb(Lb.zm), Sb(Lb.policy), Sb(Lb.Pm), Hb(Lb.gm, (bb => Sb(bb)))];
      var Lb
    }

    function zb(bb) {
      return Fb(bb)
    }

    function Pb(bb) {
      return Fb(bb)
    }

    function gb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.ir)];
      var Lb
    }

    function Jb(bb) {
      return bb
    }

    function eb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.JA), Sb(Lb.eA)];
      var Lb
    }

    function Kb(bb) {
      return Sb(bb)
    }

    function pb(bb) {
      return wb(bb)
    }

    function Mb(bb) {
      return wb(bb)
    }

    function ob(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.aS)];
      var Lb
    }

    function jb(bb) {
      return (Ab ??= (0, Yb.d)().map((bb => bb.name)), Ab).map((Lb => {
        return "string" === typeof(Qb = bb[Lb]) ? Sb(Qb) : Hb(Qb, mb);
        var Qb
      }))
    }

    function Ib(bb) {
      return Sb(bb)
    }

    function Eb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.dA), Sb(Lb.bF)];
      var Lb
    }

    function Ob(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Lb.vS, Lb.RS, Lb.dS];
      var Lb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);