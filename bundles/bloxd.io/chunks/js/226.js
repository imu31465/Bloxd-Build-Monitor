export const id = 226;
export const ids = [226];
export const modules = {
  43010: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      g: () => os
    });
    const ks = "The world isn't loaded, so no blocks can be seen.",
      os = "The world isn't loaded, so nothing in it can be seen."
  },
  42268: (ss, Cs, ts) => {
    function ks(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  39865: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      e: () => ks
    });
    const ks = 3,
      os = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39872: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      g: () => os
    });
    let ks = () => null;

    function os(ss) {
      ks = ss
    }

    function Es(ss, Cs) {
      return ks(ss, Cs)
    }
  },
  44153: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Hs,
      e: () => Xs,
      f: () => ws,
      g: () => Ts
    });
    var ks = ts(14),
      os = ts(44158),
      Es = ts(39159),
      Ps = ts(44166),
      Os = ts(44149),
      zs = ts(44172),
      hs = ts(44191);

    function ps(ss) {
      var Cs, ts;
      const ks = (0, Es.h)();
      return ks ? null === (Cs = (0, os.e)(ks.api, ss[0], ss[1], ss[2])) || void 0 === Cs || null === (ts = Cs.persisted) || void 0 === ts ? void 0 : ts.shared : void 0
    }

    function xs(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    const Ds = new Map;
    let qs = null,
      fs = 0;

    function Hs() {
      return fs
    }

    function Ts(ss) {
      const Cs = null !== qs && qs.key === xs(ss.pos) ? qs.type : null;
      if (null === Cs) return ss;
      let ts = null;
      if ("Iron" === Cs) {
        const {
          cachedPasskey: Cs,
          ...ks
        } = Ms(ss.pos);
        ts = {
          gP: null !== Cs && void 0 !== Cs ? Cs : [0, 0, 0, 0],
          ...ks
        }
      }
      return {
        ...ss,
        type: Cs,
        ironChest: ts
      }
    }

    function Ms(ss) {
      const Cs = ps(ss),
        ts = null === Cs || void 0 === Cs ? void 0 : Cs.ownerDbId,
        ks = function(ss) {
          var Cs;
          let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ps(ss);
          const ks = xs(ss),
            os = Ds.get(ks);
          return os ? os.lastOpened < (null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.passkeyLastUpdated) && void 0 !== Cs ? Cs : 0) ? (Ds.delete(ks), null) : [...os.gP] : null
        }(ss, Cs);
      return void 0 === ts ? {
        cachedPasskey: ks
      } : {
        ownerDbId: ts,
        cachedPasskey: ks
      }
    }(0, hs.j)(Ps.b, (ss => {
      const Cs = (0, zs.e)(Ps.b, ss);
      if (!(0, zs.b)(Cs) || Cs.WC) return;
      if (fs++, !Cs.KC || null === Cs.UC) return void(qs = null);
      const ts = xs(Cs.UC);
      qs = {
        key: ts,
        type: Cs.gC
      }, null !== Cs.yC && Ds.set(ts, {
        gP: [...Cs.yC],
        lastOpened: Date.now()
      })
    })), (0, hs.f)((() => {
      Ds.clear(), qs = null, fs++
    })), (0, hs.g)((() => {
      null !== qs && (qs = null, fs++, ks.j.vx("chestToggleFromServer", !1, !0))
    }));
    const ws = {
        boardEditRequested: {
          watch: ss => (0, ks.l)("EditBoard", (Cs => {
            let {
              pos: ts
            } = Cs;
            if (null === ts) return void ss(null);
            const ks = (0, Es.h)(),
              os = (0, Es.v)();
            ks && os && ss(os.readBoardToEdit(ks.api, ks.chunks, ts))
          }))
        },
        ironChestOpenRequested: {
          watch: ss => (0, ks.l)("OpenIronChest", (Cs => {
            let {
              pos: ts
            } = Cs;
            ss(function(ss) {
              return {
                pos: ss,
                ...Ms(ss)
              }
            }(ts))
          }))
        }
      },
      Xs = {
        writeOnBoard(ss) {
          var Cs;
          let {
            pos: ts,
            text: ks,
            pz: os,
            textSize: Ps
          } = ss;
          null === (Cs = (0, Es.h)()) || void 0 === Cs || Cs.send(Os.e.UpdateBoard, (0, Os.Q)({
            zz: ts,
            hz: ks,
            pz: os,
            xz: Ps
          }))
        },
        writeBook(ss) {
          var Cs;
          let {
            pages: ts,
            title: ks,
            published: os
          } = ss;
          null === (Cs = (0, Es.h)()) || void 0 === Cs || Cs.send(Os.e.UpdateBook, (0, Os.R)({
            nO: ts,
            vO: ks,
            lO: os
          }))
        },
        writeNameTag(ss) {
          var Cs;
          null === (Cs = (0, Es.h)()) || void 0 === Cs || Cs.send(Os.e.UpdateNameTag, ss)
        },
        setCustomLobbyBlock(ss) {
          let {
            pos: Cs,
            blockName: ts
          } = ss;
          const ks = (0, Es.v)(),
            os = (0, Es.h)();
          ks && os && os.send(Os.e.SetCustomLobbyBlock, (0, Os.H)({
            Yp: ks.blockIdOf(ts),
            Ip: Cs
          }))
        }
      }
  },
  44201: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      f: () => Ps,
      g: () => Os
    });
    var ks = ts(44137),
      os = ts(6644),
      Es = ts(39159);

    function Ps() {
      var ss;
      const Cs = null === (ss = (0, Es.h)()) || void 0 === ss ? void 0 : ss.api.localId;
      return void 0 === Cs || Cs === ks.Qc ? null : String(Cs)
    }

    function Os(ss) {
      const Cs = (0, Es.h)();
      if (null !== Cs) return ss(Cs);
      let ts = null;
      const ks = (0, os.y)((() => {
        const Cs = (0, Es.h)();
        null !== Cs && null === ts && (ks(), ts = ss(Cs))
      }));
      return () => {
        var ss;
        ks(), null === (ss = ts) || void 0 === ss || ss()
      }
    }

    function zs(ss, Cs, ts) {
      return {
        current: () => {
          const ts = (0, Es.h)();
          return null === ts ? Cs : ss(ts)()
        },
        watch: Cs => Os((ks => {
          const os = ss(ks);
          let Es = os();
          return Cs(Es), ts((() => {
            const ss = os();
            ss !== Es && (Es = ss, Cs(ss))
          }))
        }))
      }
    }
  },
  44198: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(39159),
      os = ts(44201),
      Es = ts(44208);

    function Ps() {
      var ss, Cs;
      return null !== (ss = null === (Cs = (0, ks.h)()) || void 0 === Cs ? void 0 : Cs.itemBridgeSources) && void 0 !== ss ? ss : Es.e
    }

    function Os(ss) {
      return {
        current: () => Ps().states[ss].current(),
        watch: Cs => (0, os.g)((ts => {
          const ks = ts.itemBridgeSources.states[ss];
          return Cs(ks.current()), ks.watch(Cs)
        }))
      }
    }

    function zs(ss) {
      return {
        watch: Cs => (0, os.g)((ts => ts.itemBridgeSources.events[ss].watch(Cs)))
      }
    }
    const hs = {
      states: {
        inventory: Os("inventory"),
        hotbar: Os("hotbar"),
        crafting: Os("crafting"),
        heldItemAim: Os("heldItemAim")
      },
      events: {
        hotbarSlotRequested: zs("hotbarSlotRequested"),
        hotbarScrolled: zs("hotbarScrolled"),
        numberKeyPressed: zs("numberKeyPressed"),
        inventoryDropRequested: zs("inventoryDropRequested"),
        chestToggled: zs("chestToggled"),
        chestRefreshed: zs("chestRefreshed"),
        inventorySynced: zs("inventorySynced"),
        enchantingTableOpened: zs("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ss => Ps().commands.selectHotbarSlot(ss),
        removeInventoryItem: ss => Ps().commands.removeInventoryItem(ss),
        swapInventorySlots: ss => Ps().commands.swapInventorySlots(ss),
        moveInventoryItem: ss => Ps().commands.moveInventoryItem(ss),
        quickMoveInventoryItem: ss => Ps().commands.quickMoveInventoryItem(ss),
        closeChest: ss => Ps().commands.closeChest(ss),
        focusCrafting: ss => Ps().commands.focusCrafting(ss),
        craftRecipe: ss => Ps().commands.craftRecipe(ss),
        salvageItem: ss => Ps().commands.salvageItem(ss),
        enchantItem: ss => Ps().commands.enchantItem(ss)
      },
      queries: {
        enchantingOffer: ss => Ps().queries.enchantingOffer(ss)
      }
    }
  },
  44208: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => zs
    });
    var ks = ts(43010),
      os = ts(39865);

    function Es(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function Ps() {}
    const Os = Object.freeze([0, 0, 0]),
      zs = {
        states: {
          health: Es({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Es({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Es({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Es({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Es({}),
          creativeVisibility: Es({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Es(null),
          heldItemAim: Es({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Es(!1),
          gliderBoostFuel: Es(0),
          flight: Es({
            canFly: !1,
            flying: !1
          }),
          crafting: Es({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Es({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Es({}),
          fullInventory: Es(!1),
          crosshairTarget: Es({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Es(!0),
          freeCamera: Es({
            allowed: !1,
            movesFly: !1
          }),
          replay: Es(null),
          replayEdits: Es(null),
          replayRecorder: Es(os.b),
          replayVideoExporting: Es(!1)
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
          selectHotbarSlot: Ps,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ps,
          setInventoryOpen: Ps,
          changeIronChestPasskey: Ps,
          dragReplayCamera: Ps,
          applyTemporaryThirdPerson: Ps,
          holdEmoteWheel: Ps,
          recordFlyingMiddleText: Ps,
          focusCrafting: Ps,
          craftRecipe: () => ({
            kO: 0,
            Kz: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ps,
          setShopOpen: Ps,
          buyShopItem: Ps,
          saveBedwarsQuickBuy: Ps,
          lobbyManage: Ps,
          sendChatMessage: () => !1,
          ignorePlayer: Ps,
          reportPlayer: Ps,
          reportWorldCodeChat: Ps,
          requestDiscordReportKey: Ps,
          reportLobbyOrGame: Ps,
          playEmote: Ps,
          updateMyCosmetic: Ps,
          writeOnBoard: Ps,
          writeBook: Ps,
          writeNameTag: Ps,
          setCustomLobbyBlock: Ps,
          openIronChest: Ps,
          sendCodeCollab: Ps,
          clickCodeBlock: Ps,
          bindCustomButtonKeys: Ps,
          pressCustomButton: Ps,
          moveReplayFreecam: Ps,
          holdReplayFreecamVertical: Ps,
          respawn: Ps,
          wakeUp: Ps,
          requestLeaderboard: Ps,
          completeTask: Ps,
          setServerCookie: Ps,
          achievementRequest: Ps,
          answerUiRequest: Ps,
          chooseRewardedAd: Ps,
          setCameraZoom: Ps,
          setFreeCameraMovesFly: Ps,
          setBlockHighlight: Ps,
          setCrosshairInteractPrompt: Ps,
          setLookSensitivity: Ps,
          replayAction: Ps,
          setReplayPlaying: Ps,
          seekReplay: Ps,
          setReplayCameraMode: Ps,
          syncReplayCameraMode: Ps,
          setReplayCameraKeyframe: Ps,
          moveReplayCameraKeyframe: Ps,
          deleteReplayCameraKeyframes: Ps,
          setReplayPlaybackMark: Ps,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ps,
          exportReplayVideo: Ps,
          toggleRecording: Ps,
          saveClip: Ps,
          setRecorderPrefs: Ps,
          setReplayViewerOpen: Ps
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => ks.c,
          worldCodeAiGameState: () => ks.g
        },
        lookups: {
          localPos: () => Os,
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
  44144: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ls,
      d: () => vs,
      g: () => Vs,
      k: () => ns,
      o: () => Ss
    });
    var ks = ts(42436),
      os = ts(380),
      Es = ts(2380),
      Ps = ts(2398),
      Os = ts(5215),
      zs = ts(39872),
      hs = ts(1619),
      ps = ts(39159),
      xs = ts(6691),
      Ds = ts(3811),
      qs = ts(44149),
      fs = ts(44153),
      Hs = ts(44198);
    let Ts = null;

    function Ms(ss) {
      const Cs = new Map,
        ts = ts => {
          if ("string" !== typeof ts) return;
          let ks = Cs.get(ts);
          return void 0 === ks && (ks = ss(ts), void 0 !== ks && Cs.set(ts, ks)), ks
        };
      return new Proxy({}, {
        get: (ss, Cs) => ts(Cs),
        has: (ss, Cs) => void 0 !== ts(Cs)
      })
    }

    function ws(ss) {
      const Cs = (0, Os.b)(ss);
      return void 0 !== Cs && (0, Os.e)(Cs) === ss
    }

    function Xs(ss) {
      var Cs;
      const ts = null === (Cs = (0, ps.h)()) || void 0 === Cs ? void 0 : Cs.tables;
      if (void 0 === ts || !ws(ss)) return;
      const ks = {
          displayName: ts.getDisplayName(ss)
        },
        os = ts.getItemStat(ss, "description");
      void 0 !== os && null !== os && (ks.description = os);
      const {
        rootName: Es
      } = ts.getMetaInfo(ss);
      Es !== ss && (ks.rootName = Es);
      const Ps = ts.getItemStat(ss, "armourReduction");
      return void 0 !== Ps && null !== Ps && (ks.armourReduction = Ps), ks
    }(0, ps.y)((ss => {
      Ts = ss
    }));
    const As = (0, Ps.f)("DisplayName", "Description");

    function Ss() {
      return Boolean(Es.e.get("useInventory") && Es.e.get("useFullInventory"))
    }
    let us = null;
    const ns = {
        inventory: function() {
          const ss = Hs.d.states.inventory;
          let Cs = null;
          const ts = ss => {
            var ts;
            return null === ss.chest ? ss : ((null === (ts = Cs) || void 0 === ts ? void 0 : ts.from) === ss && Cs.chestVersion === (0, fs.c)() || (Cs = {
              from: ss,
              chestVersion: (0, fs.c)(),
              view: {
                ...ss,
                chest: (0, fs.g)(ss.chest)
              }
            }), Cs.view)
          };
          return {
            current: () => ts(ss.current()),
            watch: Cs => ss.watch((ss => {
              Cs(ts(ss))
            }))
          }
        }(),
        crafting: Hs.d.states.crafting,
        stationItems: {
          current() {
            var ss;
            return (null === (ss = us) || void 0 === ss ? void 0 : ss.namesVersion) !== (0, Os.g)() && (us = {
              namesVersion: (0, Os.g)(),
              items: {
                enchantable: Ms((ss => {
                  const Cs = (0, Os.b)(ss);
                  return void 0 !== Cs && null !== Ts && Ts.enchantmentPerksOf(Cs).length > 0 || void 0
                })),
                salvageable: Ms((ss => !(!ws(ss) || null === (0, zs.c)(ss)) || void 0))
              }
            }), us.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ss = null;
          const Cs = () => {
            var Cs;
            return (null === (Cs = ss) || void 0 === Cs ? void 0 : Cs.namesVersion) !== (0, Os.g)() && (ss = {
              namesVersion: (0, Os.g)(),
              infos: Ms(Xs)
            }), ss.infos
          };
          return {
            current: Cs,
            watch: ts => (0, Ps.o)((ks => {
              ks.some(As) && (ss = null, ts(Cs()))
            }))
          }
        }(),
        creativeVisibility: (0, Ps.j)((function() {
          const ss = {};
          for (const os of null !== (Cs = null === (ts = Ts) || void 0 === ts ? void 0 : ts.creativeItemIds()) && void 0 !== Cs ? Cs : []) {
            var Cs, ts, Ps, zs;
            const hs = (0, Os.e)(os);
            if (void 0 === hs) continue;
            const ps = null !== (Ps = Es.e.get((0, ks.f)(hs, "showInCreativeInven"))) && void 0 !== Ps ? Ps : null === (zs = Ts) || void 0 === zs ? void 0 : zs.showInCreativeInvenOf(os);
            "boolean" === typeof ps && (ss[hs] = ps)
          }
          return {
            publicLobby: (0, os.z)((0, hs.b)().lobbyName),
            shownInGame: ss
          }
        }), ["connectedGameChanged"], (0, Ps.f)("ShowInCreativeInven")),
        fullInventory: (0, Ps.j)(Ss, [], (0, Ps.i)("useInventory", "useFullInventory"))
      },
      vs = {
        inventoryDropRequested: Hs.d.events.inventoryDropRequested,
        chestToggled: Hs.d.events.chestToggled,
        chestRefreshed: Hs.d.events.chestRefreshed,
        inventorySynced: Hs.d.events.inventorySynced,
        enchantingTableOpened: Hs.d.events.enchantingTableOpened
      },
      ls = {
        removeInventoryItem: Hs.d.commands.removeInventoryItem,
        swapInventorySlots: Hs.d.commands.swapInventorySlots,
        moveInventoryItem: Hs.d.commands.moveInventoryItem,
        quickMoveInventoryItem: Hs.d.commands.quickMoveInventoryItem,
        closeChest: Hs.d.commands.closeChest,
        setInventoryOpen(ss) {
          (0, xs.j)(Ds.v.InventoryOpen, ss ? Ds.v.InventoryOpen : 0)
        },
        focusCrafting: Hs.d.commands.focusCrafting,
        craftRecipe: Hs.d.commands.craftRecipe,
        salvageItem: Hs.d.commands.salvageItem,
        enchantItem: Hs.d.commands.enchantItem,
        changeIronChestPasskey(ss) {
          var Cs;
          let {
            pos: ts,
            gP: ks
          } = ss;
          null === (Cs = (0, ps.h)()) || void 0 === Cs || Cs.send(qs.e.ChangeIronChestPasskey, (0, qs.k)({
            UC: ts,
            gP: ks
          }))
        },
        openIronChest(ss) {
          var Cs;
          let {
            pos: ts,
            gP: ks
          } = ss;
          null === (Cs = (0, ps.h)()) || void 0 === Cs || Cs.send(qs.e.OpenIronChest, (0, qs.z)({
            UC: ts,
            gP: ks
          }))
        }
      },
      Vs = {
        enchantingOffer: Hs.d.queries.enchantingOffer
      }
  },
  44158: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      f: () => zs,
      j: () => Os
    });
    var ks = ts(1478),
      os = ts(44137);
    const Es = new TextDecoder,
      Ps = new TextEncoder;

    function Os(ss, Cs) {
      const ts = ss.queries.entityName(Cs);
      if (ts === os.Fc) return;
      const Ps = ss.memoryData(ss.scratch(), 4 + ts, 4, "entity_name's answer");
      if (!Ps) return;
      const Os = Ps.getUint32(0, !0),
        zs = Es.decode(new Uint8Array(Ps.buffer, Ps.byteOffset + 4, ts));
      return (0, ks.d)(zs, !1, Os === os.Kd ? null : Os)
    }

    function zs(ss, Cs, ts) {
      const ks = Ps.encode(ts);
      if (ks.length > os.Db) return !1;
      const Es = ss.memoryView(Uint8Array, ss.scratch(), ks.length, "has_effect's name");
      return !!Es && (Es.set(ks), 1 === ss.queries.hasEffect(Cs, ks.length))
    }

    function hs(ss, Cs, ts, ks) {
      const Ps = ss.queries.blockData(Cs, ts, ks);
      if (Ps === os.Fc) return;
      const Os = ss.memoryView(Uint8Array, ss.scratch(), Ps, "block_data's answer");
      return Os ? JSON.parse(Es.decode(Os)) : void 0
    }
  },
  39123: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      c: () => ps,
      g: () => Ps,
      k: () => os,
      n: () => Os,
      o: () => hs
    });
    class ks extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function os(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const Es = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ps(ss) {
      var Cs;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof ks || os(ss) && Es.test(null !== (Cs = ss.stack) && void 0 !== Cs ? Cs : "")
    }

    function Os(ss, Cs) {
      if (Ps(ss)) throw ss;
      console.error(Cs, ss)
    }

    function zs(ss, Cs, ts, os, Es) {
      if (Cs % os !== 0 || Cs + ts > ss.byteLength) throw new ks(`${Es}: ${ts} bytes at ${Cs}, ${os}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function hs(ss, Cs, ts, ks, os) {
      return 0 === ts ? null : (zs(Cs, ts, ks * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, os), new ss(Cs, ts, ks))
    }

    function ps(ss, Cs, ts, ks, os) {
      return 0 === Cs ? null : (zs(ss, Cs, ts, ks, os), new DataView(ss, Cs, ts))
    }
  },
  39159: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      g: () => Ms,
      h: () => Hs,
      k: () => Ts,
      o: () => Ds,
      s: () => qs,
      v: () => ps,
      y: () => xs,
      z: () => fs
    });
    class ks extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let os = null,
      Es = null,
      Ps = null;
    const Os = [];
    let zs = null;

    function hs(ss, Cs) {
      try {
        ss(Cs)
      } catch (ts) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", ts)
      }
    }

    function ps() {
      return zs
    }

    function xs(ss) {
      Os.push(ss), null !== zs && hs(ss, zs)
    }

    function Ds(ss) {
      return os ??= Promise.all([ts.e(92), ts.e(123), ts.e(95), ts.e(176), ts.e(99), ts.e(242), ts.e(280), ts.e(122), ts.e(266), ts.e(140), ts.e(269), ts.e(102), ts.e(333), ts.e(241), ts.e(334), ts.e(101), ts.e(55), ts.e(191), ts.e(229), ts.e(114), ts.e(141), ts.e(306), ts.e(76)]).then((() => ts(45401))).then((Cs => {
        Cs.loadAudio(ss), zs = Cs;
        for (const ss of Os) hs(ss, Cs);
        return Cs
      })).catch((ss => {
        throw os = null, ss
      })), os
    }
    async function qs(ss, Cs) {
      try {
        const ts = await Ds(ss);
        await ts.loadClientGame(Cs)
      } catch (ts) {
        throw new ks(ts)
      }
    }

    function fs(ss, Cs) {
      Es = {
        running: ss,
        shell: Cs
      }
    }

    function Hs() {
      return Ps
    }
    async function Ts(ss) {
      const Cs = Es;
      if ((null === Cs || void 0 === Cs ? void 0 : Cs.running) !== ss) throw new Error("the core's session has ended");
      const ts = await Ds(Cs.shell.audio).catch((ss => {
        throw new ks(ss)
      }));
      if (null !== Ps) return Ps;
      if (Es !== Cs || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ps = ts.startGameHost(ss, Cs.shell), null === Ps) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ps
    }

    function Ms() {
      null !== Ps && (null !== zs ? zs.endGameHost(Ps) : Ps.closeGame()), Ps = null, Es = null
    }
  },
  44149: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => As,
      E: () => Ss,
      H: () => Ts,
      K: () => Vs,
      L: () => bs,
      M: () => fs,
      N: () => Ls,
      Q: () => ws,
      R: () => Ms,
      T: () => Xs,
      X: () => us,
      e: () => os,
      f: () => Ks,
      h: () => cs,
      k: () => Bs,
      n: () => qs,
      o: () => Hs,
      q: () => as,
      r: () => vs,
      t: () => Rs,
      u: () => Gs,
      v: () => ls,
      y: () => ns,
      z: () => Fs
    });
    var ks = ts(3369);
    const os = {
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

    function Es(ss, Cs) {
      return !ArrayBuffer.isView(ss) || ss instanceof DataView ? Array.isArray(ss) ? ss.map((ss => Cs(ss))) : ss : Array.from(ss, (ss => Cs(ss)))
    }

    function Ps(ss) {
      if ("string" !== typeof ss) return ss;
      for (let Cs = 0; Cs < ss.length; Cs++) {
        const ts = ss.charCodeAt(Cs);
        if (ts >= 55296 && ts <= 57343) return zs.decode(Os.encode(ss))
      }
      return ss
    }
    const Os = new TextEncoder,
      zs = new TextDecoder;

    function hs(ss) {
      return ss
    }
    let ps;

    function xs(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Ps(ss.policy), Ps(ss.az)]
    }

    function Ds(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Es(ss.UC, hs), Es(ss.gP, hs)]
    }

    function qs(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.zx), Ps(Cs.hx)];
      var Cs
    }

    function fs(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Cs.id, Cs.wz];
      var Cs
    }

    function Hs(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Cs.GE, Ps(Cs.aE), Cs.FE, Ps(Cs.KE), Cs.UE, Cs.yE, Cs.Zp, Ps(Cs.Qp), Ps(Cs.Jp)];
      var Cs
    }

    function Ts(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Es(Cs.Ip, hs), Cs.Yp];
      var Cs
    }

    function Ms(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Es(Cs.nO, (ss => Ps(ss))), Ps(Cs.vO), Cs.lO];
      var Cs
    }

    function ws(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Es(Cs.zz, hs), Ps(Cs.hz), Ps(Cs.pz), Cs.xz];
      var Cs
    }

    function Xs(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.sk), Ps(Cs.Ck)];
      var Cs
    }

    function As(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.iO)];
      var Cs
    }

    function Ss(ss) {
      return Ps(ss)
    }

    function us(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Sx), Ps(Cs.ux), Ps(Cs.policy), Ps(Cs.az), Es(Cs.nx, (ss => Ps(ss)))];
      var Cs
    }

    function ns(ss) {
      return xs(ss)
    }

    function vs(ss) {
      return xs(ss)
    }

    function ls(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Mz)];
      var Cs
    }

    function Vs(ss) {
      return ss
    }

    function Gs(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Mx), Ps(Cs.wx)];
      var Cs
    }

    function as(ss) {
      return Ps(ss)
    }

    function Fs(ss) {
      return Ds(ss)
    }

    function Bs(ss) {
      return Ds(ss)
    }

    function bs(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Xz)];
      var Cs
    }

    function cs(ss) {
      return (ps ??= (0, ks.d)().map((ss => ss.name)), ps).map((Cs => {
        return "string" === typeof(ts = ss[Cs]) ? Ps(ts) : Es(ts, hs);
        var ts
      }))
    }

    function Ks(ss) {
      return Ps(ss)
    }

    function Rs(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Rz), Ps(Cs.Lz)];
      var Cs
    }

    function Ls(ss) {
      return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Cs.uz, Cs.nz, Cs.vz];
      var Cs
    }
  },
  11671: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Es
    });
    var ks = ts(11597);
    const os = "Air",
      Es = Object.freeze(new ks.e(os, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  42436: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      f: () => Os
    });
    var ks = ts(404),
      os = ts(5893);
    const Es = new Set(os.n),
      Ps = new Map;

    function Os(ss, Cs) {
      let ts = Ps.get(Cs);
      void 0 === ts && (ts = new Map, Ps.set(Cs, ts));
      let os = ts.get(ss);
      return void 0 === os && (os = `${ss}${(0,ks.y)(Cs)}`, ts.set(ss, os)), os
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);