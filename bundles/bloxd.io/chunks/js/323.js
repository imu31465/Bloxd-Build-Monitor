export const id = 323;
export const ids = [323];
export const modules = {
  43929: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk,
      g: () => Yk
    });
    const rk = "The world isn't loaded, so no blocks can be seen.",
      Yk = "The world isn't loaded, so nothing in it can be seen."
  },
  43874: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Lk,
      g: () => Ik,
      k: () => Bk,
      n: () => Dk
    });
    var rk = jk(29),
      Yk = jk(43879),
      Qk = jk(41718),
      wk = jk(43886),
      Tk = jk(43867),
      ck = jk(43894),
      yk = jk(43912);

    function Uk(kk) {
      var Rk, jk;
      const rk = (0, Qk.i)();
      return rk ? null === (Rk = (0, Yk.c)(rk.api, kk[0], kk[1], kk[2])) || void 0 === Rk || null === (jk = Rk.persisted) || void 0 === jk ? void 0 : jk.shared : void 0
    }

    function Ak(kk) {
      return `${kk[0]},${kk[1]},${kk[2]}`
    }
    const Ck = new Map;
    let Ek = null,
      Gk = 0;

    function Lk() {
      return Gk
    }

    function Dk(kk) {
      const Rk = null !== Ek && Ek.key === Ak(kk.pos) ? Ek.type : null;
      if (null === Rk) return kk;
      let jk = null;
      if ("Iron" === Rk) {
        const {
          cachedPasskey: Rk,
          ...rk
        } = bk(kk.pos);
        jk = {
          Cw: null !== Rk && void 0 !== Rk ? Rk : [0, 0, 0, 0],
          ...rk
        }
      }
      return {
        ...kk,
        type: Rk,
        ironChest: jk
      }
    }

    function bk(kk) {
      const Rk = Uk(kk),
        jk = null === Rk || void 0 === Rk ? void 0 : Rk.ownerDbId,
        rk = function(kk) {
          var Rk;
          let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uk(kk);
          const rk = Ak(kk),
            Yk = Ck.get(rk);
          return Yk ? Yk.lastOpened < (null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.passkeyLastUpdated) && void 0 !== Rk ? Rk : 0) ? (Ck.delete(rk), null) : [...Yk.Cw] : null
        }(kk, Rk);
      return void 0 === jk ? {
        cachedPasskey: rk
      } : {
        ownerDbId: jk,
        cachedPasskey: rk
      }
    }(0, yk.l)(wk.b, (kk => {
      const Rk = (0, ck.e)(wk.b, kk);
      if (!(0, ck.b)(Rk) || Rk.dR) return;
      if (Gk++, !Rk.LR || null === Rk.BR) return void(Ek = null);
      const jk = Ak(Rk.BR);
      Ek = {
        key: jk,
        type: Rk.bR
      }, null !== Rk.IR && Ck.set(jk, {
        Cw: [...Rk.IR],
        lastOpened: Date.now()
      })
    })), (0, yk.f)((() => {
      Ck.clear(), Ek = null, Gk++
    })), (0, yk.j)((() => {
      rk.l.EA("gameConnectionResumed"), null !== Ek && (Ek = null, Gk++, rk.l.EA("chestToggleFromServer", !1, !0))
    }));
    const Bk = {
        boardEditRequested: {
          watch: kk => (0, rk.p)("EditBoard", (Rk => {
            let {
              pos: jk
            } = Rk;
            if (null === jk) return void kk(null);
            const rk = (0, Qk.i)(),
              Yk = (0, Qk.o)();
            rk && Yk && kk(Yk.readBoardToEdit(rk.api, rk.chunks, jk))
          }))
        },
        ironChestOpenRequested: {
          watch: kk => (0, rk.p)("OpenIronChest", (Rk => {
            let {
              pos: jk
            } = Rk;
            kk(function(kk) {
              return {
                pos: kk,
                ...bk(kk)
              }
            }(jk))
          }))
        }
      },
      Ik = {
        writeOnBoard(kk) {
          var Rk;
          let {
            pos: jk,
            text: rk,
            iT: Yk,
            textSize: wk
          } = kk;
          null === (Rk = (0, Qk.i)()) || void 0 === Rk || Rk.send(Tk.c.UpdateBoard, (0, Tk.S)({
            vT: jk,
            fT: rk,
            iT: Yk,
            VT: wk
          }))
        },
        writeBook(kk) {
          var Rk;
          let {
            pages: jk,
            title: rk,
            published: Yk
          } = kk;
          null === (Rk = (0, Qk.i)()) || void 0 === Rk || Rk.send(Tk.c.UpdateBook, (0, Tk.T)({
            rA: jk,
            YA: rk,
            QA: Yk
          }))
        },
        writeNameTag(kk) {
          var Rk;
          null === (Rk = (0, Qk.i)()) || void 0 === Rk || Rk.send(Tk.c.UpdateNameTag, kk)
        },
        setCustomLobbyBlock(kk) {
          let {
            pos: Rk,
            blockName: jk
          } = kk;
          const rk = (0, Qk.o)(),
            Yk = (0, Qk.i)();
          rk && Yk && Yk.send(Tk.c.SetCustomLobbyBlock, (0, Tk.G)({
            wT: rk.blockIdOf(jk),
            QT: Rk
          }))
        }
      }
  },
  43924: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      d: () => wk,
      g: () => Uk
    });
    var rk = jk(43858),
      Yk = jk(7786),
      Qk = jk(41718);

    function wk() {
      var kk;
      const Rk = null === (kk = (0, Qk.i)()) || void 0 === kk ? void 0 : kk.api.localId;
      return void 0 === Rk || Rk === rk.kd ? null : String(Rk)
    }
    const Tk = new Set;
    let ck = null;

    function yk() {
      const kk = (0, Qk.i)();
      if (null === kk) return;
      let Rk = null;
      for (const rk of Tk) try {
        rk.follow(kk)
      } catch (jk) {
        Rk ??= {
          error: jk
        }
      }
      if (null !== Rk) throw Rk.error
    }

    function Uk(kk) {
      let Rk = null,
        jk = null,
        rk = !1;
      const wk = {
        follow(Yk) {
          if (rk || Yk === Rk) return;
          const Qk = jk;
          if (Rk = Yk, jk = null, null === Qk || void 0 === Qk || Qk(), rk) return;
          const wk = kk(Yk);
          rk ? wk() : jk = wk
        }
      };
      Tk.add(wk), ck ??= (0, Yk.t)(yk);
      const Uk = () => {
          var kk;
          (rk = !0, Tk.delete(wk), 0 === Tk.size) && (null === (kk = ck) || void 0 === kk || kk(), ck = null);
          const Yk = jk;
          Rk = null, jk = null, null === Yk || void 0 === Yk || Yk()
        },
        Ak = (0, Qk.i)();
      if (null !== Ak) try {
        wk.follow(Ak)
      } catch (Ck) {
        throw Uk(), Ck
      }
      return Uk
    }

    function Ak(kk, Rk, jk) {
      return {
        current: () => {
          const jk = (0, Qk.i)();
          return null === jk ? Rk : kk(jk)()
        },
        watch: Rk => Uk((rk => {
          const Yk = kk(rk);
          let Qk = Yk();
          return Rk(Qk), jk((() => {
            const kk = Yk();
            kk !== Qk && (Qk = kk, Rk(kk))
          }))
        }))
      }
    }
  },
  43919: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => yk
    });
    var rk = jk(41718),
      Yk = jk(43924),
      Qk = jk(43926);

    function wk() {
      var kk, Rk;
      return null !== (kk = null === (Rk = (0, rk.i)()) || void 0 === Rk ? void 0 : Rk.itemBridgeSources) && void 0 !== kk ? kk : Qk.c
    }

    function Tk(kk) {
      return {
        current: () => wk().states[kk].current(),
        watch: Rk => (0, Yk.g)((jk => {
          const rk = jk.itemBridgeSources.states[kk];
          return Rk(rk.current()), rk.watch(Rk)
        }))
      }
    }

    function ck(kk) {
      return {
        watch: Rk => (0, Yk.g)((jk => jk.itemBridgeSources.events[kk].watch(Rk)))
      }
    }
    const yk = {
      states: {
        inventory: Tk("inventory"),
        hotbar: Tk("hotbar"),
        crafting: Tk("crafting"),
        heldItemAim: Tk("heldItemAim")
      },
      events: {
        hotbarSlotRequested: ck("hotbarSlotRequested"),
        hotbarScrolled: ck("hotbarScrolled"),
        numberKeyPressed: ck("numberKeyPressed"),
        inventoryDropRequested: ck("inventoryDropRequested"),
        chestToggled: ck("chestToggled"),
        chestRefreshed: ck("chestRefreshed"),
        inventorySynced: ck("inventorySynced"),
        enchantingTableOpened: ck("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: kk => wk().commands.selectHotbarSlot(kk),
        removeInventoryItem: kk => wk().commands.removeInventoryItem(kk),
        swapInventorySlots: kk => wk().commands.swapInventorySlots(kk),
        moveInventoryItem: kk => wk().commands.moveInventoryItem(kk),
        quickMoveInventoryItem: kk => wk().commands.quickMoveInventoryItem(kk),
        closeChest: kk => wk().commands.closeChest(kk),
        focusCrafting: kk => wk().commands.focusCrafting(kk),
        craftRecipe: kk => wk().commands.craftRecipe(kk),
        salvageItem: kk => wk().commands.salvageItem(kk),
        enchantItem: kk => wk().commands.enchantItem(kk)
      },
      queries: {
        enchantingOffer: kk => wk().queries.enchantingOffer(kk)
      }
    }
  },
  43926: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck
    });
    var rk = jk(43929),
      Yk = jk(42346);

    function Qk(kk) {
      return {
        current: () => kk,
        watch: () => () => {}
      }
    }

    function wk() {}
    const Tk = Object.freeze([0, 0, 0]),
      ck = {
        states: {
          health: Qk({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Qk({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Qk({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Qk({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Qk({}),
          creativeVisibility: Qk({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Qk(null),
          heldItemAim: Qk({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Qk(!1),
          gliderBoostFuel: Qk(0),
          flight: Qk({
            canFly: !1,
            flying: !1
          }),
          crafting: Qk({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Qk({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Qk({}),
          fullInventory: Qk(!1),
          crosshairTarget: Qk({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Qk(!0),
          freeCamera: Qk({
            allowed: !1,
            movesFly: !1
          }),
          replay: Qk(null),
          replayEdits: Qk(null),
          replayRecorder: Qk(Yk.c),
          replayVideoExporting: Qk(!1)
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
          selectHotbarSlot: wk,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: wk,
          setInventoryOpen: wk,
          changeIronChestPasskey: wk,
          dragReplayCamera: wk,
          applyTemporaryThirdPerson: wk,
          holdEmoteWheel: wk,
          recordFlyingMiddleText: wk,
          focusCrafting: wk,
          craftRecipe: () => ({
            RA: 0,
            uT: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: wk,
          setShopOpen: wk,
          buyShopItem: wk,
          saveBedwarsQuickBuy: wk,
          setLobbyPromoShown: wk,
          lobbyManage: wk,
          sendChatMessage: () => !1,
          ignorePlayer: wk,
          reportPlayer: wk,
          reportWorldCodeChat: wk,
          requestDiscordReportKey: wk,
          reportLobbyOrGame: wk,
          playEmote: wk,
          updateMyCosmetic: wk,
          writeOnBoard: wk,
          writeBook: wk,
          writeNameTag: wk,
          setCustomLobbyBlock: wk,
          openIronChest: wk,
          sendCodeCollab: wk,
          clickCodeBlock: wk,
          bindCustomButtonKeys: wk,
          pressCustomButton: wk,
          moveReplayFreecam: wk,
          holdReplayFreecamVertical: wk,
          respawn: wk,
          wakeUp: wk,
          requestLeaderboard: wk,
          completeTask: wk,
          setServerCookie: wk,
          achievementRequest: wk,
          answerUiRequest: wk,
          chooseRewardedAd: wk,
          answerCreatorPurchase: wk,
          setCameraZoom: wk,
          setFreeCameraMovesFly: wk,
          setBlockHighlight: wk,
          setCrosshairInteractPrompt: wk,
          setLookSensitivity: wk,
          replayAction: wk,
          setReplayPlaying: wk,
          seekReplay: wk,
          setReplayCameraMode: wk,
          syncReplayCameraMode: wk,
          setReplayCameraKeyframe: wk,
          moveReplayCameraKeyframe: wk,
          deleteReplayCameraKeyframes: wk,
          setReplayPlaybackMark: wk,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: wk,
          exportReplayVideo: wk,
          toggleRecording: wk,
          saveClip: wk,
          setRecorderPrefs: wk,
          setReplayViewerOpen: wk
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => rk.c,
          worldCodeAiGameState: () => rk.g
        },
        lookups: {
          localPos: () => Tk,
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
  43861: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Kk,
      g: () => nk,
      j: () => ak,
      k: () => qk,
      n: () => lk
    });
    var rk = jk(43938),
      Yk = jk(446),
      Qk = jk(2633),
      wk = jk(2644),
      Tk = jk(6308),
      ck = jk(42354),
      yk = jk(1802),
      Uk = jk(41718),
      Ak = jk(7683),
      Ck = jk(4281),
      Ek = jk(43867),
      Gk = jk(43874),
      Lk = jk(43919);
    let Dk = null;

    function bk(kk) {
      const Rk = new Map,
        jk = jk => {
          if ("string" !== typeof jk) return;
          let rk = Rk.get(jk);
          return void 0 === rk && (rk = kk(jk), void 0 !== rk && Rk.set(jk, rk)), rk
        };
      return new Proxy({}, {
        get: (kk, Rk) => jk(Rk),
        has: (kk, Rk) => void 0 !== jk(Rk)
      })
    }

    function Bk(kk) {
      const Rk = (0, Tk.d)(kk);
      return void 0 !== Rk && (0, Tk.f)(Rk) === kk
    }

    function Ik(kk) {
      var Rk;
      const jk = null === (Rk = (0, Uk.i)()) || void 0 === Rk ? void 0 : Rk.tables;
      if (void 0 === jk || !Bk(kk)) return;
      const rk = {
          displayName: jk.getDisplayName(kk)
        },
        Yk = jk.getItemStat(kk, "description");
      void 0 !== Yk && null !== Yk && (rk.description = Yk);
      const {
        rootName: Qk
      } = jk.getMetaInfo(kk);
      Qk !== kk && (rk.rootName = Qk);
      const wk = jk.getItemStat(kk, "armourReduction");
      return void 0 !== wk && null !== wk && (rk.armourReduction = wk), rk
    }(0, Uk.p)((kk => {
      Dk = kk
    }));
    const dk = (0, wk.f)("DisplayName", "Description");

    function lk() {
      return Boolean(Qk.c.get("useInventory") && Qk.c.get("useFullInventory"))
    }
    let Sk = null;
    const qk = {
        inventory: function() {
          const kk = Lk.e.states.inventory;
          let Rk = null;
          const jk = kk => {
            var jk;
            return null === kk.chest ? kk : ((null === (jk = Rk) || void 0 === jk ? void 0 : jk.from) === kk && Rk.chestVersion === (0, Gk.e)() || (Rk = {
              from: kk,
              chestVersion: (0, Gk.e)(),
              view: {
                ...kk,
                chest: (0, Gk.n)(kk.chest)
              }
            }), Rk.view)
          };
          return {
            current: () => jk(kk.current()),
            watch: Rk => kk.watch((kk => {
              Rk(jk(kk))
            }))
          }
        }(),
        crafting: Lk.e.states.crafting,
        stationItems: {
          current() {
            var kk;
            return (null === (kk = Sk) || void 0 === kk ? void 0 : kk.namesVersion) !== (0, Tk.j)() && (Sk = {
              namesVersion: (0, Tk.j)(),
              items: {
                enchantable: bk((kk => {
                  const Rk = (0, Tk.d)(kk);
                  return void 0 !== Rk && null !== Dk && Dk.enchantmentPerksOf(Rk).length > 0 || void 0
                })),
                salvageable: bk((kk => !(!Bk(kk) || null === (0, ck.d)(kk)) || void 0))
              }
            }), Sk.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let kk = null;
          const Rk = () => {
            var Rk;
            return (null === (Rk = kk) || void 0 === Rk ? void 0 : Rk.namesVersion) !== (0, Tk.j)() && (kk = {
              namesVersion: (0, Tk.j)(),
              infos: bk(Ik)
            }), kk.infos
          };
          return {
            current: Rk,
            watch: jk => (0, wk.u)((rk => {
              rk.some(dk) && (kk = null, jk(Rk()))
            }))
          }
        }(),
        creativeVisibility: (0, wk.m)((function() {
          const kk = {};
          for (const Yk of null !== (Rk = null === (jk = Dk) || void 0 === jk ? void 0 : jk.creativeItemIds()) && void 0 !== Rk ? Rk : []) {
            var Rk, jk, wk, ck;
            const yk = (0, Tk.f)(Yk);
            if (void 0 === yk) continue;
            const Uk = null !== (wk = Qk.c.get((0, rk.c)(yk, "showInCreativeInven"))) && void 0 !== wk ? wk : null === (ck = Dk) || void 0 === ck ? void 0 : ck.showInCreativeInvenOf(Yk);
            "boolean" === typeof Uk && (kk[yk] = Uk)
          }
          return {
            publicLobby: (0, Yk.F)((0, yk.e)().lobbyName),
            shownInGame: kk
          }
        }), ["connectedGameChanged"], (0, wk.f)("ShowInCreativeInven")),
        fullInventory: (0, wk.m)(lk, [], (0, wk.i)("useInventory", "useFullInventory"))
      },
      nk = {
        inventoryDropRequested: Lk.e.events.inventoryDropRequested,
        chestToggled: Lk.e.events.chestToggled,
        chestRefreshed: Lk.e.events.chestRefreshed,
        inventorySynced: Lk.e.events.inventorySynced,
        enchantingTableOpened: Lk.e.events.enchantingTableOpened
      },
      Kk = {
        removeInventoryItem: Lk.e.commands.removeInventoryItem,
        swapInventorySlots: Lk.e.commands.swapInventorySlots,
        moveInventoryItem: Lk.e.commands.moveInventoryItem,
        quickMoveInventoryItem: Lk.e.commands.quickMoveInventoryItem,
        closeChest: Lk.e.commands.closeChest,
        setInventoryOpen(kk) {
          (0, Ak.e)(Ck.w.InventoryOpen, kk ? Ck.w.InventoryOpen : 0)
        },
        focusCrafting: Lk.e.commands.focusCrafting,
        craftRecipe: Lk.e.commands.craftRecipe,
        salvageItem: Lk.e.commands.salvageItem,
        enchantItem: Lk.e.commands.enchantItem,
        changeIronChestPasskey(kk) {
          var Rk;
          let {
            pos: jk,
            Cw: rk
          } = kk;
          null === (Rk = (0, Uk.i)()) || void 0 === Rk || Rk.send(Ek.c.ChangeIronChestPasskey, (0, Ek.h)({
            BR: jk,
            Cw: rk
          }))
        },
        openIronChest(kk) {
          var Rk;
          let {
            pos: jk,
            Cw: rk
          } = kk;
          null === (Rk = (0, Uk.i)()) || void 0 === Rk || Rk.send(Ek.c.OpenIronChest, (0, Ek.z)({
            BR: jk,
            Cw: rk
          }))
        }
      },
      ak = {
        enchantingOffer: Lk.e.queries.enchantingOffer
      }
  },
  43879: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      g: () => ck,
      k: () => Tk
    });
    var rk = jk(1593),
      Yk = jk(43858);
    const Qk = new TextDecoder,
      wk = new TextEncoder;

    function Tk(kk, Rk) {
      const jk = kk.queries.entityName(Rk);
      if (jk === Yk.Sc) return;
      const wk = kk.memoryData(kk.scratch(), 4 + jk, 4, "entity_name's answer");
      if (!wk) return;
      const Tk = wk.getUint32(0, !0),
        ck = Qk.decode(new Uint8Array(wk.buffer, wk.byteOffset + 4, jk));
      return (0, rk.d)(ck, !1, Tk === Yk.le ? null : Tk)
    }

    function ck(kk, Rk, jk) {
      const rk = wk.encode(jk);
      if (rk.length > Yk.Fb) return !1;
      const Qk = kk.memoryView(Uint8Array, kk.scratch(), rk.length, "has_effect's name");
      return !!Qk && (Qk.set(rk), 1 === kk.queries.hasEffect(Rk, rk.length))
    }

    function yk(kk, Rk, jk, rk) {
      const wk = kk.queries.blockData(Rk, jk, rk);
      if (wk === Yk.Sc) return;
      const Tk = kk.memoryView(Uint8Array, kk.scratch(), wk, "block_data's answer");
      return Tk ? JSON.parse(Qk.decode(Tk)) : void 0
    }
  },
  41673: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      g: () => Uk,
      j: () => wk,
      m: () => Yk,
      n: () => Tk,
      p: () => yk
    });
    class rk extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Yk(kk) {
      return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
    }
    const Qk = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function wk(kk) {
      var Rk;
      return kk instanceof WebAssembly.RuntimeError || kk instanceof rk || Yk(kk) && Qk.test(null !== (Rk = kk.stack) && void 0 !== Rk ? Rk : "")
    }

    function Tk(kk, Rk) {
      if (wk(kk)) throw kk;
      console.error(Rk, kk)
    }

    function ck(kk, Rk, jk, Yk, Qk) {
      if (Rk % Yk !== 0 || Rk + jk > kk.byteLength) throw new rk(`${Qk}: ${jk} bytes at ${Rk}, ${Yk}-aligned, outside ${kk.byteLength} bytes of memory`)
    }

    function yk(kk, Rk, jk, rk, Yk) {
      return 0 === jk ? null : (ck(Rk, jk, rk * kk.BYTES_PER_ELEMENT, kk.BYTES_PER_ELEMENT, Yk), new kk(Rk, jk, rk))
    }

    function Uk(kk, Rk, jk, rk, Yk) {
      return 0 === Rk ? null : (ck(kk, Rk, jk, rk, Yk), new DataView(kk, Rk, jk))
    }
  },
  41718: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      f: () => bk,
      i: () => Lk,
      j: () => Dk,
      k: () => Ck,
      m: () => Ek,
      o: () => Uk,
      p: () => Ak,
      s: () => Gk
    });
    class rk extends Error {
      constructor(kk) {
        super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
          cause: kk
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === kk || void 0 === kk ? void 0 : kk.request
      }
    }
    let Yk = null,
      Qk = null,
      wk = null;
    const Tk = [];
    let ck = null;

    function yk(kk, Rk) {
      try {
        kk(Rk)
      } catch (jk) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", jk)
      }
    }

    function Uk() {
      return ck
    }

    function Ak(kk) {
      null === ck ? Tk.push(kk) : yk(kk, ck)
    }

    function Ck(kk) {
      return Yk ??= Promise.all([jk.e(104), jk.e(139), jk.e(219), jk.e(110), jk.e(260), jk.e(296), jk.e(137), jk.e(315), jk.e(132), jk.e(351), jk.e(294), jk.e(352), jk.e(115), jk.e(116), jk.e(264), jk.e(61), jk.e(128), jk.e(363), jk.e(337), jk.e(354), jk.e(168), jk.e(314), jk.e(355), jk.e(84)]).then((() => jk(46384))).then((Rk => {
        Rk.loadAudio(kk), ck = Rk;
        for (const kk of Tk.splice(0)) yk(kk, Rk);
        return Rk
      })).catch((kk => {
        throw Yk = null, kk
      })), Yk
    }
    async function Ek(kk, Rk) {
      try {
        const jk = await Ck(kk);
        await jk.loadClientGame(Rk)
      } catch (jk) {
        throw new rk(jk)
      }
    }

    function Gk(kk, Rk) {
      Qk = {
        running: kk,
        shell: Rk
      }
    }

    function Lk() {
      return wk
    }
    async function Dk(kk) {
      const Rk = Qk;
      if ((null === Rk || void 0 === Rk ? void 0 : Rk.running) !== kk) throw new Error("the core's session has ended");
      const jk = await Ck(Rk.shell.audio).catch((kk => {
        throw new rk(kk)
      }));
      if (null !== wk) return wk;
      if (Qk !== Rk || kk.isStopped) throw new Error("the core stopped while the game code loaded");
      if (wk = jk.startGameHost(kk, Rk.shell), null === wk) throw new Error("the core's shared tables didn't read, so the game can't start");
      return wk
    }

    function bk() {
      null !== wk && (null !== ck ? ck.endGameHost(wk) : wk.closeGame()), wk = null, Qk = null
    }
  },
  43938: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      c: () => Tk
    });
    var rk = jk(472),
      Yk = jk(9751);
    const Qk = new Set(Yk.n),
      wk = new Map;

    function Tk(kk, Rk) {
      let jk = wk.get(Rk);
      void 0 === jk && (jk = new Map, wk.set(Rk, jk));
      let Yk = jk.get(kk);
      return void 0 === Yk && (Yk = `${kk}${(0,rk.w)(Rk)}`, jk.set(kk, Yk)), Yk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);