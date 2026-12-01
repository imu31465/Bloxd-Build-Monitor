export const id = 105;
export const ids = [105];
export const modules = {
  43287: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      startWasmPadGameplay: () => Ex
    });
    Ox(43290);
    var rx = Ox(43298),
      Kx = Ox(43311),
      hx = Ox(2336),
      cx = Ox(43324),
      Jx = Ox(5964),
      tx = Ox(5939),
      Sx = Ox(43328),
      Dx = Ox(38598),
      ox = Ox(5978),
      ix = Ox(43397),
      Xx = Ox(3602),
      Ix = Ox(10338),
      jx = Ox(43301),
      Nx = Ox(10312),
      Ax = Ox(41473);
    const fx = xx => {
        const Hx = ox.b.indexOf(xx);
        if (Hx < 0) throw new Error(`No core action "${xx}"`);
        return Hx
      },
      Tx = fx("primary-fire"),
      ax = fx("alt-fire"),
      Px = fx("mid-fire"),
      zx = fx("jump"),
      Wx = fx("ReloadGun"),
      Yx = fx("SwapCameraZoom"),
      Fx = fx("Zoom"),
      ux = fx("TouchAction1"),
      dx = {
        SpecialAction1: fx("SpecialAction1"),
        SpecialAction2: fx("SpecialAction2")
      },
      Gx = (xx, Hx) => {
        (0, Xx.v)(Jx.G.PadAction, xx, 0, 0, (0, Xx.r)(Hx, performance.now()))
      },
      bx = xx => {
        Gx(xx, cx.yd.Down)
      },
      Mx = xx => {
        Gx(xx, 0)
      },
      Qx = xx => {
        bx(xx), Mx(xx)
      },
      mx = () => {
        const xx = (0, Dx.g)();
        return null !== xx && void 0 !== xx && xx.isCoreRunning ? xx : null
      },
      sx = xx => cx.r.playerFlags(xx.api.apiView, 0),
      nx = xx => null !== xx && cx.r.targetBlockId(xx.api.apiView, 0) !== cx.fd,
      lx = () => {
        const xx = (0, Ix.b)(),
          Hx = new jx.d;
        let Ox = !1;
        const rx = (xx, Hx) => {
            (0, Xx.v)(Jx.G.PadLook, cx.Cd.Rate, xx, Hx, 0)
          },
          Kx = () => {
            Ox = !1, Hx.reset(), rx(0, 0)
          };
        return {
          update: (Kx, hx, tx) => {
            Ox || (xx.discardPending(), Ox = !0);
            const Sx = (0, jx.k)(Hx, Kx, hx, tx, performance.now());
            rx(Sx.yawRadPerSec, Sx.pitchRadPerSec);
            const Dx = xx.drainLookDelta();
            0 === Dx.vU && 0 === Dx.hq || (0, Xx.v)(Jx.G.PadLook, cx.Cd.Gyro, Dx.vU, Dx.hq, 0)
          },
          release: Kx,
          uninstall: Kx
        }
      },
      ex = () => {
        const xx = mx();
        return null !== xx && 0 !== (sx(xx) & cx.Id.PadSneakToggled)
      },
      px = () => {
        const xx = (xx => {
          const Hx = xx => function() {
            return (0, ix.d)(), xx(...arguments)
          };
          return {
            primaryFireDown: Hx((xx => (Gx(Tx, cx.yd.Down | (xx ? cx.yd.Repeat : 0)), 0))),
            primaryFireUp: Hx((() => {
              Mx(Tx)
            })),
            altFireDown: Hx((() => (bx(ax), 0))),
            altFireUp: Hx((() => {
              Mx(ax)
            })),
            jumpDown: Hx((() => {
              Qx(zx)
            })),
            specialActionDown: Hx((xx => {
              bx(dx[xx])
            })),
            specialActionUp: Hx((xx => {
              Mx(dx[xx])
            })),
            reloadGun: Hx((() => {
              Qx(Wx)
            })),
            dropItem: Hx((xx => {
              Gx(cx.zd.Drop, cx.yd.Down | (xx ? cx.yd.Stack : 0))
            })),
            swapCameraZoom: Hx((() => {
              Qx(Yx)
            })),
            zoom: Hx((xx => {
              xx ? bx(Fx) : Mx(Fx)
            })),
            pickBlock: Hx((() => (Qx(Px), nx(xx()))))
          }
        })(mx);
        let Hx = !1,
          Ox = null;
        const rx = () => {
          var xx;
          null === (xx = Ox) || void 0 === xx || xx(), Ox = null
        };
        return {
          bodies: () => xx,
          look: lx(),
          move: (xx, Ox) => {
            var Kx;
            rx();
            const {
              bits: hx,
              flips: Jx
            } = (xx => {
              if (null === xx) return {
                bits: cx.Bd.Peek,
                flips: 0
              };
              const Hx = xx.sneakHeld ? cx.Bd.SneakHeld : 0;
              return "hold" === xx.mode ? {
                bits: Hx | cx.Bd.SneakHoldMode,
                flips: xx.sneakTogglePressed ? 1 : 0
              } : {
                bits: Hx,
                flips: xx.sneakPressed || xx.sneakTogglePressed ? 1 : 0
              }
            })(Ox);
            null !== (Kx = mx()) && void 0 !== Kx && Kx.padMove(xx.x, xx.y, xx.magnitude, xx.headingOffset, (xx => cx.Bd.Active | (xx.jumpHeld ? cx.Bd.JumpHeld : 0) | (xx.jumpPressed ? cx.Bd.JumpPressed : 0) | (xx.running ? cx.Bd.Running : 0) | (xx.sprintHeld ? cx.Bd.SprintHeld : 0))(xx) | hx, Jx) && (Hx = !0), (0, Nx.h)(ex())
          },
          stopMoving: () => {
            var xx;
            Hx && (Hx = !(null !== (xx = mx()) && void 0 !== xx && xx.padMove(0, 0, 0, 0, 0, 0)), rx(), Ox = (0, tx.r)((() => {
              rx(), (0, Nx.h)(ex())
            })))
          },
          uninstall: rx,
          deviceChanged: xx => {
            var Ox;
            "touch" === xx ? ((0, Nx.h)(!1), null !== (Ox = mx()) && void 0 !== Ox && Ox.padMove(0, 0, 0, 0, cx.Bd.EndToggle, 0) && (Hx = !1)) : "gamepad" === xx && (0, Nx.h)(ex())
          },
          hasPlayer: () => null !== mx(),
          isPlayerDead: () => {
            var xx;
            return !1 === (null === (xx = mx()) || void 0 === xx ? void 0 : xx.localPlayerAlive())
          },
          isReplayMode: () => {
            const xx = mx();
            return null !== xx && 0 !== (sx(xx) & cx.Id.Replay)
          },
          isFreeCameraOn: () => {
            const xx = mx();
            return null !== xx && 0 !== (sx(xx) & cx.Id.FreeCam)
          },
          targetsBlock: () => nx(mx()),
          selectedSlotEmpty: () => {
            var xx;
            return !(null !== (xx = mx()) && void 0 !== xx && xx.items.UJ())
          },
          pickBlockAllowed: () => !!hx.b.get("creative") && !!hx.b.get("canPickBlocks"),
          zoomAllowed: () => !!hx.b.get("canUseZoomKey"),
          scrollHotbar: xx => {
            Gx(cx.zd.Hotbar, cx.yd.Down | (xx > 0 ? cx.yd.Next : 0))
          },
          hasFullInventory: Sx.l,
          hasLobbyTab: () => (0, Ax.e)({
            lobbyLeaderboardInfo: hx.b.get("lobbyLeaderboardInfo"),
            lobbyManage: hx.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var xx, Hx, Ox, rx;
            const Kx = mx();
            return {
              holdingGun: !1 !== (null === Kx || void 0 === Kx ? void 0 : Kx.localPlayerAlive()) && "Gun" === (null === Kx || void 0 === Kx || null === (xx = Kx.items.UJ()) || void 0 === xx || null === (Hx = xx.typeObj) || void 0 === Hx ? void 0 : Hx.type),
              customButtons: null !== (Ox = hx.b.get("customButtons")) && void 0 !== Ox ? Ox : null,
              touchscreenActionButton: null !== (rx = hx.b.get("touchscreenActionButton")) && void 0 !== rx ? rx : null
            }
          },
          pressTouchButton: xx => {
            xx ? bx(ux) : Mx(ux)
          }
        }
      },
      Ex = () => {
        const xx = (0, Kx.b)(px()),
          Hx = (0, rx.d)(),
          Ox = null;
        return () => {
          xx(), Hx(), null === Ox || void 0 === Ox || Ox()
        }
      }
  },
  5939: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => fx,
      F: () => cx,
      J: () => Jx,
      M: () => Fx,
      c: () => Yx,
      e: () => ax,
      h: () => Mx,
      j: () => bx,
      l: () => Ax,
      n: () => zx,
      o: () => Tx,
      q: () => Px,
      r: () => ux,
      v: () => dx,
      x: () => Gx
    });
    var rx = Ox(5948);
    const Kx = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let hx = Kx;

    function cx(xx) {
      hx = null !== xx && void 0 !== xx ? xx : Kx
    }

    function Jx() {
      return hx
    }
    const tx = new Set,
      Sx = new Set;
    let Dx = -1;
    const ox = new Set,
      ix = new Set;
    let Xx = 0,
      Ix = 0;
    const jx = new Set,
      Nx = new Set;

    function Ax(xx) {
      return tx.add(xx), () => {
        tx.delete(xx)
      }
    }

    function fx(xx, Hx) {
      for (const rx of tx) try {
        rx(xx)
      } catch (Ox) {
        Hx(Ox)
      }
    }

    function Tx(xx) {
      return Sx.add(xx), () => {
        Sx.delete(xx)
      }
    }

    function ax(xx, Hx) {
      const Ox = Dx < 0 ? 0 : xx - Dx;
      Dx = xx;
      for (const Kx of Sx) try {
        Kx(Ox)
      } catch (rx) {
        Hx(rx)
      }
    }

    function Px(xx) {
      return ox.add(xx), () => {
        ox.delete(xx)
      }
    }

    function zx(xx) {
      return ix.add(xx), () => {
        ix.delete(xx)
      }
    }
    let Wx = 0;

    function Yx(xx) {
      Wx += xx
    }

    function Fx() {
      const xx = Wx;
      return Wx = 0, xx
    }

    function ux(xx) {
      return jx.add(xx), () => {
        jx.delete(xx)
      }
    }

    function dx(xx) {
      return Nx.add(xx), () => {
        Nx.delete(xx)
      }
    }

    function Gx() {
      Xx = 0, Ix = 0, Dx = -1
    }

    function bx(xx, Hx) {
      if ("paced" === xx) return Ix += Hx, null;
      if ("drawn" !== xx && "skipped" !== xx) return null;
      const Ox = Hx + Ix;
      return Ix = 0, Ox
    }

    function Mx(xx, Hx, Ox, Kx) {
      const hx = (0, rx.i)(Hx),
        cx = xx > 0 ? performance.now() : 0;
      for (let rx = 0; rx < xx; rx++)
        for (const xx of jx) try {
          xx()
        } catch (Jx) {
          Kx(Jx)
        }
      if (xx > 0 && Yx(performance.now() - cx), null !== Ox) {
        for (const xx of ox) try {
          xx(Ox)
        } catch (Jx) {
          Kx(Jx)
        }
        Xx += Ox
      }
      if ("drawn" === Hx) {
        const xx = Xx;
        Xx = 0;
        for (const Hx of ix) try {
          Hx(xx)
        } catch (Jx) {
          Kx(Jx)
        }
      }
      for (const rx of Nx) try {
        rx(xx, hx)
      } catch (Jx) {
        Kx(Jx)
      }
    }
  },
  5978: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      f: () => hx,
      g: () => cx,
      j: () => rx,
      l: () => Jx
    });
    const rx = {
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
      Kx = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      hx = {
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
      cx = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Jx = [16]
  },
  43397: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      f: () => hx,
      h: () => Kx
    });
    let rx = null;

    function Kx(xx) {
      rx = xx
    }

    function hx(xx) {
      rx === xx && (rx = null)
    }

    function cx() {
      var xx;
      null === (xx = rx) || void 0 === xx || xx()
    }
  },
  5983: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      i: () => cx,
      l: () => Sx
    });
    var rx = Ox(3594),
      Kx = Ox(3602);
    const hx = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function cx(xx) {
      return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !hx.has(xx.type))
    }

    function Jx(xx) {
      let Hx = null;
      const Ox = Ox => {
          const Kx = cx(Ox);
          Kx !== Hx && (Hx = Kx, xx(rx.f.UiCapture, rx.z.Keyboard, 0, 0, Kx ? rx.z.Keyboard : 0))
        },
        Kx = xx => {
          Ox(xx.target)
        },
        hx = xx => {
          Ox(xx.relatedTarget)
        },
        Jx = () => {
          Ox(document.activeElement)
        },
        tx = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Kx, tx), document.addEventListener("focusout", hx, tx), document.addEventListener("keydown", Jx, tx), Ox(document.activeElement), () => {
        document.removeEventListener("focusin", Kx, tx), document.removeEventListener("focusout", hx, tx), document.removeEventListener("keydown", Jx, tx)
      }
    }
    const tx = new Map;

    function Sx(xx, Hx) {
      var Ox;
      let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      tx.set(rx, (null !== (Ox = tx.get(rx)) && void 0 !== Ox ? Ox : 0) & ~xx | Hx & xx);
      let hx = 0;
      for (const Kx of tx.values()) hx |= Kx;
      return (0, Kx.D)(xx, hx & xx)
    }
  },
  39278: (xx, Hx, Ox) => {
    function rx(xx) {
      return xx.includes("Leaf Bed")
    }

    function Kx(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !rx(xx)
    }

    function hx(xx) {
      return xx.includes(" Strongbed")
    }

    function cx(xx) {
      return rx(xx) || Kx(xx) || hx(xx)
    }
    Ox.d(Hx, {
      c: () => cx,
      d: () => rx,
      h: () => hx,
      i: () => Kx
    })
  },
  39273: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx
    });
    var rx = Ox(39278),
      Kx = Ox(10785);
    const hx = [],
      cx = [],
      Jx = [],
      tx = [];
    for (const Dx of Object.keys(Kx.p))(0, rx.d)(Dx) ? hx.push(Dx) : (0, rx.i)(Dx) && cx.push(Dx), (0, rx.h)(Dx) && Jx.push(Dx), (Dx.includes(" Bed Head") || Dx.includes(" Strongbed Head")) && tx.push(Dx);
    const Sx = {
      leafBeds: hx,
      woolBeds: cx,
      strongBeds: Jx,
      beds: [...hx, ...cx, ...Jx],
      bedHeads: tx,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7781: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx,
      i: () => Kx,
      m: () => tx,
      p: () => hx,
      q: () => Sx,
      s: () => rx,
      v: () => Jx
    });
    let rx = function(xx) {
        return xx[xx.DEFAULT = 0] = "DEFAULT", xx[xx.BOAT = 1] = "BOAT", xx[xx.GLIDER = 2] = "GLIDER", xx[xx.BALLOON = 3] = "BALLOON", xx[xx.SLEEPING = 4] = "SLEEPING", xx[xx.RIDING_MOB = 5] = "RIDING_MOB", xx[xx.CAR = 6] = "CAR", xx[xx.HOVERCRAFT = 7] = "HOVERCRAFT", xx
      }({}),
      Kx = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.OBSIDIAN = 1] = "OBSIDIAN", xx[xx.SPEED = 2] = "SPEED", xx
      }({}),
      hx = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.IRON = 1] = "IRON", xx[xx.GOLD = 2] = "GOLD", xx[xx.DIAMOND = 3] = "DIAMOND", xx
      }({}),
      cx = function(xx) {
        return xx[xx.YELLOW = 0] = "YELLOW", xx[xx.WHITE = 1] = "WHITE", xx[xx.RED = 2] = "RED", xx[xx.PURPLE = 3] = "PURPLE", xx[xx.PINK = 4] = "PINK", xx[xx.ORANGE = 5] = "ORANGE", xx[xx.MAGENTA = 6] = "MAGENTA", xx[xx.LIME = 7] = "LIME", xx[xx.LIGHT_GRAY = 8] = "LIGHT_GRAY", xx[xx.LIGHT_BLUE = 9] = "LIGHT_BLUE", xx[xx.GREEN = 10] = "GREEN", xx[xx.GRAY = 11] = "GRAY", xx[xx.CYAN = 12] = "CYAN", xx[xx.BROWN = 13] = "BROWN", xx[xx.BLUE = 14] = "BLUE", xx[xx.BLACK = 15] = "BLACK", xx
      }({}),
      Jx = function(xx) {
        return xx[xx.ROTATION_1 = 0] = "ROTATION_1", xx[xx.ROTATION_2 = 1] = "ROTATION_2", xx[xx.ROTATION_3 = 2] = "ROTATION_3", xx[xx.ROTATION_4 = 3] = "ROTATION_4", xx
      }({}),
      tx = function(xx) {
        return xx[xx.KART = 0] = "KART", xx[xx.OFF_ROADER = 1] = "OFF_ROADER", xx[xx.CAR = 2] = "CAR", xx[xx.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", xx[xx.ARMORED_CAR = 4] = "ARMORED_CAR", xx[xx.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", xx[xx.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", xx[xx.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", xx
      }({});
    rx.DEFAULT, rx.BOAT, Kx.SPEED, rx.GLIDER, hx.DIAMOND, rx.BALLOON, cx.BLACK, rx.SLEEPING, Jx.ROTATION_4, rx.RIDING_MOB, rx.CAR, tx.MOONSTONE_MINING_DRILL, rx.HOVERCRAFT;
    let Sx = function(xx) {
      return xx[xx.NORMAL = 0] = "NORMAL", xx[xx.GLIDING = 1] = "GLIDING", xx[xx.FLOATING = 2] = "FLOATING", xx
    }({})
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);