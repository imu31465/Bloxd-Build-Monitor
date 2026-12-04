export const id = 226;
export const ids = [226];
export const modules = {
  42941: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      e: () => as
    });
    const Ps = "The world isn't loaded, so no blocks can be seen.",
      as = "The world isn't loaded, so nothing in it can be seen."
  },
  42199: (ss, Ms, qs) => {
    function Ps(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  39747: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ps
    });
    const Ps = 3,
      as = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39752: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => as
    });
    let Ps = () => null;

    function as(ss) {
      Ps = ss
    }

    function Ys(ss, Ms) {
      return Ps(ss, Ms)
    }
  },
  44135: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Os,
      f: () => Gs,
      i: () => ts,
      k: () => is
    });
    var Ps = qs(28),
      as = qs(44144),
      Ys = qs(38999),
      bs = qs(44153),
      gs = qs(44132),
      vs = qs(44156),
      Fs = qs(44171);

    function zs(ss) {
      var Ms, qs;
      const Ps = (0, Ys.k)();
      return Ps ? null === (Ms = (0, as.d)(Ps.api, ss[0], ss[1], ss[2])) || void 0 === Ms || null === (qs = Ms.persisted) || void 0 === qs ? void 0 : qs.shared : void 0
    }

    function Xs(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    const ds = new Map;
    let os = null,
      Bs = 0;

    function Os() {
      return Bs
    }

    function is(ss) {
      const Ms = null !== os && os.key === Xs(ss.pos) ? os.type : null;
      if (null === Ms) return ss;
      let qs = null;
      if ("Iron" === Ms) {
        const {
          cachedPasskey: Ms,
          ...Ps
        } = Ds(ss.pos);
        qs = {
          Bb: null !== Ms && void 0 !== Ms ? Ms : [0, 0, 0, 0],
          ...Ps
        }
      }
      return {
        ...ss,
        type: Ms,
        ironChest: qs
      }
    }

    function Ds(ss) {
      const Ms = zs(ss),
        qs = null === Ms || void 0 === Ms ? void 0 : Ms.ownerDbId,
        Ps = function(ss) {
          var Ms;
          let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zs(ss);
          const Ps = Xs(ss),
            as = ds.get(Ps);
          return as ? as.lastOpened < (null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.passkeyLastUpdated) && void 0 !== Ms ? Ms : 0) ? (ds.delete(Ps), null) : [...as.Bb] : null
        }(ss, Ms);
      return void 0 === qs ? {
        cachedPasskey: Ps
      } : {
        ownerDbId: qs,
        cachedPasskey: Ps
      }
    }(0, Fs.j)(bs.e, (ss => {
      const Ms = (0, vs.f)(bs.e, ss);
      if (!(0, vs.d)(Ms) || Ms.LM) return;
      if (Bs++, !Ms.KM || null === Ms.kM) return void(os = null);
      const qs = Xs(Ms.kM);
      os = {
        key: qs,
        type: Ms.IM
      }, null !== Ms.xM && ds.set(qs, {
        Bb: [...Ms.xM],
        lastOpened: Date.now()
      })
    })), (0, Fs.e)((() => {
      ds.clear(), os = null, Bs++
    })), (0, Fs.h)((() => {
      null !== os && (os = null, Bs++, Ps.l.ez("chestToggleFromServer", !1, !0))
    }));
    const ts = {
        boardEditRequested: {
          watch: ss => (0, Ps.o)("EditBoard", (Ms => {
            let {
              pos: qs
            } = Ms;
            if (null === qs) return void ss(null);
            const Ps = (0, Ys.k)(),
              as = (0, Ys.r)();
            Ps && as && ss(as.readBoardToEdit(Ps.api, Ps.chunks, qs))
          }))
        },
        ironChestOpenRequested: {
          watch: ss => (0, Ps.o)("OpenIronChest", (Ms => {
            let {
              pos: qs
            } = Ms;
            ss(function(ss) {
              return {
                pos: ss,
                ...Ds(ss)
              }
            }(qs))
          }))
        }
      },
      Gs = {
        writeOnBoard(ss) {
          var Ms;
          let {
            pos: qs,
            text: Ps,
            Ag: as,
            textSize: bs
          } = ss;
          null === (Ms = (0, Ys.k)()) || void 0 === Ms || Ms.send(gs.b.UpdateBoard, (0, gs.Z)({
            Tg: qs,
            lg: Ps,
            Ag: as,
            fg: bs
          }))
        },
        writeBook(ss) {
          var Ms;
          let {
            pages: qs,
            title: Ps,
            published: as
          } = ss;
          null === (Ms = (0, Ys.k)()) || void 0 === Ms || Ms.send(gs.b.UpdateBook, (0, gs.bb)({
            sg: qs,
            Mg: Ps,
            qg: as
          }))
        },
        writeNameTag(ss) {
          var Ms;
          null === (Ms = (0, Ys.k)()) || void 0 === Ms || Ms.send(gs.b.UpdateNameTag, ss)
        },
        setCustomLobbyBlock(ss) {
          let {
            pos: Ms,
            blockName: qs
          } = ss;
          const Ps = (0, Ys.r)(),
            as = (0, Ys.k)();
          Ps && as && as.send(gs.b.SetCustomLobbyBlock, (0, gs.M)({
            Jz: Ps.blockIdOf(qs),
            Oz: Ms
          }))
        }
      }
  },
  44178: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs,
      c: () => bs,
      d: () => gs
    });
    var Ps = qs(44116),
      as = qs(6501),
      Ys = qs(38999);

    function bs() {
      var ss;
      const Ms = null === (ss = (0, Ys.k)()) || void 0 === ss ? void 0 : ss.api.localId;
      return void 0 === Ms || Ms === Ps.Oc ? null : String(Ms)
    }

    function gs(ss) {
      const Ms = (0, Ys.k)();
      if (null !== Ms) return ss(Ms);
      let qs = null;
      const Ps = (0, as.z)((() => {
        const Ms = (0, Ys.k)();
        null !== Ms && null === qs && (Ps(), qs = ss(Ms))
      }));
      return () => {
        var ss;
        Ps(), null === (ss = qs) || void 0 === ss || ss()
      }
    }

    function vs(ss, Ms, qs) {
      return {
        current: () => {
          const qs = (0, Ys.k)();
          return null === qs ? Ms : ss(qs)()
        },
        watch: Ms => gs((Ps => {
          const as = ss(Ps);
          let Ys = as();
          return Ms(Ys), qs((() => {
            const ss = as();
            ss !== Ys && (Ys = ss, Ms(ss))
          }))
        }))
      }
    }
  },
  44176: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(38999),
      as = qs(44178),
      Ys = qs(44185);

    function bs() {
      var ss, Ms;
      return null !== (ss = null === (Ms = (0, Ps.k)()) || void 0 === Ms ? void 0 : Ms.itemBridgeSources) && void 0 !== ss ? ss : Ys.c
    }

    function gs(ss) {
      return {
        current: () => bs().states[ss].current(),
        watch: Ms => (0, as.d)((qs => {
          const Ps = qs.itemBridgeSources.states[ss];
          return Ms(Ps.current()), Ps.watch(Ms)
        }))
      }
    }

    function vs(ss) {
      return {
        watch: Ms => (0, as.d)((qs => qs.itemBridgeSources.events[ss].watch(Ms)))
      }
    }
    const Fs = {
      states: {
        inventory: gs("inventory"),
        hotbar: gs("hotbar"),
        crafting: gs("crafting"),
        heldItemAim: gs("heldItemAim")
      },
      events: {
        hotbarSlotRequested: vs("hotbarSlotRequested"),
        hotbarScrolled: vs("hotbarScrolled"),
        numberKeyPressed: vs("numberKeyPressed"),
        inventoryDropRequested: vs("inventoryDropRequested"),
        chestToggled: vs("chestToggled"),
        chestRefreshed: vs("chestRefreshed"),
        inventorySynced: vs("inventorySynced"),
        enchantingTableOpened: vs("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ss => bs().commands.selectHotbarSlot(ss),
        removeInventoryItem: ss => bs().commands.removeInventoryItem(ss),
        swapInventorySlots: ss => bs().commands.swapInventorySlots(ss),
        moveInventoryItem: ss => bs().commands.moveInventoryItem(ss),
        quickMoveInventoryItem: ss => bs().commands.quickMoveInventoryItem(ss),
        closeChest: ss => bs().commands.closeChest(ss),
        focusCrafting: ss => bs().commands.focusCrafting(ss),
        craftRecipe: ss => bs().commands.craftRecipe(ss),
        salvageItem: ss => bs().commands.salvageItem(ss),
        enchantItem: ss => bs().commands.enchantItem(ss)
      },
      queries: {
        enchantingOffer: ss => bs().queries.enchantingOffer(ss)
      }
    }
  },
  44185: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs
    });
    var Ps = qs(42941),
      as = qs(39747);

    function Ys(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function bs() {}
    const gs = Object.freeze([0, 0, 0]),
      vs = {
        states: {
          health: Ys({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Ys({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Ys({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Ys({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Ys({}),
          creativeVisibility: Ys({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Ys(null),
          heldItemAim: Ys({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Ys(!1),
          gliderBoostFuel: Ys(0),
          flight: Ys({
            canFly: !1,
            flying: !1
          }),
          crafting: Ys({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Ys({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Ys({}),
          fullInventory: Ys(!1),
          crosshairTarget: Ys({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Ys(!0),
          freeCamera: Ys({
            allowed: !1,
            movesFly: !1
          }),
          replay: Ys(null),
          replayEdits: Ys(null),
          replayRecorder: Ys(as.c),
          replayVideoExporting: Ys(!1)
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
          selectHotbarSlot: bs,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: bs,
          setInventoryOpen: bs,
          changeIronChestPasskey: bs,
          dragReplayCamera: bs,
          applyTemporaryThirdPerson: bs,
          holdEmoteWheel: bs,
          recordFlyingMiddleText: bs,
          focusCrafting: bs,
          craftRecipe: () => ({
            kb: 0,
            zv: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: bs,
          setShopOpen: bs,
          buyShopItem: bs,
          saveBedwarsQuickBuy: bs,
          lobbyManage: bs,
          sendChatMessage: () => !1,
          ignorePlayer: bs,
          reportPlayer: bs,
          reportWorldCodeChat: bs,
          requestDiscordReportKey: bs,
          reportLobbyOrGame: bs,
          playEmote: bs,
          updateMyCosmetic: bs,
          writeOnBoard: bs,
          writeBook: bs,
          writeNameTag: bs,
          setCustomLobbyBlock: bs,
          openIronChest: bs,
          sendCodeCollab: bs,
          clickCodeBlock: bs,
          bindCustomButtonKeys: bs,
          pressCustomButton: bs,
          moveReplayFreecam: bs,
          holdReplayFreecamVertical: bs,
          respawn: bs,
          wakeUp: bs,
          requestLeaderboard: bs,
          completeTask: bs,
          setServerCookie: bs,
          achievementRequest: bs,
          answerUiRequest: bs,
          chooseRewardedAd: bs,
          setCameraZoom: bs,
          setFreeCameraMovesFly: bs,
          setBlockHighlight: bs,
          setCrosshairInteractPrompt: bs,
          setLookSensitivity: bs,
          replayAction: bs,
          setReplayPlaying: bs,
          seekReplay: bs,
          setReplayCameraMode: bs,
          syncReplayCameraMode: bs,
          setReplayCameraKeyframe: bs,
          moveReplayCameraKeyframe: bs,
          deleteReplayCameraKeyframes: bs,
          setReplayPlaybackMark: bs,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: bs,
          exportReplayVideo: bs,
          toggleRecording: bs,
          saveClip: bs,
          setRecorderPrefs: bs,
          setReplayViewerOpen: bs
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Ps.c,
          worldCodeAiGameState: () => Ps.e
        },
        lookups: {
          localPos: () => gs,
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
  44125: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => cs,
      f: () => Es,
      g: () => Ss,
      h: () => Ws,
      i: () => Us
    });
    var Ps = qs(42365),
      as = qs(422),
      Ys = qs(2402),
      bs = qs(2412),
      gs = qs(5124),
      vs = qs(39752),
      Fs = qs(1654),
      zs = qs(38999),
      Xs = qs(6537),
      ds = qs(3785),
      os = qs(44132),
      Bs = qs(44135),
      Os = qs(44176);
    let is = null;

    function Ds(ss) {
      const Ms = new Map,
        qs = qs => {
          if ("string" !== typeof qs) return;
          let Ps = Ms.get(qs);
          return void 0 === Ps && (Ps = ss(qs), void 0 !== Ps && Ms.set(qs, Ps)), Ps
        };
      return new Proxy({}, {
        get: (ss, Ms) => qs(Ms),
        has: (ss, Ms) => void 0 !== qs(Ms)
      })
    }

    function ts(ss) {
      const Ms = (0, gs.e)(ss);
      return void 0 !== Ms && (0, gs.g)(Ms) === ss
    }

    function Gs(ss) {
      var Ms;
      const qs = null === (Ms = (0, zs.k)()) || void 0 === Ms ? void 0 : Ms.tables;
      if (void 0 === qs || !ts(ss)) return;
      const Ps = {
          displayName: qs.getDisplayName(ss)
        },
        as = qs.getItemStat(ss, "description");
      void 0 !== as && null !== as && (Ps.description = as);
      const {
        rootName: Ys
      } = qs.getMetaInfo(ss);
      Ys !== ss && (Ps.rootName = Ys);
      const bs = qs.getItemStat(ss, "armourReduction");
      return void 0 !== bs && null !== bs && (Ps.armourReduction = bs), Ps
    }(0, zs.u)((ss => {
      is = ss
    }));
    const Zs = (0, bs.i)("DisplayName", "Description");

    function Us() {
      return Boolean(Ys.d.get("useInventory") && Ys.d.get("useFullInventory"))
    }
    let Qs = null;
    const Ws = {
        inventory: function() {
          const ss = Os.d.states.inventory;
          let Ms = null;
          const qs = ss => {
            var qs;
            return null === ss.chest ? ss : ((null === (qs = Ms) || void 0 === qs ? void 0 : qs.from) === ss && Ms.chestVersion === (0, Bs.c)() || (Ms = {
              from: ss,
              chestVersion: (0, Bs.c)(),
              view: {
                ...ss,
                chest: (0, Bs.k)(ss.chest)
              }
            }), Ms.view)
          };
          return {
            current: () => qs(ss.current()),
            watch: Ms => ss.watch((ss => {
              Ms(qs(ss))
            }))
          }
        }(),
        crafting: Os.d.states.crafting,
        stationItems: {
          current() {
            var ss;
            return (null === (ss = Qs) || void 0 === ss ? void 0 : ss.namesVersion) !== (0, gs.i)() && (Qs = {
              namesVersion: (0, gs.i)(),
              items: {
                enchantable: Ds((ss => {
                  const Ms = (0, gs.e)(ss);
                  return void 0 !== Ms && null !== is && is.enchantmentPerksOf(Ms).length > 0 || void 0
                })),
                salvageable: Ds((ss => !(!ts(ss) || null === (0, vs.b)(ss)) || void 0))
              }
            }), Qs.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ss = null;
          const Ms = () => {
            var Ms;
            return (null === (Ms = ss) || void 0 === Ms ? void 0 : Ms.namesVersion) !== (0, gs.i)() && (ss = {
              namesVersion: (0, gs.i)(),
              infos: Ds(Gs)
            }), ss.infos
          };
          return {
            current: Ms,
            watch: qs => (0, bs.t)((Ps => {
              Ps.some(Zs) && (ss = null, qs(Ms()))
            }))
          }
        }(),
        creativeVisibility: (0, bs.p)((function() {
          const ss = {};
          for (const as of null !== (Ms = null === (qs = is) || void 0 === qs ? void 0 : qs.creativeItemIds()) && void 0 !== Ms ? Ms : []) {
            var Ms, qs, bs, vs;
            const Fs = (0, gs.g)(as);
            if (void 0 === Fs) continue;
            const zs = null !== (bs = Ys.d.get((0, Ps.d)(Fs, "showInCreativeInven"))) && void 0 !== bs ? bs : null === (vs = is) || void 0 === vs ? void 0 : vs.showInCreativeInvenOf(as);
            "boolean" === typeof zs && (ss[Fs] = zs)
          }
          return {
            publicLobby: (0, as.I)((0, Fs.e)().lobbyName),
            shownInGame: ss
          }
        }), ["connectedGameChanged"], (0, bs.i)("ShowInCreativeInven")),
        fullInventory: (0, bs.p)(Us, [], (0, bs.l)("useInventory", "useFullInventory"))
      },
      Es = {
        inventoryDropRequested: Os.d.events.inventoryDropRequested,
        chestToggled: Os.d.events.chestToggled,
        chestRefreshed: Os.d.events.chestRefreshed,
        inventorySynced: Os.d.events.inventorySynced,
        enchantingTableOpened: Os.d.events.enchantingTableOpened
      },
      cs = {
        removeInventoryItem: Os.d.commands.removeInventoryItem,
        swapInventorySlots: Os.d.commands.swapInventorySlots,
        moveInventoryItem: Os.d.commands.moveInventoryItem,
        quickMoveInventoryItem: Os.d.commands.quickMoveInventoryItem,
        closeChest: Os.d.commands.closeChest,
        setInventoryOpen(ss) {
          (0, Xs.e)(ds.t.InventoryOpen, ss ? ds.t.InventoryOpen : 0)
        },
        focusCrafting: Os.d.commands.focusCrafting,
        craftRecipe: Os.d.commands.craftRecipe,
        salvageItem: Os.d.commands.salvageItem,
        enchantItem: Os.d.commands.enchantItem,
        changeIronChestPasskey(ss) {
          var Ms;
          let {
            pos: qs,
            Bb: Ps
          } = ss;
          null === (Ms = (0, zs.k)()) || void 0 === Ms || Ms.send(os.b.ChangeIronChestPasskey, (0, os.k)({
            kM: qs,
            Bb: Ps
          }))
        },
        openIronChest(ss) {
          var Ms;
          let {
            pos: qs,
            Bb: Ps
          } = ss;
          null === (Ms = (0, zs.k)()) || void 0 === Ms || Ms.send(os.b.OpenIronChest, (0, os.D)({
            kM: qs,
            Bb: Ps
          }))
        }
      },
      Ss = {
        enchantingOffer: Os.d.queries.enchantingOffer
      }
  },
  44144: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs,
      e: () => vs,
      f: () => gs
    });
    var Ps = qs(1528),
      as = qs(44116);
    const Ys = new TextDecoder,
      bs = new TextEncoder;

    function gs(ss, Ms) {
      const qs = ss.queries.entityName(Ms);
      if (qs === as.vc) return;
      const bs = ss.memoryData(ss.scratch(), 4 + qs, 4, "entity_name's answer");
      if (!bs) return;
      const gs = bs.getUint32(0, !0),
        vs = Ys.decode(new Uint8Array(bs.buffer, bs.byteOffset + 4, qs));
      return (0, Ps.e)(vs, !1, gs === as.Kd ? null : gs)
    }

    function vs(ss, Ms, qs) {
      const Ps = bs.encode(qs);
      if (Ps.length > as.zb) return !1;
      const Ys = ss.memoryView(Uint8Array, ss.scratch(), Ps.length, "has_effect's name");
      return !!Ys && (Ys.set(Ps), 1 === ss.queries.hasEffect(Ms, Ps.length))
    }

    function Fs(ss, Ms, qs, Ps) {
      const bs = ss.queries.blockData(Ms, qs, Ps);
      if (bs === as.vc) return;
      const gs = ss.memoryView(Uint8Array, ss.scratch(), bs, "block_data's answer");
      return gs ? JSON.parse(Ys.decode(gs)) : void 0
    }
  },
  38966: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => zs,
      g: () => bs,
      h: () => as,
      i: () => gs,
      m: () => Fs
    });
    class Ps extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function as(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const Ys = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function bs(ss) {
      var Ms;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof Ps || as(ss) && Ys.test(null !== (Ms = ss.stack) && void 0 !== Ms ? Ms : "")
    }

    function gs(ss, Ms) {
      if (bs(ss)) throw ss;
      console.error(Ms, ss)
    }

    function vs(ss, Ms, qs, as, Ys) {
      if (Ms % as !== 0 || Ms + qs > ss.byteLength) throw new Ps(`${Ys}: ${qs} bytes at ${Ms}, ${as}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function Fs(ss, Ms, qs, Ps, as) {
      return 0 === qs ? null : (vs(Ms, qs, Ps * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, as), new ss(Ms, qs, Ps))
    }

    function zs(ss, Ms, qs, Ps, as) {
      return 0 === Ms ? null : (vs(ss, Ms, qs, Ps, as), new DataView(ss, Ms, qs))
    }
  },
  38999: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      g: () => Ds,
      k: () => Os,
      n: () => is,
      o: () => ds,
      q: () => os,
      r: () => zs,
      u: () => Xs,
      w: () => Bs
    });
    class Ps extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let as = null,
      Ys = null,
      bs = null;
    const gs = [];
    let vs = null;

    function Fs(ss, Ms) {
      try {
        ss(Ms)
      } catch (qs) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", qs)
      }
    }

    function zs() {
      return vs
    }

    function Xs(ss) {
      gs.push(ss), null !== vs && Fs(ss, vs)
    }

    function ds(ss) {
      return as ??= Promise.all([qs.e(92), qs.e(123), qs.e(95), qs.e(176), qs.e(99), qs.e(242), qs.e(280), qs.e(122), qs.e(266), qs.e(140), qs.e(269), qs.e(102), qs.e(333), qs.e(241), qs.e(334), qs.e(101), qs.e(55), qs.e(191), qs.e(229), qs.e(114), qs.e(141), qs.e(306), qs.e(76)]).then((() => qs(45343))).then((Ms => {
        Ms.loadAudio(ss), vs = Ms;
        for (const ss of gs) Fs(ss, Ms);
        return Ms
      })).catch((ss => {
        throw as = null, ss
      })), as
    }
    async function os(ss, Ms) {
      try {
        const qs = await ds(ss);
        await qs.loadClientGame(Ms)
      } catch (qs) {
        throw new Ps(qs)
      }
    }

    function Bs(ss, Ms) {
      Ys = {
        running: ss,
        shell: Ms
      }
    }

    function Os() {
      return bs
    }
    async function is(ss) {
      const Ms = Ys;
      if ((null === Ms || void 0 === Ms ? void 0 : Ms.running) !== ss) throw new Error("the core's session has ended");
      const qs = await ds(Ms.shell.audio).catch((ss => {
        throw new Ps(ss)
      }));
      if (null !== bs) return bs;
      if (Ys !== Ms || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (bs = qs.startGameHost(ss, Ms.shell), null === bs) throw new Error("the core's shared tables didn't read, so the game can't start");
      return bs
    }

    function Ds() {
      null !== bs && (null !== vs ? vs.endGameHost(bs) : bs.closeGame()), bs = null, Ys = null
    }
  },
  44132: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => cs,
      C: () => Ws,
      D: () => Ks,
      H: () => Zs,
      I: () => Us,
      M: () => is,
      Q: () => Ss,
      S: () => Is,
      T: () => Bs,
      X: () => Ts,
      Z: () => ts,
      b: () => as,
      bb: () => Ds,
      cb: () => Gs,
      e: () => xs,
      g: () => ks,
      gb: () => Qs,
      k: () => ns,
      n: () => os,
      r: () => Os,
      s: () => Hs,
      u: () => Es,
      x: () => Ls,
      z: () => ps
    });
    var Ps = qs(3342);
    const as = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Ys(ss, Ms) {
      return !ArrayBuffer.isView(ss) || ss instanceof DataView ? Array.isArray(ss) ? ss.map((ss => Ms(ss))) : ss : Array.from(ss, (ss => Ms(ss)))
    }

    function bs(ss) {
      if ("string" !== typeof ss) return ss;
      for (let Ms = 0; Ms < ss.length; Ms++) {
        const qs = ss.charCodeAt(Ms);
        if (qs >= 55296 && qs <= 57343) return vs.decode(gs.encode(ss))
      }
      return ss
    }
    const gs = new TextEncoder,
      vs = new TextDecoder;

    function Fs(ss) {
      return ss
    }
    let zs;

    function Xs(ss) {
      return null === ss || "object" !== typeof ss ? ss : [bs(ss.policy), bs(ss.Yv)]
    }

    function ds(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Ys(ss.kM, Fs), Ys(ss.Bb, Fs)]
    }

    function os(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [bs(Ms.pz), bs(Ms.Kz)];
      var Ms
    }

    function Bs(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [Ms.id, Ms.ug];
      var Ms
    }

    function Os(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [Ms.YY, bs(Ms.bY), Ms.gY, bs(Ms.zY), Ms.BY, Ms.OY, Ms.dz, bs(Ms.oz), bs(Ms.Bz)];
      var Ms
    }

    function is(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [Ys(Ms.Oz, Fs), Ms.Jz];
      var Ms
    }

    function Ds(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [Ys(Ms.sg, (ss => bs(ss))), bs(Ms.Mg), Ms.qg];
      var Ms
    }

    function ts(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [Ys(Ms.Tg, Fs), bs(Ms.lg), bs(Ms.Ag), Ms.fg];
      var Ms
    }

    function Gs(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [bs(Ms.Cq), bs(Ms.eq)];
      var Ms
    }

    function Zs(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [bs(Ms.ig)];
      var Ms
    }

    function Us(ss) {
      return bs(ss)
    }

    function Qs(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [bs(Ms.Rz), bs(Ms.yz), bs(Ms.policy), bs(Ms.Yv), Ys(Ms.Cz, (ss => bs(ss)))];
      var Ms
    }

    function Ws(ss) {
      return Xs(ss)
    }

    function Es(ss) {
      return Xs(ss)
    }

    function cs(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [bs(Ms.Ng)];
      var Ms
    }

    function Ss(ss) {
      return ss
    }

    function ps(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [bs(Ms.Tz), bs(Ms.lz)];
      var Ms
    }

    function Hs(ss) {
      return bs(ss)
    }

    function Ks(ss) {
      return ds(ss)
    }

    function ns(ss) {
      return ds(ss)
    }

    function Is(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [bs(Ms.Vg)];
      var Ms
    }

    function ks(ss) {
      return (zs ??= (0, Ps.e)().map((ss => ss.name)), zs).map((Ms => {
        return "string" === typeof(qs = ss[Ms]) ? bs(qs) : Ys(qs, Fs);
        var qs
      }))
    }

    function xs(ss) {
      return bs(ss)
    }

    function Ls(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [bs(Ms.Xv), bs(Ms.dv)];
      var Ms
    }

    function Ts(ss) {
      return null === (Ms = ss) || "object" !== typeof Ms ? Ms : [Ms.mg, Ms.sv, Ms.Mv];
      var Ms
    }
  },
  11390: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      g: () => Ys
    });
    var Ps = qs(11331);
    const as = "Air",
      Ys = Object.freeze(new Ps.d(as, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  42365: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      d: () => gs
    });
    var Ps = qs(450),
      as = qs(5807);
    const Ys = new Set(as.j),
      bs = new Map;

    function gs(ss, Ms) {
      let qs = bs.get(Ms);
      void 0 === qs && (qs = new Map, bs.set(Ms, qs));
      let as = qs.get(ss);
      return void 0 === as && (as = `${ss}${(0,Ps.x)(Ms)}`, qs.set(ss, as)), as
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);