export const id = 113;
export const ids = [113];
export const modules = {
  43910: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      startWasmPadGameplay: () => gU
    });
    yU(43916);
    var qU = yU(43925),
      RU = yU(43943),
      DU = yU(2367),
      VU = yU(43959),
      kU = yU(6298),
      MU = yU(6282),
      ZU = yU(43964),
      nU = yU(38958),
      TU = yU(6314),
      hU = yU(44031),
      PU = yU(3730),
      pU = yU(10598),
      mU = yU(43931),
      CU = yU(10579),
      wU = yU(42080);
    const KU = UU => {
        const oU = TU.d.indexOf(UU);
        if (oU < 0) throw new Error(`No core action "${UU}"`);
        return oU
      },
      FU = KU("primary-fire"),
      eU = KU("alt-fire"),
      lU = KU("mid-fire"),
      sU = KU("jump"),
      rU = KU("ReloadGun"),
      aU = KU("SwapCameraZoom"),
      OU = KU("Zoom"),
      JU = KU("TouchAction1"),
      GU = {
        SpecialAction1: KU("SpecialAction1"),
        SpecialAction2: KU("SpecialAction2")
      },
      YU = (UU, oU) => {
        (0, PU.o)(kU.R.PadAction, UU, 0, 0, (0, PU.m)(oU, performance.now()))
      },
      QU = UU => {
        YU(UU, VU.pd.Down)
      },
      AU = UU => {
        YU(UU, 0)
      },
      HU = UU => {
        QU(UU), AU(UU)
      },
      bU = () => {
        const UU = (0, nU.j)();
        return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
      },
      xU = UU => VU.y.playerFlags(UU.api.apiView, 0),
      NU = UU => null !== UU && VU.y.targetBlockId(UU.api.apiView, 0) !== VU.Uc,
      zU = () => {
        const UU = (0, pU.e)(),
          oU = new mU.d;
        let yU = !1;
        const qU = (UU, oU) => {
            (0, PU.o)(kU.R.PadLook, VU.yd.Rate, UU, oU, 0)
          },
          RU = () => {
            yU = !1, oU.reset(), qU(0, 0)
          };
        return {
          update: (RU, DU, MU) => {
            yU || (UU.discardPending(), yU = !0);
            const ZU = (0, mU.p)(oU, RU, DU, MU, performance.now());
            qU(ZU.yawRadPerSec, ZU.pitchRadPerSec);
            const nU = UU.drainLookDelta();
            0 === nU.zB && 0 === nU.kS || (0, PU.o)(kU.R.PadLook, VU.yd.Gyro, nU.zB, nU.kS, 0)
          },
          release: RU,
          uninstall: RU
        }
      },
      vU = () => {
        const UU = bU();
        return null !== UU && 0 !== (xU(UU) & VU.Ed.PadSneakToggled)
      },
      tU = () => {
        const UU = (UU => {
          const oU = UU => function() {
            return (0, hU.d)(), UU(...arguments)
          };
          return {
            primaryFireDown: oU((UU => (YU(FU, VU.pd.Down | (UU ? VU.pd.Repeat : 0)), 0))),
            primaryFireUp: oU((() => {
              AU(FU)
            })),
            altFireDown: oU((() => (QU(eU), 0))),
            altFireUp: oU((() => {
              AU(eU)
            })),
            jumpDown: oU((() => {
              HU(sU)
            })),
            specialActionDown: oU((UU => {
              QU(GU[UU])
            })),
            specialActionUp: oU((UU => {
              AU(GU[UU])
            })),
            reloadGun: oU((() => {
              HU(rU)
            })),
            dropItem: oU((UU => {
              YU(VU.td.Drop, VU.pd.Down | (UU ? VU.pd.Stack : 0))
            })),
            swapCameraZoom: oU((() => {
              HU(aU)
            })),
            zoom: oU((UU => {
              UU ? QU(OU) : AU(OU)
            })),
            pickBlock: oU((() => (HU(lU), NU(UU()))))
          }
        })(bU);
        let oU = !1,
          yU = null;
        const qU = () => {
          var UU;
          null === (UU = yU) || void 0 === UU || UU(), yU = null
        };
        return {
          bodies: () => UU,
          look: zU(),
          move: (UU, yU) => {
            var RU;
            qU();
            const {
              bits: DU,
              flips: kU
            } = (UU => {
              if (null === UU) return {
                bits: VU.xd.Peek,
                flips: 0
              };
              const oU = UU.sneakHeld ? VU.xd.SneakHeld : 0;
              return "hold" === UU.mode ? {
                bits: oU | VU.xd.SneakHoldMode,
                flips: UU.sneakTogglePressed ? 1 : 0
              } : {
                bits: oU,
                flips: UU.sneakPressed || UU.sneakTogglePressed ? 1 : 0
              }
            })(yU);
            null !== (RU = bU()) && void 0 !== RU && RU.padMove(UU.x, UU.y, UU.magnitude, UU.headingOffset, (UU => VU.xd.Active | (UU.jumpHeld ? VU.xd.JumpHeld : 0) | (UU.jumpPressed ? VU.xd.JumpPressed : 0) | (UU.running ? VU.xd.Running : 0) | (UU.sprintHeld ? VU.xd.SprintHeld : 0))(UU) | DU, kU) && (oU = !0), (0, CU.g)(vU())
          },
          stopMoving: () => {
            var UU;
            oU && (oU = !(null !== (UU = bU()) && void 0 !== UU && UU.padMove(0, 0, 0, 0, 0, 0)), qU(), yU = (0, MU.w)((() => {
              qU(), (0, CU.g)(vU())
            })))
          },
          uninstall: qU,
          deviceChanged: UU => {
            var yU;
            "touch" === UU ? ((0, CU.g)(!1), null !== (yU = bU()) && void 0 !== yU && yU.padMove(0, 0, 0, 0, VU.xd.EndToggle, 0) && (oU = !1)) : "gamepad" === UU && (0, CU.g)(vU())
          },
          hasPlayer: () => null !== bU(),
          isPlayerDead: () => {
            var UU;
            return !1 === (null === (UU = bU()) || void 0 === UU ? void 0 : UU.localPlayerAlive())
          },
          isReplayMode: () => {
            const UU = bU();
            return null !== UU && 0 !== (xU(UU) & VU.Ed.Replay)
          },
          isFreeCameraOn: () => {
            const UU = bU();
            return null !== UU && 0 !== (xU(UU) & VU.Ed.FreeCam)
          },
          targetsBlock: () => NU(bU()),
          selectedSlotEmpty: () => {
            var UU;
            return !(null !== (UU = bU()) && void 0 !== UU && UU.items.AZ())
          },
          pickBlockAllowed: () => !!DU.d.get("creative") && !!DU.d.get("canPickBlocks"),
          zoomAllowed: () => !!DU.d.get("canUseZoomKey"),
          scrollHotbar: UU => {
            YU(VU.td.Hotbar, VU.pd.Down | (UU > 0 ? VU.pd.Next : 0))
          },
          hasFullInventory: ZU.o,
          hasLobbyTab: () => (0, wU.e)({
            lobbyLeaderboardInfo: DU.d.get("lobbyLeaderboardInfo"),
            lobbyManage: DU.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var UU, oU, yU, qU;
            const RU = bU();
            return {
              holdingGun: !1 !== (null === RU || void 0 === RU ? void 0 : RU.localPlayerAlive()) && "Gun" === (null === RU || void 0 === RU || null === (UU = RU.items.AZ()) || void 0 === UU || null === (oU = UU.typeObj) || void 0 === oU ? void 0 : oU.type),
              customButtons: null !== (yU = DU.d.get("customButtons")) && void 0 !== yU ? yU : null,
              touchscreenActionButton: null !== (qU = DU.d.get("touchscreenActionButton")) && void 0 !== qU ? qU : null
            }
          },
          pressTouchButton: UU => {
            UU ? QU(JU) : AU(JU)
          }
        }
      },
      gU = () => {
        const UU = (0, RU.b)(tU()),
          oU = (0, qU.c)(),
          yU = null;
        return () => {
          UU(), oU(), null === yU || void 0 === yU || yU()
        }
      }
  },
  6282: (UU, oU, yU) => {
    yU.d(oU, {
      A: () => YU,
      E: () => KU,
      H: () => VU,
      I: () => kU,
      J: () => OU,
      d: () => aU,
      e: () => eU,
      i: () => AU,
      m: () => QU,
      o: () => wU,
      q: () => sU,
      s: () => FU,
      u: () => lU,
      w: () => JU,
      x: () => GU
    });
    var qU = yU(6290);
    const RU = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let DU = RU;

    function VU(UU) {
      DU = null !== UU && void 0 !== UU ? UU : RU
    }

    function kU() {
      return DU
    }
    const MU = new Set,
      ZU = new Set;
    let nU = -1;
    const TU = new Set,
      hU = new Set;
    let PU = 0,
      pU = 0;
    const mU = new Set,
      CU = new Set;

    function wU(UU) {
      return MU.add(UU), () => {
        MU.delete(UU)
      }
    }

    function KU(UU, oU) {
      for (const qU of MU) try {
        qU(UU)
      } catch (yU) {
        oU(yU)
      }
    }

    function FU(UU) {
      return ZU.add(UU), () => {
        ZU.delete(UU)
      }
    }

    function eU(UU, oU) {
      const yU = nU < 0 ? 0 : UU - nU;
      nU = UU;
      for (const RU of ZU) try {
        RU(yU)
      } catch (qU) {
        oU(qU)
      }
    }

    function lU(UU) {
      return TU.add(UU), () => {
        TU.delete(UU)
      }
    }

    function sU(UU) {
      return hU.add(UU), () => {
        hU.delete(UU)
      }
    }
    let rU = 0;

    function aU(UU) {
      rU += UU
    }

    function OU() {
      const UU = rU;
      return rU = 0, UU
    }

    function JU(UU) {
      return mU.add(UU), () => {
        mU.delete(UU)
      }
    }

    function GU(UU) {
      return CU.add(UU), () => {
        CU.delete(UU)
      }
    }

    function YU() {
      PU = 0, pU = 0, nU = -1
    }

    function QU(UU, oU) {
      if ("paced" === UU) return pU += oU, null;
      if ("drawn" !== UU && "skipped" !== UU) return null;
      const yU = oU + pU;
      return pU = 0, yU
    }

    function AU(UU, oU, yU, RU) {
      const DU = (0, qU.h)(oU),
        VU = UU > 0 ? performance.now() : 0;
      for (let qU = 0; qU < UU; qU++)
        for (const UU of mU) try {
          UU()
        } catch (kU) {
          RU(kU)
        }
      if (UU > 0 && aU(performance.now() - VU), null !== yU) {
        for (const UU of TU) try {
          UU(yU)
        } catch (kU) {
          RU(kU)
        }
        PU += yU
      }
      if ("drawn" === oU) {
        const UU = PU;
        PU = 0;
        for (const oU of hU) try {
          oU(UU)
        } catch (kU) {
          RU(kU)
        }
      }
      for (const qU of CU) try {
        qU(UU, DU)
      } catch (kU) {
        RU(kU)
      }
    }
  },
  6314: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => RU,
      h: () => DU,
      l: () => VU,
      n: () => qU,
      o: () => kU
    });
    const qU = {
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
      RU = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      DU = {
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
      VU = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      kU = [16]
  },
  44031: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      h: () => DU,
      l: () => RU
    });
    let qU = null;

    function RU(UU) {
      qU = UU
    }

    function DU(UU) {
      qU === UU && (qU = null)
    }

    function VU() {
      var UU;
      null === (UU = qU) || void 0 === UU || UU()
    }
  },
  6316: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => kU,
      g: () => VU,
      k: () => ZU
    });
    var qU = yU(3725),
      RU = yU(3730);
    const DU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function VU(UU) {
      return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !DU.has(UU.type))
    }

    function kU(UU) {
      let oU = null;
      const yU = yU => {
          const RU = VU(yU);
          RU !== oU && (oU = RU, UU(qU.h.UiCapture, qU.x.Keyboard, 0, 0, RU ? qU.x.Keyboard : 0))
        },
        RU = UU => {
          yU(UU.target)
        },
        DU = UU => {
          yU(UU.relatedTarget)
        },
        kU = () => {
          yU(document.activeElement)
        },
        MU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", RU, MU), document.addEventListener("focusout", DU, MU), document.addEventListener("keydown", kU, MU), yU(document.activeElement), () => {
        document.removeEventListener("focusin", RU, MU), document.removeEventListener("focusout", DU, MU), document.removeEventListener("keydown", kU, MU)
      }
    }
    const MU = new Map;

    function ZU(UU, oU) {
      var yU;
      let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      MU.set(qU, (null !== (yU = MU.get(qU)) && void 0 !== yU ? yU : 0) & ~UU | oU & UU);
      let DU = 0;
      for (const RU of MU.values()) DU |= RU;
      return (0, RU.x)(UU, DU & UU)
    }
  },
  39834: (UU, oU, yU) => {
    function qU(UU) {
      return UU.includes("Leaf Bed")
    }

    function RU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !qU(UU)
    }

    function DU(UU) {
      return UU.includes(" Strongbed")
    }

    function VU(UU) {
      return qU(UU) || RU(UU) || DU(UU)
    }
    yU.d(oU, {
      d: () => VU,
      f: () => qU,
      i: () => DU,
      m: () => RU
    })
  },
  39831: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => ZU
    });
    var qU = yU(39834),
      RU = yU(11120);
    const DU = [],
      VU = [],
      kU = [],
      MU = [];
    for (const nU of Object.keys(RU.m))(0, qU.f)(nU) ? DU.push(nU) : (0, qU.m)(nU) && VU.push(nU), (0, qU.i)(nU) && kU.push(nU), (nU.includes(" Bed Head") || nU.includes(" Strongbed Head")) && MU.push(nU);
    const ZU = {
      leafBeds: DU,
      woolBeds: VU,
      strongBeds: kU,
      beds: [...DU, ...VU, ...kU],
      bedHeads: MU,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7938: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU,
      h: () => RU,
      i: () => MU,
      l: () => DU,
      m: () => ZU,
      n: () => qU,
      o: () => kU
    });
    let qU = function(UU) {
        return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
      }({}),
      RU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
      }({}),
      DU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
      }({}),
      VU = function(UU) {
        return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", UU[UU.LIGHT_BLUE = 9] = "LIGHT_BLUE", UU[UU.GREEN = 10] = "GREEN", UU[UU.GRAY = 11] = "GRAY", UU[UU.CYAN = 12] = "CYAN", UU[UU.BROWN = 13] = "BROWN", UU[UU.BLUE = 14] = "BLUE", UU[UU.BLACK = 15] = "BLACK", UU
      }({}),
      kU = function(UU) {
        return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
      }({}),
      MU = function(UU) {
        return UU[UU.KART = 0] = "KART", UU[UU.OFF_ROADER = 1] = "OFF_ROADER", UU[UU.CAR = 2] = "CAR", UU[UU.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", UU[UU.ARMORED_CAR = 4] = "ARMORED_CAR", UU[UU.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", UU[UU.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", UU[UU.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", UU
      }({});
    qU.DEFAULT, qU.BOAT, RU.SPEED, qU.GLIDER, DU.DIAMOND, qU.BALLOON, VU.BLACK, qU.SLEEPING, kU.ROTATION_4, qU.RIDING_MOB, qU.CAR, MU.MOONSTONE_MINING_DRILL, qU.HOVERCRAFT;
    let ZU = function(UU) {
      return UU[UU.NORMAL = 0] = "NORMAL", UU[UU.GLIDING = 1] = "GLIDING", UU[UU.FLOATING = 2] = "FLOATING", UU
    }({})
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);