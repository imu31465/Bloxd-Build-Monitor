export const id = 115;
export const ids = [115];
export const modules = {
  44303: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      startWasmPadGameplay: () => ls
    });
    xs(44309);
    var fs = xs(44311),
      Bs = xs(44327),
      Gs = xs(2396),
      Ys = xs(44340),
      Xs = xs(6612),
      rs = xs(6592),
      Es = xs(44345),
      qs = xs(39226),
      Ns = xs(6624),
      Ks = xs(44422),
      ws = xs(3825),
      Ls = xs(10906),
      Vs = xs(44319),
      Fs = xs(10880),
      is = xs(42425);
    const Os = ss => {
        const ds = Ns.b.indexOf(ss);
        if (ds < 0) throw new Error(`No core action "${ss}"`);
        return ds
      },
      ps = Os("primary-fire"),
      us = Os("alt-fire"),
      gs = Os("mid-fire"),
      es = Os("jump"),
      Rs = Os("ReloadGun"),
      Ss = Os("SwapCameraZoom"),
      bs = Os("Zoom"),
      Ws = Os("TouchAction1"),
      cs = {
        SpecialAction1: Os("SpecialAction1"),
        SpecialAction2: Os("SpecialAction2")
      },
      Hs = (ss, ds) => {
        (0, ws.r)(Xs.S.PadAction, ss, 0, 0, (0, ws.q)(ds, performance.now()))
      },
      vs = ss => {
        Hs(ss, Ys.pd.Down)
      },
      Us = ss => {
        Hs(ss, 0)
      },
      Ts = ss => {
        vs(ss), Us(ss)
      },
      ys = () => {
        const ss = (0, qs.g)();
        return null !== ss && void 0 !== ss && ss.isCoreRunning ? ss : null
      },
      Zs = ss => Ys.s.playerFlags(ss.api.apiView, 0),
      Cs = ss => null !== ss && Ys.s.targetBlockId(ss.api.apiView, 0) !== Ys._c,
      As = () => {
        const ss = (0, Ls.c)(),
          ds = new Vs.b;
        let xs = !1;
        const fs = (ss, ds) => {
            (0, ws.r)(Xs.S.PadLook, Ys.vd.Rate, ss, ds, 0)
          },
          Bs = () => {
            xs = !1, ds.reset(), fs(0, 0)
          };
        return {
          update: (Bs, Gs, rs) => {
            xs || (ss.discardPending(), xs = !0);
            const Es = (0, Vs.o)(ds, Bs, Gs, rs, performance.now());
            fs(Es.yawRadPerSec, Es.pitchRadPerSec);
            const qs = ss.drainLookDelta();
            0 === qs.bD && 0 === qs.zD || (0, ws.r)(Xs.S.PadLook, Ys.vd.Gyro, qs.bD, qs.zD, 0)
          },
          release: Bs,
          uninstall: Bs
        }
      },
      zs = () => {
        const ss = ys();
        return null !== ss && 0 !== (Zs(ss) & Ys.Cd.PadSneakToggled)
      },
      as = () => {
        const ss = (ss => {
          const ds = ss => function() {
            return (0, Ks.c)(), ss(...arguments)
          };
          return {
            primaryFireDown: ds((ss => (Hs(ps, Ys.pd.Down | (ss ? Ys.pd.Repeat : 0)), 0))),
            primaryFireUp: ds((() => {
              Us(ps)
            })),
            altFireDown: ds((() => (vs(us), 0))),
            altFireUp: ds((() => {
              Us(us)
            })),
            jumpDown: ds((() => {
              Ts(es)
            })),
            specialActionDown: ds((ss => {
              vs(cs[ss])
            })),
            specialActionUp: ds((ss => {
              Us(cs[ss])
            })),
            reloadGun: ds((() => {
              Ts(Rs)
            })),
            dropItem: ds((ss => {
              Hs(Ys.td.Drop, Ys.pd.Down | (ss ? Ys.pd.Stack : 0))
            })),
            swapCameraZoom: ds((() => {
              Ts(Ss)
            })),
            zoom: ds((ss => {
              ss ? vs(bs) : Us(bs)
            })),
            pickBlock: ds((() => (Ts(gs), Cs(ss()))))
          }
        })(ys);
        let ds = !1,
          xs = null;
        const fs = () => {
          var ss;
          null === (ss = xs) || void 0 === ss || ss(), xs = null
        };
        return {
          bodies: () => ss,
          look: As(),
          move: (ss, xs) => {
            var Bs;
            fs();
            const {
              bits: Gs,
              flips: Xs
            } = (ss => {
              if (null === ss) return {
                bits: Ys.ud.Peek,
                flips: 0
              };
              const ds = ss.sneakHeld ? Ys.ud.SneakHeld : 0;
              return "hold" === ss.mode ? {
                bits: ds | Ys.ud.SneakHoldMode,
                flips: ss.sneakTogglePressed ? 1 : 0
              } : {
                bits: ds,
                flips: ss.sneakPressed || ss.sneakTogglePressed ? 1 : 0
              }
            })(xs);
            null !== (Bs = ys()) && void 0 !== Bs && Bs.padMove(ss.x, ss.y, ss.magnitude, ss.headingOffset, (ss => Ys.ud.Active | (ss.jumpHeld ? Ys.ud.JumpHeld : 0) | (ss.jumpPressed ? Ys.ud.JumpPressed : 0) | (ss.running ? Ys.ud.Running : 0) | (ss.sprintHeld ? Ys.ud.SprintHeld : 0))(ss) | Gs, Xs) && (ds = !0), (0, Fs.e)(zs())
          },
          stopMoving: () => {
            var ss;
            ds && (ds = !(null !== (ss = ys()) && void 0 !== ss && ss.padMove(0, 0, 0, 0, 0, 0)), fs(), xs = (0, rs.u)((() => {
              fs(), (0, Fs.e)(zs())
            })))
          },
          uninstall: fs,
          deviceChanged: ss => {
            var xs;
            "touch" === ss ? ((0, Fs.e)(!1), null !== (xs = ys()) && void 0 !== xs && xs.padMove(0, 0, 0, 0, Ys.ud.EndToggle, 0) && (ds = !1)) : "gamepad" === ss && (0, Fs.e)(zs())
          },
          hasPlayer: () => null !== ys(),
          isPlayerDead: () => {
            var ss;
            return !1 === (null === (ss = ys()) || void 0 === ss ? void 0 : ss.localPlayerAlive())
          },
          isReplayMode: () => {
            const ss = ys();
            return null !== ss && 0 !== (Zs(ss) & Ys.Cd.Replay)
          },
          isFreeCameraOn: () => {
            const ss = ys();
            return null !== ss && 0 !== (Zs(ss) & Ys.Cd.FreeCam)
          },
          targetsBlock: () => Cs(ys()),
          selectedSlotEmpty: () => {
            var ss;
            return !(null !== (ss = ys()) && void 0 !== ss && ss.items.er())
          },
          pickBlockAllowed: () => !!Gs.c.get("creative") && !!Gs.c.get("canPickBlocks"),
          zoomAllowed: () => !!Gs.c.get("canUseZoomKey"),
          scrollHotbar: ss => {
            Hs(Ys.td.Hotbar, Ys.pd.Down | (ss > 0 ? Ys.pd.Next : 0))
          },
          hasFullInventory: Es.l,
          hasLobbyTab: () => (0, is.d)({
            lobbyLeaderboardInfo: Gs.c.get("lobbyLeaderboardInfo"),
            lobbyManage: Gs.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ss, ds, xs, fs;
            const Bs = ys();
            return {
              holdingGun: !1 !== (null === Bs || void 0 === Bs ? void 0 : Bs.localPlayerAlive()) && "Gun" === (null === Bs || void 0 === Bs || null === (ss = Bs.items.er()) || void 0 === ss || null === (ds = ss.typeObj) || void 0 === ds ? void 0 : ds.type),
              customButtons: null !== (xs = Gs.c.get("customButtons")) && void 0 !== xs ? xs : null,
              touchscreenActionButton: null !== (fs = Gs.c.get("touchscreenActionButton")) && void 0 !== fs ? fs : null
            }
          },
          pressTouchButton: ss => {
            ss ? vs(Ws) : Us(Ws)
          }
        }
      },
      ls = () => {
        const ss = (0, Bs.b)(as()),
          ds = (0, fs.e)(),
          xs = null;
        return () => {
          ss(), ds(), null === xs || void 0 === xs || xs()
        }
      }
  },
  6592: (ss, ds, xs) => {
    xs.d(ds, {
      B: () => Os,
      E: () => Ys,
      G: () => Xs,
      J: () => bs,
      d: () => Ss,
      h: () => us,
      i: () => Us,
      j: () => vs,
      l: () => is,
      m: () => es,
      p: () => ps,
      t: () => gs,
      u: () => Ws,
      w: () => cs,
      x: () => Hs
    });
    var fs = xs(6595);
    const Bs = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Gs = Bs;

    function Ys(ss) {
      Gs = null !== ss && void 0 !== ss ? ss : Bs
    }

    function Xs() {
      return Gs
    }
    const rs = new Set,
      Es = new Set;
    let qs = -1;
    const Ns = new Set,
      Ks = new Set;
    let ws = 0,
      Ls = 0;
    const Vs = new Set,
      Fs = new Set;

    function is(ss) {
      return rs.add(ss), () => {
        rs.delete(ss)
      }
    }

    function Os(ss, ds) {
      for (const fs of rs) try {
        fs(ss)
      } catch (xs) {
        ds(xs)
      }
    }

    function ps(ss) {
      return Es.add(ss), () => {
        Es.delete(ss)
      }
    }

    function us(ss, ds) {
      const xs = qs < 0 ? 0 : ss - qs;
      qs = ss;
      for (const Bs of Es) try {
        Bs(xs)
      } catch (fs) {
        ds(fs)
      }
    }

    function gs(ss) {
      return Ns.add(ss), () => {
        Ns.delete(ss)
      }
    }

    function es(ss) {
      return Ks.add(ss), () => {
        Ks.delete(ss)
      }
    }
    let Rs = 0;

    function Ss(ss) {
      Rs += ss
    }

    function bs() {
      const ss = Rs;
      return Rs = 0, ss
    }

    function Ws(ss) {
      return Vs.add(ss), () => {
        Vs.delete(ss)
      }
    }

    function cs(ss) {
      return Fs.add(ss), () => {
        Fs.delete(ss)
      }
    }

    function Hs() {
      ws = 0, Ls = 0, qs = -1
    }

    function vs(ss, ds) {
      if ("paced" === ss) return Ls += ds, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const xs = ds + Ls;
      return Ls = 0, xs
    }

    function Us(ss, ds, xs, Bs) {
      const Gs = (0, fs.l)(ds),
        Ys = ss > 0 ? performance.now() : 0;
      for (let fs = 0; fs < ss; fs++)
        for (const ss of Vs) try {
          ss()
        } catch (Xs) {
          Bs(Xs)
        }
      if (ss > 0 && Ss(performance.now() - Ys), null !== xs) {
        for (const ss of Ns) try {
          ss(xs)
        } catch (Xs) {
          Bs(Xs)
        }
        ws += xs
      }
      if ("drawn" === ds) {
        const ss = ws;
        ws = 0;
        for (const ds of Ks) try {
          ds(ss)
        } catch (Xs) {
          Bs(Xs)
        }
      }
      for (const fs of Fs) try {
        fs(ss, Gs)
      } catch (Xs) {
        Bs(Xs)
      }
    }
  },
  6624: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => Gs,
      h: () => Ys,
      i: () => fs,
      m: () => Xs
    });
    const fs = {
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
      Bs = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Gs = {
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
      Ys = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Xs = [16]
  },
  44422: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      e: () => Gs,
      f: () => Bs
    });
    let fs = null;

    function Bs(ss) {
      fs = ss
    }

    function Gs(ss) {
      fs === ss && (fs = null)
    }

    function Ys() {
      var ss;
      null === (ss = fs) || void 0 === ss || ss()
    }
  },
  6629: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      h: () => Ys,
      j: () => Es
    });
    var fs = xs(3820),
      Bs = xs(3825);
    const Gs = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ys(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Gs.has(ss.type))
    }

    function Xs(ss) {
      let ds = null;
      const xs = xs => {
          const Bs = Ys(xs);
          Bs !== ds && (ds = Bs, ss(fs.j.UiCapture, fs.u.Keyboard, 0, 0, Bs ? fs.u.Keyboard : 0))
        },
        Bs = ss => {
          xs(ss.target)
        },
        Gs = ss => {
          xs(ss.relatedTarget)
        },
        Xs = () => {
          xs(document.activeElement)
        },
        rs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Bs, rs), document.addEventListener("focusout", Gs, rs), document.addEventListener("keydown", Xs, rs), xs(document.activeElement), () => {
        document.removeEventListener("focusin", Bs, rs), document.removeEventListener("focusout", Gs, rs), document.removeEventListener("keydown", Xs, rs)
      }
    }
    const rs = new Map;

    function Es(ss, ds) {
      var xs;
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      rs.set(fs, (null !== (xs = rs.get(fs)) && void 0 !== xs ? xs : 0) & ~ss | ds & ss);
      let Gs = 0;
      for (const Bs of rs.values()) Gs |= Bs;
      return (0, Bs.x)(ss, Gs & ss)
    }
  },
  40110: (ss, ds, xs) => {
    function fs(ss) {
      return ss.includes("Leaf Bed")
    }

    function Bs(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !fs(ss)
    }

    function Gs(ss) {
      return ss.includes(" Strongbed")
    }

    function Ys(ss) {
      return fs(ss) || Bs(ss) || Gs(ss)
    }
    xs.d(ds, {
      c: () => Ys,
      e: () => fs,
      h: () => Gs,
      k: () => Bs
    })
  },
  40106: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(40110),
      Bs = xs(11351);
    const Gs = [],
      Ys = [],
      Xs = [],
      rs = [];
    for (const qs of Object.keys(Bs.k))(0, fs.e)(qs) ? Gs.push(qs) : (0, fs.k)(qs) && Ys.push(qs), (0, fs.h)(qs) && Xs.push(qs), (qs.includes(" Bed Head") || qs.includes(" Strongbed Head")) && rs.push(qs);
    const Es = {
      leafBeds: Gs,
      woolBeds: Ys,
      strongBeds: Xs,
      beds: [...Gs, ...Ys, ...Xs],
      bedHeads: rs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8215: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Bs,
      j: () => rs,
      k: () => Gs,
      l: () => Es,
      p: () => fs,
      r: () => Xs
    });
    let fs = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      Bs = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Gs = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Ys = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      Xs = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      rs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    fs.DEFAULT, fs.BOAT, Bs.SPEED, fs.GLIDER, Gs.DIAMOND, fs.BALLOON, Ys.BLACK, fs.SLEEPING, Xs.ROTATION_4, fs.RIDING_MOB, fs.CAR, rs.MOONSTONE_MINING_DRILL, fs.HOVERCRAFT;
    let Es = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);