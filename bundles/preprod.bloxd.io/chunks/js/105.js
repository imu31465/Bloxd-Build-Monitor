export const id = 105;
export const ids = [105];
export const modules = {
  43059: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      startWasmPadGameplay: () => FC
    });
    lC(43067);
    var oC = lC(43072),
      aC = lC(43089),
      PC = lC(2238),
      AC = lC(43104),
      KC = lC(5932),
      LC = lC(5912),
      vC = lC(43107),
      bC = lC(38313),
      cC = lC(5943),
      hC = lC(43174),
      kC = lC(3541),
      QC = lC(10238),
      rC = lC(43075),
      yC = lC(10216),
      iC = lC(41204);
    const XC = CC => {
        const DC = cC.e.indexOf(CC);
        if (DC < 0) throw new Error(`No core action "${CC}"`);
        return DC
      },
      RC = XC("primary-fire"),
      EC = XC("alt-fire"),
      xC = XC("mid-fire"),
      nC = XC("jump"),
      wC = XC("ReloadGun"),
      uC = XC("SwapCameraZoom"),
      jC = XC("Zoom"),
      SC = XC("TouchAction1"),
      BC = {
        SpecialAction1: XC("SpecialAction1"),
        SpecialAction2: XC("SpecialAction2")
      },
      sC = (CC, DC) => {
        (0, kC.n)(KC.M.PadAction, CC, 0, 0, (0, kC.l)(DC, performance.now()))
      },
      ZC = CC => {
        sC(CC, AC.md.Down)
      },
      UC = CC => {
        sC(CC, 0)
      },
      TC = CC => {
        ZC(CC), UC(CC)
      },
      dC = () => {
        const CC = (0, bC.h)();
        return null !== CC && void 0 !== CC && CC.isCoreRunning ? CC : null
      },
      MC = CC => AC.v.playerFlags(CC.api.apiView, 0),
      IC = CC => null !== CC && AC.v.targetBlockId(CC.api.apiView, 0) !== AC.Xc,
      eC = () => {
        const CC = (0, QC.b)(),
          DC = new rC.e;
        let lC = !1;
        const oC = (CC, DC) => {
            (0, kC.n)(KC.M.PadLook, AC.qd.Rate, CC, DC, 0)
          },
          aC = () => {
            lC = !1, DC.reset(), oC(0, 0)
          };
        return {
          update: (aC, PC, LC) => {
            lC || (CC.discardPending(), lC = !0);
            const vC = (0, rC.n)(DC, aC, PC, LC, performance.now());
            oC(vC.yawRadPerSec, vC.pitchRadPerSec);
            const bC = CC.drainLookDelta();
            0 === bC.mJ && 0 === bC.GJ || (0, kC.n)(KC.M.PadLook, AC.qd.Gyro, bC.mJ, bC.GJ, 0)
          },
          release: aC,
          uninstall: aC
        }
      },
      qC = () => {
        const CC = dC();
        return null !== CC && 0 !== (MC(CC) & AC.wd.PadSneakToggled)
      },
      tC = () => {
        const CC = (CC => {
          const DC = CC => function() {
            return (0, hC.c)(), CC(...arguments)
          };
          return {
            primaryFireDown: DC((CC => (sC(RC, AC.md.Down | (CC ? AC.md.Repeat : 0)), 0))),
            primaryFireUp: DC((() => {
              UC(RC)
            })),
            altFireDown: DC((() => (ZC(EC), 0))),
            altFireUp: DC((() => {
              UC(EC)
            })),
            jumpDown: DC((() => {
              TC(nC)
            })),
            specialActionDown: DC((CC => {
              ZC(BC[CC])
            })),
            specialActionUp: DC((CC => {
              UC(BC[CC])
            })),
            reloadGun: DC((() => {
              TC(wC)
            })),
            dropItem: DC((CC => {
              sC(AC.nd.Drop, AC.md.Down | (CC ? AC.md.Stack : 0))
            })),
            swapCameraZoom: DC((() => {
              TC(uC)
            })),
            zoom: DC((CC => {
              CC ? ZC(jC) : UC(jC)
            })),
            pickBlock: DC((() => (TC(xC), IC(CC()))))
          }
        })(dC);
        let DC = !1,
          lC = null;
        const oC = () => {
          var CC;
          null === (CC = lC) || void 0 === CC || CC(), lC = null
        };
        return {
          bodies: () => CC,
          look: eC(),
          move: (CC, lC) => {
            var aC;
            oC();
            const {
              bits: PC,
              flips: KC
            } = (CC => {
              if (null === CC) return {
                bits: AC.pd.Peek,
                flips: 0
              };
              const DC = CC.sneakHeld ? AC.pd.SneakHeld : 0;
              return "hold" === CC.mode ? {
                bits: DC | AC.pd.SneakHoldMode,
                flips: CC.sneakTogglePressed ? 1 : 0
              } : {
                bits: DC,
                flips: CC.sneakPressed || CC.sneakTogglePressed ? 1 : 0
              }
            })(lC);
            null !== (aC = dC()) && void 0 !== aC && aC.padMove(CC.x, CC.y, CC.magnitude, CC.headingOffset, (CC => AC.pd.Active | (CC.jumpHeld ? AC.pd.JumpHeld : 0) | (CC.jumpPressed ? AC.pd.JumpPressed : 0) | (CC.running ? AC.pd.Running : 0) | (CC.sprintHeld ? AC.pd.SprintHeld : 0))(CC) | PC, KC) && (DC = !0), (0, yC.d)(qC())
          },
          stopMoving: () => {
            var CC;
            DC && (DC = !(null !== (CC = dC()) && void 0 !== CC && CC.padMove(0, 0, 0, 0, 0, 0)), oC(), lC = (0, LC.v)((() => {
              oC(), (0, yC.d)(qC())
            })))
          },
          uninstall: oC,
          deviceChanged: CC => {
            var lC;
            "touch" === CC ? ((0, yC.d)(!1), null !== (lC = dC()) && void 0 !== lC && lC.padMove(0, 0, 0, 0, AC.pd.EndToggle, 0) && (DC = !1)) : "gamepad" === CC && (0, yC.d)(qC())
          },
          hasPlayer: () => null !== dC(),
          isPlayerDead: () => {
            var CC;
            return !1 === (null === (CC = dC()) || void 0 === CC ? void 0 : CC.localPlayerAlive())
          },
          isReplayMode: () => {
            const CC = dC();
            return null !== CC && 0 !== (MC(CC) & AC.wd.Replay)
          },
          isFreeCameraOn: () => {
            const CC = dC();
            return null !== CC && 0 !== (MC(CC) & AC.wd.FreeCam)
          },
          targetsBlock: () => IC(dC()),
          selectedSlotEmpty: () => {
            var CC;
            return !(null !== (CC = dC()) && void 0 !== CC && CC.items.eK())
          },
          pickBlockAllowed: () => !!PC.d.get("creative") && !!PC.d.get("canPickBlocks"),
          zoomAllowed: () => !!PC.d.get("canUseZoomKey"),
          scrollHotbar: CC => {
            sC(AC.nd.Hotbar, AC.md.Down | (CC > 0 ? AC.md.Next : 0))
          },
          hasFullInventory: vC.l,
          hasLobbyTab: () => (0, iC.d)({
            lobbyLeaderboardInfo: PC.d.get("lobbyLeaderboardInfo"),
            lobbyManage: PC.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var CC, DC, lC, oC;
            const aC = dC();
            return {
              holdingGun: !1 !== (null === aC || void 0 === aC ? void 0 : aC.localPlayerAlive()) && "Gun" === (null === aC || void 0 === aC || null === (CC = aC.items.eK()) || void 0 === CC || null === (DC = CC.typeObj) || void 0 === DC ? void 0 : DC.type),
              customButtons: null !== (lC = PC.d.get("customButtons")) && void 0 !== lC ? lC : null,
              touchscreenActionButton: null !== (oC = PC.d.get("touchscreenActionButton")) && void 0 !== oC ? oC : null
            }
          },
          pressTouchButton: CC => {
            CC ? ZC(SC) : UC(SC)
          }
        }
      },
      FC = () => {
        const CC = (0, aC.b)(tC()),
          DC = (0, oC.c)(),
          lC = null;
        return () => {
          CC(), DC(), null === lC || void 0 === lC || lC()
        }
      }
  },
  5912: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => XC,
      C: () => AC,
      F: () => KC,
      G: () => jC,
      d: () => uC,
      e: () => EC,
      f: () => UC,
      g: () => ZC,
      j: () => iC,
      m: () => nC,
      p: () => RC,
      s: () => xC,
      v: () => SC,
      x: () => BC,
      z: () => sC
    });
    var oC = lC(5920);
    const aC = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let PC = aC;

    function AC(CC) {
      PC = null !== CC && void 0 !== CC ? CC : aC
    }

    function KC() {
      return PC
    }
    const LC = new Set,
      vC = new Set;
    let bC = -1;
    const cC = new Set,
      hC = new Set;
    let kC = 0,
      QC = 0;
    const rC = new Set,
      yC = new Set;

    function iC(CC) {
      return LC.add(CC), () => {
        LC.delete(CC)
      }
    }

    function XC(CC, DC) {
      for (const oC of LC) try {
        oC(CC)
      } catch (lC) {
        DC(lC)
      }
    }

    function RC(CC) {
      return vC.add(CC), () => {
        vC.delete(CC)
      }
    }

    function EC(CC, DC) {
      const lC = bC < 0 ? 0 : CC - bC;
      bC = CC;
      for (const aC of vC) try {
        aC(lC)
      } catch (oC) {
        DC(oC)
      }
    }

    function xC(CC) {
      return cC.add(CC), () => {
        cC.delete(CC)
      }
    }

    function nC(CC) {
      return hC.add(CC), () => {
        hC.delete(CC)
      }
    }
    let wC = 0;

    function uC(CC) {
      wC += CC
    }

    function jC() {
      const CC = wC;
      return wC = 0, CC
    }

    function SC(CC) {
      return rC.add(CC), () => {
        rC.delete(CC)
      }
    }

    function BC(CC) {
      return yC.add(CC), () => {
        yC.delete(CC)
      }
    }

    function sC() {
      kC = 0, QC = 0, bC = -1
    }

    function ZC(CC, DC) {
      if ("paced" === CC) return QC += DC, null;
      if ("drawn" !== CC && "skipped" !== CC) return null;
      const lC = DC + QC;
      return QC = 0, lC
    }

    function UC(CC, DC, lC, aC) {
      const PC = (0, oC.e)(DC),
        AC = CC > 0 ? performance.now() : 0;
      for (let oC = 0; oC < CC; oC++)
        for (const CC of rC) try {
          CC()
        } catch (KC) {
          aC(KC)
        }
      if (CC > 0 && uC(performance.now() - AC), null !== lC) {
        for (const CC of cC) try {
          CC(lC)
        } catch (KC) {
          aC(KC)
        }
        kC += lC
      }
      if ("drawn" === DC) {
        const CC = kC;
        kC = 0;
        for (const DC of hC) try {
          DC(CC)
        } catch (KC) {
          aC(KC)
        }
      }
      for (const oC of yC) try {
        oC(CC, PC)
      } catch (KC) {
        aC(KC)
      }
    }
  },
  5943: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      h: () => PC,
      l: () => AC,
      n: () => oC,
      o: () => KC
    });
    const oC = {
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
      aC = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      PC = {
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
      AC = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      KC = [16]
  },
  43174: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      g: () => PC,
      i: () => aC
    });
    let oC = null;

    function aC(CC) {
      oC = CC
    }

    function PC(CC) {
      oC === CC && (oC = null)
    }

    function AC() {
      var CC;
      null === (CC = oC) || void 0 === CC || CC()
    }
  },
  5949: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => AC,
      h: () => vC
    });
    var oC = lC(3533),
      aC = lC(3541);
    const PC = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function AC(CC) {
      return CC instanceof HTMLElement && (!!(CC.isContentEditable || CC instanceof HTMLTextAreaElement || CC instanceof HTMLSelectElement) || CC instanceof HTMLInputElement && !PC.has(CC.type))
    }

    function KC(CC) {
      let DC = null;
      const lC = lC => {
          const aC = AC(lC);
          aC !== DC && (DC = aC, CC(oC.f.UiCapture, oC.v.Keyboard, 0, 0, aC ? oC.v.Keyboard : 0))
        },
        aC = CC => {
          lC(CC.target)
        },
        PC = CC => {
          lC(CC.relatedTarget)
        },
        KC = () => {
          lC(document.activeElement)
        },
        LC = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aC, LC), document.addEventListener("focusout", PC, LC), document.addEventListener("keydown", KC, LC), lC(document.activeElement), () => {
        document.removeEventListener("focusin", aC, LC), document.removeEventListener("focusout", PC, LC), document.removeEventListener("keydown", KC, LC)
      }
    }
    const LC = new Map;

    function vC(CC, DC) {
      var lC;
      let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      LC.set(oC, (null !== (lC = LC.get(oC)) && void 0 !== lC ? lC : 0) & ~CC | DC & CC);
      let PC = 0;
      for (const aC of LC.values()) PC |= aC;
      return (0, aC.u)(CC, PC & CC)
    }
  },
  38996: (CC, DC, lC) => {
    function oC(CC) {
      return CC.includes("Leaf Bed")
    }

    function aC(CC) {
      return / Bed(?: Head)?(?:\||$)/.test(CC) && !oC(CC)
    }

    function PC(CC) {
      return CC.includes(" Strongbed")
    }

    function AC(CC) {
      return oC(CC) || aC(CC) || PC(CC)
    }
    lC.d(DC, {
      c: () => AC,
      f: () => oC,
      g: () => PC,
      k: () => aC
    })
  },
  38991: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC
    });
    var oC = lC(38996),
      aC = lC(10709);
    const PC = [],
      AC = [],
      KC = [],
      LC = [];
    for (const bC of Object.keys(aC.n))(0, oC.f)(bC) ? PC.push(bC) : (0, oC.k)(bC) && AC.push(bC), (0, oC.g)(bC) && KC.push(bC), (bC.includes(" Bed Head") || bC.includes(" Strongbed Head")) && LC.push(bC);
    const vC = {
      leafBeds: PC,
      woolBeds: AC,
      strongBeds: KC,
      beds: [...PC, ...AC, ...KC],
      bedHeads: LC,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7668: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      d: () => aC,
      g: () => LC,
      i: () => PC,
      j: () => vC,
      k: () => oC,
      l: () => KC
    });
    let oC = function(CC) {
        return CC[CC.DEFAULT = 0] = "DEFAULT", CC[CC.BOAT = 1] = "BOAT", CC[CC.GLIDER = 2] = "GLIDER", CC[CC.BALLOON = 3] = "BALLOON", CC[CC.SLEEPING = 4] = "SLEEPING", CC[CC.RIDING_MOB = 5] = "RIDING_MOB", CC[CC.CAR = 6] = "CAR", CC[CC.HOVERCRAFT = 7] = "HOVERCRAFT", CC
      }({}),
      aC = function(CC) {
        return CC[CC.WOOD = 0] = "WOOD", CC[CC.OBSIDIAN = 1] = "OBSIDIAN", CC[CC.SPEED = 2] = "SPEED", CC
      }({}),
      PC = function(CC) {
        return CC[CC.WOOD = 0] = "WOOD", CC[CC.IRON = 1] = "IRON", CC[CC.GOLD = 2] = "GOLD", CC[CC.DIAMOND = 3] = "DIAMOND", CC
      }({}),
      AC = function(CC) {
        return CC[CC.YELLOW = 0] = "YELLOW", CC[CC.WHITE = 1] = "WHITE", CC[CC.RED = 2] = "RED", CC[CC.PURPLE = 3] = "PURPLE", CC[CC.PINK = 4] = "PINK", CC[CC.ORANGE = 5] = "ORANGE", CC[CC.MAGENTA = 6] = "MAGENTA", CC[CC.LIME = 7] = "LIME", CC[CC.LIGHT_GRAY = 8] = "LIGHT_GRAY", CC[CC.LIGHT_BLUE = 9] = "LIGHT_BLUE", CC[CC.GREEN = 10] = "GREEN", CC[CC.GRAY = 11] = "GRAY", CC[CC.CYAN = 12] = "CYAN", CC[CC.BROWN = 13] = "BROWN", CC[CC.BLUE = 14] = "BLUE", CC[CC.BLACK = 15] = "BLACK", CC
      }({}),
      KC = function(CC) {
        return CC[CC.ROTATION_1 = 0] = "ROTATION_1", CC[CC.ROTATION_2 = 1] = "ROTATION_2", CC[CC.ROTATION_3 = 2] = "ROTATION_3", CC[CC.ROTATION_4 = 3] = "ROTATION_4", CC
      }({}),
      LC = function(CC) {
        return CC[CC.KART = 0] = "KART", CC[CC.OFF_ROADER = 1] = "OFF_ROADER", CC[CC.CAR = 2] = "CAR", CC[CC.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", CC[CC.ARMORED_CAR = 4] = "ARMORED_CAR", CC[CC.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", CC[CC.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", CC[CC.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", CC
      }({});
    oC.DEFAULT, oC.BOAT, aC.SPEED, oC.GLIDER, PC.DIAMOND, oC.BALLOON, AC.BLACK, oC.SLEEPING, KC.ROTATION_4, oC.RIDING_MOB, oC.CAR, LC.MOONSTONE_MINING_DRILL, oC.HOVERCRAFT;
    let vC = function(CC) {
      return CC[CC.NORMAL = 0] = "NORMAL", CC[CC.GLIDING = 1] = "GLIDING", CC[CC.FLOATING = 2] = "FLOATING", CC
    }({})
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);