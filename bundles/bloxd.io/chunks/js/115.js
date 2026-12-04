export const id = 115;
export const ids = [115];
export const modules = {
  44074: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      startWasmPadGameplay: () => fs
    });
    qs(44079);
    var Ps = qs(44084),
      as = qs(44109),
      Ys = qs(2402),
      bs = qs(44116),
      gs = qs(6512),
      vs = qs(6501),
      Fs = qs(44125),
      zs = qs(38999),
      Xs = qs(6529),
      ds = qs(44187),
      os = qs(3793),
      Bs = qs(10808),
      Os = qs(44092),
      is = qs(10790),
      Ds = qs(42199);
    const ts = ss => {
        const Ms = Xs.c.indexOf(ss);
        if (Ms < 0) throw new Error(`No core action "${ss}"`);
        return Ms
      },
      Gs = ts("primary-fire"),
      Zs = ts("alt-fire"),
      Us = ts("mid-fire"),
      Qs = ts("jump"),
      Ws = ts("ReloadGun"),
      Es = ts("SwapCameraZoom"),
      cs = ts("Zoom"),
      Ss = ts("TouchAction1"),
      ps = {
        SpecialAction1: ts("SpecialAction1"),
        SpecialAction2: ts("SpecialAction2")
      },
      Hs = (ss, Ms) => {
        (0, os.w)(gs.H.PadAction, ss, 0, 0, (0, os.t)(Ms, performance.now()))
      },
      Ks = ss => {
        Hs(ss, bs.ld.Down)
      },
      ns = ss => {
        Hs(ss, 0)
      },
      Is = ss => {
        Ks(ss), ns(ss)
      },
      ks = () => {
        const ss = (0, zs.k)();
        return null !== ss && void 0 !== ss && ss.isCoreRunning ? ss : null
      },
      xs = ss => bs.u.playerFlags(ss.api.apiView, 0),
      Ls = ss => null !== ss && bs.u.targetBlockId(ss.api.apiView, 0) !== bs.Qc,
      Ts = () => {
        const ss = (0, Bs.e)(),
          Ms = new Os.d;
        let qs = !1;
        const Ps = (ss, Ms) => {
            (0, os.w)(gs.H.PadLook, bs.ud.Rate, ss, Ms, 0)
          },
          as = () => {
            qs = !1, Ms.reset(), Ps(0, 0)
          };
        return {
          update: (as, Ys, vs) => {
            qs || (ss.discardPending(), qs = !0);
            const Fs = (0, Os.t)(Ms, as, Ys, vs, performance.now());
            Ps(Fs.yawRadPerSec, Fs.pitchRadPerSec);
            const zs = ss.drainLookDelta();
            0 === zs.Sy && 0 === zs.Iy || (0, os.w)(gs.H.PadLook, bs.ud.Gyro, zs.Sy, zs.Iy, 0)
          },
          release: as,
          uninstall: as
        }
      },
      ls = () => {
        const ss = ks();
        return null !== ss && 0 !== (xs(ss) & bs.zd.PadSneakToggled)
      },
      As = () => {
        const ss = (ss => {
          const Ms = ss => function() {
            return (0, ds.b)(), ss(...arguments)
          };
          return {
            primaryFireDown: Ms((ss => (Hs(Gs, bs.ld.Down | (ss ? bs.ld.Repeat : 0)), 0))),
            primaryFireUp: Ms((() => {
              ns(Gs)
            })),
            altFireDown: Ms((() => (Ks(Zs), 0))),
            altFireUp: Ms((() => {
              ns(Zs)
            })),
            jumpDown: Ms((() => {
              Is(Qs)
            })),
            specialActionDown: Ms((ss => {
              Ks(ps[ss])
            })),
            specialActionUp: Ms((ss => {
              ns(ps[ss])
            })),
            reloadGun: Ms((() => {
              Is(Ws)
            })),
            dropItem: Ms((ss => {
              Hs(bs.pd.Drop, bs.ld.Down | (ss ? bs.ld.Stack : 0))
            })),
            swapCameraZoom: Ms((() => {
              Is(Es)
            })),
            zoom: Ms((ss => {
              ss ? Ks(cs) : ns(cs)
            })),
            pickBlock: Ms((() => (Is(Us), Ls(ss()))))
          }
        })(ks);
        let Ms = !1,
          qs = null;
        const Ps = () => {
          var ss;
          null === (ss = qs) || void 0 === ss || ss(), qs = null
        };
        return {
          bodies: () => ss,
          look: Ts(),
          move: (ss, qs) => {
            var as;
            Ps();
            const {
              bits: Ys,
              flips: gs
            } = (ss => {
              if (null === ss) return {
                bits: bs.rd.Peek,
                flips: 0
              };
              const Ms = ss.sneakHeld ? bs.rd.SneakHeld : 0;
              return "hold" === ss.mode ? {
                bits: Ms | bs.rd.SneakHoldMode,
                flips: ss.sneakTogglePressed ? 1 : 0
              } : {
                bits: Ms,
                flips: ss.sneakPressed || ss.sneakTogglePressed ? 1 : 0
              }
            })(qs);
            null !== (as = ks()) && void 0 !== as && as.padMove(ss.x, ss.y, ss.magnitude, ss.headingOffset, (ss => bs.rd.Active | (ss.jumpHeld ? bs.rd.JumpHeld : 0) | (ss.jumpPressed ? bs.rd.JumpPressed : 0) | (ss.running ? bs.rd.Running : 0) | (ss.sprintHeld ? bs.rd.SprintHeld : 0))(ss) | Ys, gs) && (Ms = !0), (0, is.e)(ls())
          },
          stopMoving: () => {
            var ss;
            Ms && (Ms = !(null !== (ss = ks()) && void 0 !== ss && ss.padMove(0, 0, 0, 0, 0, 0)), Ps(), qs = (0, vs.D)((() => {
              Ps(), (0, is.e)(ls())
            })))
          },
          uninstall: Ps,
          deviceChanged: ss => {
            var qs;
            "touch" === ss ? ((0, is.e)(!1), null !== (qs = ks()) && void 0 !== qs && qs.padMove(0, 0, 0, 0, bs.rd.EndToggle, 0) && (Ms = !1)) : "gamepad" === ss && (0, is.e)(ls())
          },
          hasPlayer: () => null !== ks(),
          isPlayerDead: () => {
            var ss;
            return !1 === (null === (ss = ks()) || void 0 === ss ? void 0 : ss.localPlayerAlive())
          },
          isReplayMode: () => {
            const ss = ks();
            return null !== ss && 0 !== (xs(ss) & bs.zd.Replay)
          },
          isFreeCameraOn: () => {
            const ss = ks();
            return null !== ss && 0 !== (xs(ss) & bs.zd.FreeCam)
          },
          targetsBlock: () => Ls(ks()),
          selectedSlotEmpty: () => {
            var ss;
            return !(null !== (ss = ks()) && void 0 !== ss && ss.items.fb())
          },
          pickBlockAllowed: () => !!Ys.d.get("creative") && !!Ys.d.get("canPickBlocks"),
          zoomAllowed: () => !!Ys.d.get("canUseZoomKey"),
          scrollHotbar: ss => {
            Hs(bs.pd.Hotbar, bs.ld.Down | (ss > 0 ? bs.ld.Next : 0))
          },
          hasFullInventory: Fs.i,
          hasLobbyTab: () => (0, Ds.b)({
            lobbyLeaderboardInfo: Ys.d.get("lobbyLeaderboardInfo"),
            lobbyManage: Ys.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ss, Ms, qs, Ps;
            const as = ks();
            return {
              holdingGun: !1 !== (null === as || void 0 === as ? void 0 : as.localPlayerAlive()) && "Gun" === (null === as || void 0 === as || null === (ss = as.items.fb()) || void 0 === ss || null === (Ms = ss.typeObj) || void 0 === Ms ? void 0 : Ms.type),
              customButtons: null !== (qs = Ys.d.get("customButtons")) && void 0 !== qs ? qs : null,
              touchscreenActionButton: null !== (Ps = Ys.d.get("touchscreenActionButton")) && void 0 !== Ps ? Ps : null
            }
          },
          pressTouchButton: ss => {
            ss ? Ks(Ss) : ns(Ss)
          }
        }
      },
      fs = () => {
        const ss = (0, as.b)(As()),
          Ms = (0, Ps.b)(),
          qs = null;
        return () => {
          ss(), Ms(), null === qs || void 0 === qs || qs()
        }
      }
  },
  6501: (ss, Ms, qs) => {
    qs.d(Ms, {
      D: () => Ss,
      G: () => ps,
      I: () => Hs,
      K: () => ts,
      N: () => bs,
      Q: () => gs,
      T: () => cs,
      c: () => Es,
      e: () => Zs,
      i: () => ns,
      l: () => Ks,
      p: () => Ds,
      s: () => Qs,
      v: () => Gs,
      z: () => Us
    });
    var Ps = qs(6504);
    const as = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Ys = as;

    function bs(ss) {
      Ys = null !== ss && void 0 !== ss ? ss : as
    }

    function gs() {
      return Ys
    }
    const vs = new Set,
      Fs = new Set;
    let zs = -1;
    const Xs = new Set,
      ds = new Set;
    let os = 0,
      Bs = 0;
    const Os = new Set,
      is = new Set;

    function Ds(ss) {
      return vs.add(ss), () => {
        vs.delete(ss)
      }
    }

    function ts(ss, Ms) {
      for (const Ps of vs) try {
        Ps(ss)
      } catch (qs) {
        Ms(qs)
      }
    }

    function Gs(ss) {
      return Fs.add(ss), () => {
        Fs.delete(ss)
      }
    }

    function Zs(ss, Ms) {
      const qs = zs < 0 ? 0 : ss - zs;
      zs = ss;
      for (const as of Fs) try {
        as(qs)
      } catch (Ps) {
        Ms(Ps)
      }
    }

    function Us(ss) {
      return Xs.add(ss), () => {
        Xs.delete(ss)
      }
    }

    function Qs(ss) {
      return ds.add(ss), () => {
        ds.delete(ss)
      }
    }
    let Ws = 0;

    function Es(ss) {
      Ws += ss
    }

    function cs() {
      const ss = Ws;
      return Ws = 0, ss
    }

    function Ss(ss) {
      return Os.add(ss), () => {
        Os.delete(ss)
      }
    }

    function ps(ss) {
      return is.add(ss), () => {
        is.delete(ss)
      }
    }

    function Hs() {
      os = 0, Bs = 0, zs = -1
    }

    function Ks(ss, Ms) {
      if ("paced" === ss) return Bs += Ms, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const qs = Ms + Bs;
      return Bs = 0, qs
    }

    function ns(ss, Ms, qs, as) {
      const Ys = (0, Ps.k)(Ms),
        bs = ss > 0 ? performance.now() : 0;
      for (let Ps = 0; Ps < ss; Ps++)
        for (const ss of Os) try {
          ss()
        } catch (gs) {
          as(gs)
        }
      if (ss > 0 && Es(performance.now() - bs), null !== qs) {
        for (const ss of Xs) try {
          ss(qs)
        } catch (gs) {
          as(gs)
        }
        os += qs
      }
      if ("drawn" === Ms) {
        const ss = os;
        os = 0;
        for (const Ms of ds) try {
          Ms(ss)
        } catch (gs) {
          as(gs)
        }
      }
      for (const Ps of is) try {
        Ps(ss, Ys)
      } catch (gs) {
        as(gs)
      }
    }
  },
  6529: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      f: () => Ys,
      j: () => bs,
      k: () => Ps,
      l: () => gs
    });
    const Ps = {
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
      as = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Ys = {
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
      bs = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      gs = [16]
  },
  44187: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      f: () => Ys,
      j: () => as
    });
    let Ps = null;

    function as(ss) {
      Ps = ss
    }

    function Ys(ss) {
      Ps === ss && (Ps = null)
    }

    function bs() {
      var ss;
      null === (ss = Ps) || void 0 === ss || ss()
    }
  },
  6537: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      d: () => bs,
      e: () => Fs
    });
    var Ps = qs(3785),
      as = qs(3793);
    const Ys = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function bs(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Ys.has(ss.type))
    }

    function gs(ss) {
      let Ms = null;
      const qs = qs => {
          const as = bs(qs);
          as !== Ms && (Ms = as, ss(Ps.f.UiCapture, Ps.t.Keyboard, 0, 0, as ? Ps.t.Keyboard : 0))
        },
        as = ss => {
          qs(ss.target)
        },
        Ys = ss => {
          qs(ss.relatedTarget)
        },
        gs = () => {
          qs(document.activeElement)
        },
        vs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", as, vs), document.addEventListener("focusout", Ys, vs), document.addEventListener("keydown", gs, vs), qs(document.activeElement), () => {
        document.removeEventListener("focusin", as, vs), document.removeEventListener("focusout", Ys, vs), document.removeEventListener("keydown", gs, vs)
      }
    }
    const vs = new Map;

    function Fs(ss, Ms) {
      var qs;
      let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      vs.set(Ps, (null !== (qs = vs.get(Ps)) && void 0 !== qs ? qs : 0) & ~ss | Ms & ss);
      let Ys = 0;
      for (const as of vs.values()) Ys |= as;
      return (0, as.F)(ss, Ys & ss)
    }
  },
  39919: (ss, Ms, qs) => {
    function Ps(ss) {
      return ss.includes("Leaf Bed")
    }

    function as(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ps(ss)
    }

    function Ys(ss) {
      return ss.includes(" Strongbed")
    }

    function bs(ss) {
      return Ps(ss) || as(ss) || Ys(ss)
    }
    qs.d(Ms, {
      c: () => bs,
      e: () => Ps,
      g: () => Ys,
      k: () => as
    })
  },
  39914: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(39919),
      as = qs(11282);
    const Ys = [],
      bs = [],
      gs = [],
      vs = [];
    for (const zs of Object.keys(as.q))(0, Ps.e)(zs) ? Ys.push(zs) : (0, Ps.k)(zs) && bs.push(zs), (0, Ps.g)(zs) && gs.push(zs), (zs.includes(" Bed Head") || zs.includes(" Strongbed Head")) && vs.push(zs);
    const Fs = {
      leafBeds: Ys,
      woolBeds: bs,
      strongBeds: gs,
      beds: [...Ys, ...bs, ...gs],
      bedHeads: vs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8162: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => as,
      i: () => vs,
      l: () => Ys,
      m: () => Fs,
      q: () => Ps,
      t: () => gs
    });
    let Ps = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      as = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Ys = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      bs = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      gs = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      vs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    Ps.DEFAULT, Ps.BOAT, as.SPEED, Ps.GLIDER, Ys.DIAMOND, Ps.BALLOON, bs.BLACK, Ps.SLEEPING, gs.ROTATION_4, Ps.RIDING_MOB, Ps.CAR, vs.MOONSTONE_MINING_DRILL, Ps.HOVERCRAFT;
    let Fs = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);