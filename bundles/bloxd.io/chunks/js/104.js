export const id = 104;
export const ids = [104];
export const modules = {
  42511: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      startWasmPadGameplay: () => KX
    });
    CX(42519);
    var fX = CX(42528),
      aX = CX(42549),
      nX = CX(2165),
      AX = CX(42555),
      oX = CX(5538),
      iX = CX(5525),
      LX = CX(42561),
      cX = CX(42566),
      dX = CX(5548),
      hX = CX(42646),
      PX = CX(3442),
      GX = CX(10042),
      NX = CX(42537),
      eX = CX(10021),
      bX = CX(40719);
    const QX = XX => {
        const RX = dX.b.indexOf(XX);
        if (RX < 0) throw new Error(`No core action "${XX}"`);
        return RX
      },
      TX = QX("primary-fire"),
      uX = QX("alt-fire"),
      jX = QX("mid-fire"),
      SX = QX("jump"),
      zX = QX("ReloadGun"),
      WX = QX("SwapCameraZoom"),
      ZX = QX("Zoom"),
      JX = QX("TouchAction1"),
      pX = {
        SpecialAction1: QX("SpecialAction1"),
        SpecialAction2: QX("SpecialAction2")
      },
      BX = (XX, RX) => {
        (0, PX.v)(oX.O.PadAction, XX, 0, 0, (0, PX.r)(RX, performance.now()))
      },
      VX = XX => {
        BX(XX, AX.ud.Down)
      },
      MX = XX => {
        BX(XX, 0)
      },
      UX = XX => {
        VX(XX), MX(XX)
      },
      FX = () => {
        const XX = (0, cX.h)();
        return null !== XX && void 0 !== XX && XX.isCoreRunning ? XX : null
      },
      xX = XX => AX.v.playerFlags(XX.api.apiView, 0),
      yX = XX => null !== XX && AX.v.targetBlockId(XX.api.apiView, 0) !== AX.$c,
      kX = () => {
        const XX = (0, GX.b)(),
          RX = new NX.d;
        let CX = !1;
        const fX = (XX, RX) => {
            (0, PX.v)(oX.O.PadLook, AX.Dd.Rate, XX, RX, 0)
          },
          aX = () => {
            CX = !1, RX.reset(), fX(0, 0)
          };
        return {
          update: (aX, nX, iX) => {
            CX || (XX.discardPending(), CX = !0);
            const LX = (0, NX.q)(RX, aX, nX, iX, performance.now());
            fX(LX.yawRadPerSec, LX.pitchRadPerSec);
            const cX = XX.drainLookDelta();
            0 === cX.pU && 0 === cX.kU || (0, PX.v)(oX.O.PadLook, AX.Dd.Gyro, cX.pU, cX.kU, 0)
          },
          release: aX,
          uninstall: aX
        }
      },
      mX = () => {
        const XX = FX();
        return null !== XX && 0 !== (xX(XX) & AX.Kd.PadSneakToggled)
      },
      vX = () => {
        const XX = (XX => {
          const RX = XX => function() {
            return (0, hX.b)(), XX(...arguments)
          };
          return {
            primaryFireDown: RX((XX => (BX(TX, AX.ud.Down | (XX ? AX.ud.Repeat : 0)), 0))),
            primaryFireUp: RX((() => {
              MX(TX)
            })),
            altFireDown: RX((() => (VX(uX), 0))),
            altFireUp: RX((() => {
              MX(uX)
            })),
            jumpDown: RX((() => {
              UX(SX)
            })),
            specialActionDown: RX((XX => {
              VX(pX[XX])
            })),
            specialActionUp: RX((XX => {
              MX(pX[XX])
            })),
            reloadGun: RX((() => {
              UX(zX)
            })),
            dropItem: RX((XX => {
              BX(AX.xd.Drop, AX.ud.Down | (XX ? AX.ud.Stack : 0))
            })),
            swapCameraZoom: RX((() => {
              UX(WX)
            })),
            zoom: RX((XX => {
              XX ? VX(ZX) : MX(ZX)
            })),
            pickBlock: RX((() => (UX(jX), yX(XX()))))
          }
        })(FX);
        let RX = !1,
          CX = null;
        const fX = () => {
          var XX;
          null === (XX = CX) || void 0 === XX || XX(), CX = null
        };
        return {
          bodies: () => XX,
          look: kX(),
          move: (XX, CX) => {
            var aX;
            fX();
            const {
              bits: nX,
              flips: oX
            } = (XX => {
              if (null === XX) return {
                bits: AX.zd.Peek,
                flips: 0
              };
              const RX = XX.sneakHeld ? AX.zd.SneakHeld : 0;
              return "hold" === XX.mode ? {
                bits: RX | AX.zd.SneakHoldMode,
                flips: XX.sneakTogglePressed ? 1 : 0
              } : {
                bits: RX,
                flips: XX.sneakPressed || XX.sneakTogglePressed ? 1 : 0
              }
            })(CX);
            null !== (aX = FX()) && void 0 !== aX && aX.padMove(XX.x, XX.y, XX.magnitude, XX.headingOffset, (XX => AX.zd.Active | (XX.jumpHeld ? AX.zd.JumpHeld : 0) | (XX.jumpPressed ? AX.zd.JumpPressed : 0) | (XX.running ? AX.zd.Running : 0) | (XX.sprintHeld ? AX.zd.SprintHeld : 0))(XX) | nX, oX) && (RX = !0), (0, eX.g)(mX())
          },
          stopMoving: () => {
            var XX;
            RX && (RX = !(null !== (XX = FX()) && void 0 !== XX && XX.padMove(0, 0, 0, 0, 0, 0)), fX(), CX = (0, iX.w)((() => {
              fX(), (0, eX.g)(mX())
            })))
          },
          uninstall: fX,
          deviceChanged: XX => {
            var CX;
            "touch" === XX ? ((0, eX.g)(!1), null !== (CX = FX()) && void 0 !== CX && CX.padMove(0, 0, 0, 0, AX.zd.EndToggle, 0) && (RX = !1)) : "gamepad" === XX && (0, eX.g)(mX())
          },
          hasPlayer: () => null !== FX(),
          isPlayerDead: () => {
            var XX;
            return !1 === (null === (XX = FX()) || void 0 === XX ? void 0 : XX.localPlayerAlive())
          },
          isReplayMode: () => {
            const XX = FX();
            return null !== XX && 0 !== (xX(XX) & AX.Kd.Replay)
          },
          isFreeCameraOn: () => {
            const XX = FX();
            return null !== XX && 0 !== (xX(XX) & AX.Kd.FreeCam)
          },
          targetsBlock: () => yX(FX()),
          selectedSlotEmpty: () => {
            var XX;
            return !(null !== (XX = FX()) && void 0 !== XX && XX.items.ii())
          },
          pickBlockAllowed: () => !!nX.d.get("creative") && !!nX.d.get("canPickBlocks"),
          zoomAllowed: () => !!nX.d.get("canUseZoomKey"),
          scrollHotbar: XX => {
            BX(AX.xd.Hotbar, AX.ud.Down | (XX > 0 ? AX.ud.Next : 0))
          },
          hasFullInventory: LX.m,
          hasLobbyTab: () => (0, bX.b)({
            lobbyLeaderboardInfo: nX.d.get("lobbyLeaderboardInfo"),
            lobbyManage: nX.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var XX, RX, CX, fX;
            const aX = FX();
            return {
              holdingGun: !1 !== (null === aX || void 0 === aX ? void 0 : aX.localPlayerAlive()) && "Gun" === (null === aX || void 0 === aX || null === (XX = aX.items.ii()) || void 0 === XX || null === (RX = XX.typeObj) || void 0 === RX ? void 0 : RX.type),
              customButtons: null !== (CX = nX.d.get("customButtons")) && void 0 !== CX ? CX : null,
              touchscreenActionButton: null !== (fX = nX.d.get("touchscreenActionButton")) && void 0 !== fX ? fX : null
            }
          },
          pressTouchButton: XX => {
            XX ? VX(JX) : MX(JX)
          }
        }
      },
      KX = () => {
        const XX = (0, aX.e)(vX()),
          RX = (0, fX.d)(),
          CX = null;
        return () => {
          XX(), RX(), null === CX || void 0 === CX || CX()
        }
      }
  },
  5525: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => QX,
      C: () => AX,
      D: () => oX,
      F: () => ZX,
      e: () => WX,
      g: () => uX,
      h: () => MX,
      k: () => VX,
      l: () => bX,
      n: () => SX,
      r: () => TX,
      s: () => jX,
      w: () => JX,
      x: () => pX,
      y: () => BX
    });
    var fX = CX(5532);
    const aX = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let nX = aX;

    function AX(XX) {
      nX = null !== XX && void 0 !== XX ? XX : aX
    }

    function oX() {
      return nX
    }
    const iX = new Set,
      LX = new Set;
    let cX = -1;
    const dX = new Set,
      hX = new Set;
    let PX = 0,
      GX = 0;
    const NX = new Set,
      eX = new Set;

    function bX(XX) {
      return iX.add(XX), () => {
        iX.delete(XX)
      }
    }

    function QX(XX, RX) {
      for (const fX of iX) try {
        fX(XX)
      } catch (CX) {
        RX(CX)
      }
    }

    function TX(XX) {
      return LX.add(XX), () => {
        LX.delete(XX)
      }
    }

    function uX(XX, RX) {
      const CX = cX < 0 ? 0 : XX - cX;
      cX = XX;
      for (const aX of LX) try {
        aX(CX)
      } catch (fX) {
        RX(fX)
      }
    }

    function jX(XX) {
      return dX.add(XX), () => {
        dX.delete(XX)
      }
    }

    function SX(XX) {
      return hX.add(XX), () => {
        hX.delete(XX)
      }
    }
    let zX = 0;

    function WX(XX) {
      zX += XX
    }

    function ZX() {
      const XX = zX;
      return zX = 0, XX
    }

    function JX(XX) {
      return NX.add(XX), () => {
        NX.delete(XX)
      }
    }

    function pX(XX) {
      return eX.add(XX), () => {
        eX.delete(XX)
      }
    }

    function BX() {
      PX = 0, GX = 0, cX = -1
    }

    function VX(XX, RX) {
      if ("paced" === XX) return GX += RX, null;
      if ("drawn" !== XX && "skipped" !== XX) return null;
      const CX = RX + GX;
      return GX = 0, CX
    }

    function MX(XX, RX, CX, aX) {
      const nX = (0, fX.j)(RX),
        AX = XX > 0 ? performance.now() : 0;
      for (let fX = 0; fX < XX; fX++)
        for (const XX of NX) try {
          XX()
        } catch (oX) {
          aX(oX)
        }
      if (XX > 0 && WX(performance.now() - AX), null !== CX) {
        for (const XX of dX) try {
          XX(CX)
        } catch (oX) {
          aX(oX)
        }
        PX += CX
      }
      if ("drawn" === RX) {
        const XX = PX;
        PX = 0;
        for (const RX of hX) try {
          RX(XX)
        } catch (oX) {
          aX(oX)
        }
      }
      for (const fX of eX) try {
        fX(XX, nX)
      } catch (oX) {
        aX(oX)
      }
    }
  },
  5548: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX,
      h: () => AX,
      l: () => fX,
      p: () => oX
    });
    const fX = {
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
      aX = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      nX = {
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
      AX = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      oX = [16]
  },
  42646: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      d: () => nX,
      h: () => aX
    });
    let fX = null;

    function aX(XX) {
      fX = XX
    }

    function nX(XX) {
      fX === XX && (fX = null)
    }

    function AX() {
      var XX;
      null === (XX = fX) || void 0 === XX || XX()
    }
  },
  5555: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => AX,
      l: () => LX
    });
    var fX = CX(3440),
      aX = CX(3442);
    const nX = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function AX(XX) {
      return XX instanceof HTMLElement && (!!(XX.isContentEditable || XX instanceof HTMLTextAreaElement || XX instanceof HTMLSelectElement) || XX instanceof HTMLInputElement && !nX.has(XX.type))
    }

    function oX(XX) {
      let RX = null;
      const CX = CX => {
          const aX = AX(CX);
          aX !== RX && (RX = aX, XX(fX.k.UiCapture, fX.v.Keyboard, 0, 0, aX ? fX.v.Keyboard : 0))
        },
        aX = XX => {
          CX(XX.target)
        },
        nX = XX => {
          CX(XX.relatedTarget)
        },
        oX = () => {
          CX(document.activeElement)
        },
        iX = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aX, iX), document.addEventListener("focusout", nX, iX), document.addEventListener("keydown", oX, iX), CX(document.activeElement), () => {
        document.removeEventListener("focusin", aX, iX), document.removeEventListener("focusout", nX, iX), document.removeEventListener("keydown", oX, iX)
      }
    }
    const iX = new Map;

    function LX(XX, RX) {
      var CX;
      let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      iX.set(fX, (null !== (CX = iX.get(fX)) && void 0 !== CX ? CX : 0) & ~XX | RX & XX);
      let nX = 0;
      for (const aX of iX.values()) nX |= aX;
      return (0, aX.E)(XX, nX & XX)
    }
  },
  38396: (XX, RX, CX) => {
    function fX(XX) {
      return XX.includes("Leaf Bed")
    }

    function aX(XX) {
      return / Bed(?: Head)?(?:\||$)/.test(XX) && !fX(XX)
    }

    function nX(XX) {
      return XX.includes(" Strongbed")
    }

    function AX(XX) {
      return fX(XX) || aX(XX) || nX(XX)
    }
    CX.d(RX, {
      e: () => AX,
      g: () => fX,
      h: () => nX,
      j: () => aX
    })
  },
  38391: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX
    });
    var fX = CX(38396),
      aX = CX(5691);
    const nX = [],
      AX = [],
      oX = [],
      iX = [];
    for (const cX of Object.keys(aX.o))(0, fX.g)(cX) ? nX.push(cX) : (0, fX.j)(cX) && AX.push(cX), (0, fX.h)(cX) && oX.push(cX), (cX.includes(" Bed Head") || cX.includes(" Strongbed Head")) && iX.push(cX);
    const LX = {
      leafBeds: nX,
      woolBeds: AX,
      strongBeds: oX,
      beds: [...nX, ...AX, ...oX],
      bedHeads: iX,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7402: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX,
      f: () => aX,
      j: () => iX,
      l: () => nX,
      o: () => LX,
      p: () => fX,
      t: () => oX
    });
    let fX = function(XX) {
        return XX[XX.DEFAULT = 0] = "DEFAULT", XX[XX.BOAT = 1] = "BOAT", XX[XX.GLIDER = 2] = "GLIDER", XX[XX.BALLOON = 3] = "BALLOON", XX[XX.SLEEPING = 4] = "SLEEPING", XX[XX.RIDING_MOB = 5] = "RIDING_MOB", XX[XX.CAR = 6] = "CAR", XX[XX.HOVERCRAFT = 7] = "HOVERCRAFT", XX
      }({}),
      aX = function(XX) {
        return XX[XX.WOOD = 0] = "WOOD", XX[XX.OBSIDIAN = 1] = "OBSIDIAN", XX[XX.SPEED = 2] = "SPEED", XX
      }({}),
      nX = function(XX) {
        return XX[XX.WOOD = 0] = "WOOD", XX[XX.IRON = 1] = "IRON", XX[XX.GOLD = 2] = "GOLD", XX[XX.DIAMOND = 3] = "DIAMOND", XX
      }({}),
      AX = function(XX) {
        return XX[XX.YELLOW = 0] = "YELLOW", XX[XX.WHITE = 1] = "WHITE", XX[XX.RED = 2] = "RED", XX[XX.PURPLE = 3] = "PURPLE", XX[XX.PINK = 4] = "PINK", XX[XX.ORANGE = 5] = "ORANGE", XX[XX.MAGENTA = 6] = "MAGENTA", XX[XX.LIME = 7] = "LIME", XX[XX.LIGHT_GRAY = 8] = "LIGHT_GRAY", XX[XX.LIGHT_BLUE = 9] = "LIGHT_BLUE", XX[XX.GREEN = 10] = "GREEN", XX[XX.GRAY = 11] = "GRAY", XX[XX.CYAN = 12] = "CYAN", XX[XX.BROWN = 13] = "BROWN", XX[XX.BLUE = 14] = "BLUE", XX[XX.BLACK = 15] = "BLACK", XX
      }({}),
      oX = function(XX) {
        return XX[XX.ROTATION_1 = 0] = "ROTATION_1", XX[XX.ROTATION_2 = 1] = "ROTATION_2", XX[XX.ROTATION_3 = 2] = "ROTATION_3", XX[XX.ROTATION_4 = 3] = "ROTATION_4", XX
      }({}),
      iX = function(XX) {
        return XX[XX.KART = 0] = "KART", XX[XX.OFF_ROADER = 1] = "OFF_ROADER", XX[XX.CAR = 2] = "CAR", XX[XX.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", XX[XX.ARMORED_CAR = 4] = "ARMORED_CAR", XX[XX.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", XX[XX.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", XX[XX.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", XX
      }({});
    fX.DEFAULT, fX.BOAT, aX.SPEED, fX.GLIDER, nX.DIAMOND, fX.BALLOON, AX.BLACK, fX.SLEEPING, oX.ROTATION_4, fX.RIDING_MOB, fX.CAR, iX.MOONSTONE_MINING_DRILL, fX.HOVERCRAFT;
    let LX = function(XX) {
      return XX[XX.NORMAL = 0] = "NORMAL", XX[XX.GLIDING = 1] = "GLIDING", XX[XX.FLOATING = 2] = "FLOATING", XX
    }({})
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);