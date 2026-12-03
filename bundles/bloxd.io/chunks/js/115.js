export const id = 115;
export const ids = [115];
export const modules = {
  44332: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      startWasmPadGameplay: () => BU
    });
    FU(44341);
    var tU = FU(44344),
      aU = FU(44361),
      gU = FU(2430),
      pU = FU(44372),
      nU = FU(6434),
      NU = FU(6420),
      dU = FU(44379),
      AU = FU(39375),
      oU = FU(6448),
      WU = FU(44467),
      KU = FU(3855),
      xU = FU(10843),
      LU = FU(44350),
      eU = FU(10828),
      bU = FU(42462);
    const qU = UU => {
        const uU = oU.d.indexOf(UU);
        if (uU < 0) throw new Error(`No core action "${UU}"`);
        return uU
      },
      CU = qU("primary-fire"),
      vU = qU("alt-fire"),
      iU = qU("mid-fire"),
      sU = qU("jump"),
      GU = qU("ReloadGun"),
      PU = qU("SwapCameraZoom"),
      hU = qU("Zoom"),
      EU = qU("TouchAction1"),
      yU = {
        SpecialAction1: qU("SpecialAction1"),
        SpecialAction2: qU("SpecialAction2")
      },
      cU = (UU, uU) => {
        (0, KU.w)(nU.L.PadAction, UU, 0, 0, (0, KU.t)(uU, performance.now()))
      },
      zU = UU => {
        cU(UU, pU.yd.Down)
      },
      JU = UU => {
        cU(UU, 0)
      },
      SU = UU => {
        zU(UU), JU(UU)
      },
      ZU = () => {
        const UU = (0, AU.l)();
        return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
      },
      jU = UU => pU.x.playerFlags(UU.api.apiView, 0),
      QU = UU => null !== UU && pU.x.targetBlockId(UU.api.apiView, 0) !== pU.cd,
      rU = () => {
        const UU = (0, xU.d)(),
          uU = new LU.b;
        let FU = !1;
        const tU = (UU, uU) => {
            (0, KU.w)(nU.L.PadLook, pU.Hd.Rate, UU, uU, 0)
          },
          aU = () => {
            FU = !1, uU.reset(), tU(0, 0)
          };
        return {
          update: (aU, gU, NU) => {
            FU || (UU.discardPending(), FU = !0);
            const dU = (0, LU.n)(uU, aU, gU, NU, performance.now());
            tU(dU.yawRadPerSec, dU.pitchRadPerSec);
            const AU = UU.drainLookDelta();
            0 === AU.uH && 0 === AU.nH || (0, KU.w)(nU.L.PadLook, pU.Hd.Gyro, AU.uH, AU.nH, 0)
          },
          release: aU,
          uninstall: aU
        }
      },
      IU = () => {
        const UU = ZU();
        return null !== UU && 0 !== (jU(UU) & pU.Md.PadSneakToggled)
      },
      kU = () => {
        const UU = (UU => {
          const uU = UU => function() {
            return (0, WU.d)(), UU(...arguments)
          };
          return {
            primaryFireDown: uU((UU => (cU(CU, pU.yd.Down | (UU ? pU.yd.Repeat : 0)), 0))),
            primaryFireUp: uU((() => {
              JU(CU)
            })),
            altFireDown: uU((() => (zU(vU), 0))),
            altFireUp: uU((() => {
              JU(vU)
            })),
            jumpDown: uU((() => {
              SU(sU)
            })),
            specialActionDown: uU((UU => {
              zU(yU[UU])
            })),
            specialActionUp: uU((UU => {
              JU(yU[UU])
            })),
            reloadGun: uU((() => {
              SU(GU)
            })),
            dropItem: uU((UU => {
              cU(pU.Ad.Drop, pU.yd.Down | (UU ? pU.yd.Stack : 0))
            })),
            swapCameraZoom: uU((() => {
              SU(PU)
            })),
            zoom: uU((UU => {
              UU ? zU(hU) : JU(hU)
            })),
            pickBlock: uU((() => (SU(iU), QU(UU()))))
          }
        })(ZU);
        let uU = !1,
          FU = null;
        const tU = () => {
          var UU;
          null === (UU = FU) || void 0 === UU || UU(), FU = null
        };
        return {
          bodies: () => UU,
          look: rU(),
          move: (UU, FU) => {
            var aU;
            tU();
            const {
              bits: gU,
              flips: nU
            } = (UU => {
              if (null === UU) return {
                bits: pU.Ed.Peek,
                flips: 0
              };
              const uU = UU.sneakHeld ? pU.Ed.SneakHeld : 0;
              return "hold" === UU.mode ? {
                bits: uU | pU.Ed.SneakHoldMode,
                flips: UU.sneakTogglePressed ? 1 : 0
              } : {
                bits: uU,
                flips: UU.sneakPressed || UU.sneakTogglePressed ? 1 : 0
              }
            })(FU);
            null !== (aU = ZU()) && void 0 !== aU && aU.padMove(UU.x, UU.y, UU.magnitude, UU.headingOffset, (UU => pU.Ed.Active | (UU.jumpHeld ? pU.Ed.JumpHeld : 0) | (UU.jumpPressed ? pU.Ed.JumpPressed : 0) | (UU.running ? pU.Ed.Running : 0) | (UU.sprintHeld ? pU.Ed.SprintHeld : 0))(UU) | gU, nU) && (uU = !0), (0, eU.i)(IU())
          },
          stopMoving: () => {
            var UU;
            uU && (uU = !(null !== (UU = ZU()) && void 0 !== UU && UU.padMove(0, 0, 0, 0, 0, 0)), tU(), FU = (0, NU.x)((() => {
              tU(), (0, eU.i)(IU())
            })))
          },
          uninstall: tU,
          deviceChanged: UU => {
            var FU;
            "touch" === UU ? ((0, eU.i)(!1), null !== (FU = ZU()) && void 0 !== FU && FU.padMove(0, 0, 0, 0, pU.Ed.EndToggle, 0) && (uU = !1)) : "gamepad" === UU && (0, eU.i)(IU())
          },
          hasPlayer: () => null !== ZU(),
          isPlayerDead: () => {
            var UU;
            return !1 === (null === (UU = ZU()) || void 0 === UU ? void 0 : UU.localPlayerAlive())
          },
          isReplayMode: () => {
            const UU = ZU();
            return null !== UU && 0 !== (jU(UU) & pU.Md.Replay)
          },
          isFreeCameraOn: () => {
            const UU = ZU();
            return null !== UU && 0 !== (jU(UU) & pU.Md.FreeCam)
          },
          targetsBlock: () => QU(ZU()),
          selectedSlotEmpty: () => {
            var UU;
            return !(null !== (UU = ZU()) && void 0 !== UU && UU.items.ld())
          },
          pickBlockAllowed: () => !!gU.d.get("creative") && !!gU.d.get("canPickBlocks"),
          zoomAllowed: () => !!gU.d.get("canUseZoomKey"),
          scrollHotbar: UU => {
            cU(pU.Ad.Hotbar, pU.yd.Down | (UU > 0 ? pU.yd.Next : 0))
          },
          hasFullInventory: dU.l,
          hasLobbyTab: () => (0, bU.d)({
            lobbyLeaderboardInfo: gU.d.get("lobbyLeaderboardInfo"),
            lobbyManage: gU.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var UU, uU, FU, tU;
            const aU = ZU();
            return {
              holdingGun: !1 !== (null === aU || void 0 === aU ? void 0 : aU.localPlayerAlive()) && "Gun" === (null === aU || void 0 === aU || null === (UU = aU.items.ld()) || void 0 === UU || null === (uU = UU.typeObj) || void 0 === uU ? void 0 : uU.type),
              customButtons: null !== (FU = gU.d.get("customButtons")) && void 0 !== FU ? FU : null,
              touchscreenActionButton: null !== (tU = gU.d.get("touchscreenActionButton")) && void 0 !== tU ? tU : null
            }
          },
          pressTouchButton: UU => {
            UU ? zU(EU) : JU(EU)
          }
        }
      },
      BU = () => {
        const UU = (0, aU.d)(kU()),
          uU = (0, tU.b)(),
          FU = null;
        return () => {
          UU(), uU(), null === FU || void 0 === FU || FU()
        }
      }
  },
  6420: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => cU,
      C: () => qU,
      E: () => pU,
      G: () => nU,
      J: () => hU,
      c: () => PU,
      e: () => vU,
      f: () => JU,
      i: () => zU,
      l: () => bU,
      n: () => sU,
      r: () => CU,
      v: () => iU,
      x: () => EU,
      y: () => yU
    });
    var tU = FU(6425);
    const aU = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let gU = aU;

    function pU(UU) {
      gU = null !== UU && void 0 !== UU ? UU : aU
    }

    function nU() {
      return gU
    }
    const NU = new Set,
      dU = new Set;
    let AU = -1;
    const oU = new Set,
      WU = new Set;
    let KU = 0,
      xU = 0;
    const LU = new Set,
      eU = new Set;

    function bU(UU) {
      return NU.add(UU), () => {
        NU.delete(UU)
      }
    }

    function qU(UU, uU) {
      for (const tU of NU) try {
        tU(UU)
      } catch (FU) {
        uU(FU)
      }
    }

    function CU(UU) {
      return dU.add(UU), () => {
        dU.delete(UU)
      }
    }

    function vU(UU, uU) {
      const FU = AU < 0 ? 0 : UU - AU;
      AU = UU;
      for (const aU of dU) try {
        aU(FU)
      } catch (tU) {
        uU(tU)
      }
    }

    function iU(UU) {
      return oU.add(UU), () => {
        oU.delete(UU)
      }
    }

    function sU(UU) {
      return WU.add(UU), () => {
        WU.delete(UU)
      }
    }
    let GU = 0;

    function PU(UU) {
      GU += UU
    }

    function hU() {
      const UU = GU;
      return GU = 0, UU
    }

    function EU(UU) {
      return LU.add(UU), () => {
        LU.delete(UU)
      }
    }

    function yU(UU) {
      return eU.add(UU), () => {
        eU.delete(UU)
      }
    }

    function cU() {
      KU = 0, xU = 0, AU = -1
    }

    function zU(UU, uU) {
      if ("paced" === UU) return xU += uU, null;
      if ("drawn" !== UU && "skipped" !== UU) return null;
      const FU = uU + xU;
      return xU = 0, FU
    }

    function JU(UU, uU, FU, aU) {
      const gU = (0, tU.f)(uU),
        pU = UU > 0 ? performance.now() : 0;
      for (let tU = 0; tU < UU; tU++)
        for (const UU of LU) try {
          UU()
        } catch (nU) {
          aU(nU)
        }
      if (UU > 0 && PU(performance.now() - pU), null !== FU) {
        for (const UU of oU) try {
          UU(FU)
        } catch (nU) {
          aU(nU)
        }
        KU += FU
      }
      if ("drawn" === uU) {
        const UU = KU;
        KU = 0;
        for (const uU of WU) try {
          uU(UU)
        } catch (nU) {
          aU(nU)
        }
      }
      for (const tU of eU) try {
        tU(UU, gU)
      } catch (nU) {
        aU(nU)
      }
    }
  },
  6448: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      f: () => gU,
      g: () => pU,
      h: () => tU,
      i: () => nU
    });
    const tU = {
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
      aU = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      gU = {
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
      pU = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      nU = [16]
  },
  44467: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      h: () => gU,
      l: () => aU
    });
    let tU = null;

    function aU(UU) {
      tU = UU
    }

    function gU(UU) {
      tU === UU && (tU = null)
    }

    function pU() {
      var UU;
      null === (UU = tU) || void 0 === UU || UU()
    }
  },
  6451: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => pU,
      h: () => dU
    });
    var tU = FU(3850),
      aU = FU(3855);
    const gU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function pU(UU) {
      return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !gU.has(UU.type))
    }

    function nU(UU) {
      let uU = null;
      const FU = FU => {
          const aU = pU(FU);
          aU !== uU && (uU = aU, UU(tU.j.UiCapture, tU.D.Keyboard, 0, 0, aU ? tU.D.Keyboard : 0))
        },
        aU = UU => {
          FU(UU.target)
        },
        gU = UU => {
          FU(UU.relatedTarget)
        },
        nU = () => {
          FU(document.activeElement)
        },
        NU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aU, NU), document.addEventListener("focusout", gU, NU), document.addEventListener("keydown", nU, NU), FU(document.activeElement), () => {
        document.removeEventListener("focusin", aU, NU), document.removeEventListener("focusout", gU, NU), document.removeEventListener("keydown", nU, NU)
      }
    }
    const NU = new Map;

    function dU(UU, uU) {
      var FU;
      let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      NU.set(tU, (null !== (FU = NU.get(tU)) && void 0 !== FU ? FU : 0) & ~UU | uU & UU);
      let gU = 0;
      for (const aU of NU.values()) gU |= aU;
      return (0, aU.H)(UU, gU & UU)
    }
  },
  40242: (UU, uU, FU) => {
    function tU(UU) {
      return UU.includes("Leaf Bed")
    }

    function aU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !tU(UU)
    }

    function gU(UU) {
      return UU.includes(" Strongbed")
    }

    function pU(UU) {
      return tU(UU) || aU(UU) || gU(UU)
    }
    FU.d(uU, {
      e: () => pU,
      i: () => tU,
      k: () => gU,
      l: () => aU
    })
  },
  40237: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(40242),
      aU = FU(11314);
    const gU = [],
      pU = [],
      nU = [],
      NU = [];
    for (const AU of Object.keys(aU.o))(0, tU.i)(AU) ? gU.push(AU) : (0, tU.l)(AU) && pU.push(AU), (0, tU.k)(AU) && nU.push(AU), (AU.includes(" Bed Head") || AU.includes(" Strongbed Head")) && NU.push(AU);
    const dU = {
      leafBeds: gU,
      woolBeds: pU,
      strongBeds: nU,
      beds: [...gU, ...pU, ...nU],
      bedHeads: NU,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8141: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      f: () => aU,
      h: () => NU,
      i: () => gU,
      l: () => dU,
      o: () => tU,
      s: () => nU
    });
    let tU = function(UU) {
        return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
      }({}),
      aU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
      }({}),
      gU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
      }({}),
      pU = function(UU) {
        return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", UU[UU.LIGHT_BLUE = 9] = "LIGHT_BLUE", UU[UU.GREEN = 10] = "GREEN", UU[UU.GRAY = 11] = "GRAY", UU[UU.CYAN = 12] = "CYAN", UU[UU.BROWN = 13] = "BROWN", UU[UU.BLUE = 14] = "BLUE", UU[UU.BLACK = 15] = "BLACK", UU
      }({}),
      nU = function(UU) {
        return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
      }({}),
      NU = function(UU) {
        return UU[UU.KART = 0] = "KART", UU[UU.OFF_ROADER = 1] = "OFF_ROADER", UU[UU.CAR = 2] = "CAR", UU[UU.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", UU[UU.ARMORED_CAR = 4] = "ARMORED_CAR", UU[UU.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", UU[UU.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", UU[UU.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", UU
      }({});
    tU.DEFAULT, tU.BOAT, aU.SPEED, tU.GLIDER, gU.DIAMOND, tU.BALLOON, pU.BLACK, tU.SLEEPING, nU.ROTATION_4, tU.RIDING_MOB, tU.CAR, NU.MOONSTONE_MINING_DRILL, tU.HOVERCRAFT;
    let dU = function(UU) {
      return UU[UU.NORMAL = 0] = "NORMAL", UU[UU.GLIDING = 1] = "GLIDING", UU[UU.FLOATING = 2] = "FLOATING", UU
    }({})
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);