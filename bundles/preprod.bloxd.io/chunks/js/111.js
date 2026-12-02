export const id = 111;
export const ids = [111];
export const modules = {
  43853: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      startWasmPadGameplay: () => QV
    });
    PV(43859);
    var tV = PV(43865),
      pV = PV(43878),
      fV = PV(2323),
      IV = PV(43896),
      SV = PV(6234),
      gV = PV(6217),
      jV = PV(43899),
      ZV = PV(39051),
      cV = PV(6251),
      bV = PV(43963),
      kV = PV(3707),
      LV = PV(10599),
      TV = PV(43868),
      wV = PV(10585),
      nV = PV(42053);
    const eV = VV => {
        const XV = cV.d.indexOf(VV);
        if (XV < 0) throw new Error(`No core action "${VV}"`);
        return XV
      },
      sV = eV("primary-fire"),
      YV = eV("alt-fire"),
      UV = eV("mid-fire"),
      CV = eV("jump"),
      lV = eV("ReloadGun"),
      EV = eV("SwapCameraZoom"),
      OV = eV("Zoom"),
      FV = eV("TouchAction1"),
      KV = {
        SpecialAction1: eV("SpecialAction1"),
        SpecialAction2: eV("SpecialAction2")
      },
      rV = (VV, XV) => {
        (0, kV.x)(SV.O.PadAction, VV, 0, 0, (0, kV.t)(XV, performance.now()))
      },
      WV = VV => {
        rV(VV, IV.wd.Down)
      },
      dV = VV => {
        rV(VV, 0)
      },
      aV = VV => {
        WV(VV), dV(VV)
      },
      iV = () => {
        const VV = (0, ZV.g)();
        return null !== VV && void 0 !== VV && VV.isCoreRunning ? VV : null
      },
      zV = VV => IV.x.playerFlags(VV.api.apiView, 0),
      uV = VV => null !== VV && IV.x.targetBlockId(VV.api.apiView, 0) !== IV.$c,
      vV = () => {
        const VV = (0, LV.c)(),
          XV = new TV.d;
        let PV = !1;
        const tV = (VV, XV) => {
            (0, kV.x)(SV.O.PadLook, IV.Dd.Rate, VV, XV, 0)
          },
          pV = () => {
            PV = !1, XV.reset(), tV(0, 0)
          };
        return {
          update: (pV, fV, gV) => {
            PV || (VV.discardPending(), PV = !0);
            const jV = (0, TV.o)(XV, pV, fV, gV, performance.now());
            tV(jV.yawRadPerSec, jV.pitchRadPerSec);
            const ZV = VV.drainLookDelta();
            0 === ZV.iG && 0 === ZV.vG || (0, kV.x)(SV.O.PadLook, IV.Dd.Gyro, ZV.iG, ZV.vG, 0)
          },
          release: pV,
          uninstall: pV
        }
      },
      DV = () => {
        const VV = iV();
        return null !== VV && 0 !== (zV(VV) & IV.Hd.PadSneakToggled)
      },
      BV = () => {
        const VV = (VV => {
          const XV = VV => function() {
            return (0, bV.b)(), VV(...arguments)
          };
          return {
            primaryFireDown: XV((VV => (rV(sV, IV.wd.Down | (VV ? IV.wd.Repeat : 0)), 0))),
            primaryFireUp: XV((() => {
              dV(sV)
            })),
            altFireDown: XV((() => (WV(YV), 0))),
            altFireUp: XV((() => {
              dV(YV)
            })),
            jumpDown: XV((() => {
              aV(CV)
            })),
            specialActionDown: XV((VV => {
              WV(KV[VV])
            })),
            specialActionUp: XV((VV => {
              dV(KV[VV])
            })),
            reloadGun: XV((() => {
              aV(lV)
            })),
            dropItem: XV((VV => {
              rV(IV.yd.Drop, IV.wd.Down | (VV ? IV.wd.Stack : 0))
            })),
            swapCameraZoom: XV((() => {
              aV(EV)
            })),
            zoom: XV((VV => {
              VV ? WV(OV) : dV(OV)
            })),
            pickBlock: XV((() => (aV(UV), uV(VV()))))
          }
        })(iV);
        let XV = !1,
          PV = null;
        const tV = () => {
          var VV;
          null === (VV = PV) || void 0 === VV || VV(), PV = null
        };
        return {
          bodies: () => VV,
          look: vV(),
          move: (VV, PV) => {
            var pV;
            tV();
            const {
              bits: fV,
              flips: SV
            } = (VV => {
              if (null === VV) return {
                bits: IV.Bd.Peek,
                flips: 0
              };
              const XV = VV.sneakHeld ? IV.Bd.SneakHeld : 0;
              return "hold" === VV.mode ? {
                bits: XV | IV.Bd.SneakHoldMode,
                flips: VV.sneakTogglePressed ? 1 : 0
              } : {
                bits: XV,
                flips: VV.sneakPressed || VV.sneakTogglePressed ? 1 : 0
              }
            })(PV);
            null !== (pV = iV()) && void 0 !== pV && pV.padMove(VV.x, VV.y, VV.magnitude, VV.headingOffset, (VV => IV.Bd.Active | (VV.jumpHeld ? IV.Bd.JumpHeld : 0) | (VV.jumpPressed ? IV.Bd.JumpPressed : 0) | (VV.running ? IV.Bd.Running : 0) | (VV.sprintHeld ? IV.Bd.SprintHeld : 0))(VV) | fV, SV) && (XV = !0), (0, wV.g)(DV())
          },
          stopMoving: () => {
            var VV;
            XV && (XV = !(null !== (VV = iV()) && void 0 !== VV && VV.padMove(0, 0, 0, 0, 0, 0)), tV(), PV = (0, gV.x)((() => {
              tV(), (0, wV.g)(DV())
            })))
          },
          uninstall: tV,
          deviceChanged: VV => {
            var PV;
            "touch" === VV ? ((0, wV.g)(!1), null !== (PV = iV()) && void 0 !== PV && PV.padMove(0, 0, 0, 0, IV.Bd.EndToggle, 0) && (XV = !1)) : "gamepad" === VV && (0, wV.g)(DV())
          },
          hasPlayer: () => null !== iV(),
          isPlayerDead: () => {
            var VV;
            return !1 === (null === (VV = iV()) || void 0 === VV ? void 0 : VV.localPlayerAlive())
          },
          isReplayMode: () => {
            const VV = iV();
            return null !== VV && 0 !== (zV(VV) & IV.Hd.Replay)
          },
          isFreeCameraOn: () => {
            const VV = iV();
            return null !== VV && 0 !== (zV(VV) & IV.Hd.FreeCam)
          },
          targetsBlock: () => uV(iV()),
          selectedSlotEmpty: () => {
            var VV;
            return !(null !== (VV = iV()) && void 0 !== VV && VV.items.Zg())
          },
          pickBlockAllowed: () => !!fV.c.get("creative") && !!fV.c.get("canPickBlocks"),
          zoomAllowed: () => !!fV.c.get("canUseZoomKey"),
          scrollHotbar: VV => {
            rV(IV.yd.Hotbar, IV.wd.Down | (VV > 0 ? IV.wd.Next : 0))
          },
          hasFullInventory: jV.n,
          hasLobbyTab: () => (0, nV.d)({
            lobbyLeaderboardInfo: fV.c.get("lobbyLeaderboardInfo"),
            lobbyManage: fV.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var VV, XV, PV, tV;
            const pV = iV();
            return {
              holdingGun: !1 !== (null === pV || void 0 === pV ? void 0 : pV.localPlayerAlive()) && "Gun" === (null === pV || void 0 === pV || null === (VV = pV.items.Zg()) || void 0 === VV || null === (XV = VV.typeObj) || void 0 === XV ? void 0 : XV.type),
              customButtons: null !== (PV = fV.c.get("customButtons")) && void 0 !== PV ? PV : null,
              touchscreenActionButton: null !== (tV = fV.c.get("touchscreenActionButton")) && void 0 !== tV ? tV : null
            }
          },
          pressTouchButton: VV => {
            VV ? WV(FV) : dV(FV)
          }
        }
      },
      QV = () => {
        const VV = (0, pV.d)(BV()),
          XV = (0, tV.c)(),
          PV = null;
        return () => {
          VV(), XV(), null === PV || void 0 === PV || PV()
        }
      }
  },
  6217: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => rV,
      E: () => eV,
      F: () => IV,
      I: () => SV,
      K: () => OV,
      b: () => EV,
      d: () => YV,
      f: () => dV,
      j: () => WV,
      l: () => nV,
      p: () => CV,
      t: () => sV,
      w: () => UV,
      x: () => FV,
      y: () => KV
    });
    var tV = PV(6225);
    const pV = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let fV = pV;

    function IV(VV) {
      fV = null !== VV && void 0 !== VV ? VV : pV
    }

    function SV() {
      return fV
    }
    const gV = new Set,
      jV = new Set;
    let ZV = -1;
    const cV = new Set,
      bV = new Set;
    let kV = 0,
      LV = 0;
    const TV = new Set,
      wV = new Set;

    function nV(VV) {
      return gV.add(VV), () => {
        gV.delete(VV)
      }
    }

    function eV(VV, XV) {
      for (const tV of gV) try {
        tV(VV)
      } catch (PV) {
        XV(PV)
      }
    }

    function sV(VV) {
      return jV.add(VV), () => {
        jV.delete(VV)
      }
    }

    function YV(VV, XV) {
      const PV = ZV < 0 ? 0 : VV - ZV;
      ZV = VV;
      for (const pV of jV) try {
        pV(PV)
      } catch (tV) {
        XV(tV)
      }
    }

    function UV(VV) {
      return cV.add(VV), () => {
        cV.delete(VV)
      }
    }

    function CV(VV) {
      return bV.add(VV), () => {
        bV.delete(VV)
      }
    }
    let lV = 0;

    function EV(VV) {
      lV += VV
    }

    function OV() {
      const VV = lV;
      return lV = 0, VV
    }

    function FV(VV) {
      return TV.add(VV), () => {
        TV.delete(VV)
      }
    }

    function KV(VV) {
      return wV.add(VV), () => {
        wV.delete(VV)
      }
    }

    function rV() {
      kV = 0, LV = 0, ZV = -1
    }

    function WV(VV, XV) {
      if ("paced" === VV) return LV += XV, null;
      if ("drawn" !== VV && "skipped" !== VV) return null;
      const PV = XV + LV;
      return LV = 0, PV
    }

    function dV(VV, XV, PV, pV) {
      const fV = (0, tV.h)(XV),
        IV = VV > 0 ? performance.now() : 0;
      for (let tV = 0; tV < VV; tV++)
        for (const VV of TV) try {
          VV()
        } catch (SV) {
          pV(SV)
        }
      if (VV > 0 && EV(performance.now() - IV), null !== PV) {
        for (const VV of cV) try {
          VV(PV)
        } catch (SV) {
          pV(SV)
        }
        kV += PV
      }
      if ("drawn" === XV) {
        const VV = kV;
        kV = 0;
        for (const XV of bV) try {
          XV(VV)
        } catch (SV) {
          pV(SV)
        }
      }
      for (const tV of wV) try {
        tV(VV, fV)
      } catch (SV) {
        pV(SV)
      }
    }
  },
  6251: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      e: () => fV,
      f: () => IV,
      h: () => tV,
      l: () => SV
    });
    const tV = {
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
      pV = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      fV = {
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
      IV = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      SV = [16]
  },
  43963: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      c: () => fV,
      f: () => pV
    });
    let tV = null;

    function pV(VV) {
      tV = VV
    }

    function fV(VV) {
      tV === VV && (tV = null)
    }

    function IV() {
      var VV;
      null === (VV = tV) || void 0 === VV || VV()
    }
  },
  6255: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      h: () => IV,
      i: () => jV
    });
    var tV = PV(3698),
      pV = PV(3707);
    const fV = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function IV(VV) {
      return VV instanceof HTMLElement && (!!(VV.isContentEditable || VV instanceof HTMLTextAreaElement || VV instanceof HTMLSelectElement) || VV instanceof HTMLInputElement && !fV.has(VV.type))
    }

    function SV(VV) {
      let XV = null;
      const PV = PV => {
          const pV = IV(PV);
          pV !== XV && (XV = pV, VV(tV.g.UiCapture, tV.u.Keyboard, 0, 0, pV ? tV.u.Keyboard : 0))
        },
        pV = VV => {
          PV(VV.target)
        },
        fV = VV => {
          PV(VV.relatedTarget)
        },
        SV = () => {
          PV(document.activeElement)
        },
        gV = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", pV, gV), document.addEventListener("focusout", fV, gV), document.addEventListener("keydown", SV, gV), PV(document.activeElement), () => {
        document.removeEventListener("focusin", pV, gV), document.removeEventListener("focusout", fV, gV), document.removeEventListener("keydown", SV, gV)
      }
    }
    const gV = new Map;

    function jV(VV, XV) {
      var PV;
      let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      gV.set(tV, (null !== (PV = gV.get(tV)) && void 0 !== PV ? PV : 0) & ~VV | XV & VV);
      let fV = 0;
      for (const pV of gV.values()) fV |= pV;
      return (0, pV.E)(VV, fV & VV)
    }
  },
  39830: (VV, XV, PV) => {
    function tV(VV) {
      return VV.includes("Leaf Bed")
    }

    function pV(VV) {
      return / Bed(?: Head)?(?:\||$)/.test(VV) && !tV(VV)
    }

    function fV(VV) {
      return VV.includes(" Strongbed")
    }

    function IV(VV) {
      return tV(VV) || pV(VV) || fV(VV)
    }
    PV.d(XV, {
      e: () => IV,
      i: () => tV,
      m: () => fV,
      q: () => pV
    })
  },
  39828: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV
    });
    var tV = PV(39830),
      pV = PV(11060);
    const fV = [],
      IV = [],
      SV = [],
      gV = [];
    for (const ZV of Object.keys(pV.n))(0, tV.i)(ZV) ? fV.push(ZV) : (0, tV.q)(ZV) && IV.push(ZV), (0, tV.m)(ZV) && SV.push(ZV), (ZV.includes(" Bed Head") || ZV.includes(" Strongbed Head")) && gV.push(ZV);
    const jV = {
      leafBeds: fV,
      woolBeds: IV,
      strongBeds: SV,
      beds: [...fV, ...IV, ...SV],
      bedHeads: gV,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7922: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      g: () => pV,
      i: () => gV,
      m: () => fV,
      n: () => jV,
      o: () => tV,
      s: () => SV
    });
    let tV = function(VV) {
        return VV[VV.DEFAULT = 0] = "DEFAULT", VV[VV.BOAT = 1] = "BOAT", VV[VV.GLIDER = 2] = "GLIDER", VV[VV.BALLOON = 3] = "BALLOON", VV[VV.SLEEPING = 4] = "SLEEPING", VV[VV.RIDING_MOB = 5] = "RIDING_MOB", VV[VV.CAR = 6] = "CAR", VV[VV.HOVERCRAFT = 7] = "HOVERCRAFT", VV
      }({}),
      pV = function(VV) {
        return VV[VV.WOOD = 0] = "WOOD", VV[VV.OBSIDIAN = 1] = "OBSIDIAN", VV[VV.SPEED = 2] = "SPEED", VV
      }({}),
      fV = function(VV) {
        return VV[VV.WOOD = 0] = "WOOD", VV[VV.IRON = 1] = "IRON", VV[VV.GOLD = 2] = "GOLD", VV[VV.DIAMOND = 3] = "DIAMOND", VV
      }({}),
      IV = function(VV) {
        return VV[VV.YELLOW = 0] = "YELLOW", VV[VV.WHITE = 1] = "WHITE", VV[VV.RED = 2] = "RED", VV[VV.PURPLE = 3] = "PURPLE", VV[VV.PINK = 4] = "PINK", VV[VV.ORANGE = 5] = "ORANGE", VV[VV.MAGENTA = 6] = "MAGENTA", VV[VV.LIME = 7] = "LIME", VV[VV.LIGHT_GRAY = 8] = "LIGHT_GRAY", VV[VV.LIGHT_BLUE = 9] = "LIGHT_BLUE", VV[VV.GREEN = 10] = "GREEN", VV[VV.GRAY = 11] = "GRAY", VV[VV.CYAN = 12] = "CYAN", VV[VV.BROWN = 13] = "BROWN", VV[VV.BLUE = 14] = "BLUE", VV[VV.BLACK = 15] = "BLACK", VV
      }({}),
      SV = function(VV) {
        return VV[VV.ROTATION_1 = 0] = "ROTATION_1", VV[VV.ROTATION_2 = 1] = "ROTATION_2", VV[VV.ROTATION_3 = 2] = "ROTATION_3", VV[VV.ROTATION_4 = 3] = "ROTATION_4", VV
      }({}),
      gV = function(VV) {
        return VV[VV.KART = 0] = "KART", VV[VV.OFF_ROADER = 1] = "OFF_ROADER", VV[VV.CAR = 2] = "CAR", VV[VV.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", VV[VV.ARMORED_CAR = 4] = "ARMORED_CAR", VV[VV.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", VV[VV.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", VV[VV.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", VV
      }({});
    tV.DEFAULT, tV.BOAT, pV.SPEED, tV.GLIDER, fV.DIAMOND, tV.BALLOON, IV.BLACK, tV.SLEEPING, SV.ROTATION_4, tV.RIDING_MOB, tV.CAR, gV.MOONSTONE_MINING_DRILL, tV.HOVERCRAFT;
    let jV = function(VV) {
      return VV[VV.NORMAL = 0] = "NORMAL", VV[VV.GLIDING = 1] = "GLIDING", VV[VV.FLOATING = 2] = "FLOATING", VV
    }({})
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);