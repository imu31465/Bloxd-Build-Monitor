export const id = 111;
export const ids = [111];
export const modules = {
  43309: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      startWasmPadGameplay: () => or
    });
    tr(43318);
    var pr = tr(43326),
      sr = tr(43344),
      Kr = tr(2266),
      Cr = tr(43357),
      br = tr(6082),
      kr = tr(6067),
      Sr = tr(43361),
      Rr = tr(38416),
      Nr = tr(6093),
      yr = tr(43427),
      qr = tr(3617),
      Br = tr(10268),
      ar = tr(43333),
      er = tr(10249),
      Zr = tr(41445);
    const vr = rr => {
        const Lr = Nr.e.indexOf(rr);
        if (Lr < 0) throw new Error(`No core action "${rr}"`);
        return Lr
      },
      wr = vr("primary-fire"),
      xr = vr("alt-fire"),
      jr = vr("mid-fire"),
      gr = vr("jump"),
      cr = vr("ReloadGun"),
      lr = vr("SwapCameraZoom"),
      fr = vr("Zoom"),
      ur = vr("TouchAction1"),
      Hr = {
        SpecialAction1: vr("SpecialAction1"),
        SpecialAction2: vr("SpecialAction2")
      },
      Er = (rr, Lr) => {
        (0, qr.u)(br.M.PadAction, rr, 0, 0, (0, qr.r)(Lr, performance.now()))
      },
      Yr = rr => {
        Er(rr, Cr.zd.Down)
      },
      Fr = rr => {
        Er(rr, 0)
      },
      ir = rr => {
        Yr(rr), Fr(rr)
      },
      nr = () => {
        const rr = (0, Rr.g)();
        return null !== rr && void 0 !== rr && rr.isCoreRunning ? rr : null
      },
      Dr = rr => Cr.r.playerFlags(rr.api.apiView, 0),
      Tr = rr => null !== rr && Cr.r.targetBlockId(rr.api.apiView, 0) !== Cr.cd,
      Jr = () => {
        const rr = (0, Br.d)(),
          Lr = new ar.c;
        let tr = !1;
        const pr = (rr, Lr) => {
            (0, qr.u)(br.M.PadLook, Cr.Fd.Rate, rr, Lr, 0)
          },
          sr = () => {
            tr = !1, Lr.reset(), pr(0, 0)
          };
        return {
          update: (sr, Kr, kr) => {
            tr || (rr.discardPending(), tr = !0);
            const Sr = (0, ar.l)(Lr, sr, Kr, kr, performance.now());
            pr(Sr.yawRadPerSec, Sr.pitchRadPerSec);
            const Rr = rr.drainLookDelta();
            0 === Rr.oW && 0 === Rr.OW || (0, qr.u)(br.M.PadLook, Cr.Fd.Gyro, Rr.oW, Rr.OW, 0)
          },
          release: sr,
          uninstall: sr
        }
      },
      Wr = () => {
        const rr = nr();
        return null !== rr && 0 !== (Dr(rr) & Cr.Id.PadSneakToggled)
      },
      Pr = () => {
        const rr = (rr => {
          const Lr = rr => function() {
            return (0, yr.d)(), rr(...arguments)
          };
          return {
            primaryFireDown: Lr((rr => (Er(wr, Cr.zd.Down | (rr ? Cr.zd.Repeat : 0)), 0))),
            primaryFireUp: Lr((() => {
              Fr(wr)
            })),
            altFireDown: Lr((() => (Yr(xr), 0))),
            altFireUp: Lr((() => {
              Fr(xr)
            })),
            jumpDown: Lr((() => {
              ir(gr)
            })),
            specialActionDown: Lr((rr => {
              Yr(Hr[rr])
            })),
            specialActionUp: Lr((rr => {
              Fr(Hr[rr])
            })),
            reloadGun: Lr((() => {
              ir(cr)
            })),
            dropItem: Lr((rr => {
              Er(Cr.Ad.Drop, Cr.zd.Down | (rr ? Cr.zd.Stack : 0))
            })),
            swapCameraZoom: Lr((() => {
              ir(lr)
            })),
            zoom: Lr((rr => {
              rr ? Yr(fr) : Fr(fr)
            })),
            pickBlock: Lr((() => (ir(jr), Tr(rr()))))
          }
        })(nr);
        let Lr = !1,
          tr = null;
        const pr = () => {
          var rr;
          null === (rr = tr) || void 0 === rr || rr(), tr = null
        };
        return {
          bodies: () => rr,
          look: Jr(),
          move: (rr, tr) => {
            var sr;
            pr();
            const {
              bits: Kr,
              flips: br
            } = (rr => {
              if (null === rr) return {
                bits: Cr.Dd.Peek,
                flips: 0
              };
              const Lr = rr.sneakHeld ? Cr.Dd.SneakHeld : 0;
              return "hold" === rr.mode ? {
                bits: Lr | Cr.Dd.SneakHoldMode,
                flips: rr.sneakTogglePressed ? 1 : 0
              } : {
                bits: Lr,
                flips: rr.sneakPressed || rr.sneakTogglePressed ? 1 : 0
              }
            })(tr);
            null !== (sr = nr()) && void 0 !== sr && sr.padMove(rr.x, rr.y, rr.magnitude, rr.headingOffset, (rr => Cr.Dd.Active | (rr.jumpHeld ? Cr.Dd.JumpHeld : 0) | (rr.jumpPressed ? Cr.Dd.JumpPressed : 0) | (rr.running ? Cr.Dd.Running : 0) | (rr.sprintHeld ? Cr.Dd.SprintHeld : 0))(rr) | Kr, br) && (Lr = !0), (0, er.d)(Wr())
          },
          stopMoving: () => {
            var rr;
            Lr && (Lr = !(null !== (rr = nr()) && void 0 !== rr && rr.padMove(0, 0, 0, 0, 0, 0)), pr(), tr = (0, kr.y)((() => {
              pr(), (0, er.d)(Wr())
            })))
          },
          uninstall: pr,
          deviceChanged: rr => {
            var tr;
            "touch" === rr ? ((0, er.d)(!1), null !== (tr = nr()) && void 0 !== tr && tr.padMove(0, 0, 0, 0, Cr.Dd.EndToggle, 0) && (Lr = !1)) : "gamepad" === rr && (0, er.d)(Wr())
          },
          hasPlayer: () => null !== nr(),
          isPlayerDead: () => {
            var rr;
            return !1 === (null === (rr = nr()) || void 0 === rr ? void 0 : rr.localPlayerAlive())
          },
          isReplayMode: () => {
            const rr = nr();
            return null !== rr && 0 !== (Dr(rr) & Cr.Id.Replay)
          },
          isFreeCameraOn: () => {
            const rr = nr();
            return null !== rr && 0 !== (Dr(rr) & Cr.Id.FreeCam)
          },
          targetsBlock: () => Tr(nr()),
          selectedSlotEmpty: () => {
            var rr;
            return !(null !== (rr = nr()) && void 0 !== rr && rr.items.QS())
          },
          pickBlockAllowed: () => !!Kr.e.get("creative") && !!Kr.e.get("canPickBlocks"),
          zoomAllowed: () => !!Kr.e.get("canUseZoomKey"),
          scrollHotbar: rr => {
            Er(Cr.Ad.Hotbar, Cr.zd.Down | (rr > 0 ? Cr.zd.Next : 0))
          },
          hasFullInventory: Sr.q,
          hasLobbyTab: () => (0, Zr.d)({
            lobbyLeaderboardInfo: Kr.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Kr.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var rr, Lr, tr, pr;
            const sr = nr();
            return {
              holdingGun: !1 !== (null === sr || void 0 === sr ? void 0 : sr.localPlayerAlive()) && "Gun" === (null === sr || void 0 === sr || null === (rr = sr.items.QS()) || void 0 === rr || null === (Lr = rr.typeObj) || void 0 === Lr ? void 0 : Lr.type),
              customButtons: null !== (tr = Kr.e.get("customButtons")) && void 0 !== tr ? tr : null,
              touchscreenActionButton: null !== (pr = Kr.e.get("touchscreenActionButton")) && void 0 !== pr ? pr : null
            }
          },
          pressTouchButton: rr => {
            rr ? Yr(ur) : Fr(ur)
          }
        }
      },
      or = () => {
        const rr = (0, sr.d)(Pr()),
          Lr = (0, pr.d)(),
          tr = null;
        return () => {
          rr(), Lr(), null === tr || void 0 === tr || tr()
        }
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
  43427: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      f: () => Kr,
      i: () => sr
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
  39108: (rr, Lr, tr) => {
    function pr(rr) {
      return rr.includes("Leaf Bed")
    }

    function sr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !pr(rr)
    }

    function Kr(rr) {
      return rr.includes(" Strongbed")
    }

    function Cr(rr) {
      return pr(rr) || sr(rr) || Kr(rr)
    }
    tr.d(Lr, {
      d: () => Cr,
      h: () => pr,
      l: () => Kr,
      o: () => sr
    })
  },
  39103: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr
    });
    var pr = tr(39108),
      sr = tr(10657);
    const Kr = [],
      Cr = [],
      br = [],
      kr = [];
    for (const Rr of Object.keys(sr.p))(0, pr.h)(Rr) ? Kr.push(Rr) : (0, pr.o)(Rr) && Cr.push(Rr), (0, pr.l)(Rr) && br.push(Rr), (Rr.includes(" Bed Head") || Rr.includes(" Strongbed Head")) && kr.push(Rr);
    const Sr = {
      leafBeds: Kr,
      woolBeds: Cr,
      strongBeds: br,
      beds: [...Kr, ...Cr, ...br],
      bedHeads: kr,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7733: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      d: () => sr,
      f: () => kr,
      g: () => Kr,
      j: () => Sr,
      k: () => pr,
      l: () => br
    });
    let pr = function(rr) {
        return rr[rr.DEFAULT = 0] = "DEFAULT", rr[rr.BOAT = 1] = "BOAT", rr[rr.GLIDER = 2] = "GLIDER", rr[rr.BALLOON = 3] = "BALLOON", rr[rr.SLEEPING = 4] = "SLEEPING", rr[rr.RIDING_MOB = 5] = "RIDING_MOB", rr[rr.CAR = 6] = "CAR", rr[rr.HOVERCRAFT = 7] = "HOVERCRAFT", rr
      }({}),
      sr = function(rr) {
        return rr[rr.WOOD = 0] = "WOOD", rr[rr.OBSIDIAN = 1] = "OBSIDIAN", rr[rr.SPEED = 2] = "SPEED", rr
      }({}),
      Kr = function(rr) {
        return rr[rr.WOOD = 0] = "WOOD", rr[rr.IRON = 1] = "IRON", rr[rr.GOLD = 2] = "GOLD", rr[rr.DIAMOND = 3] = "DIAMOND", rr
      }({}),
      Cr = function(rr) {
        return rr[rr.YELLOW = 0] = "YELLOW", rr[rr.WHITE = 1] = "WHITE", rr[rr.RED = 2] = "RED", rr[rr.PURPLE = 3] = "PURPLE", rr[rr.PINK = 4] = "PINK", rr[rr.ORANGE = 5] = "ORANGE", rr[rr.MAGENTA = 6] = "MAGENTA", rr[rr.LIME = 7] = "LIME", rr[rr.LIGHT_GRAY = 8] = "LIGHT_GRAY", rr[rr.LIGHT_BLUE = 9] = "LIGHT_BLUE", rr[rr.GREEN = 10] = "GREEN", rr[rr.GRAY = 11] = "GRAY", rr[rr.CYAN = 12] = "CYAN", rr[rr.BROWN = 13] = "BROWN", rr[rr.BLUE = 14] = "BLUE", rr[rr.BLACK = 15] = "BLACK", rr
      }({}),
      br = function(rr) {
        return rr[rr.ROTATION_1 = 0] = "ROTATION_1", rr[rr.ROTATION_2 = 1] = "ROTATION_2", rr[rr.ROTATION_3 = 2] = "ROTATION_3", rr[rr.ROTATION_4 = 3] = "ROTATION_4", rr
      }({}),
      kr = function(rr) {
        return rr[rr.KART = 0] = "KART", rr[rr.OFF_ROADER = 1] = "OFF_ROADER", rr[rr.CAR = 2] = "CAR", rr[rr.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", rr[rr.ARMORED_CAR = 4] = "ARMORED_CAR", rr[rr.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", rr[rr.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", rr[rr.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", rr
      }({});
    pr.DEFAULT, pr.BOAT, sr.SPEED, pr.GLIDER, Kr.DIAMOND, pr.BALLOON, Cr.BLACK, pr.SLEEPING, br.ROTATION_4, pr.RIDING_MOB, pr.CAR, kr.MOONSTONE_MINING_DRILL, pr.HOVERCRAFT;
    let Sr = function(rr) {
      return rr[rr.NORMAL = 0] = "NORMAL", rr[rr.GLIDING = 1] = "GLIDING", rr[rr.FLOATING = 2] = "FLOATING", rr
    }({})
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);