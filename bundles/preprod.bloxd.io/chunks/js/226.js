export const id = 226;
export const ids = [226];
export const modules = {
  43162: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => Bs
    });
    const fs = "The world isn't loaded, so no blocks can be seen.",
      Bs = "The world isn't loaded, so nothing in it can be seen."
  },
  42425: (ss, ds, xs) => {
    function fs(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  39952: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      g: () => fs
    });
    const fs = 3,
      Bs = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39958: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      f: () => Bs
    });
    let fs = () => null;

    function Bs(ss) {
      fs = ss
    }

    function Gs(ss, ds) {
      return fs(ss, ds)
    }
  },
  44357: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Vs,
      d: () => ps,
      e: () => Os,
      g: () => Fs
    });
    var fs = xs(19),
      Bs = xs(44361),
      Gs = xs(39226),
      Ys = xs(44367),
      Xs = xs(44353),
      rs = xs(44376),
      Es = xs(44394);

    function qs(ss) {
      var ds, xs;
      const fs = (0, Gs.g)();
      return fs ? null === (ds = (0, Bs.d)(fs.api, ss[0], ss[1], ss[2])) || void 0 === ds || null === (xs = ds.persisted) || void 0 === xs ? void 0 : xs.shared : void 0
    }

    function Ns(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    const Ks = new Map;
    let ws = null,
      Ls = 0;

    function Vs() {
      return Ls
    }

    function Fs(ss) {
      const ds = null !== ws && ws.key === Ns(ss.pos) ? ws.type : null;
      if (null === ds) return ss;
      let xs = null;
      if ("Iron" === ds) {
        const {
          cachedPasskey: ds,
          ...fs
        } = is(ss.pos);
        xs = {
          YX: null !== ds && void 0 !== ds ? ds : [0, 0, 0, 0],
          ...fs
        }
      }
      return {
        ...ss,
        type: ds,
        ironChest: xs
      }
    }

    function is(ss) {
      const ds = qs(ss),
        xs = null === ds || void 0 === ds ? void 0 : ds.ownerDbId,
        fs = function(ss) {
          var ds;
          let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qs(ss);
          const fs = Ns(ss),
            Bs = Ks.get(fs);
          return Bs ? Bs.lastOpened < (null !== (ds = null === xs || void 0 === xs ? void 0 : xs.passkeyLastUpdated) && void 0 !== ds ? ds : 0) ? (Ks.delete(fs), null) : [...Bs.YX] : null
        }(ss, ds);
      return void 0 === xs ? {
        cachedPasskey: fs
      } : {
        ownerDbId: xs,
        cachedPasskey: fs
      }
    }(0, Es.m)(Ys.b, (ss => {
      const ds = (0, rs.f)(Ys.b, ss);
      if (!(0, rs.d)(ds) || ds.Rf) return;
      if (Ls++, !ds.Of || null === ds.gf) return void(ws = null);
      const xs = Ns(ds.gf);
      ws = {
        key: xs,
        type: ds.uf
      }, null !== ds.ef && Ks.set(xs, {
        YX: [...ds.ef],
        lastOpened: Date.now()
      })
    })), (0, Es.g)((() => {
      Ks.clear(), ws = null, Ls++
    })), (0, Es.k)((() => {
      null !== ws && (ws = null, Ls++, fs.k.EE("chestToggleFromServer", !1, !0))
    }));
    const Os = {
        boardEditRequested: {
          watch: ss => (0, fs.m)("EditBoard", (ds => {
            let {
              pos: xs
            } = ds;
            if (null === xs) return void ss(null);
            const fs = (0, Gs.g)(),
              Bs = (0, Gs.r)();
            fs && Bs && ss(Bs.readBoardToEdit(fs.api, fs.chunks, xs))
          }))
        },
        ironChestOpenRequested: {
          watch: ss => (0, fs.m)("OpenIronChest", (ds => {
            let {
              pos: xs
            } = ds;
            ss(function(ss) {
              return {
                pos: ss,
                ...is(ss)
              }
            }(xs))
          }))
        }
      },
      ps = {
        writeOnBoard(ss) {
          var ds;
          let {
            pos: xs,
            text: fs,
            RX: Bs,
            textSize: Ys
          } = ss;
          null === (ds = (0, Gs.g)()) || void 0 === ds || ds.send(Xs.d.UpdateBoard, (0, Xs.bb)({
            gX: xs,
            eX: fs,
            RX: Bs,
            SX: Ys
          }))
        },
        writeBook(ss) {
          var ds;
          let {
            pages: xs,
            title: fs,
            published: Bs
          } = ss;
          null === (ds = (0, Gs.g)()) || void 0 === ds || ds.send(Xs.d.UpdateBook, (0, Xs.db)({
            bB: xs,
            WB: fs,
            cB: Bs
          }))
        },
        writeNameTag(ss) {
          var ds;
          null === (ds = (0, Gs.g)()) || void 0 === ds || ds.send(Xs.d.UpdateNameTag, ss)
        },
        setCustomLobbyBlock(ss) {
          let {
            pos: ds,
            blockName: xs
          } = ss;
          const fs = (0, Gs.r)(),
            Bs = (0, Gs.g)();
          fs && Bs && Bs.send(Xs.d.SetCustomLobbyBlock, (0, Xs.M)({
            Yr: fs.blockIdOf(xs),
            Gr: ds
          }))
        }
      }
  },
  44406: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      e: () => Ys,
      i: () => Xs
    });
    var fs = xs(44340),
      Bs = xs(6592),
      Gs = xs(39226);

    function Ys() {
      var ss;
      const ds = null === (ss = (0, Gs.g)()) || void 0 === ss ? void 0 : ss.api.localId;
      return void 0 === ds || ds === fs.Wc ? null : String(ds)
    }

    function Xs(ss) {
      const ds = (0, Gs.g)();
      if (null !== ds) return ss(ds);
      let xs = null;
      const fs = (0, Bs.t)((() => {
        const ds = (0, Gs.g)();
        null !== ds && null === xs && (fs(), xs = ss(ds))
      }));
      return () => {
        var ss;
        fs(), null === (ss = xs) || void 0 === ss || ss()
      }
    }

    function rs(ss, ds, xs) {
      return {
        current: () => {
          const xs = (0, Gs.g)();
          return null === xs ? ds : ss(xs)()
        },
        watch: ds => Xs((fs => {
          const Bs = ss(fs);
          let Gs = Bs();
          return ds(Gs), xs((() => {
            const ss = Bs();
            ss !== Gs && (Gs = ss, ds(ss))
          }))
        }))
      }
    }
  },
  44397: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(39226),
      Bs = xs(44406),
      Gs = xs(44413);

    function Ys() {
      var ss, ds;
      return null !== (ss = null === (ds = (0, fs.g)()) || void 0 === ds ? void 0 : ds.itemBridgeSources) && void 0 !== ss ? ss : Gs.e
    }

    function Xs(ss) {
      return {
        current: () => Ys().states[ss].current(),
        watch: ds => (0, Bs.i)((xs => {
          const fs = xs.itemBridgeSources.states[ss];
          return ds(fs.current()), fs.watch(ds)
        }))
      }
    }

    function rs(ss) {
      return {
        watch: ds => (0, Bs.i)((xs => xs.itemBridgeSources.events[ss].watch(ds)))
      }
    }
    const Es = {
      states: {
        inventory: Xs("inventory"),
        hotbar: Xs("hotbar"),
        crafting: Xs("crafting"),
        heldItemAim: Xs("heldItemAim")
      },
      events: {
        hotbarSlotRequested: rs("hotbarSlotRequested"),
        hotbarScrolled: rs("hotbarScrolled"),
        numberKeyPressed: rs("numberKeyPressed"),
        inventoryDropRequested: rs("inventoryDropRequested"),
        chestToggled: rs("chestToggled"),
        chestRefreshed: rs("chestRefreshed"),
        inventorySynced: rs("inventorySynced"),
        enchantingTableOpened: rs("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ss => Ys().commands.selectHotbarSlot(ss),
        removeInventoryItem: ss => Ys().commands.removeInventoryItem(ss),
        swapInventorySlots: ss => Ys().commands.swapInventorySlots(ss),
        moveInventoryItem: ss => Ys().commands.moveInventoryItem(ss),
        quickMoveInventoryItem: ss => Ys().commands.quickMoveInventoryItem(ss),
        closeChest: ss => Ys().commands.closeChest(ss),
        focusCrafting: ss => Ys().commands.focusCrafting(ss),
        craftRecipe: ss => Ys().commands.craftRecipe(ss),
        salvageItem: ss => Ys().commands.salvageItem(ss),
        enchantItem: ss => Ys().commands.enchantItem(ss)
      },
      queries: {
        enchantingOffer: ss => Ys().queries.enchantingOffer(ss)
      }
    }
  },
  44413: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs
    });
    var fs = xs(43162),
      Bs = xs(39952);

    function Gs(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function Ys() {}
    const Xs = Object.freeze([0, 0, 0]),
      rs = {
        states: {
          health: Gs({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Gs({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Gs({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Gs({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Gs({}),
          creativeVisibility: Gs({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Gs(null),
          heldItemAim: Gs({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Gs(!1),
          gliderBoostFuel: Gs(0),
          flight: Gs({
            canFly: !1,
            flying: !1
          }),
          crafting: Gs({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Gs({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Gs({}),
          fullInventory: Gs(!1),
          crosshairTarget: Gs({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Gs(!0),
          freeCamera: Gs({
            allowed: !1,
            movesFly: !1
          }),
          replay: Gs(null),
          replayEdits: Gs(null),
          replayRecorder: Gs(Bs.d),
          replayVideoExporting: Gs(!1)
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
          selectHotbarSlot: Ys,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ys,
          setInventoryOpen: Ys,
          changeIronChestPasskey: Ys,
          dragReplayCamera: Ys,
          applyTemporaryThirdPerson: Ys,
          holdEmoteWheel: Ys,
          recordFlyingMiddleText: Ys,
          focusCrafting: Ys,
          craftRecipe: () => ({
            cr: 0,
            Sr: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ys,
          setShopOpen: Ys,
          buyShopItem: Ys,
          saveBedwarsQuickBuy: Ys,
          lobbyManage: Ys,
          sendChatMessage: () => !1,
          ignorePlayer: Ys,
          reportPlayer: Ys,
          reportWorldCodeChat: Ys,
          requestDiscordReportKey: Ys,
          reportLobbyOrGame: Ys,
          playEmote: Ys,
          updateMyCosmetic: Ys,
          writeOnBoard: Ys,
          writeBook: Ys,
          writeNameTag: Ys,
          setCustomLobbyBlock: Ys,
          openIronChest: Ys,
          sendCodeCollab: Ys,
          clickCodeBlock: Ys,
          bindCustomButtonKeys: Ys,
          pressCustomButton: Ys,
          moveReplayFreecam: Ys,
          holdReplayFreecamVertical: Ys,
          respawn: Ys,
          wakeUp: Ys,
          requestLeaderboard: Ys,
          completeTask: Ys,
          setServerCookie: Ys,
          achievementRequest: Ys,
          answerUiRequest: Ys,
          chooseRewardedAd: Ys,
          setCameraZoom: Ys,
          setFreeCameraMovesFly: Ys,
          setBlockHighlight: Ys,
          setCrosshairInteractPrompt: Ys,
          setLookSensitivity: Ys,
          replayAction: Ys,
          setReplayPlaying: Ys,
          seekReplay: Ys,
          setReplayCameraMode: Ys,
          syncReplayCameraMode: Ys,
          setReplayCameraKeyframe: Ys,
          moveReplayCameraKeyframe: Ys,
          deleteReplayCameraKeyframes: Ys,
          setReplayPlaybackMark: Ys,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ys,
          exportReplayVideo: Ys,
          toggleRecording: Ys,
          saveClip: Ys,
          setRecorderPrefs: Ys,
          setReplayViewerOpen: Ys
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => fs.b,
          worldCodeAiGameState: () => fs.e
        },
        lookups: {
          localPos: () => Xs,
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
  44345: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => bs,
      g: () => Ss,
      h: () => Ws,
      i: () => Rs,
      l: () => gs
    });
    var fs = xs(42579),
      Bs = xs(439),
      Gs = xs(2396),
      Ys = xs(2407),
      Xs = xs(5161),
      rs = xs(39958),
      Es = xs(1621),
      qs = xs(39226),
      Ns = xs(6629),
      Ks = xs(3820),
      ws = xs(44353),
      Ls = xs(44357),
      Vs = xs(44397);
    let Fs = null;

    function is(ss) {
      const ds = new Map,
        xs = xs => {
          if ("string" !== typeof xs) return;
          let fs = ds.get(xs);
          return void 0 === fs && (fs = ss(xs), void 0 !== fs && ds.set(xs, fs)), fs
        };
      return new Proxy({}, {
        get: (ss, ds) => xs(ds),
        has: (ss, ds) => void 0 !== xs(ds)
      })
    }

    function Os(ss) {
      const ds = (0, Xs.b)(ss);
      return void 0 !== ds && (0, Xs.e)(ds) === ss
    }

    function ps(ss) {
      var ds;
      const xs = null === (ds = (0, qs.g)()) || void 0 === ds ? void 0 : ds.tables;
      if (void 0 === xs || !Os(ss)) return;
      const fs = {
          displayName: xs.getDisplayName(ss)
        },
        Bs = xs.getItemStat(ss, "description");
      void 0 !== Bs && null !== Bs && (fs.description = Bs);
      const {
        rootName: Gs
      } = xs.getMetaInfo(ss);
      Gs !== ss && (fs.rootName = Gs);
      const Ys = xs.getItemStat(ss, "armourReduction");
      return void 0 !== Ys && null !== Ys && (fs.armourReduction = Ys), fs
    }(0, qs.t)((ss => {
      Fs = ss
    }));
    const us = (0, Ys.j)("DisplayName", "Description");

    function gs() {
      return Boolean(Gs.c.get("useInventory") && Gs.c.get("useFullInventory"))
    }
    let es = null;
    const Rs = {
        inventory: function() {
          const ss = Vs.b.states.inventory;
          let ds = null;
          const xs = ss => {
            var xs;
            return null === ss.chest ? ss : ((null === (xs = ds) || void 0 === xs ? void 0 : xs.from) === ss && ds.chestVersion === (0, Ls.c)() || (ds = {
              from: ss,
              chestVersion: (0, Ls.c)(),
              view: {
                ...ss,
                chest: (0, Ls.g)(ss.chest)
              }
            }), ds.view)
          };
          return {
            current: () => xs(ss.current()),
            watch: ds => ss.watch((ss => {
              ds(xs(ss))
            }))
          }
        }(),
        crafting: Vs.b.states.crafting,
        stationItems: {
          current() {
            var ss;
            return (null === (ss = es) || void 0 === ss ? void 0 : ss.namesVersion) !== (0, Xs.i)() && (es = {
              namesVersion: (0, Xs.i)(),
              items: {
                enchantable: is((ss => {
                  const ds = (0, Xs.b)(ss);
                  return void 0 !== ds && null !== Fs && Fs.enchantmentPerksOf(ds).length > 0 || void 0
                })),
                salvageable: is((ss => !(!Os(ss) || null === (0, rs.b)(ss)) || void 0))
              }
            }), es.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ss = null;
          const ds = () => {
            var ds;
            return (null === (ds = ss) || void 0 === ds ? void 0 : ds.namesVersion) !== (0, Xs.i)() && (ss = {
              namesVersion: (0, Xs.i)(),
              infos: is(ps)
            }), ss.infos
          };
          return {
            current: ds,
            watch: xs => (0, Ys.x)((fs => {
              fs.some(us) && (ss = null, xs(ds()))
            }))
          }
        }(),
        creativeVisibility: (0, Ys.r)((function() {
          const ss = {};
          for (const Bs of null !== (ds = null === (xs = Fs) || void 0 === xs ? void 0 : xs.creativeItemIds()) && void 0 !== ds ? ds : []) {
            var ds, xs, Ys, rs;
            const Es = (0, Xs.e)(Bs);
            if (void 0 === Es) continue;
            const qs = null !== (Ys = Gs.c.get((0, fs.g)(Es, "showInCreativeInven"))) && void 0 !== Ys ? Ys : null === (rs = Fs) || void 0 === rs ? void 0 : rs.showInCreativeInvenOf(Bs);
            "boolean" === typeof qs && (ss[Es] = qs)
          }
          return {
            publicLobby: (0, Bs.G)((0, Es.d)().lobbyName),
            shownInGame: ss
          }
        }), ["connectedGameChanged"], (0, Ys.j)("ShowInCreativeInven")),
        fullInventory: (0, Ys.r)(gs, [], (0, Ys.n)("useInventory", "useFullInventory"))
      },
      Ss = {
        inventoryDropRequested: Vs.b.events.inventoryDropRequested,
        chestToggled: Vs.b.events.chestToggled,
        chestRefreshed: Vs.b.events.chestRefreshed,
        inventorySynced: Vs.b.events.inventorySynced,
        enchantingTableOpened: Vs.b.events.enchantingTableOpened
      },
      bs = {
        removeInventoryItem: Vs.b.commands.removeInventoryItem,
        swapInventorySlots: Vs.b.commands.swapInventorySlots,
        moveInventoryItem: Vs.b.commands.moveInventoryItem,
        quickMoveInventoryItem: Vs.b.commands.quickMoveInventoryItem,
        closeChest: Vs.b.commands.closeChest,
        setInventoryOpen(ss) {
          (0, Ns.j)(Ks.u.InventoryOpen, ss ? Ks.u.InventoryOpen : 0)
        },
        focusCrafting: Vs.b.commands.focusCrafting,
        craftRecipe: Vs.b.commands.craftRecipe,
        salvageItem: Vs.b.commands.salvageItem,
        enchantItem: Vs.b.commands.enchantItem,
        changeIronChestPasskey(ss) {
          var ds;
          let {
            pos: xs,
            YX: fs
          } = ss;
          null === (ds = (0, qs.g)()) || void 0 === ds || ds.send(ws.d.ChangeIronChestPasskey, (0, ws.j)({
            gf: xs,
            YX: fs
          }))
        },
        openIronChest(ss) {
          var ds;
          let {
            pos: xs,
            YX: fs
          } = ss;
          null === (ds = (0, qs.g)()) || void 0 === ds || ds.send(ws.d.OpenIronChest, (0, ws.G)({
            gf: xs,
            YX: fs
          }))
        }
      },
      Ws = {
        enchantingOffer: Vs.b.queries.enchantingOffer
      }
  },
  44361: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      f: () => rs,
      g: () => Xs
    });
    var fs = xs(1495),
      Bs = xs(44340);
    const Gs = new TextDecoder,
      Ys = new TextEncoder;

    function Xs(ss, ds) {
      const xs = ss.queries.entityName(ds);
      if (xs === Bs.Ec) return;
      const Ys = ss.memoryData(ss.scratch(), 4 + xs, 4, "entity_name's answer");
      if (!Ys) return;
      const Xs = Ys.getUint32(0, !0),
        rs = Gs.decode(new Uint8Array(Ys.buffer, Ys.byteOffset + 4, xs));
      return (0, fs.c)(rs, !1, Xs === Bs.Od ? null : Xs)
    }

    function rs(ss, ds, xs) {
      const fs = Ys.encode(xs);
      if (fs.length > Bs.Ab) return !1;
      const Gs = ss.memoryView(Uint8Array, ss.scratch(), fs.length, "has_effect's name");
      return !!Gs && (Gs.set(fs), 1 === ss.queries.hasEffect(ds, fs.length))
    }

    function Es(ss, ds, xs, fs) {
      const Ys = ss.queries.blockData(ds, xs, fs);
      if (Ys === Bs.Ec) return;
      const Xs = ss.memoryView(Uint8Array, ss.scratch(), Ys, "block_data's answer");
      return Xs ? JSON.parse(Gs.decode(Xs)) : void 0
    }
  },
  39200: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      f: () => qs,
      h: () => Ys,
      l: () => Bs,
      m: () => Xs,
      n: () => Es
    });
    class fs extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Bs(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const Gs = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ys(ss) {
      var ds;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof fs || Bs(ss) && Gs.test(null !== (ds = ss.stack) && void 0 !== ds ? ds : "")
    }

    function Xs(ss, ds) {
      if (Ys(ss)) throw ss;
      console.error(ds, ss)
    }

    function rs(ss, ds, xs, Bs, Gs) {
      if (ds % Bs !== 0 || ds + xs > ss.byteLength) throw new fs(`${Gs}: ${xs} bytes at ${ds}, ${Bs}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function Es(ss, ds, xs, fs, Bs) {
      return 0 === xs ? null : (rs(ds, xs, fs * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, Bs), new ss(ds, xs, fs))
    }

    function qs(ss, ds, xs, fs, Bs) {
      return 0 === ds ? null : (rs(ss, ds, xs, fs, Bs), new DataView(ss, ds, xs))
    }
  },
  39226: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs,
      e: () => is,
      g: () => Vs,
      j: () => Fs,
      n: () => Ks,
      q: () => ws,
      r: () => qs,
      t: () => Ns,
      u: () => Ls
    });
    class fs extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let Bs = null,
      Gs = null,
      Ys = null;
    const Xs = [];
    let rs = null;

    function Es(ss, ds) {
      try {
        ss(ds)
      } catch (xs) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", xs)
      }
    }

    function qs() {
      return rs
    }

    function Ns(ss) {
      Xs.push(ss), null !== rs && Es(ss, rs)
    }

    function Ks(ss) {
      return Bs ??= Promise.all([xs.e(92), xs.e(123), xs.e(95), xs.e(176), xs.e(99), xs.e(242), xs.e(281), xs.e(122), xs.e(266), xs.e(140), xs.e(269), xs.e(102), xs.e(334), xs.e(241), xs.e(335), xs.e(101), xs.e(55), xs.e(191), xs.e(229), xs.e(114), xs.e(141), xs.e(307), xs.e(76)]).then((() => xs(45591))).then((ds => {
        ds.loadAudio(ss), rs = ds;
        for (const ss of Xs) Es(ss, ds);
        return ds
      })).catch((ss => {
        throw Bs = null, ss
      })), Bs
    }
    async function ws(ss, ds) {
      try {
        const xs = await Ks(ss);
        await xs.loadClientGame(ds)
      } catch (xs) {
        throw new fs(xs)
      }
    }

    function Ls(ss, ds) {
      Gs = {
        running: ss,
        shell: ds
      }
    }

    function Vs() {
      return Ys
    }
    async function Fs(ss) {
      const ds = Gs;
      if ((null === ds || void 0 === ds ? void 0 : ds.running) !== ss) throw new Error("the core's session has ended");
      const xs = await Ks(ds.shell.audio).catch((ss => {
        throw new fs(ss)
      }));
      if (null !== Ys) return Ys;
      if (Gs !== ds || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ys = xs.startGameHost(ss, ds.shell), null === Ys) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ys
    }

    function is() {
      null !== Ys && (null !== rs ? rs.endGameHost(Ys) : Ys.closeGame()), Ys = null, Gs = null
    }
  },
  44353: (ss, ds, xs) => {
    xs.d(ds, {
      B: () => cs,
      D: () => bs,
      F: () => Rs,
      G: () => vs,
      H: () => us,
      I: () => gs,
      M: () => Fs,
      Q: () => Ws,
      U: () => Ts,
      X: () => Ls,
      _: () => As,
      bb: () => Os,
      d: () => Bs,
      db: () => is,
      e: () => Zs,
      eb: () => ps,
      gb: () => es,
      h: () => ys,
      j: () => Us,
      n: () => ws,
      r: () => Vs,
      v: () => Hs,
      w: () => Ss,
      x: () => Cs
    });
    var fs = xs(3376);
    const Bs = {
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

    function Gs(ss, ds) {
      return !ArrayBuffer.isView(ss) || ss instanceof DataView ? Array.isArray(ss) ? ss.map((ss => ds(ss))) : ss : Array.from(ss, (ss => ds(ss)))
    }

    function Ys(ss) {
      if ("string" !== typeof ss) return ss;
      for (let ds = 0; ds < ss.length; ds++) {
        const xs = ss.charCodeAt(ds);
        if (xs >= 55296 && xs <= 57343) return rs.decode(Xs.encode(ss))
      }
      return ss
    }
    const Xs = new TextEncoder,
      rs = new TextDecoder;

    function Es(ss) {
      return ss
    }
    let qs;

    function Ns(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Ys(ss.policy), Ys(ss.EX)]
    }

    function Ks(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Gs(ss.gf, Es), Gs(ss.YX, Es)]
    }

    function ws(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Ys(ds.XX), Ys(ds.rX)];
      var ds
    }

    function Ls(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [ds.id, ds.GX];
      var ds
    }

    function Vs(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [ds.cj, Ys(ds.Hj), ds.vj, Ys(ds.yj), ds.zj, ds.aj, ds.PY, Ys(ds.nY), Ys(ds.MY)];
      var ds
    }

    function Fs(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Gs(ds.Gr, Es), ds.Yr];
      var ds
    }

    function is(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Gs(ds.bB, (ss => Ys(ss))), Ys(ds.WB), ds.cB];
      var ds
    }

    function Os(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Gs(ds.gX, Es), Ys(ds.eX), Ys(ds.RX), ds.SX];
      var ds
    }

    function ps(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Ys(ds.pj), Ys(ds.uj)];
      var ds
    }

    function us(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Ys(ds.CY)];
      var ds
    }

    function gs(ss) {
      return Ys(ss)
    }

    function es(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Ys(ds.OX), Ys(ds.pX), Ys(ds.policy), Ys(ds.EX), Gs(ds.uX, (ss => Ys(ss)))];
      var ds
    }

    function Rs(ss) {
      return Ns(ss)
    }

    function Ss(ss) {
      return Ns(ss)
    }

    function bs(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Ys(ds.yB)];
      var ds
    }

    function Ws(ss) {
      return ss
    }

    function cs(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Ys(ds.wr), Ys(ds.Lr)];
      var ds
    }

    function Hs(ss) {
      return Ys(ss)
    }

    function vs(ss) {
      return Ks(ss)
    }

    function Us(ss) {
      return Ks(ss)
    }

    function Ts(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Ys(ds.bX)];
      var ds
    }

    function ys(ss) {
      return (qs ??= (0, fs.h)().map((ss => ss.name)), qs).map((ds => {
        return "string" === typeof(xs = ss[ds]) ? Ys(xs) : Gs(xs, Es);
        var xs
      }))
    }

    function Zs(ss) {
      return Ys(ss)
    }

    function Cs(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [Ys(ds.yY), Ys(ds.ZY)];
      var ds
    }

    function As(ss) {
      return null === (ds = ss) || "object" !== typeof ds ? ds : [ds.mX, ds.IX, ds.QX];
      var ds
    }
  },
  11457: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => Gs
    });
    var fs = xs(11392);
    const Bs = "Air",
      Gs = Object.freeze(new fs.f(Bs, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  42579: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      g: () => Xs
    });
    var fs = xs(456),
      Bs = xs(5860);
    const Gs = new Set(Bs.k),
      Ys = new Map;

    function Xs(ss, ds) {
      let xs = Ys.get(ds);
      void 0 === xs && (xs = new Map, Ys.set(ds, xs));
      let Bs = xs.get(ss);
      return void 0 === Bs && (Bs = `${ss}${(0,fs.A)(ds)}`, xs.set(ss, Bs)), Bs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);