export const id = 115;
export const ids = [115];
export const modules = {
  44101: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      startWasmPadGameplay: () => ys
    });
    ts(44103);
    var ks = ts(44109),
      os = ts(44124),
      Es = ts(2380),
      Ps = ts(44137),
      Os = ts(6665),
      zs = ts(6644),
      hs = ts(44144),
      ps = ts(39159),
      xs = ts(6683),
      Ds = ts(44213),
      qs = ts(3816),
      fs = ts(11046),
      Hs = ts(44112),
      Ts = ts(11018),
      Ms = ts(42268);
    const ws = ss => {
        const Cs = xs.e.indexOf(ss);
        if (Cs < 0) throw new Error(`No core action "${ss}"`);
        return Cs
      },
      Xs = ws("primary-fire"),
      As = ws("alt-fire"),
      Ss = ws("mid-fire"),
      us = ws("jump"),
      ns = ws("ReloadGun"),
      vs = ws("SwapCameraZoom"),
      ls = ws("Zoom"),
      Vs = ws("TouchAction1"),
      Gs = {
        SpecialAction1: ws("SpecialAction1"),
        SpecialAction2: ws("SpecialAction2")
      },
      as = (ss, Cs) => {
        (0, qs.w)(Os.J.PadAction, ss, 0, 0, (0, qs.v)(Cs, performance.now()))
      },
      Fs = ss => {
        as(ss, Ps.ld.Down)
      },
      Bs = ss => {
        as(ss, 0)
      },
      bs = ss => {
        Fs(ss), Bs(ss)
      },
      cs = () => {
        const ss = (0, ps.h)();
        return null !== ss && void 0 !== ss && ss.isCoreRunning ? ss : null
      },
      Ks = ss => Ps.z.playerFlags(ss.api.apiView, 0),
      Rs = ss => null !== ss && Ps.z.targetBlockId(ss.api.apiView, 0) !== Ps.Uc,
      Ls = () => {
        const ss = (0, fs.e)(),
          Cs = new Hs.b;
        let ts = !1;
        const ks = (ss, Cs) => {
            (0, qs.w)(Os.J.PadLook, Ps.ud.Rate, ss, Cs, 0)
          },
          os = () => {
            ts = !1, Cs.reset(), ks(0, 0)
          };
        return {
          update: (os, Es, zs) => {
            ts || (ss.discardPending(), ts = !0);
            const hs = (0, Hs.p)(Cs, os, Es, zs, performance.now());
            ks(hs.yawRadPerSec, hs.pitchRadPerSec);
            const ps = ss.drainLookDelta();
            0 === ps.gJ && 0 === ps.WJ || (0, qs.w)(Os.J.PadLook, Ps.ud.Gyro, ps.gJ, ps.WJ, 0)
          },
          release: os,
          uninstall: os
        }
      },
      gs = () => {
        const ss = cs();
        return null !== ss && 0 !== (Ks(ss) & Ps.zd.PadSneakToggled)
      },
      Us = () => {
        const ss = (ss => {
          const Cs = ss => function() {
            return (0, Ds.c)(), ss(...arguments)
          };
          return {
            primaryFireDown: Cs((ss => (as(Xs, Ps.ld.Down | (ss ? Ps.ld.Repeat : 0)), 0))),
            primaryFireUp: Cs((() => {
              Bs(Xs)
            })),
            altFireDown: Cs((() => (Fs(As), 0))),
            altFireUp: Cs((() => {
              Bs(As)
            })),
            jumpDown: Cs((() => {
              bs(us)
            })),
            specialActionDown: Cs((ss => {
              Fs(Gs[ss])
            })),
            specialActionUp: Cs((ss => {
              Bs(Gs[ss])
            })),
            reloadGun: Cs((() => {
              bs(ns)
            })),
            dropItem: Cs((ss => {
              as(Ps.pd.Drop, Ps.ld.Down | (ss ? Ps.ld.Stack : 0))
            })),
            swapCameraZoom: Cs((() => {
              bs(vs)
            })),
            zoom: Cs((ss => {
              ss ? Fs(ls) : Bs(ls)
            })),
            pickBlock: Cs((() => (bs(Ss), Rs(ss()))))
          }
        })(cs);
        let Cs = !1,
          ts = null;
        const ks = () => {
          var ss;
          null === (ss = ts) || void 0 === ss || ss(), ts = null
        };
        return {
          bodies: () => ss,
          look: Ls(),
          move: (ss, ts) => {
            var os;
            ks();
            const {
              bits: Es,
              flips: Os
            } = (ss => {
              if (null === ss) return {
                bits: Ps.sd.Peek,
                flips: 0
              };
              const Cs = ss.sneakHeld ? Ps.sd.SneakHeld : 0;
              return "hold" === ss.mode ? {
                bits: Cs | Ps.sd.SneakHoldMode,
                flips: ss.sneakTogglePressed ? 1 : 0
              } : {
                bits: Cs,
                flips: ss.sneakPressed || ss.sneakTogglePressed ? 1 : 0
              }
            })(ts);
            null !== (os = cs()) && void 0 !== os && os.padMove(ss.x, ss.y, ss.magnitude, ss.headingOffset, (ss => Ps.sd.Active | (ss.jumpHeld ? Ps.sd.JumpHeld : 0) | (ss.jumpPressed ? Ps.sd.JumpPressed : 0) | (ss.running ? Ps.sd.Running : 0) | (ss.sprintHeld ? Ps.sd.SprintHeld : 0))(ss) | Es, Os) && (Cs = !0), (0, Ts.g)(gs())
          },
          stopMoving: () => {
            var ss;
            Cs && (Cs = !(null !== (ss = cs()) && void 0 !== ss && ss.padMove(0, 0, 0, 0, 0, 0)), ks(), ts = (0, zs.z)((() => {
              ks(), (0, Ts.g)(gs())
            })))
          },
          uninstall: ks,
          deviceChanged: ss => {
            var ts;
            "touch" === ss ? ((0, Ts.g)(!1), null !== (ts = cs()) && void 0 !== ts && ts.padMove(0, 0, 0, 0, Ps.sd.EndToggle, 0) && (Cs = !1)) : "gamepad" === ss && (0, Ts.g)(gs())
          },
          hasPlayer: () => null !== cs(),
          isPlayerDead: () => {
            var ss;
            return !1 === (null === (ss = cs()) || void 0 === ss ? void 0 : ss.localPlayerAlive())
          },
          isReplayMode: () => {
            const ss = cs();
            return null !== ss && 0 !== (Ks(ss) & Ps.zd.Replay)
          },
          isFreeCameraOn: () => {
            const ss = cs();
            return null !== ss && 0 !== (Ks(ss) & Ps.zd.FreeCam)
          },
          targetsBlock: () => Rs(cs()),
          selectedSlotEmpty: () => {
            var ss;
            return !(null !== (ss = cs()) && void 0 !== ss && ss.items.hO())
          },
          pickBlockAllowed: () => !!Es.e.get("creative") && !!Es.e.get("canPickBlocks"),
          zoomAllowed: () => !!Es.e.get("canUseZoomKey"),
          scrollHotbar: ss => {
            as(Ps.pd.Hotbar, Ps.ld.Down | (ss > 0 ? Ps.ld.Next : 0))
          },
          hasFullInventory: hs.o,
          hasLobbyTab: () => (0, Ms.b)({
            lobbyLeaderboardInfo: Es.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Es.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ss, Cs, ts, ks;
            const os = cs();
            return {
              holdingGun: !1 !== (null === os || void 0 === os ? void 0 : os.localPlayerAlive()) && "Gun" === (null === os || void 0 === os || null === (ss = os.items.hO()) || void 0 === ss || null === (Cs = ss.typeObj) || void 0 === Cs ? void 0 : Cs.type),
              customButtons: null !== (ts = Es.e.get("customButtons")) && void 0 !== ts ? ts : null,
              touchscreenActionButton: null !== (ks = Es.e.get("touchscreenActionButton")) && void 0 !== ks ? ks : null
            }
          },
          pressTouchButton: ss => {
            ss ? Fs(Vs) : Bs(Vs)
          }
        }
      },
      ys = () => {
        const ss = (0, os.e)(Us()),
          Cs = (0, ks.c)(),
          ts = null;
        return () => {
          ss(), Cs(), null === ts || void 0 === ts || ts()
        }
      }
  },
  6644: (ss, Cs, ts) => {
    ts.d(Cs, {
      D: () => Gs,
      H: () => as,
      J: () => ws,
      K: () => Ps,
      L: () => Os,
      N: () => ls,
      e: () => vs,
      i: () => As,
      l: () => Bs,
      n: () => Fs,
      p: () => Ms,
      s: () => us,
      u: () => Xs,
      y: () => Ss,
      z: () => Vs
    });
    var ks = ts(6651);
    const os = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Es = os;

    function Ps(ss) {
      Es = null !== ss && void 0 !== ss ? ss : os
    }

    function Os() {
      return Es
    }
    const zs = new Set,
      hs = new Set;
    let ps = -1;
    const xs = new Set,
      Ds = new Set;
    let qs = 0,
      fs = 0;
    const Hs = new Set,
      Ts = new Set;

    function Ms(ss) {
      return zs.add(ss), () => {
        zs.delete(ss)
      }
    }

    function ws(ss, Cs) {
      for (const ks of zs) try {
        ks(ss)
      } catch (ts) {
        Cs(ts)
      }
    }

    function Xs(ss) {
      return hs.add(ss), () => {
        hs.delete(ss)
      }
    }

    function As(ss, Cs) {
      const ts = ps < 0 ? 0 : ss - ps;
      ps = ss;
      for (const os of hs) try {
        os(ts)
      } catch (ks) {
        Cs(ks)
      }
    }

    function Ss(ss) {
      return xs.add(ss), () => {
        xs.delete(ss)
      }
    }

    function us(ss) {
      return Ds.add(ss), () => {
        Ds.delete(ss)
      }
    }
    let ns = 0;

    function vs(ss) {
      ns += ss
    }

    function ls() {
      const ss = ns;
      return ns = 0, ss
    }

    function Vs(ss) {
      return Hs.add(ss), () => {
        Hs.delete(ss)
      }
    }

    function Gs(ss) {
      return Ts.add(ss), () => {
        Ts.delete(ss)
      }
    }

    function as() {
      qs = 0, fs = 0, ps = -1
    }

    function Fs(ss, Cs) {
      if ("paced" === ss) return fs += Cs, null;
      if ("drawn" !== ss && "skipped" !== ss) return null;
      const ts = Cs + fs;
      return fs = 0, ts
    }

    function Bs(ss, Cs, ts, os) {
      const Es = (0, ks.f)(Cs),
        Ps = ss > 0 ? performance.now() : 0;
      for (let ks = 0; ks < ss; ks++)
        for (const ss of Hs) try {
          ss()
        } catch (Os) {
          os(Os)
        }
      if (ss > 0 && vs(performance.now() - Ps), null !== ts) {
        for (const ss of xs) try {
          ss(ts)
        } catch (Os) {
          os(Os)
        }
        qs += ts
      }
      if ("drawn" === Cs) {
        const ss = qs;
        qs = 0;
        for (const Cs of Ds) try {
          Cs(ss)
        } catch (Os) {
          os(Os)
        }
      }
      for (const ks of Ts) try {
        ks(ss, Es)
      } catch (Os) {
        os(Os)
      }
    }
  },
  6683: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      g: () => Es,
      k: () => Ps,
      l: () => ks,
      p: () => Os
    });
    const ks = {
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
      os = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Es = {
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
      Ps = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Os = [16]
  },
  44213: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      e: () => Es,
      h: () => os
    });
    let ks = null;

    function os(ss) {
      ks = ss
    }

    function Es(ss) {
      ks === ss && (ks = null)
    }

    function Ps() {
      var ss;
      null === (ss = ks) || void 0 === ss || ss()
    }
  },
  6691: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      f: () => Ps,
      j: () => hs
    });
    var ks = ts(3811),
      os = ts(3816);
    const Es = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ps(ss) {
      return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Es.has(ss.type))
    }

    function Os(ss) {
      let Cs = null;
      const ts = ts => {
          const os = Ps(ts);
          os !== Cs && (Cs = os, ss(ks.e.UiCapture, ks.v.Keyboard, 0, 0, os ? ks.v.Keyboard : 0))
        },
        os = ss => {
          ts(ss.target)
        },
        Es = ss => {
          ts(ss.relatedTarget)
        },
        Os = () => {
          ts(document.activeElement)
        },
        zs = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", os, zs), document.addEventListener("focusout", Es, zs), document.addEventListener("keydown", Os, zs), ts(document.activeElement), () => {
        document.removeEventListener("focusin", os, zs), document.removeEventListener("focusout", Es, zs), document.removeEventListener("keydown", Os, zs)
      }
    }
    const zs = new Map;

    function hs(ss, Cs) {
      var ts;
      let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      zs.set(ks, (null !== (ts = zs.get(ks)) && void 0 !== ts ? ts : 0) & ~ss | Cs & ss);
      let Es = 0;
      for (const os of zs.values()) Es |= os;
      return (0, os.H)(ss, Es & ss)
    }
  },
  40022: (ss, Cs, ts) => {
    function ks(ss) {
      return ss.includes("Leaf Bed")
    }

    function os(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !ks(ss)
    }

    function Es(ss) {
      return ss.includes(" Strongbed")
    }

    function Ps(ss) {
      return ks(ss) || os(ss) || Es(ss)
    }
    ts.d(Cs, {
      e: () => Ps,
      i: () => ks,
      k: () => Es,
      n: () => os
    })
  },
  40020: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(40022),
      os = ts(11557);
    const Es = [],
      Ps = [],
      Os = [],
      zs = [];
    for (const ps of Object.keys(os.l))(0, ks.i)(ps) ? Es.push(ps) : (0, ks.n)(ps) && Ps.push(ps), (0, ks.k)(ps) && Os.push(ps), (ps.includes(" Bed Head") || ps.includes(" Strongbed Head")) && zs.push(ps);
    const hs = {
      leafBeds: Es,
      woolBeds: Ps,
      strongBeds: Os,
      beds: [...Es, ...Ps, ...Os],
      bedHeads: zs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8381: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      e: () => os,
      h: () => zs,
      l: () => Es,
      n: () => hs,
      q: () => ks,
      t: () => Os
    });
    let ks = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      os = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      Es = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Ps = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      Os = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      zs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    ks.DEFAULT, ks.BOAT, os.SPEED, ks.GLIDER, Es.DIAMOND, ks.BALLOON, Ps.BLACK, ks.SLEEPING, Os.ROTATION_4, ks.RIDING_MOB, ks.CAR, zs.MOONSTONE_MINING_DRILL, ks.HOVERCRAFT;
    let hs = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);