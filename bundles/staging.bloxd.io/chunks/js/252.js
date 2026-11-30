export const id = 252;
export const ids = [252];
export const modules = {
  41799: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      g: () => ws
    });
    const Ts = "The world isn't loaded, so no blocks can be seen.",
      ws = "The world isn't loaded, so nothing in it can be seen."
  },
  41177: (ss, Qs, fs) => {
    function Ts(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  38786: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      f: () => Ts
    });
    const Ts = 3,
      ws = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38793: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      h: () => ws
    });
    let Ts = () => null;

    function ws(ss) {
      Ts = ss
    }

    function Ds(ss, Qs) {
      return Ts(ss, Qs)
    }
  },
  42988: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => As,
      e: () => ns,
      i: () => es,
      j: () => Ms
    });
    var Ts = fs(28),
      ws = fs(42990),
      Ds = fs(38266),
      Ks = fs(42997),
      ls = fs(42981),
      Fs = fs(43e3),
      vs = fs(43023);

    function Us(ss) {
      var Qs, fs;
      const Ts = (0, Ds.i)();
      return Ts ? null === (Qs = (0, ws.e)(Ts.api, ss[0], ss[1], ss[2])) || void 0 === Qs || null === (fs = Qs.persisted) || void 0 === fs ? void 0 : fs.shared : void 0
    }

    function Hs(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    const as = new Map;
    let Bs = null,
      Os = 0;

    function As() {
      return Os
    }

    function Ms(ss) {
      const Qs = null !== Bs && Bs.key === Hs(ss.pos) ? Bs.type : null;
      if (null === Qs) return ss;
      let fs = null;
      if ("Iron" === Qs) {
        const {
          cachedPasskey: Qs,
          ...Ts
        } = ys(ss.pos);
        fs = {
          EK: null !== Qs && void 0 !== Qs ? Qs : [0, 0, 0, 0],
          ...Ts
        }
      }
      return {
        ...ss,
        type: Qs,
        ironChest: fs
      }
    }

    function ys(ss) {
      const Qs = Us(ss),
        fs = null === Qs || void 0 === Qs ? void 0 : Qs.ownerDbId,
        Ts = function(ss) {
          var Qs;
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Us(ss);
          const Ts = Hs(ss),
            ws = as.get(Ts);
          return ws ? ws.lastOpened < (null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.passkeyLastUpdated) && void 0 !== Qs ? Qs : 0) ? (as.delete(Ts), null) : [...ws.EK] : null
        }(ss, Qs);
      return void 0 === fs ? {
        cachedPasskey: Ts
      } : {
        ownerDbId: fs,
        cachedPasskey: Ts
      }
    }(0, vs.k)(Ks.d, (ss => {
      const Qs = (0, Fs.e)(Ks.d, ss);
      if (!(0, Fs.d)(Qs) || Qs.Cs) return;
      if (Os++, !Qs.ys || null === Qs.cs) return void(Bs = null);
      const fs = Hs(Qs.cs);
      Bs = {
        key: fs,
        type: Qs.Ns
      }, null !== Qs.Gs && as.set(fs, {
        EK: [...Qs.Gs],
        lastOpened: Date.now()
      })
    })), (0, vs.g)((() => {
      as.clear(), Bs = null, Os++
    })), (0, vs.h)((() => {
      null !== Bs && (Bs = null, Os++, Ts.k.oU("chestToggleFromServer", !1, !0))
    }));
    const es = {
        boardEditRequested: {
          watch: ss => (0, Ts.m)("EditBoard", (Qs => {
            let {
              pos: fs
            } = Qs;
            if (null === fs) return void ss(null);
            const Ts = (0, Ds.i)(),
              ws = (0, Ds.s)();
            Ts && ws && ss(ws.readBoardToEdit(Ts.api, Ts.chunks, fs))
          }))
        },
        ironChestOpenRequested: {
          watch: ss => (0, Ts.m)("OpenIronChest", (Qs => {
            let {
              pos: fs
            } = Qs;
            ss(function(ss) {
              return {
                pos: ss,
                ...ys(ss)
              }
            }(fs))
          }))
        }
      },
      ns = {
        writeOnBoard(ss) {
          var Qs;
          let {
            pos: fs,
            text: Ts,
            yl: ws,
            textSize: Ks
          } = ss;
          null === (Qs = (0, Ds.i)()) || void 0 === Qs || Qs.send(ls.c.UpdateBoard, (0, ls.Y)({
            Al: fs,
            Ml: Ts,
            yl: ws,
            el: Ks
          }))
        },
        writeBook(ss) {
          var Qs;
          let {
            pages: fs,
            title: Ts,
            published: ws
          } = ss;
          null === (Qs = (0, Ds.i)()) || void 0 === Qs || Qs.send(ls.c.UpdateBook, (0, ls.Z)({
            jK: fs,
            CK: Ts,
            kK: ws
          }))
        },
        writeNameTag(ss) {
          var Qs;
          null === (Qs = (0, Ds.i)()) || void 0 === Qs || Qs.send(ls.c.UpdateNameTag, ss)
        },
        setCustomLobbyBlock(ss) {
          let {
            pos: Qs,
            blockName: fs
          } = ss;
          const Ts = (0, Ds.s)(),
            ws = (0, Ds.i)();
          Ts && ws && ws.send(ls.c.SetCustomLobbyBlock, (0, ls.K)({
            hl: Ts.blockIdOf(fs),
            kl: Qs
          }))
        }
      }
  },
  43038: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      e: () => Ks,
      f: () => ls
    });
    var Ts = fs(42973),
      ws = fs(5913),
      Ds = fs(38266);

    function Ks() {
      var ss;
      const Qs = null === (ss = (0, Ds.i)()) || void 0 === ss ? void 0 : ss.api.localId;
      return void 0 === Qs || Qs === Ts.Qc ? null : String(Qs)
    }

    function ls(ss) {
      const Qs = (0, Ds.i)();
      if (null !== Qs) return ss(Qs);
      let fs = null;
      const Ts = (0, ws.t)((() => {
        const Qs = (0, Ds.i)();
        null !== Qs && null === fs && (Ts(), fs = ss(Qs))
      }));
      return () => {
        var ss;
        Ts(), null === (ss = fs) || void 0 === ss || ss()
      }
    }

    function Fs(ss, Qs, fs) {
      return {
        current: () => {
          const fs = (0, Ds.i)();
          return null === fs ? Qs : ss(fs)()
        },
        watch: Qs => ls((Ts => {
          const ws = ss(Ts);
          let Ds = ws();
          return Qs(Ds), fs((() => {
            const ss = ws();
            ss !== Ds && (Ds = ss, Qs(ss))
          }))
        }))
      }
    }
  },
  43030: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs
    });
    var Ts = fs(38266),
      ws = fs(43038),
      Ds = fs(43044);

    function Ks() {
      var ss, Qs;
      return null !== (ss = null === (Qs = (0, Ts.i)()) || void 0 === Qs ? void 0 : Qs.itemBridgeSources) && void 0 !== ss ? ss : Ds.e
    }

    function ls(ss) {
      return {
        current: () => Ks().states[ss].current(),
        watch: Qs => (0, ws.f)((fs => {
          const Ts = fs.itemBridgeSources.states[ss];
          return Qs(Ts.current()), Ts.watch(Qs)
        }))
      }
    }

    function Fs(ss) {
      return {
        watch: Qs => (0, ws.f)((fs => fs.itemBridgeSources.events[ss].watch(Qs)))
      }
    }
    const vs = {
      states: {
        inventory: ls("inventory"),
        hotbar: ls("hotbar"),
        crafting: ls("crafting"),
        heldItemAim: ls("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Fs("hotbarSlotRequested"),
        hotbarScrolled: Fs("hotbarScrolled"),
        numberKeyPressed: Fs("numberKeyPressed"),
        inventoryDropRequested: Fs("inventoryDropRequested"),
        chestToggled: Fs("chestToggled"),
        chestRefreshed: Fs("chestRefreshed"),
        inventorySynced: Fs("inventorySynced"),
        enchantingTableOpened: Fs("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ss => Ks().commands.selectHotbarSlot(ss),
        removeInventoryItem: ss => Ks().commands.removeInventoryItem(ss),
        swapInventorySlots: ss => Ks().commands.swapInventorySlots(ss),
        moveInventoryItem: ss => Ks().commands.moveInventoryItem(ss),
        quickMoveInventoryItem: ss => Ks().commands.quickMoveInventoryItem(ss),
        closeChest: ss => Ks().commands.closeChest(ss),
        focusCrafting: ss => Ks().commands.focusCrafting(ss),
        craftRecipe: ss => Ks().commands.craftRecipe(ss),
        salvageItem: ss => Ks().commands.salvageItem(ss),
        enchantItem: ss => Ks().commands.enchantItem(ss)
      },
      queries: {
        enchantingOffer: ss => Ks().queries.enchantingOffer(ss)
      }
    }
  },
  43044: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Fs
    });
    var Ts = fs(41799),
      ws = fs(38786);

    function Ds(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function Ks() {}
    const ls = Object.freeze([0, 0, 0]),
      Fs = {
        states: {
          health: Ds({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Ds({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Ds({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Ds({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Ds({}),
          creativeVisibility: Ds({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Ds(null),
          heldItemAim: Ds({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Ds(!1),
          gliderBoostFuel: Ds(0),
          flight: Ds({
            canFly: !1,
            flying: !1
          }),
          crafting: Ds({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Ds({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Ds({}),
          fullInventory: Ds(!1),
          crosshairTarget: Ds({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Ds(!0),
          freeCamera: Ds({
            allowed: !1,
            movesFly: !1
          }),
          replay: Ds(null),
          replayEdits: Ds(null),
          replayRecorder: Ds(ws.d),
          replayVideoExporting: Ds(!1)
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
          selectHotbarSlot: Ks,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ks,
          setInventoryOpen: Ks,
          changeIronChestPasskey: Ks,
          dragReplayCamera: Ks,
          applyTemporaryThirdPerson: Ks,
          holdEmoteWheel: Ks,
          recordFlyingMiddleText: Ks,
          focusCrafting: Ks,
          craftRecipe: () => ({
            tl: 0,
            aF: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ks,
          setShopOpen: Ks,
          buyShopItem: Ks,
          lobbyManage: Ks,
          sendChatMessage: () => !1,
          ignorePlayer: Ks,
          reportPlayer: Ks,
          reportWorldCodeChat: Ks,
          requestDiscordReportKey: Ks,
          reportLobbyOrGame: Ks,
          playEmote: Ks,
          updateMyCosmetic: Ks,
          writeOnBoard: Ks,
          writeBook: Ks,
          writeNameTag: Ks,
          setCustomLobbyBlock: Ks,
          openIronChest: Ks,
          sendCodeCollab: Ks,
          clickCodeBlock: Ks,
          bindCustomButtonKeys: Ks,
          pressCustomButton: Ks,
          moveReplayFreecam: Ks,
          holdReplayFreecamVertical: Ks,
          respawn: Ks,
          wakeUp: Ks,
          requestLeaderboard: Ks,
          completeTask: Ks,
          setServerCookie: Ks,
          answerUiRequest: Ks,
          chooseRewardedAd: Ks,
          setCameraZoom: Ks,
          setFreeCameraMovesFly: Ks,
          setBlockHighlight: Ks,
          setCrosshairInteractPrompt: Ks,
          setLookSensitivity: Ks,
          replayAction: Ks,
          setReplayPlaying: Ks,
          seekReplay: Ks,
          setReplayCameraMode: Ks,
          syncReplayCameraMode: Ks,
          setReplayCameraKeyframe: Ks,
          moveReplayCameraKeyframe: Ks,
          deleteReplayCameraKeyframes: Ks,
          setReplayPlaybackMark: Ks,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ks,
          exportReplayVideo: Ks,
          toggleRecording: Ks,
          saveClip: Ks,
          setRecorderPrefs: Ks,
          setReplayViewerOpen: Ks
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Ts.e,
          worldCodeAiGameState: () => Ts.g
        },
        lookups: {
          localPos: () => ls,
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
  42977: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => hs,
      f: () => ks,
      h: () => Zs,
      j: () => Cs,
      n: () => cs
    });
    var Ts = fs(41314),
      ws = fs(1303),
      Ds = fs(2169),
      Ks = fs(2184),
      ls = fs(4740),
      Fs = fs(38793),
      vs = fs(1461),
      Us = fs(38266),
      Hs = fs(5950),
      as = fs(3480),
      Bs = fs(42981),
      Os = fs(42988),
      As = fs(43030);
    let Ms = null;

    function ys(ss) {
      const Qs = new Map,
        fs = fs => {
          if ("string" !== typeof fs) return;
          let Ts = Qs.get(fs);
          return void 0 === Ts && (Ts = ss(fs), void 0 !== Ts && Qs.set(fs, Ts)), Ts
        };
      return new Proxy({}, {
        get: (ss, Qs) => fs(Qs),
        has: (ss, Qs) => void 0 !== fs(Qs)
      })
    }

    function es(ss) {
      const Qs = (0, ls.e)(ss);
      return void 0 !== Qs && (0, ls.h)(Qs) === ss
    }

    function ns(ss) {
      var Qs;
      const fs = null === (Qs = (0, Us.i)()) || void 0 === Qs ? void 0 : Qs.tables;
      if (void 0 === fs || !es(ss)) return;
      const Ts = {
          displayName: fs.getDisplayName(ss)
        },
        ws = fs.getItemStat(ss, "description");
      void 0 !== ws && null !== ws && (Ts.description = ws);
      const {
        rootName: Ds
      } = fs.getMetaInfo(ss);
      Ds !== ss && (Ts.rootName = Ds);
      const Ks = fs.getItemStat(ss, "armourReduction");
      return void 0 !== Ks && null !== Ks && (Ts.armourReduction = Ks), Ts
    }(0, Us.u)((ss => {
      Ms = ss
    }));
    const Ns = (0, Ks.h)("DisplayName", "Description");

    function cs() {
      return Boolean(Ds.b.get("useInventory") && Ds.b.get("useFullInventory"))
    }
    let Gs = null;
    const Cs = {
        inventory: function() {
          const ss = As.e.states.inventory;
          let Qs = null;
          const fs = ss => {
            var fs;
            return null === ss.chest ? ss : ((null === (fs = Qs) || void 0 === fs ? void 0 : fs.from) === ss && Qs.chestVersion === (0, Os.c)() || (Qs = {
              from: ss,
              chestVersion: (0, Os.c)(),
              view: {
                ...ss,
                chest: (0, Os.j)(ss.chest)
              }
            }), Qs.view)
          };
          return {
            current: () => fs(ss.current()),
            watch: Qs => ss.watch((ss => {
              Qs(fs(ss))
            }))
          }
        }(),
        crafting: As.e.states.crafting,
        stationItems: {
          current() {
            var ss;
            return (null === (ss = Gs) || void 0 === ss ? void 0 : ss.namesVersion) !== (0, ls.k)() && (Gs = {
              namesVersion: (0, ls.k)(),
              items: {
                enchantable: ys((ss => {
                  const Qs = (0, ls.e)(ss);
                  return void 0 !== Qs && null !== Ms && Ms.enchantmentPerksOf(Qs).length > 0 || void 0
                })),
                salvageable: ys((ss => !(!es(ss) || null === (0, Fs.d)(ss)) || void 0))
              }
            }), Gs.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ss = null;
          const Qs = () => {
            var Qs;
            return (null === (Qs = ss) || void 0 === Qs ? void 0 : Qs.namesVersion) !== (0, ls.k)() && (ss = {
              namesVersion: (0, ls.k)(),
              infos: ys(ns)
            }), ss.infos
          };
          return {
            current: Qs,
            watch: fs => (0, Ks.p)((Ts => {
              Ts.some(Ns) && (ss = null, fs(Qs()))
            }))
          }
        }(),
        creativeVisibility: (0, Ks.l)((function() {
          const ss = {};
          for (const ws of null !== (Qs = null === (fs = Ms) || void 0 === fs ? void 0 : fs.creativeItemIds()) && void 0 !== Qs ? Qs : []) {
            var Qs, fs, Ks, Fs;
            const vs = (0, ls.h)(ws);
            if (void 0 === vs) continue;
            const Us = null !== (Ks = Ds.b.get((0, Ts.h)(vs, "showInCreativeInven"))) && void 0 !== Ks ? Ks : null === (Fs = Ms) || void 0 === Fs ? void 0 : Fs.showInCreativeInvenOf(ws);
            "boolean" === typeof Us && (ss[vs] = Us)
          }
          return {
            publicLobby: (0, ws.P)((0, vs.e)().lobbyName),
            shownInGame: ss
          }
        }), ["connectedGameChanged"], (0, Ks.h)("ShowInCreativeInven")),
        fullInventory: (0, Ks.l)(cs, [], (0, Ks.k)("useInventory", "useFullInventory"))
      },
      ks = {
        inventoryDropRequested: As.e.events.inventoryDropRequested,
        chestToggled: As.e.events.chestToggled,
        chestRefreshed: As.e.events.chestRefreshed,
        inventorySynced: As.e.events.inventorySynced,
        enchantingTableOpened: As.e.events.enchantingTableOpened
      },
      hs = {
        removeInventoryItem: As.e.commands.removeInventoryItem,
        swapInventorySlots: As.e.commands.swapInventorySlots,
        moveInventoryItem: As.e.commands.moveInventoryItem,
        quickMoveInventoryItem: As.e.commands.quickMoveInventoryItem,
        closeChest: As.e.commands.closeChest,
        setInventoryOpen(ss) {
          (0, Hs.h)(as.A.InventoryOpen, ss ? as.A.InventoryOpen : 0)
        },
        focusCrafting: As.e.commands.focusCrafting,
        craftRecipe: As.e.commands.craftRecipe,
        salvageItem: As.e.commands.salvageItem,
        enchantItem: As.e.commands.enchantItem,
        changeIronChestPasskey(ss) {
          var Qs;
          let {
            pos: fs,
            EK: Ts
          } = ss;
          null === (Qs = (0, Us.i)()) || void 0 === Qs || Qs.send(Bs.c.ChangeIronChestPasskey, (0, Bs.k)({
            cs: fs,
            EK: Ts
          }))
        },
        openIronChest(ss) {
          var Qs;
          let {
            pos: fs,
            EK: Ts
          } = ss;
          null === (Qs = (0, Us.i)()) || void 0 === Qs || Qs.send(Bs.c.OpenIronChest, (0, Bs.D)({
            cs: fs,
            EK: Ts
          }))
        }
      },
      Zs = {
        enchantingOffer: As.e.queries.enchantingOffer
      }
  },
  38240: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      g: () => Us,
      k: () => Ks,
      m: () => ws,
      p: () => ls,
      t: () => vs
    });
    class Ts extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function ws(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const Ds = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ks(ss) {
      var Qs;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof Ts || ws(ss) && Ds.test(null !== (Qs = ss.stack) && void 0 !== Qs ? Qs : "")
    }

    function ls(ss, Qs) {
      if (Ks(ss)) throw ss;
      console.error(Qs, ss)
    }

    function Fs(ss, Qs, fs, ws, Ds) {
      if (Qs % ws !== 0 || Qs + fs > ss.byteLength) throw new Ts(`${Ds}: ${fs} bytes at ${Qs}, ${ws}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function vs(ss, Qs, fs, Ts, ws) {
      return 0 === fs ? null : (Fs(Qs, fs, Ts * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, ws), new ss(Qs, fs, Ts))
    }

    function Us(ss, Qs, fs, Ts, ws) {
      return 0 === Qs ? null : (Fs(ss, Qs, fs, Ts, ws), new DataView(ss, Qs, fs))
    }
  },
  38266: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      e: () => ys,
      i: () => As,
      l: () => Ms,
      m: () => as,
      o: () => Bs,
      s: () => Us,
      u: () => Hs,
      x: () => Os
    });
    class Ts extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let ws = null,
      Ds = null,
      Ks = null;
    const ls = [];
    let Fs = null;

    function vs(ss, Qs) {
      try {
        ss(Qs)
      } catch (fs) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", fs)
      }
    }

    function Us() {
      return Fs
    }

    function Hs(ss) {
      ls.push(ss), null !== Fs && vs(ss, Fs)
    }

    function as(ss) {
      return ws ??= Promise.all([fs.e(86), fs.e(114), fs.e(89), fs.e(173), fs.e(92), fs.e(227), fs.e(261), fs.e(113), fs.e(246), fs.e(137), fs.e(251), fs.e(313), fs.e(250), fs.e(226), fs.e(51), fs.e(184), fs.e(216), fs.e(217), fs.e(287), fs.e(138), fs.e(104), fs.e(70)]).then((() => fs(44087))).then((Qs => {
        Qs.loadAudio(ss), Fs = Qs;
        for (const ss of ls) vs(ss, Qs);
        return Qs
      })).catch((ss => {
        throw ws = null, ss
      })), ws
    }
    async function Bs(ss, Qs) {
      try {
        const fs = await as(ss);
        await fs.loadClientGame(Qs)
      } catch (fs) {
        throw new Ts(fs)
      }
    }

    function Os(ss, Qs) {
      Ds = {
        running: ss,
        shell: Qs
      }
    }

    function As() {
      return Ks
    }
    async function Ms(ss) {
      const Qs = Ds;
      if ((null === Qs || void 0 === Qs ? void 0 : Qs.running) !== ss) throw new Error("the core's session has ended");
      const fs = await as(Qs.shell.audio).catch((ss => {
        throw new Ts(ss)
      }));
      if (null !== Ks) return Ks;
      if (Ds !== Qs || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ks = fs.startGameHost(ss, Qs.shell), null === Ks) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ks
    }

    function ys() {
      null !== Ks && (null !== Fs ? Fs.endGameHost(Ks) : Ks.closeGame()), Ks = null, Ds = null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);