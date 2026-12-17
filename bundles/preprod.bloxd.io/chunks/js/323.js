export const id = 323;
export const ids = [323];
export const modules = {
  43845: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      f: () => SO
    });
    const TO = "The world isn't loaded, so no blocks can be seen.",
      SO = "The world isn't loaded, so nothing in it can be seen."
  },
  43791: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      e: () => wO,
      g: () => pO,
      k: () => xO
    });
    var TO = MO(18),
      SO = MO(43800),
      HO = MO(41535),
      IO = MO(43807),
      uO = MO(43789),
      kO = MO(43813),
      aO = MO(43830);

    function QO(OO) {
      var DO, MO;
      const TO = (0, HO.l)();
      return TO ? null === (DO = (0, SO.d)(TO.api, OO[0], OO[1], OO[2])) || void 0 === DO || null === (MO = DO.persisted) || void 0 === MO ? void 0 : MO.shared : void 0
    }

    function LO(OO) {
      return `${OO[0]},${OO[1]},${OO[2]}`
    }
    const gO = new Map;
    let zO = null,
      EO = 0;

    function PO() {
      return EO
    }

    function xO(OO) {
      const DO = null !== zO && zO.key === LO(OO.pos) ? zO.type : null;
      if (null === DO) return OO;
      let MO = null;
      if ("Iron" === DO) {
        const {
          cachedPasskey: DO,
          ...TO
        } = XO(OO.pos);
        MO = {
          AI: null !== DO && void 0 !== DO ? DO : [0, 0, 0, 0],
          ...TO
        }
      }
      return {
        ...OO,
        type: DO,
        ironChest: MO
      }
    }

    function XO(OO) {
      const DO = QO(OO),
        MO = null === DO || void 0 === DO ? void 0 : DO.ownerDbId,
        TO = function(OO) {
          var DO;
          let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QO(OO);
          const TO = LO(OO),
            SO = gO.get(TO);
          return SO ? SO.lastOpened < (null !== (DO = null === MO || void 0 === MO ? void 0 : MO.passkeyLastUpdated) && void 0 !== DO ? DO : 0) ? (gO.delete(TO), null) : [...SO.AI] : null
        }(OO, DO);
      return void 0 === MO ? {
        cachedPasskey: TO
      } : {
        ownerDbId: MO,
        cachedPasskey: TO
      }
    }(0, aO.n)(IO.e, (OO => {
      const DO = (0, kO.d)(IO.e, OO);
      if (!(0, kO.c)(DO) || DO.NM) return;
      if (EO++, !DO.yM || null === DO.WM) return void(zO = null);
      const MO = LO(DO.WM);
      zO = {
        key: MO,
        type: DO.YM
      }, null !== DO.fM && gO.set(MO, {
        AI: [...DO.fM],
        lastOpened: Date.now()
      })
    })), (0, aO.i)((() => {
      gO.clear(), zO = null, EO++
    })), (0, aO.l)((() => {
      TO.k.kL("gameConnectionResumed"), null !== zO && (zO = null, EO++, TO.k.kL("chestToggleFromServer", !1, !0))
    }));
    const pO = {
        boardEditRequested: {
          watch: OO => (0, TO.o)("EditBoard", (DO => {
            let {
              pos: MO
            } = DO;
            if (null === MO) return void OO(null);
            const TO = (0, HO.l)(),
              SO = (0, HO.v)();
            TO && SO && OO(SO.readBoardToEdit(TO.api, TO.chunks, MO))
          }))
        },
        ironChestOpenRequested: {
          watch: OO => (0, TO.o)("OpenIronChest", (DO => {
            let {
              pos: MO
            } = DO;
            OO(function(OO) {
              return {
                pos: OO,
                ...XO(OO)
              }
            }(MO))
          }))
        }
      },
      wO = {
        writeOnBoard(OO) {
          var DO;
          let {
            pos: MO,
            text: TO,
            Iu: SO,
            textSize: IO
          } = OO;
          null === (DO = (0, HO.l)()) || void 0 === DO || DO.send(uO.d.UpdateBoard, (0, uO.bb)({
            Su: MO,
            Hu: TO,
            Iu: SO,
            uu: IO
          }))
        },
        writeBook(OO) {
          var DO;
          let {
            pages: MO,
            title: TO,
            published: SO
          } = OO;
          null === (DO = (0, HO.l)()) || void 0 === DO || DO.send(uO.d.UpdateBook, (0, uO.cb)({
            XI: MO,
            pI: TO,
            wI: SO
          }))
        },
        writeNameTag(OO) {
          var DO;
          null === (DO = (0, HO.l)()) || void 0 === DO || DO.send(uO.d.UpdateNameTag, OO)
        },
        setCustomLobbyBlock(OO) {
          let {
            pos: DO,
            blockName: MO
          } = OO;
          const TO = (0, HO.v)(),
            SO = (0, HO.l)();
          TO && SO && SO.send(uO.d.SetCustomLobbyBlock, (0, uO.R)({
            dQ: TO.blockIdOf(MO),
            lQ: DO
          }))
        }
      }
  },
  43841: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => LO,
      g: () => IO,
      j: () => QO
    });
    var TO = MO(43782),
      SO = MO(7725),
      HO = MO(41535);

    function IO() {
      var OO;
      const DO = null === (OO = (0, HO.l)()) || void 0 === OO ? void 0 : OO.api.localId;
      return void 0 === DO || DO === TO.Tc ? null : String(DO)
    }
    const uO = new Set;
    let kO = null;

    function aO() {
      const OO = (0, HO.l)();
      if (null === OO) return;
      let DO = null;
      for (const TO of uO) try {
        TO.follow(OO)
      } catch (MO) {
        DO ??= {
          error: MO
        }
      }
      if (null !== DO) throw DO.error
    }

    function QO(OO) {
      let DO = null,
        MO = null,
        TO = !1;
      const IO = {
        follow(SO) {
          if (TO || SO === DO) return;
          const HO = MO;
          if (DO = SO, MO = null, null === HO || void 0 === HO || HO(), TO) return;
          const IO = OO(SO);
          TO ? IO() : MO = IO
        }
      };
      uO.add(IO), kO ??= (0, SO.p)(aO);
      const QO = () => {
          var OO;
          (TO = !0, uO.delete(IO), 0 === uO.size) && (null === (OO = kO) || void 0 === OO || OO(), kO = null);
          const SO = MO;
          DO = null, MO = null, null === SO || void 0 === SO || SO()
        },
        LO = (0, HO.l)();
      if (null !== LO) try {
        IO.follow(LO)
      } catch (gO) {
        throw QO(), gO
      }
      return QO
    }

    function LO(OO, DO, MO) {
      return {
        current: () => {
          const MO = (0, HO.l)();
          return null === MO ? DO : OO(MO)()
        },
        watch: DO => QO((TO => {
          const SO = OO(TO);
          let HO = SO();
          return DO(HO), MO((() => {
            const OO = SO();
            OO !== HO && (HO = OO, DO(OO))
          }))
        }))
      }
    }
  },
  43837: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => aO
    });
    var TO = MO(41535),
      SO = MO(43841),
      HO = MO(43843);

    function IO() {
      var OO, DO;
      return null !== (OO = null === (DO = (0, TO.l)()) || void 0 === DO ? void 0 : DO.itemBridgeSources) && void 0 !== OO ? OO : HO.e
    }

    function uO(OO) {
      return {
        current: () => IO().states[OO].current(),
        watch: DO => (0, SO.j)((MO => {
          const TO = MO.itemBridgeSources.states[OO];
          return DO(TO.current()), TO.watch(DO)
        }))
      }
    }

    function kO(OO) {
      return {
        watch: DO => (0, SO.j)((MO => MO.itemBridgeSources.events[OO].watch(DO)))
      }
    }
    const aO = {
      states: {
        inventory: uO("inventory"),
        hotbar: uO("hotbar"),
        crafting: uO("crafting"),
        heldItemAim: uO("heldItemAim")
      },
      events: {
        hotbarSlotRequested: kO("hotbarSlotRequested"),
        hotbarScrolled: kO("hotbarScrolled"),
        numberKeyPressed: kO("numberKeyPressed"),
        inventoryDropRequested: kO("inventoryDropRequested"),
        chestToggled: kO("chestToggled"),
        chestRefreshed: kO("chestRefreshed"),
        inventorySynced: kO("inventorySynced"),
        enchantingTableOpened: kO("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: OO => IO().commands.selectHotbarSlot(OO),
        removeInventoryItem: OO => IO().commands.removeInventoryItem(OO),
        swapInventorySlots: OO => IO().commands.swapInventorySlots(OO),
        moveInventoryItem: OO => IO().commands.moveInventoryItem(OO),
        quickMoveInventoryItem: OO => IO().commands.quickMoveInventoryItem(OO),
        closeChest: OO => IO().commands.closeChest(OO),
        focusCrafting: OO => IO().commands.focusCrafting(OO),
        craftRecipe: OO => IO().commands.craftRecipe(OO),
        salvageItem: OO => IO().commands.salvageItem(OO),
        enchantItem: OO => IO().commands.enchantItem(OO)
      },
      queries: {
        enchantingOffer: OO => IO().queries.enchantingOffer(OO)
      }
    }
  },
  43843: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO
    });
    var TO = MO(43845),
      SO = MO(42182);

    function HO(OO) {
      return {
        current: () => OO,
        watch: () => () => {}
      }
    }

    function IO() {}
    const uO = Object.freeze([0, 0, 0]),
      kO = {
        states: {
          health: HO({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: HO({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: HO({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: HO({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: HO({}),
          creativeVisibility: HO({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: HO(null),
          heldItemAim: HO({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: HO(!1),
          gliderBoostFuel: HO(0),
          flight: HO({
            canFly: !1,
            flying: !1
          }),
          crafting: HO({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: HO({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: HO({}),
          fullInventory: HO(!1),
          crosshairTarget: HO({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: HO(!0),
          freeCamera: HO({
            allowed: !1,
            movesFly: !1
          }),
          replay: HO(null),
          replayEdits: HO(null),
          replayRecorder: HO(SO.b),
          replayVideoExporting: HO(!1)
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
          selectHotbarSlot: IO,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: IO,
          setInventoryOpen: IO,
          changeIronChestPasskey: IO,
          dragReplayCamera: IO,
          applyTemporaryThirdPerson: IO,
          holdEmoteWheel: IO,
          recordFlyingMiddleText: IO,
          focusCrafting: IO,
          craftRecipe: () => ({
            mI: 0,
            ca: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: IO,
          setShopOpen: IO,
          buyShopItem: IO,
          saveBedwarsQuickBuy: IO,
          lobbyManage: IO,
          sendChatMessage: () => !1,
          ignorePlayer: IO,
          reportPlayer: IO,
          reportWorldCodeChat: IO,
          requestDiscordReportKey: IO,
          reportLobbyOrGame: IO,
          playEmote: IO,
          updateMyCosmetic: IO,
          writeOnBoard: IO,
          writeBook: IO,
          writeNameTag: IO,
          setCustomLobbyBlock: IO,
          openIronChest: IO,
          sendCodeCollab: IO,
          clickCodeBlock: IO,
          bindCustomButtonKeys: IO,
          pressCustomButton: IO,
          moveReplayFreecam: IO,
          holdReplayFreecamVertical: IO,
          respawn: IO,
          wakeUp: IO,
          requestLeaderboard: IO,
          completeTask: IO,
          setServerCookie: IO,
          achievementRequest: IO,
          answerUiRequest: IO,
          chooseRewardedAd: IO,
          answerCreatorPurchase: IO,
          setCameraZoom: IO,
          setFreeCameraMovesFly: IO,
          setBlockHighlight: IO,
          setCrosshairInteractPrompt: IO,
          setLookSensitivity: IO,
          replayAction: IO,
          setReplayPlaying: IO,
          seekReplay: IO,
          setReplayCameraMode: IO,
          syncReplayCameraMode: IO,
          setReplayCameraKeyframe: IO,
          moveReplayCameraKeyframe: IO,
          deleteReplayCameraKeyframes: IO,
          setReplayPlaybackMark: IO,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: IO,
          exportReplayVideo: IO,
          toggleRecording: IO,
          saveClip: IO,
          setRecorderPrefs: IO,
          setReplayViewerOpen: IO
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => TO.d,
          worldCodeAiGameState: () => TO.f
        },
        lookups: {
          localPos: () => uO,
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
  43786: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => AO,
      g: () => sO,
      j: () => RO,
      k: () => UO,
      n: () => ZO
    });
    var TO = MO(43848),
      SO = MO(372),
      HO = MO(2627),
      IO = MO(2634),
      uO = MO(6199),
      kO = MO(42190),
      aO = MO(1779),
      QO = MO(41535),
      LO = MO(7615),
      gO = MO(4205),
      zO = MO(43789),
      EO = MO(43791),
      PO = MO(43837);
    let xO = null;

    function XO(OO) {
      const DO = new Map,
        MO = MO => {
          if ("string" !== typeof MO) return;
          let TO = DO.get(MO);
          return void 0 === TO && (TO = OO(MO), void 0 !== TO && DO.set(MO, TO)), TO
        };
      return new Proxy({}, {
        get: (OO, DO) => MO(DO),
        has: (OO, DO) => void 0 !== MO(DO)
      })
    }

    function pO(OO) {
      const DO = (0, uO.e)(OO);
      return void 0 !== DO && (0, uO.i)(DO) === OO
    }

    function wO(OO) {
      var DO;
      const MO = null === (DO = (0, QO.l)()) || void 0 === DO ? void 0 : DO.tables;
      if (void 0 === MO || !pO(OO)) return;
      const TO = {
          displayName: MO.getDisplayName(OO)
        },
        SO = MO.getItemStat(OO, "description");
      void 0 !== SO && null !== SO && (TO.description = SO);
      const {
        rootName: HO
      } = MO.getMetaInfo(OO);
      HO !== OO && (TO.rootName = HO);
      const IO = MO.getItemStat(OO, "armourReduction");
      return void 0 !== IO && null !== IO && (TO.armourReduction = IO), TO
    }(0, QO.w)((OO => {
      xO = OO
    }));
    const CO = (0, IO.e)("DisplayName", "Description");

    function ZO() {
      return Boolean(HO.c.get("useInventory") && HO.c.get("useFullInventory"))
    }
    let KO = null;
    const UO = {
        inventory: function() {
          const OO = PO.e.states.inventory;
          let DO = null;
          const MO = OO => {
            var MO;
            return null === OO.chest ? OO : ((null === (MO = DO) || void 0 === MO ? void 0 : MO.from) === OO && DO.chestVersion === (0, EO.b)() || (DO = {
              from: OO,
              chestVersion: (0, EO.b)(),
              view: {
                ...OO,
                chest: (0, EO.k)(OO.chest)
              }
            }), DO.view)
          };
          return {
            current: () => MO(OO.current()),
            watch: DO => OO.watch((OO => {
              DO(MO(OO))
            }))
          }
        }(),
        crafting: PO.e.states.crafting,
        stationItems: {
          current() {
            var OO;
            return (null === (OO = KO) || void 0 === OO ? void 0 : OO.namesVersion) !== (0, uO.l)() && (KO = {
              namesVersion: (0, uO.l)(),
              items: {
                enchantable: XO((OO => {
                  const DO = (0, uO.e)(OO);
                  return void 0 !== DO && null !== xO && xO.enchantmentPerksOf(DO).length > 0 || void 0
                })),
                salvageable: XO((OO => !(!pO(OO) || null === (0, kO.c)(OO)) || void 0))
              }
            }), KO.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let OO = null;
          const DO = () => {
            var DO;
            return (null === (DO = OO) || void 0 === DO ? void 0 : DO.namesVersion) !== (0, uO.l)() && (OO = {
              namesVersion: (0, uO.l)(),
              infos: XO(wO)
            }), OO.infos
          };
          return {
            current: DO,
            watch: MO => (0, IO.m)((TO => {
              TO.some(CO) && (OO = null, MO(DO()))
            }))
          }
        }(),
        creativeVisibility: (0, IO.j)((function() {
          const OO = {};
          for (const SO of null !== (DO = null === (MO = xO) || void 0 === MO ? void 0 : MO.creativeItemIds()) && void 0 !== DO ? DO : []) {
            var DO, MO, IO, kO;
            const aO = (0, uO.i)(SO);
            if (void 0 === aO) continue;
            const QO = null !== (IO = HO.c.get((0, TO.g)(aO, "showInCreativeInven"))) && void 0 !== IO ? IO : null === (kO = xO) || void 0 === kO ? void 0 : kO.showInCreativeInvenOf(SO);
            "boolean" === typeof QO && (OO[aO] = QO)
          }
          return {
            publicLobby: (0, SO.H)((0, aO.b)().lobbyName),
            shownInGame: OO
          }
        }), ["connectedGameChanged"], (0, IO.e)("ShowInCreativeInven")),
        fullInventory: (0, IO.j)(ZO, [], (0, IO.i)("useInventory", "useFullInventory"))
      },
      sO = {
        inventoryDropRequested: PO.e.events.inventoryDropRequested,
        chestToggled: PO.e.events.chestToggled,
        chestRefreshed: PO.e.events.chestRefreshed,
        inventorySynced: PO.e.events.inventorySynced,
        enchantingTableOpened: PO.e.events.enchantingTableOpened
      },
      AO = {
        removeInventoryItem: PO.e.commands.removeInventoryItem,
        swapInventorySlots: PO.e.commands.swapInventorySlots,
        moveInventoryItem: PO.e.commands.moveInventoryItem,
        quickMoveInventoryItem: PO.e.commands.quickMoveInventoryItem,
        closeChest: PO.e.commands.closeChest,
        setInventoryOpen(OO) {
          (0, LO.k)(gO.w.InventoryOpen, OO ? gO.w.InventoryOpen : 0)
        },
        focusCrafting: PO.e.commands.focusCrafting,
        craftRecipe: PO.e.commands.craftRecipe,
        salvageItem: PO.e.commands.salvageItem,
        enchantItem: PO.e.commands.enchantItem,
        changeIronChestPasskey(OO) {
          var DO;
          let {
            pos: MO,
            AI: TO
          } = OO;
          null === (DO = (0, QO.l)()) || void 0 === DO || DO.send(zO.d.ChangeIronChestPasskey, (0, zO.h)({
            WM: MO,
            AI: TO
          }))
        },
        openIronChest(OO) {
          var DO;
          let {
            pos: MO,
            AI: TO
          } = OO;
          null === (DO = (0, QO.l)()) || void 0 === DO || DO.send(zO.d.OpenIronChest, (0, zO.K)({
            WM: MO,
            AI: TO
          }))
        }
      },
      RO = {
        enchantingOffer: PO.e.queries.enchantingOffer
      }
  },
  43800: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO,
      e: () => kO,
      i: () => uO
    });
    var TO = MO(1552),
      SO = MO(43782);
    const HO = new TextDecoder,
      IO = new TextEncoder;

    function uO(OO, DO) {
      const MO = OO.queries.entityName(DO);
      if (MO === SO.Cc) return;
      const IO = OO.memoryData(OO.scratch(), 4 + MO, 4, "entity_name's answer");
      if (!IO) return;
      const uO = IO.getUint32(0, !0),
        kO = HO.decode(new Uint8Array(IO.buffer, IO.byteOffset + 4, MO));
      return (0, TO.c)(kO, !1, uO === SO.Ud ? null : uO)
    }

    function kO(OO, DO, MO) {
      const TO = IO.encode(MO);
      if (TO.length > SO.zb) return !1;
      const HO = OO.memoryView(Uint8Array, OO.scratch(), TO.length, "has_effect's name");
      return !!HO && (HO.set(TO), 1 === OO.queries.hasEffect(DO, TO.length))
    }

    function aO(OO, DO, MO, TO) {
      const IO = OO.queries.blockData(DO, MO, TO);
      if (IO === SO.Cc) return;
      const uO = OO.memoryView(Uint8Array, OO.scratch(), IO, "block_data's answer");
      return uO ? JSON.parse(HO.decode(uO)) : void 0
    }
  },
  41494: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      h: () => QO,
      k: () => IO,
      m: () => SO,
      o: () => uO,
      r: () => aO
    });
    class TO extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function SO(OO) {
      return OO instanceof RangeError && /call stack/i.test(OO.message) || OO instanceof Error && "InternalError" === OO.name && /recursion/i.test(OO.message)
    }
    const HO = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function IO(OO) {
      var DO;
      return OO instanceof WebAssembly.RuntimeError || OO instanceof TO || SO(OO) && HO.test(null !== (DO = OO.stack) && void 0 !== DO ? DO : "")
    }

    function uO(OO, DO) {
      if (IO(OO)) throw OO;
      console.error(DO, OO)
    }

    function kO(OO, DO, MO, SO, HO) {
      if (DO % SO !== 0 || DO + MO > OO.byteLength) throw new TO(`${HO}: ${MO} bytes at ${DO}, ${SO}-aligned, outside ${OO.byteLength} bytes of memory`)
    }

    function aO(OO, DO, MO, TO, SO) {
      return 0 === MO ? null : (kO(DO, MO, TO * OO.BYTES_PER_ELEMENT, OO.BYTES_PER_ELEMENT, SO), new OO(DO, MO, TO))
    }

    function QO(OO, DO, MO, TO, SO) {
      return 0 === DO ? null : (kO(OO, DO, MO, TO, SO), new DataView(OO, DO, MO))
    }
  },
  41535: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO,
      i: () => XO,
      l: () => PO,
      p: () => xO,
      s: () => gO,
      u: () => zO,
      v: () => QO,
      w: () => LO,
      x: () => EO
    });
    class TO extends Error {
      constructor(OO) {
        super(`the join's code did not load: ${OO instanceof Error?OO.message:String(OO)}`, {
          cause: OO
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === OO || void 0 === OO ? void 0 : OO.request
      }
    }
    let SO = null,
      HO = null,
      IO = null;
    const uO = [];
    let kO = null;

    function aO(OO, DO) {
      try {
        OO(DO)
      } catch (MO) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", MO)
      }
    }

    function QO() {
      return kO
    }

    function LO(OO) {
      null === kO ? uO.push(OO) : aO(OO, kO)
    }

    function gO(OO) {
      return SO ??= Promise.all([MO.e(104), MO.e(139), MO.e(219), MO.e(110), MO.e(262), MO.e(296), MO.e(137), MO.e(315), MO.e(132), MO.e(350), MO.e(294), MO.e(351), MO.e(115), MO.e(116), MO.e(265), MO.e(61), MO.e(128), MO.e(361), MO.e(337), MO.e(168), MO.e(314), MO.e(353), MO.e(84)]).then((() => MO(46429))).then((DO => {
        DO.loadAudio(OO), kO = DO;
        for (const OO of uO.splice(0)) aO(OO, DO);
        return DO
      })).catch((OO => {
        throw SO = null, OO
      })), SO
    }
    async function zO(OO, DO) {
      try {
        const MO = await gO(OO);
        await MO.loadClientGame(DO)
      } catch (MO) {
        throw new TO(MO)
      }
    }

    function EO(OO, DO) {
      HO = {
        running: OO,
        shell: DO
      }
    }

    function PO() {
      return IO
    }
    async function xO(OO) {
      const DO = HO;
      if ((null === DO || void 0 === DO ? void 0 : DO.running) !== OO) throw new Error("the core's session has ended");
      const MO = await gO(DO.shell.audio).catch((OO => {
        throw new TO(OO)
      }));
      if (null !== IO) return IO;
      if (HO !== DO || OO.isStopped) throw new Error("the core stopped while the game code loaded");
      if (IO = MO.startGameHost(OO, DO.shell), null === IO) throw new Error("the core's shared tables didn't read, so the game can't start");
      return IO
    }

    function XO() {
      null !== IO && (null !== kO ? kO.endGameHost(IO) : IO.closeGame()), IO = null, HO = null
    }
  },
  43848: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      g: () => uO
    });
    var TO = MO(390),
      SO = MO(9668);
    const HO = new Set(SO.k),
      IO = new Map;

    function uO(OO, DO) {
      let MO = IO.get(DO);
      void 0 === MO && (MO = new Map, IO.set(DO, MO));
      let SO = MO.get(OO);
      return void 0 === SO && (SO = `${OO}${(0,TO.C)(DO)}`, MO.set(OO, SO)), SO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);