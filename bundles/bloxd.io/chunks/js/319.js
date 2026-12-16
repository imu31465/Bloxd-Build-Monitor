export const id = 319;
export const ids = [319];
export const modules = {
  44250: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      d: () => rI
    });
    const pI = "The world isn't loaded, so no blocks can be seen.",
      rI = "The world isn't loaded, so nothing in it can be seen."
  },
  44195: (II, JI, iI) => {
    iI.d(JI, {
      b: () => DI,
      c: () => qI,
      f: () => HI,
      h: () => LI
    });
    var pI = iI(19),
      rI = iI(44197),
      mI = iI(41948),
      EI = iI(44199),
      gI = iI(44191),
      wI = iI(44207),
      MI = iI(44227);

    function uI(II) {
      var JI, iI;
      const pI = (0, mI.i)();
      return pI ? null === (JI = (0, rI.b)(pI.api, II[0], II[1], II[2])) || void 0 === JI || null === (iI = JI.persisted) || void 0 === iI ? void 0 : iI.shared : void 0
    }

    function xI(II) {
      return `${II[0]},${II[1]},${II[2]}`
    }
    const kI = new Map;
    let eI = null,
      PI = 0;

    function DI() {
      return PI
    }

    function LI(II) {
      const JI = null !== eI && eI.key === xI(II.pos) ? eI.type : null;
      if (null === JI) return II;
      let iI = null;
      if ("Iron" === JI) {
        const {
          cachedPasskey: JI,
          ...pI
        } = XI(II.pos);
        iI = {
          mu: null !== JI && void 0 !== JI ? JI : [0, 0, 0, 0],
          ...pI
        }
      }
      return {
        ...II,
        type: JI,
        ironChest: iI
      }
    }

    function XI(II) {
      const JI = uI(II),
        iI = null === JI || void 0 === JI ? void 0 : JI.ownerDbId,
        pI = function(II) {
          var JI;
          let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uI(II);
          const pI = xI(II),
            rI = kI.get(pI);
          return rI ? rI.lastOpened < (null !== (JI = null === iI || void 0 === iI ? void 0 : iI.passkeyLastUpdated) && void 0 !== JI ? JI : 0) ? (kI.delete(pI), null) : [...rI.mu] : null
        }(II, JI);
      return void 0 === iI ? {
        cachedPasskey: pI
      } : {
        ownerDbId: iI,
        cachedPasskey: pI
      }
    }(0, MI.g)(EI.c, (II => {
      const JI = (0, wI.f)(EI.c, II);
      if (!(0, wI.b)(JI) || JI.HI) return;
      if (PI++, !JI.kI || null === JI.LI) return void(eI = null);
      const iI = xI(JI.LI);
      eI = {
        key: iI,
        type: JI.DI
      }, null !== JI.XI && kI.set(iI, {
        mu: [...JI.XI],
        lastOpened: Date.now()
      })
    })), (0, MI.c)((() => {
      kI.clear(), eI = null, PI++
    })), (0, MI.d)((() => {
      pI.p.Mx("gameConnectionResumed"), null !== eI && (eI = null, PI++, pI.p.Mx("chestToggleFromServer", !1, !0))
    }));
    const HI = {
        boardEditRequested: {
          watch: II => (0, pI.r)("EditBoard", (JI => {
            let {
              pos: iI
            } = JI;
            if (null === iI) return void II(null);
            const pI = (0, mI.i)(),
              rI = (0, mI.u)();
            pI && rI && II(rI.readBoardToEdit(pI.api, pI.chunks, iI))
          }))
        },
        ironChestOpenRequested: {
          watch: II => (0, pI.r)("OpenIronChest", (JI => {
            let {
              pos: iI
            } = JI;
            II(function(II) {
              return {
                pos: II,
                ...XI(II)
              }
            }(iI))
          }))
        }
      },
      qI = {
        writeOnBoard(II) {
          var JI;
          let {
            pos: iI,
            text: pI,
            jE: rI,
            textSize: EI
          } = II;
          null === (JI = (0, mI.i)()) || void 0 === JI || JI.send(gI.c.UpdateBoard, (0, gI.Z)({
            WE: iI,
            GE: pI,
            jE: rI,
            oE: EI
          }))
        },
        writeBook(II) {
          var JI;
          let {
            pages: iI,
            title: pI,
            published: rI
          } = II;
          null === (JI = (0, mI.i)()) || void 0 === JI || JI.send(gI.c.UpdateBook, (0, gI.ab)({
            EE: iI,
            gE: pI,
            wE: rI
          }))
        },
        writeNameTag(II) {
          var JI;
          null === (JI = (0, mI.i)()) || void 0 === JI || JI.send(gI.c.UpdateNameTag, II)
        },
        setCustomLobbyBlock(II) {
          let {
            pos: JI,
            blockName: iI
          } = II;
          const pI = (0, mI.u)(),
            rI = (0, mI.i)();
          pI && rI && rI.send(gI.c.SetCustomLobbyBlock, (0, gI.O)({
            XE: pI.blockIdOf(iI),
            LE: JI
          }))
        }
      }
  },
  44237: (II, JI, iI) => {
    iI.d(JI, {
      e: () => xI,
      f: () => EI,
      i: () => uI
    });
    var pI = iI(44180),
      rI = iI(7844),
      mI = iI(41948);

    function EI() {
      var II;
      const JI = null === (II = (0, mI.i)()) || void 0 === II ? void 0 : II.api.localId;
      return void 0 === JI || JI === pI.Qc ? null : String(JI)
    }
    const gI = new Set;
    let wI = null;

    function MI() {
      const II = (0, mI.i)();
      if (null === II) return;
      let JI = null;
      for (const pI of gI) try {
        pI.follow(II)
      } catch (iI) {
        JI ??= {
          error: iI
        }
      }
      if (null !== JI) throw JI.error
    }

    function uI(II) {
      let JI = null,
        iI = null,
        pI = !1;
      const EI = {
        follow(rI) {
          if (pI || rI === JI) return;
          const mI = iI;
          if (JI = rI, iI = null, null === mI || void 0 === mI || mI(), pI) return;
          const EI = II(rI);
          pI ? EI() : iI = EI
        }
      };
      gI.add(EI), wI ??= (0, rI.t)(MI);
      const uI = () => {
          var II;
          (pI = !0, gI.delete(EI), 0 === gI.size) && (null === (II = wI) || void 0 === II || II(), wI = null);
          const rI = iI;
          JI = null, iI = null, null === rI || void 0 === rI || rI()
        },
        xI = (0, mI.i)();
      if (null !== xI) try {
        EI.follow(xI)
      } catch (kI) {
        throw uI(), kI
      }
      return uI
    }

    function xI(II, JI, iI) {
      return {
        current: () => {
          const iI = (0, mI.i)();
          return null === iI ? JI : II(iI)()
        },
        watch: JI => uI((pI => {
          const rI = II(pI);
          let mI = rI();
          return JI(mI), iI((() => {
            const II = rI();
            II !== mI && (mI = II, JI(II))
          }))
        }))
      }
    }
  },
  44234: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI
    });
    var pI = iI(41948),
      rI = iI(44237),
      mI = iI(44243);

    function EI() {
      var II, JI;
      return null !== (II = null === (JI = (0, pI.i)()) || void 0 === JI ? void 0 : JI.itemBridgeSources) && void 0 !== II ? II : mI.c
    }

    function gI(II) {
      return {
        current: () => EI().states[II].current(),
        watch: JI => (0, rI.i)((iI => {
          const pI = iI.itemBridgeSources.states[II];
          return JI(pI.current()), pI.watch(JI)
        }))
      }
    }

    function wI(II) {
      return {
        watch: JI => (0, rI.i)((iI => iI.itemBridgeSources.events[II].watch(JI)))
      }
    }
    const MI = {
      states: {
        inventory: gI("inventory"),
        hotbar: gI("hotbar"),
        crafting: gI("crafting"),
        heldItemAim: gI("heldItemAim")
      },
      events: {
        hotbarSlotRequested: wI("hotbarSlotRequested"),
        hotbarScrolled: wI("hotbarScrolled"),
        numberKeyPressed: wI("numberKeyPressed"),
        inventoryDropRequested: wI("inventoryDropRequested"),
        chestToggled: wI("chestToggled"),
        chestRefreshed: wI("chestRefreshed"),
        inventorySynced: wI("inventorySynced"),
        enchantingTableOpened: wI("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: II => EI().commands.selectHotbarSlot(II),
        removeInventoryItem: II => EI().commands.removeInventoryItem(II),
        swapInventorySlots: II => EI().commands.swapInventorySlots(II),
        moveInventoryItem: II => EI().commands.moveInventoryItem(II),
        quickMoveInventoryItem: II => EI().commands.quickMoveInventoryItem(II),
        closeChest: II => EI().commands.closeChest(II),
        focusCrafting: II => EI().commands.focusCrafting(II),
        craftRecipe: II => EI().commands.craftRecipe(II),
        salvageItem: II => EI().commands.salvageItem(II),
        enchantItem: II => EI().commands.enchantItem(II)
      },
      queries: {
        enchantingOffer: II => EI().queries.enchantingOffer(II)
      }
    }
  },
  44243: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI
    });
    var pI = iI(44250),
      rI = iI(42566);

    function mI(II) {
      return {
        current: () => II,
        watch: () => () => {}
      }
    }

    function EI() {}
    const gI = Object.freeze([0, 0, 0]),
      wI = {
        states: {
          health: mI({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: mI({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: mI({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: mI({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: mI({}),
          creativeVisibility: mI({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: mI(null),
          heldItemAim: mI({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: mI(!1),
          gliderBoostFuel: mI(0),
          flight: mI({
            canFly: !1,
            flying: !1
          }),
          crafting: mI({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: mI({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: mI({}),
          fullInventory: mI(!1),
          crosshairTarget: mI({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: mI(!0),
          freeCamera: mI({
            allowed: !1,
            movesFly: !1
          }),
          replay: mI(null),
          replayEdits: mI(null),
          replayRecorder: mI(rI.d),
          replayVideoExporting: mI(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: EI,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: EI,
          setInventoryOpen: EI,
          changeIronChestPasskey: EI,
          dragReplayCamera: EI,
          applyTemporaryThirdPerson: EI,
          holdEmoteWheel: EI,
          recordFlyingMiddleText: EI,
          focusCrafting: EI,
          craftRecipe: () => ({
            OE: 0,
            Du: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: EI,
          setShopOpen: EI,
          buyShopItem: EI,
          saveBedwarsQuickBuy: EI,
          lobbyManage: EI,
          sendChatMessage: () => !1,
          ignorePlayer: EI,
          reportPlayer: EI,
          reportWorldCodeChat: EI,
          requestDiscordReportKey: EI,
          reportLobbyOrGame: EI,
          playEmote: EI,
          updateMyCosmetic: EI,
          writeOnBoard: EI,
          writeBook: EI,
          writeNameTag: EI,
          setCustomLobbyBlock: EI,
          openIronChest: EI,
          sendCodeCollab: EI,
          clickCodeBlock: EI,
          bindCustomButtonKeys: EI,
          pressCustomButton: EI,
          moveReplayFreecam: EI,
          holdReplayFreecamVertical: EI,
          respawn: EI,
          wakeUp: EI,
          requestLeaderboard: EI,
          completeTask: EI,
          setServerCookie: EI,
          achievementRequest: EI,
          answerUiRequest: EI,
          chooseRewardedAd: EI,
          setCameraZoom: EI,
          setFreeCameraMovesFly: EI,
          setBlockHighlight: EI,
          setCrosshairInteractPrompt: EI,
          setLookSensitivity: EI,
          replayAction: EI,
          setReplayPlaying: EI,
          seekReplay: EI,
          setReplayCameraMode: EI,
          syncReplayCameraMode: EI,
          setReplayCameraKeyframe: EI,
          moveReplayCameraKeyframe: EI,
          deleteReplayCameraKeyframes: EI,
          setReplayPlaybackMark: EI,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: EI,
          exportReplayVideo: EI,
          toggleRecording: EI,
          saveClip: EI,
          setRecorderPrefs: EI,
          setReplayViewerOpen: EI
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => pI.b,
          worldCodeAiGameState: () => pI.d
        },
        lookups: {
          localPos: () => gI,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  44186: (II, JI, iI) => {
    iI.d(JI, {
      d: () => nI,
      e: () => cI,
      f: () => CI,
      i: () => yI,
      j: () => ZI
    });
    var pI = iI(44257),
      rI = iI(441),
      mI = iI(2706),
      EI = iI(2717),
      gI = iI(6334),
      wI = iI(42570),
      MI = iI(1829),
      uI = iI(41948),
      xI = iI(7724),
      kI = iI(4343),
      eI = iI(44191),
      PI = iI(44195),
      DI = iI(44234);
    let LI = null;

    function XI(II) {
      const JI = new Map,
        iI = iI => {
          if ("string" !== typeof iI) return;
          let pI = JI.get(iI);
          return void 0 === pI && (pI = II(iI), void 0 !== pI && JI.set(iI, pI)), pI
        };
      return new Proxy({}, {
        get: (II, JI) => iI(JI),
        has: (II, JI) => void 0 !== iI(JI)
      })
    }

    function HI(II) {
      const JI = (0, gI.e)(II);
      return void 0 !== JI && (0, gI.f)(JI) === II
    }

    function qI(II) {
      var JI;
      const iI = null === (JI = (0, uI.i)()) || void 0 === JI ? void 0 : JI.tables;
      if (void 0 === iI || !HI(II)) return;
      const pI = {
          displayName: iI.getDisplayName(II)
        },
        rI = iI.getItemStat(II, "description");
      void 0 !== rI && null !== rI && (pI.description = rI);
      const {
        rootName: mI
      } = iI.getMetaInfo(II);
      mI !== II && (pI.rootName = mI);
      const EI = iI.getItemStat(II, "armourReduction");
      return void 0 !== EI && null !== EI && (pI.armourReduction = EI), pI
    }(0, uI.y)((II => {
      LI = II
    }));
    const hI = (0, EI.f)("DisplayName", "Description");

    function ZI() {
      return Boolean(mI.d.get("useInventory") && mI.d.get("useFullInventory"))
    }
    let KI = null;
    const yI = {
        inventory: function() {
          const II = DI.c.states.inventory;
          let JI = null;
          const iI = II => {
            var iI;
            return null === II.chest ? II : ((null === (iI = JI) || void 0 === iI ? void 0 : iI.from) === II && JI.chestVersion === (0, PI.b)() || (JI = {
              from: II,
              chestVersion: (0, PI.b)(),
              view: {
                ...II,
                chest: (0, PI.h)(II.chest)
              }
            }), JI.view)
          };
          return {
            current: () => iI(II.current()),
            watch: JI => II.watch((II => {
              JI(iI(II))
            }))
          }
        }(),
        crafting: DI.c.states.crafting,
        stationItems: {
          current() {
            var II;
            return (null === (II = KI) || void 0 === II ? void 0 : II.namesVersion) !== (0, gI.h)() && (KI = {
              namesVersion: (0, gI.h)(),
              items: {
                enchantable: XI((II => {
                  const JI = (0, gI.e)(II);
                  return void 0 !== JI && null !== LI && LI.enchantmentPerksOf(JI).length > 0 || void 0
                })),
                salvageable: XI((II => !(!HI(II) || null === (0, wI.e)(II)) || void 0))
              }
            }), KI.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let II = null;
          const JI = () => {
            var JI;
            return (null === (JI = II) || void 0 === JI ? void 0 : JI.namesVersion) !== (0, gI.h)() && (II = {
              namesVersion: (0, gI.h)(),
              infos: XI(qI)
            }), II.infos
          };
          return {
            current: JI,
            watch: iI => (0, EI.m)((pI => {
              pI.some(hI) && (II = null, iI(JI()))
            }))
          }
        }(),
        creativeVisibility: (0, EI.j)((function() {
          const II = {};
          for (const rI of null !== (JI = null === (iI = LI) || void 0 === iI ? void 0 : iI.creativeItemIds()) && void 0 !== JI ? JI : []) {
            var JI, iI, EI, wI;
            const MI = (0, gI.f)(rI);
            if (void 0 === MI) continue;
            const uI = null !== (EI = mI.d.get((0, pI.e)(MI, "showInCreativeInven"))) && void 0 !== EI ? EI : null === (wI = LI) || void 0 === wI ? void 0 : wI.showInCreativeInvenOf(rI);
            "boolean" === typeof uI && (II[MI] = uI)
          }
          return {
            publicLobby: (0, rI.w)((0, MI.c)().lobbyName),
            shownInGame: II
          }
        }), ["connectedGameChanged"], (0, EI.f)("ShowInCreativeInven")),
        fullInventory: (0, EI.j)(ZI, [], (0, EI.h)("useInventory", "useFullInventory"))
      },
      cI = {
        inventoryDropRequested: DI.c.events.inventoryDropRequested,
        chestToggled: DI.c.events.chestToggled,
        chestRefreshed: DI.c.events.chestRefreshed,
        inventorySynced: DI.c.events.inventorySynced,
        enchantingTableOpened: DI.c.events.enchantingTableOpened
      },
      nI = {
        removeInventoryItem: DI.c.commands.removeInventoryItem,
        swapInventorySlots: DI.c.commands.swapInventorySlots,
        moveInventoryItem: DI.c.commands.moveInventoryItem,
        quickMoveInventoryItem: DI.c.commands.quickMoveInventoryItem,
        closeChest: DI.c.commands.closeChest,
        setInventoryOpen(II) {
          (0, xI.i)(kI.t.InventoryOpen, II ? kI.t.InventoryOpen : 0)
        },
        focusCrafting: DI.c.commands.focusCrafting,
        craftRecipe: DI.c.commands.craftRecipe,
        salvageItem: DI.c.commands.salvageItem,
        enchantItem: DI.c.commands.enchantItem,
        changeIronChestPasskey(II) {
          var JI;
          let {
            pos: iI,
            mu: pI
          } = II;
          null === (JI = (0, uI.i)()) || void 0 === JI || JI.send(eI.c.ChangeIronChestPasskey, (0, eI.n)({
            LI: iI,
            mu: pI
          }))
        },
        openIronChest(II) {
          var JI;
          let {
            pos: iI,
            mu: pI
          } = II;
          null === (JI = (0, uI.i)()) || void 0 === JI || JI.send(eI.c.OpenIronChest, (0, eI.J)({
            LI: iI,
            mu: pI
          }))
        }
      },
      CI = {
        enchantingOffer: DI.c.queries.enchantingOffer
      }
  },
  44197: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      e: () => wI,
      f: () => gI
    });
    var pI = iI(1630),
      rI = iI(44180);
    const mI = new TextDecoder,
      EI = new TextEncoder;

    function gI(II, JI) {
      const iI = II.queries.entityName(JI);
      if (iI === rI.Ac) return;
      const EI = II.memoryData(II.scratch(), 4 + iI, 4, "entity_name's answer");
      if (!EI) return;
      const gI = EI.getUint32(0, !0),
        wI = mI.decode(new Uint8Array(EI.buffer, EI.byteOffset + 4, iI));
      return (0, pI.e)(wI, !1, gI === rI.Ld ? null : gI)
    }

    function wI(II, JI, iI) {
      const pI = EI.encode(iI);
      if (pI.length > rI.zb) return !1;
      const mI = II.memoryView(Uint8Array, II.scratch(), pI.length, "has_effect's name");
      return !!mI && (mI.set(pI), 1 === II.queries.hasEffect(JI, pI.length))
    }

    function MI(II, JI, iI, pI) {
      const EI = II.queries.blockData(JI, iI, pI);
      if (EI === rI.Ac) return;
      const gI = II.memoryView(Uint8Array, II.scratch(), EI, "block_data's answer");
      return gI ? JSON.parse(mI.decode(gI)) : void 0
    }
  },
  41896: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      g: () => uI,
      k: () => EI,
      n: () => rI,
      r: () => gI,
      u: () => MI
    });
    class pI extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function rI(II) {
      return II instanceof RangeError && /call stack/i.test(II.message) || II instanceof Error && "InternalError" === II.name && /recursion/i.test(II.message)
    }
    const mI = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function EI(II) {
      var JI;
      return II instanceof WebAssembly.RuntimeError || II instanceof pI || rI(II) && mI.test(null !== (JI = II.stack) && void 0 !== JI ? JI : "")
    }

    function gI(II, JI) {
      if (EI(II)) throw II;
      console.error(JI, II)
    }

    function wI(II, JI, iI, rI, mI) {
      if (JI % rI !== 0 || JI + iI > II.byteLength) throw new pI(`${mI}: ${iI} bytes at ${JI}, ${rI}-aligned, outside ${II.byteLength} bytes of memory`)
    }

    function MI(II, JI, iI, pI, rI) {
      return 0 === iI ? null : (wI(JI, iI, pI * II.BYTES_PER_ELEMENT, II.BYTES_PER_ELEMENT, rI), new II(JI, iI, pI))
    }

    function uI(II, JI, iI, pI, rI) {
      return 0 === JI ? null : (wI(II, JI, iI, pI, rI), new DataView(II, JI, iI))
    }
  },
  41948: (II, JI, iI) => {
    iI.d(JI, {
      A: () => PI,
      c: () => pI,
      g: () => XI,
      i: () => DI,
      l: () => LI,
      n: () => kI,
      q: () => eI,
      u: () => uI,
      y: () => xI
    });
    class pI extends Error {
      constructor(II) {
        super(`the join's code did not load: ${II instanceof Error?II.message:String(II)}`, {
          cause: II
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === II || void 0 === II ? void 0 : II.request
      }
    }
    let rI = null,
      mI = null,
      EI = null;
    const gI = [];
    let wI = null;

    function MI(II, JI) {
      try {
        II(JI)
      } catch (iI) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", iI)
      }
    }

    function uI() {
      return wI
    }

    function xI(II) {
      null === wI ? gI.push(II) : MI(II, wI)
    }

    function kI(II) {
      return rI ??= Promise.all([iI.e(137), iI.e(103), iI.e(211), iI.e(110), iI.e(253), iI.e(292), iI.e(135), iI.e(310), iI.e(290), iI.e(130), iI.e(349), iI.e(350), iI.e(114), iI.e(115), iI.e(61), iI.e(128), iI.e(220), iI.e(335), iI.e(166), iI.e(329), iI.e(351), iI.e(84)]).then((() => iI(46996))).then((JI => {
        JI.loadAudio(II), wI = JI;
        for (const II of gI.splice(0)) MI(II, JI);
        return JI
      })).catch((II => {
        throw rI = null, II
      })), rI
    }
    async function eI(II, JI) {
      try {
        const iI = await kI(II);
        await iI.loadClientGame(JI)
      } catch (iI) {
        throw new pI(iI)
      }
    }

    function PI(II, JI) {
      mI = {
        running: II,
        shell: JI
      }
    }

    function DI() {
      return EI
    }
    async function LI(II) {
      const JI = mI;
      if ((null === JI || void 0 === JI ? void 0 : JI.running) !== II) throw new Error("the core's session has ended");
      const iI = await kI(JI.shell.audio).catch((II => {
        throw new pI(II)
      }));
      if (null !== EI) return EI;
      if (mI !== JI || II.isStopped) throw new Error("the core stopped while the game code loaded");
      if (EI = iI.startGameHost(II, JI.shell), null === EI) throw new Error("the core's shared tables didn't read, so the game can't start");
      return EI
    }

    function XI() {
      null !== EI && (null !== wI ? wI.endGameHost(EI) : EI.closeGame()), EI = null, mI = null
    }
  },
  44257: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      e: () => gI
    });
    var pI = iI(468),
      rI = iI(13073);
    const mI = new Set(rI.l),
      EI = new Map;

    function gI(II, JI) {
      let iI = EI.get(JI);
      void 0 === iI && (iI = new Map, EI.set(JI, iI));
      let rI = iI.get(II);
      return void 0 === rI && (rI = `${II}${(0,pI.w)(JI)}`, iI.set(II, rI)), rI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);