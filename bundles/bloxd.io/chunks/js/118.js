export const id = 118;
export const ids = [118];
export const modules = {
  6814: (xx, px, gx) => {
    gx.d(px, {
      A: () => Tx,
      B: () => Cx,
      E: () => Hx,
      I: () => vx,
      K: () => bx,
      L: () => Fx,
      N: () => Lx,
      c: () => ox,
      f: () => Yx,
      h: () => ex,
      l: () => Bx,
      p: () => cx,
      r: () => hx,
      t: () => dx,
      x: () => qx
    });
    var Zx = gx(6816);
    const Px = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ux = Px;

    function bx(xx) {
      Ux = null !== xx && void 0 !== xx ? xx : Px
    }

    function Fx() {
      return Ux
    }
    const fx = new Set,
      zx = new Set;
    let kx = -1;
    const sx = new Set,
      ax = new Set;
    let wx = 0,
      Nx = 0;
    const lx = new Set,
      Ix = new Set;

    function cx(xx) {
      return fx.add(xx), () => {
        fx.delete(xx)
      }
    }

    function vx(xx, px) {
      for (const Zx of fx) try {
        Zx(xx)
      } catch (gx) {
        px(gx)
      }
    }

    function dx(xx) {
      return zx.add(xx), () => {
        zx.delete(xx)
      }
    }

    function Yx(xx, px) {
      const gx = kx < 0 ? 0 : xx - kx;
      kx = xx;
      for (const Px of zx) try {
        Px(gx)
      } catch (Zx) {
        px(Zx)
      }
    }

    function qx(xx) {
      return sx.add(xx), () => {
        sx.delete(xx)
      }
    }

    function hx(xx) {
      return ax.add(xx), () => {
        ax.delete(xx)
      }
    }
    let nx = 0;

    function ox(xx) {
      nx += xx
    }

    function Lx() {
      const xx = nx;
      return nx = 0, xx
    }

    function Tx(xx) {
      return lx.add(xx), () => {
        lx.delete(xx)
      }
    }

    function Cx(xx) {
      return Ix.add(xx), () => {
        Ix.delete(xx)
      }
    }

    function Hx() {
      wx = 0, Nx = 0, kx = -1
    }

    function Bx(xx, px) {
      if ("paced" === xx) return Nx += px, null;
      if ("drawn" !== xx && "skipped" !== xx) return null;
      const gx = px + Nx;
      return Nx = 0, gx
    }

    function ex(xx, px, gx, Px) {
      const Ux = (0, Zx.g)(px),
        bx = xx > 0 ? performance.now() : 0;
      for (let Zx = 0; Zx < xx; Zx++)
        for (const xx of lx) try {
          xx()
        } catch (Fx) {
          Px(Fx)
        }
      if (xx > 0 && ox(performance.now() - bx), null !== gx) {
        for (const xx of sx) try {
          xx(gx)
        } catch (Fx) {
          Px(Fx)
        }
        wx += gx
      }
      if ("drawn" === px) {
        const xx = wx;
        wx = 0;
        for (const px of ax) try {
          px(xx)
        } catch (Fx) {
          Px(Fx)
        }
      }
      for (const Zx of Ix) try {
        Zx(xx, Ux)
      } catch (Fx) {
        Px(Fx)
      }
    }
  },
  6839: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      h: () => Ux,
      j: () => bx,
      k: () => Zx,
      n: () => Fx
    });
    const Zx = {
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
      Px = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ux = {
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
      bx = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Fx = [16]
  },
  44731: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      f: () => Ux,
      i: () => Px
    });
    let Zx = null;

    function Px(xx) {
      Zx = xx
    }

    function Ux(xx) {
      Zx === xx && (Zx = null)
    }

    function bx() {
      var xx;
      null === (xx = Zx) || void 0 === xx || xx()
    }
  },
  6843: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      f: () => bx,
      i: () => zx
    });
    var Zx = gx(3846),
      Px = gx(3851);
    const Ux = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function bx(xx) {
      return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !Ux.has(xx.type))
    }

    function Fx(xx) {
      let px = null;
      const gx = gx => {
          const Px = bx(gx);
          Px !== px && (px = Px, xx(Zx.i.UiCapture, Zx.y.Keyboard, 0, 0, Px ? Zx.y.Keyboard : 0))
        },
        Px = xx => {
          gx(xx.target)
        },
        Ux = xx => {
          gx(xx.relatedTarget)
        },
        Fx = () => {
          gx(document.activeElement)
        },
        fx = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Px, fx), document.addEventListener("focusout", Ux, fx), document.addEventListener("keydown", Fx, fx), gx(document.activeElement), () => {
        document.removeEventListener("focusin", Px, fx), document.removeEventListener("focusout", Ux, fx), document.removeEventListener("keydown", Fx, fx)
      }
    }
    const fx = new Map;

    function zx(xx, px) {
      var gx;
      let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fx.set(Zx, (null !== (gx = fx.get(Zx)) && void 0 !== gx ? gx : 0) & ~xx | px & xx);
      let Ux = 0;
      for (const Px of fx.values()) Ux |= Px;
      return (0, Px.J)(xx, Ux & xx)
    }
  },
  44678: (xx, px, gx) => {
    gx.d(px, {
      $: () => vx,
      B: () => Cx,
      F: () => Lx,
      G: () => nx,
      K: () => Bx,
      L: () => Yx,
      M: () => qx,
      N: () => Ix,
      O: () => Tx,
      P: () => Xx,
      T: () => Nx,
      X: () => Qx,
      db: () => cx,
      e: () => Px,
      f: () => Dx,
      hb: () => dx,
      j: () => yx,
      kb: () => hx,
      l: () => ex,
      n: () => wx,
      q: () => lx,
      s: () => Hx,
      v: () => ox,
      x: () => Jx
    });
    var Zx = gx(3565);
    const Px = {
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

    function Ux(xx, px) {
      return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => px(xx))) : xx : Array.from(xx, (xx => px(xx)))
    }

    function bx(xx) {
      if ("string" !== typeof xx) return xx;
      for (let px = 0; px < xx.length; px++) {
        const gx = xx.charCodeAt(px);
        if (gx >= 55296 && gx <= 57343) return fx.decode(Fx.encode(xx))
      }
      return xx
    }
    const Fx = new TextEncoder,
      fx = new TextDecoder;

    function zx(xx) {
      return xx
    }
    let kx;

    function sx(xx) {
      return null === xx || "object" !== typeof xx ? xx : [bx(xx.policy), bx(xx.hz)]
    }

    function ax(xx) {
      return null === xx || "object" !== typeof xx ? xx : [Ux(xx.kp, zx), Ux(xx.hF, zx)]
    }

    function wx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.vz), bx(px.dz)];
      var px
    }

    function Nx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [px.id, px.Ik];
      var px
    }

    function lx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [px.Yp, bx(px.qp), px.hp, bx(px.Tp), px.ep, px.Xp, px.wb, bx(px.Nb), bx(px.lb)];
      var px
    }

    function Ix(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [Ux(px.bk, zx), px.Fk];
      var px
    }

    function cx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [Ux(px.ak, (xx => bx(xx))), bx(px.wk), px.Nk];
      var px
    }

    function vx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [Ux(px.ub, zx), bx(px.ib), bx(px.rb), px.mb];
      var px
    }

    function dx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.RP), bx(px.AP)];
      var px
    }

    function Yx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.dk)];
      var px
    }

    function qx(xx) {
      return bx(xx)
    }

    function hx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.Yz), bx(px.qz), bx(px.policy), bx(px.hz), Ux(px.nz, (xx => bx(xx)))];
      var px
    }

    function nx(xx) {
      return sx(xx)
    }

    function ox(xx) {
      return sx(xx)
    }

    function Lx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.vF)];
      var px
    }

    function Tx(xx) {
      return xx
    }

    function Cx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.qk), bx(px.hk)];
      var px
    }

    function Hx(xx) {
      return bx(xx)
    }

    function Bx(xx) {
      return ax(xx)
    }

    function ex(xx) {
      return ax(xx)
    }

    function Xx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.Lb)];
      var px
    }

    function yx(xx) {
      return (kx ??= (0, Zx.e)().map((xx => xx.name)), kx).map((px => {
        return "string" === typeof(gx = xx[px]) ? bx(gx) : Ux(gx, zx);
        var gx
      }))
    }

    function Dx(xx) {
      return bx(xx)
    }

    function Jx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.mk), bx(px.Ek)];
      var px
    }

    function Qx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [px.Ab, px.xF, px.pF];
      var px
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);