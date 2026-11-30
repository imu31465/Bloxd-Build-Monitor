export const id = 105;
export const ids = [105];
export const modules = {
  42935: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      startWasmPadGameplay: () => Vs
    });
    fs(42941);
    var Ts = fs(42946),
      ws = fs(42963),
      Ds = fs(2169),
      Ks = fs(42973),
      ls = fs(5932),
      Fs = fs(5913),
      vs = fs(42977),
      Us = fs(38266),
      Hs = fs(5945),
      as = fs(43053),
      Bs = fs(3487),
      Os = fs(10239),
      As = fs(42951),
      Ms = fs(10214),
      ys = fs(41177);
    const es = ss => {
        const Qs = Hs.d.indexOf(ss);
        if (Qs < 0) throw new Error(`No core action "${ss}"`);
        return Qs
      },
      ns = es("primary-fire"),
      Ns = es("alt-fire"),
      cs = es("mid-fire"),
      Gs = es("jump"),
      Cs = es("ReloadGun"),
      ks = es("SwapCameraZoom"),
      hs = es("Zoom"),
      Zs = es("TouchAction1"),
      Ls = {
        SpecialAction1: es("SpecialAction1"),
        SpecialAction2: es("SpecialAction2")
      },
      ds = (ss, Qs) => {
        (0, Bs.w)(ls.R.PadAction, ss, 0, 0, (0, Bs.u)(Qs, performance.now()))
      },
      ts = ss => {
        ds(ss, Ks.nd.Down)
      },
      rs = ss => {
        ds(ss, 0)
      },
      us = ss => {
        ts(ss), rs(ss)
      },
      Is = () => {
        const ss = (0, Us.i)();
        return null !== ss && void 0 !== ss && ss.isCoreRunning ? ss : null
      },
      ps = ss => Ks.s.playerFlags(ss.api.apiView, 0),
      xs = ss => null !== ss && Ks.s.targetBlockId(ss.api.apiView, 0) !== Ks.Tc,
      qs = () => {
        const ss = (0, Os.b)(),
          Qs = new As.e;
        let fs = !1;
        const Ts = (ss, Qs) => {
            (0, Bs.w)(ls.R.PadLook, Ks.td.Rate, ss, Qs, 0)
          },
          ws = () => {
            fs = !1, Qs.reset(), Ts(0, 0)
          };
        return {
          update: (ws, Ds, Fs) => {
            fs || (ss.discardPending(), fs = !0);
            const vs = (0, As.v)(Qs, ws, Ds, Fs, performance.now());
            Ts(vs.yawRadPerSec, vs.pitchRadPerSec);
            const Us = ss.drainLookDelta();
            0 === Us.Qq && 0 === Us.wq || (0, Bs.w)(ls.R.PadLook, Ks.td.Gyro, Us.Qq, Us.wq, 0)
          },
          release: ws,
          uninstall: ws
        }
      },
      ms = () => {
        const ss = Is();
        return null !== ss && 0 !== (ps(ss) & Ks.yd.PadSneakToggled)
      },
      is = () => {
        const ss = (ss => {
          const Qs = ss => function() {
            return (0, as.c)(), ss(...arguments)
          };
          return {
            primaryFireDown: Qs((ss => (ds(ns, Ks.nd.Down | (ss ? Ks.nd.Repeat : 0)), 0))),
            primaryFireUp: Qs((() => {
              rs(ns)
            })),
            altFireDown: Qs((() => (ts(Ns), 0))),
            altFireUp: Qs((() => {
              rs(Ns)
            })),
            jumpDown: Qs((() => {
              us(Gs)
            })),
            specialActionDown: Qs((ss => {
              ts(Ls[ss])
            })),
            specialActionUp: Qs((ss => {
              rs(Ls[ss])
            })),
            reloadGun: Qs((() => {
              us(Cs)
            })),
            dropItem: Qs((ss => {
              ds(Ks.qd.Drop, Ks.nd.Down | (ss ? Ks.nd.Stack : 0))
            })),
            swapCameraZoom: Qs((() => {
              us(ks)
            })),
            zoom: Qs((ss => {
              ss ? ts(hs) : rs(hs)
            })),
            pickBlock: Qs((() => (us(cs), xs(ss()))))
          }
        })(Is);
        let Qs = !1,
          fs = null;
        const Ts = () => {
          var ss;
          null === (ss = fs) || void 0 === ss || ss(), fs = null
        };
        return {
          bodies: () => ss,
          look: qs(),
          move: (ss, fs) => {
            var ws;
            Ts();
            const {
              bits: Ds,
              flips: ls
            } = (ss => {
              if (null === ss) return {
                bits: Ks.sd.Peek,
                flips: 0
              };
              const Qs = ss.sneakHeld ? Ks.sd.SneakHeld : 0;
              return "hold" === ss.mode ? {
                bits: Qs | Ks.sd.SneakHoldMode,
                flips: ss.sneakTogglePressed ? 1 : 0
              } : {
                bits: Qs,
                flips: ss.sneakPressed || ss.sneakTogglePressed ? 1 : 0
              }
            })(fs);
            null !== (ws = Is()) && void 0 !== ws && ws.padMove(ss.x, ss.y, ss.magnitude, ss.headingOffset, (ss => Ks.sd.Active | (ss.jumpHeld ? Ks.sd.JumpHeld : 0) | (ss.jumpPressed ? Ks.sd.JumpPressed : 0) | (ss.running ? Ks.sd.Running : 0) | (ss.sprintHeld ? Ks.sd.SprintHeld : 0))(ss) | Ds, ls) && (Qs = !0), (0, Ms.f)(ms())
          },
          stopMoving: () => {
            var ss;
            Qs && (Qs = !(null !== (ss = Is()) && void 0 !== ss && ss.padMove(0, 0, 0, 0, 0, 0)), Ts(), fs = (0, Fs.v)((() => {
              Ts(), (0, Ms.f)(ms())
            })))
          },
          uninstall: Ts,
          deviceChanged: ss => {
            var fs;
            "touch" === ss ? ((0, Ms.f)(!1), null !== (fs = Is()) && void 0 !== fs && fs.padMove(0, 0, 0, 0, Ks.sd.EndToggle, 0) && (Qs = !1)) : "gamepad" === ss && (0, Ms.f)(ms())
          },
          hasPlayer: () => null !== Is(),
          isPlayerDead: () => {
            var ss;
            return !1 === (null === (ss = Is()) || void 0 === ss ? void 0 : ss.localPlayerAlive())
          },
          isReplayMode: () => {
            const ss = Is();
            return null !== ss && 0 !== (ps(ss) & Ks.yd.Replay)
          },
          isFreeCameraOn: () => {
            const ss = Is();
            return null !== ss && 0 !== (ps(ss) & Ks.yd.FreeCam)
          },
          targetsBlock: () => xs(Is()),
          selectedSlotEmpty: () => {
            var ss;
            return !(null !== (ss = Is()) && void 0 !== ss && ss.items.Vl())
          },
          pickBlockAllowed: () => !!Ds.b.get("creative") && !!Ds.b.get("canPickBlocks"),
          zoomAllowed: () => !!Ds.b.get("canUseZoomKey"),
          scrollHotbar: ss => {
            ds(Ks.qd.Hotbar, Ks.nd.Down | (ss > 0 ? Ks.nd.Next : 0))
          },
          hasFullInventory: vs.n,
          hasLobbyTab: () => (0, ys.c)({
            lobbyLeaderboardInfo: Ds.b.get("lobbyLeaderboardInfo"),
            lobbyManage: Ds.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ss, Qs, fs, Ts;
            const ws = Is();
            return {
              holdingGun: !1 !== (null === ws || void 0 === ws ? void 0 : ws.localPlayerAlive()) && "Gun" === (null === ws || void 0 === ws || null === (ss = ws.items.Vl()) || void 0 === ss || null === (Qs = ss.typeObj) || void 0 === Qs ? void 0 : Qs.type),
              customButtons: null !== (fs = Ds.b.get("customButtons")) && void 0 !== fs ? fs : null,
              touchscreenActionButton: null !== (Ts = Ds.b.get("touchscreenActionButton")) && void 0 !== Ts ? Ts : null
            }
          },
          pressTouchButton: ss => {
            ss ? ts(Zs) : rs(Zs)
          }
        }
      },
      Vs = () => {
        const ss = (0, ws.b)(is()),
          Qs = (0, Ts.c)(),
          fs = null;
        return () => {
          ss(), Qs(), null === fs || void 0 === fs || fs()
        }
      }
  },
  5913: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => ds,
      D: () => es,
      F: () => Ks,
      G: () => ls,
      J: () => hs,
      c: () => ks,
      f: () => Ns,
      g: () => rs,
      j: () => ts,
      k: () => ys,
      o: () => Gs,
      r: () => ns,
      t: () => cs,
      v: () => Zs,
      y: () => Ls
    });
    var Ts = fs(5918);
    const ws = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ds = ws;

    function Ks(ss) {
      Ds = null !== ss && void 0 !== ss ? ss : ws
    }

    function ls() {
      return Ds
    }
    const Fs = new Set,
      vs = new Set;
    let Us = -1;
    const Hs = new Set,
      as = new Set;
    let Bs = 0,
      Os = 0;
    const As = new Set,
      Ms = new Set;

    function ys(ss) {
      return Fs.add(ss), () => {
        Fs.delete(ss)
      }
    }

    function es(ss, Qs) {
      for (const Ts of Fs) try {
        Ts(ss)
      } catch (fs) {
        Qs(fs)
      }
    }

    function ns(ss) {
      return vs.add(ss), () => {
        vs.delete(ss)
      }
    }

    function Ns(ss, Qs) {
      const fs = Us < 0 ? 0 : ss - Us;
      Us = ss;
      for (const ws of vs) try {
        ws(fs)
      } catch (Ts) {
        Qs(Ts)
      }
    }

    function cs(ss) {
      return Hs.add(ss), () => {
        Hs.delete(ss)
      }
    }

    function Gs(ss) {
      return as.add(ss), () => {
        as.delete(ss)
      }
    }
    let Cs = 0;

    function ks(ss) {
      Cs += ss
    }

    function hs() {
      const ss = Cs;
      return Cs = 0, ss
    }

    function Zs(ss) {
      return As.add(ss), () => {
        As.delete(ss)
      }
    }

    function Ls(ss) {
      return Ms.add(ss), () => {
        Ms.delete(ss)
      }
    }

    function ds() {
      Bs = 0, Os = 0, Us = -1
    }

    function ts(ss, Qs) {
      if ("paced" === ss) return Os += Qs, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const fs = Qs + Os;
      return Os = 0, fs
    }

    function rs(ss, Qs, fs, ws) {
      const Ds = (0, Ts.f)(Qs),
        Ks = ss > 0 ? performance.now() : 0;
      for (let Ts = 0; Ts < ss; Ts++)
        for (const ss of As) try {
          ss()
        } catch (ls) {
          ws(ls)
        }
      if (ss > 0 && ks(performance.now() - Ks), null !== fs) {
        for (const ss of Hs) try {
          ss(fs)
        } catch (ls) {
          ws(ls)
        }
        Bs += fs
      }
      if ("drawn" === Qs) {
        const ss = Bs;
        Bs = 0;
        for (const Qs of as) try {
          Qs(ss)
        } catch (ls) {
          ws(ls)
        }
      }
      for (const Ts of Ms) try {
        Ts(ss, Ds)
      } catch (ls) {
        ws(ls)
      }
    }
  },
  5945: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds,
      k: () => Ks,
      o: () => Ts,
      q: () => ls
    });
    const Ts = {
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
      ws = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ds = {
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
      Ks = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      ls = [16]
  },
  43053: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;

    function ws(ss) {
      Ts = ss
    }

    function Ds(ss) {
      Ts === ss && (Ts = null)
    }

    function Ks() {
      var ss;
      null === (ss = Ts) || void 0 === ss || ss()
    }
  },
  5950: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      d: () => Ks,
      h: () => vs
    });
    var Ts = fs(3480),
      ws = fs(3487);
    const Ds = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ks(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Ds.has(ss.type))
    }

    function ls(ss) {
      let Qs = null;
      const fs = fs => {
          const ws = Ks(fs);
          ws !== Qs && (Qs = ws, ss(Ts.g.UiCapture, Ts.A.Keyboard, 0, 0, ws ? Ts.A.Keyboard : 0))
        },
        ws = ss => {
          fs(ss.target)
        },
        Ds = ss => {
          fs(ss.relatedTarget)
        },
        ls = () => {
          fs(document.activeElement)
        },
        Fs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", ws, Fs), document.addEventListener("focusout", Ds, Fs), document.addEventListener("keydown", ls, Fs), fs(document.activeElement), () => {
        document.removeEventListener("focusin", ws, Fs), document.removeEventListener("focusout", Ds, Fs), document.removeEventListener("keydown", ls, Fs)
      }
    }
    const Fs = new Map;

    function vs(ss, Qs) {
      var fs;
      let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Fs.set(Ts, (null !== (fs = Fs.get(Ts)) && void 0 !== fs ? fs : 0) & ~ss | Qs & ss);
      let Ds = 0;
      for (const ws of Fs.values()) Ds |= ws;
      return (0, ws.C)(ss, Ds & ss)
    }
  },
  38911: (ss, Qs, fs) => {
    function Ts(ss) {
      return ss.includes("Leaf Bed")
    }

    function ws(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ts(ss)
    }

    function Ds(ss) {
      return ss.includes(" Strongbed")
    }

    function Ks(ss) {
      return Ts(ss) || ws(ss) || Ds(ss)
    }
    fs.d(Qs, {
      e: () => Ks,
      h: () => Ts,
      l: () => Ds,
      m: () => ws
    })
  },
  38902: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs
    });
    var Ts = fs(38911),
      ws = fs(10664);
    const Ds = [],
      Ks = [],
      ls = [],
      Fs = [];
    for (const Us of Object.keys(ws.o))(0, Ts.h)(Us) ? Ds.push(Us) : (0, Ts.m)(Us) && Ks.push(Us), (0, Ts.l)(Us) && ls.push(Us), (Us.includes(" Bed Head") || Us.includes(" Strongbed Head")) && Fs.push(Us);
    const vs = {
      leafBeds: Ds,
      woolBeds: Ks,
      strongBeds: ls,
      beds: [...Ds, ...Ks, ...ls],
      bedHeads: Fs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7623: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks,
      g: () => ws,
      k: () => Fs,
      n: () => Ds,
      o: () => vs,
      s: () => Ts,
      u: () => ls
    });
    let Ts = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      ws = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Ds = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Ks = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      ls = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      Fs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    Ts.DEFAULT, Ts.BOAT, ws.SPEED, Ts.GLIDER, Ds.DIAMOND, Ts.BALLOON, Ks.BLACK, Ts.SLEEPING, ls.ROTATION_4, Ts.RIDING_MOB, Ts.CAR, Fs.MOONSTONE_MINING_DRILL, Ts.HOVERCRAFT;
    let vs = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);