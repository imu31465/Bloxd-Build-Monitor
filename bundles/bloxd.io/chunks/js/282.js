export const id = 282;
export const ids = [282];
export const modules = {
  43912: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      d: () => ns
    });
    const us = "The world isn't loaded, so no blocks can be seen.",
      ns = "The world isn't loaded, so nothing in it can be seen."
  },
  43153: (ss, ws, Gs) => {
    function us(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  40772: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      e: () => us
    });
    const us = 3,
      ns = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40777: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      i: () => ns
    });
    let us = () => null;

    function ns(ss) {
      us = ss
    }

    function cs(ss, ws) {
      return us(ss, ws)
    }
  },
  45096: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ks,
      f: () => Cs,
      j: () => ls,
      n: () => Qs
    });
    var us = Gs(25),
      ns = Gs(45104),
      cs = Gs(39956),
      Es = Gs(45108),
      Ks = Gs(45094),
      bs = Gs(45112),
      os = Gs(45123);

    function Zs(ss) {
      var ws, Gs;
      const us = (0, cs.h)();
      return us ? null === (ws = (0, ns.e)(us.api, ss[0], ss[1], ss[2])) || void 0 === ws || null === (Gs = ws.persisted) || void 0 === Gs ? void 0 : Gs.shared : void 0
    }

    function Us(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    const Ps = new Map;
    let xs = null,
      qs = 0;

    function ks() {
      return qs
    }

    function Qs(ss) {
      const ws = null !== xs && xs.key === Us(ss.pos) ? xs.type : null;
      if (null === ws) return ss;
      let Gs = null;
      if ("Iron" === ws) {
        const {
          cachedPasskey: ws,
          ...us
        } = Ms(ss.pos);
        Gs = {
          mj: null !== ws && void 0 !== ws ? ws : [0, 0, 0, 0],
          ...us
        }
      }
      return {
        ...ss,
        type: ws,
        ironChest: Gs
      }
    }

    function Ms(ss) {
      const ws = Zs(ss),
        Gs = null === ws || void 0 === ws ? void 0 : ws.ownerDbId,
        us = function(ss) {
          var ws;
          let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zs(ss);
          const us = Us(ss),
            ns = Ps.get(us);
          return ns ? ns.lastOpened < (null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.passkeyLastUpdated) && void 0 !== ws ? ws : 0) ? (Ps.delete(us), null) : [...ns.mj] : null
        }(ss, ws);
      return void 0 === Gs ? {
        cachedPasskey: us
      } : {
        ownerDbId: Gs,
        cachedPasskey: us
      }
    }(0, os.o)(Es.e, (ss => {
      const ws = (0, bs.f)(Es.e, ss);
      if (!(0, bs.c)(ws) || ws.cn) return;
      if (qs++, !ws.sn || null === ws.un) return void(xs = null);
      const Gs = Us(ws.un);
      xs = {
        key: Gs,
        type: ws.Gn
      }, null !== ws.nn && Ps.set(Gs, {
        mj: [...ws.nn],
        lastOpened: Date.now()
      })
    })), (0, os.i)((() => {
      Ps.clear(), xs = null, qs++
    })), (0, os.l)((() => {
      null !== xs && (xs = null, qs++, us.j.bo("chestToggleFromServer", !1, !0))
    }));
    const ls = {
        boardEditRequested: {
          watch: ss => (0, us.n)("EditBoard", (ws => {
            let {
              pos: Gs
            } = ws;
            if (null === Gs) return void ss(null);
            const us = (0, cs.h)(),
              ns = (0, cs.r)();
            us && ns && ss(ns.readBoardToEdit(us.api, us.chunks, Gs))
          }))
        },
        ironChestOpenRequested: {
          watch: ss => (0, us.n)("OpenIronChest", (ws => {
            let {
              pos: Gs
            } = ws;
            ss(function(ss) {
              return {
                pos: ss,
                ...Ms(ss)
              }
            }(Gs))
          }))
        }
      },
      Cs = {
        writeOnBoard(ss) {
          var ws;
          let {
            pos: Gs,
            text: us,
            Dj: ns,
            textSize: Es
          } = ss;
          null === (ws = (0, cs.h)()) || void 0 === ws || ws.send(Ks.c.UpdateBoard, (0, Ks.X)({
            gj: Gs,
            rj: us,
            Dj: ns,
            yj: Es
          }))
        },
        writeBook(ss) {
          var ws;
          let {
            pages: Gs,
            title: us,
            published: ns
          } = ss;
          null === (ws = (0, cs.h)()) || void 0 === ws || ws.send(Ks.c.UpdateBook, (0, Ks.Y)({
            IE: Gs,
            eE: us,
            TE: ns
          }))
        },
        writeNameTag(ss) {
          var ws;
          null === (ws = (0, cs.h)()) || void 0 === ws || ws.send(Ks.c.UpdateNameTag, ss)
        },
        setCustomLobbyBlock(ss) {
          let {
            pos: ws,
            blockName: Gs
          } = ss;
          const us = (0, cs.r)(),
            ns = (0, cs.h)();
          us && ns && ns.send(Ks.c.SetCustomLobbyBlock, (0, Ks.G)({
            fb: us.blockIdOf(Gs),
            ab: ws
          }))
        }
      }
  },
  45138: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      d: () => Es,
      g: () => Ks
    });
    var us = Gs(45087),
      ns = Gs(7058),
      cs = Gs(39956);

    function Es() {
      var ss;
      const ws = null === (ss = (0, cs.h)()) || void 0 === ss ? void 0 : ss.api.localId;
      return void 0 === ws || ws === us.Pc ? null : String(ws)
    }

    function Ks(ss) {
      const ws = (0, cs.h)();
      if (null !== ws) return ss(ws);
      let Gs = null;
      const us = (0, ns.t)((() => {
        const ws = (0, cs.h)();
        null !== ws && null === Gs && (us(), Gs = ss(ws))
      }));
      return () => {
        var ss;
        us(), null === (ss = Gs) || void 0 === ss || ss()
      }
    }

    function bs(ss, ws, Gs) {
      return {
        current: () => {
          const Gs = (0, cs.h)();
          return null === Gs ? ws : ss(Gs)()
        },
        watch: ws => Ks((us => {
          const ns = ss(us);
          let cs = ns();
          return ws(cs), Gs((() => {
            const ss = ns();
            ss !== cs && (cs = ss, ws(ss))
          }))
        }))
      }
    }
  },
  45131: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os
    });
    var us = Gs(39956),
      ns = Gs(45138),
      cs = Gs(45141);

    function Es() {
      var ss, ws;
      return null !== (ss = null === (ws = (0, us.h)()) || void 0 === ws ? void 0 : ws.itemBridgeSources) && void 0 !== ss ? ss : cs.e
    }

    function Ks(ss) {
      return {
        current: () => Es().states[ss].current(),
        watch: ws => (0, ns.g)((Gs => {
          const us = Gs.itemBridgeSources.states[ss];
          return ws(us.current()), us.watch(ws)
        }))
      }
    }

    function bs(ss) {
      return {
        watch: ws => (0, ns.g)((Gs => Gs.itemBridgeSources.events[ss].watch(ws)))
      }
    }
    const os = {
      states: {
        inventory: Ks("inventory"),
        hotbar: Ks("hotbar"),
        crafting: Ks("crafting"),
        heldItemAim: Ks("heldItemAim")
      },
      events: {
        hotbarSlotRequested: bs("hotbarSlotRequested"),
        hotbarScrolled: bs("hotbarScrolled"),
        numberKeyPressed: bs("numberKeyPressed"),
        inventoryDropRequested: bs("inventoryDropRequested"),
        chestToggled: bs("chestToggled"),
        chestRefreshed: bs("chestRefreshed"),
        inventorySynced: bs("inventorySynced"),
        enchantingTableOpened: bs("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ss => Es().commands.selectHotbarSlot(ss),
        removeInventoryItem: ss => Es().commands.removeInventoryItem(ss),
        swapInventorySlots: ss => Es().commands.swapInventorySlots(ss),
        moveInventoryItem: ss => Es().commands.moveInventoryItem(ss),
        quickMoveInventoryItem: ss => Es().commands.quickMoveInventoryItem(ss),
        closeChest: ss => Es().commands.closeChest(ss),
        focusCrafting: ss => Es().commands.focusCrafting(ss),
        craftRecipe: ss => Es().commands.craftRecipe(ss),
        salvageItem: ss => Es().commands.salvageItem(ss),
        enchantItem: ss => Es().commands.enchantItem(ss)
      },
      queries: {
        enchantingOffer: ss => Es().queries.enchantingOffer(ss)
      }
    }
  },
  45141: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs
    });
    var us = Gs(43912),
      ns = Gs(40772);

    function cs(ss) {
      return {
        current: () => ss,
        watch: () => () => {}
      }
    }

    function Es() {}
    const Ks = Object.freeze([0, 0, 0]),
      bs = {
        states: {
          health: cs({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: cs({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: cs({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: cs({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: cs({}),
          creativeVisibility: cs({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: cs(null),
          heldItemAim: cs({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: cs(!1),
          gliderBoostFuel: cs(0),
          flight: cs({
            canFly: !1,
            flying: !1
          }),
          crafting: cs({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: cs({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: cs({}),
          fullInventory: cs(!1),
          crosshairTarget: cs({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: cs(!0),
          freeCamera: cs({
            allowed: !1,
            movesFly: !1
          }),
          replay: cs(null),
          replayEdits: cs(null),
          replayRecorder: cs(ns.b),
          replayVideoExporting: cs(!1)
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
          selectHotbarSlot: Es,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Es,
          setInventoryOpen: Es,
          changeIronChestPasskey: Es,
          dragReplayCamera: Es,
          applyTemporaryThirdPerson: Es,
          holdEmoteWheel: Es,
          recordFlyingMiddleText: Es,
          focusCrafting: Es,
          craftRecipe: () => ({
            uj: 0,
            Yb: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Es,
          setShopOpen: Es,
          buyShopItem: Es,
          saveBedwarsQuickBuy: Es,
          lobbyManage: Es,
          sendChatMessage: () => !1,
          ignorePlayer: Es,
          reportPlayer: Es,
          reportWorldCodeChat: Es,
          requestDiscordReportKey: Es,
          reportLobbyOrGame: Es,
          playEmote: Es,
          updateMyCosmetic: Es,
          writeOnBoard: Es,
          writeBook: Es,
          writeNameTag: Es,
          setCustomLobbyBlock: Es,
          openIronChest: Es,
          sendCodeCollab: Es,
          clickCodeBlock: Es,
          bindCustomButtonKeys: Es,
          pressCustomButton: Es,
          moveReplayFreecam: Es,
          holdReplayFreecamVertical: Es,
          respawn: Es,
          wakeUp: Es,
          requestLeaderboard: Es,
          completeTask: Es,
          setServerCookie: Es,
          achievementRequest: Es,
          answerUiRequest: Es,
          chooseRewardedAd: Es,
          setCameraZoom: Es,
          setFreeCameraMovesFly: Es,
          setBlockHighlight: Es,
          setCrosshairInteractPrompt: Es,
          setLookSensitivity: Es,
          replayAction: Es,
          setReplayPlaying: Es,
          seekReplay: Es,
          setReplayCameraMode: Es,
          syncReplayCameraMode: Es,
          setReplayCameraKeyframe: Es,
          moveReplayCameraKeyframe: Es,
          deleteReplayCameraKeyframes: Es,
          setReplayPlaybackMark: Es,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Es,
          exportReplayVideo: Es,
          toggleRecording: Es,
          saveClip: Es,
          setRecorderPrefs: Es,
          setReplayViewerOpen: Es
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => us.c,
          worldCodeAiGameState: () => us.d
        },
        lookups: {
          localPos: () => Ks,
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
  45090: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Fs,
      f: () => ys,
      g: () => zs,
      h: () => Ds,
      j: () => gs
    });
    var us = Gs(43301),
      ns = Gs(394),
      cs = Gs(2335),
      Es = Gs(2349),
      Ks = Gs(5624),
      bs = Gs(40777),
      os = Gs(1593),
      Zs = Gs(39956),
      Us = Gs(7093),
      Ps = Gs(3853),
      xs = Gs(45094),
      qs = Gs(45096),
      ks = Gs(45131);
    let Qs = null;

    function Ms(ss) {
      const ws = new Map,
        Gs = Gs => {
          if ("string" !== typeof Gs) return;
          let us = ws.get(Gs);
          return void 0 === us && (us = ss(Gs), void 0 !== us && ws.set(Gs, us)), us
        };
      return new Proxy({}, {
        get: (ss, ws) => Gs(ws),
        has: (ss, ws) => void 0 !== Gs(ws)
      })
    }

    function ls(ss) {
      const ws = (0, Ks.c)(ss);
      return void 0 !== ws && (0, Ks.e)(ws) === ss
    }

    function Cs(ss) {
      var ws;
      const Gs = null === (ws = (0, Zs.h)()) || void 0 === ws ? void 0 : ws.tables;
      if (void 0 === Gs || !ls(ss)) return;
      const us = {
          displayName: Gs.getDisplayName(ss)
        },
        ns = Gs.getItemStat(ss, "description");
      void 0 !== ns && null !== ns && (us.description = ns);
      const {
        rootName: cs
      } = Gs.getMetaInfo(ss);
      cs !== ss && (us.rootName = cs);
      const Es = Gs.getItemStat(ss, "armourReduction");
      return void 0 !== Es && null !== Es && (us.armourReduction = Es), us
    }(0, Zs.u)((ss => {
      Qs = ss
    }));
    const ms = (0, Es.h)("DisplayName", "Description");

    function gs() {
      return Boolean(cs.e.get("useInventory") && cs.e.get("useFullInventory"))
    }
    let rs = null;
    const Ds = {
        inventory: function() {
          const ss = ks.d.states.inventory;
          let ws = null;
          const Gs = ss => {
            var Gs;
            return null === ss.chest ? ss : ((null === (Gs = ws) || void 0 === Gs ? void 0 : Gs.from) === ss && ws.chestVersion === (0, qs.b)() || (ws = {
              from: ss,
              chestVersion: (0, qs.b)(),
              view: {
                ...ss,
                chest: (0, qs.n)(ss.chest)
              }
            }), ws.view)
          };
          return {
            current: () => Gs(ss.current()),
            watch: ws => ss.watch((ss => {
              ws(Gs(ss))
            }))
          }
        }(),
        crafting: ks.d.states.crafting,
        stationItems: {
          current() {
            var ss;
            return (null === (ss = rs) || void 0 === ss ? void 0 : ss.namesVersion) !== (0, Ks.g)() && (rs = {
              namesVersion: (0, Ks.g)(),
              items: {
                enchantable: Ms((ss => {
                  const ws = (0, Ks.c)(ss);
                  return void 0 !== ws && null !== Qs && Qs.enchantmentPerksOf(ws).length > 0 || void 0
                })),
                salvageable: Ms((ss => !(!ls(ss) || null === (0, bs.e)(ss)) || void 0))
              }
            }), rs.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ss = null;
          const ws = () => {
            var ws;
            return (null === (ws = ss) || void 0 === ws ? void 0 : ws.namesVersion) !== (0, Ks.g)() && (ss = {
              namesVersion: (0, Ks.g)(),
              infos: Ms(Cs)
            }), ss.infos
          };
          return {
            current: ws,
            watch: Gs => (0, Es.r)((us => {
              us.some(ms) && (ss = null, Gs(ws()))
            }))
          }
        }(),
        creativeVisibility: (0, Es.l)((function() {
          const ss = {};
          for (const ns of null !== (ws = null === (Gs = Qs) || void 0 === Gs ? void 0 : Gs.creativeItemIds()) && void 0 !== ws ? ws : []) {
            var ws, Gs, Es, bs;
            const os = (0, Ks.e)(ns);
            if (void 0 === os) continue;
            const Zs = null !== (Es = cs.e.get((0, us.g)(os, "showInCreativeInven"))) && void 0 !== Es ? Es : null === (bs = Qs) || void 0 === bs ? void 0 : bs.showInCreativeInvenOf(ns);
            "boolean" === typeof Zs && (ss[os] = Zs)
          }
          return {
            publicLobby: (0, ns.C)((0, os.b)().lobbyName),
            shownInGame: ss
          }
        }), ["connectedGameChanged"], (0, Es.h)("ShowInCreativeInven")),
        fullInventory: (0, Es.l)(gs, [], (0, Es.i)("useInventory", "useFullInventory"))
      },
      ys = {
        inventoryDropRequested: ks.d.events.inventoryDropRequested,
        chestToggled: ks.d.events.chestToggled,
        chestRefreshed: ks.d.events.chestRefreshed,
        inventorySynced: ks.d.events.inventorySynced,
        enchantingTableOpened: ks.d.events.enchantingTableOpened
      },
      Fs = {
        removeInventoryItem: ks.d.commands.removeInventoryItem,
        swapInventorySlots: ks.d.commands.swapInventorySlots,
        moveInventoryItem: ks.d.commands.moveInventoryItem,
        quickMoveInventoryItem: ks.d.commands.quickMoveInventoryItem,
        closeChest: ks.d.commands.closeChest,
        setInventoryOpen(ss) {
          (0, Us.f)(Ps.D.InventoryOpen, ss ? Ps.D.InventoryOpen : 0)
        },
        focusCrafting: ks.d.commands.focusCrafting,
        craftRecipe: ks.d.commands.craftRecipe,
        salvageItem: ks.d.commands.salvageItem,
        enchantItem: ks.d.commands.enchantItem,
        changeIronChestPasskey(ss) {
          var ws;
          let {
            pos: Gs,
            mj: us
          } = ss;
          null === (ws = (0, Zs.h)()) || void 0 === ws || ws.send(xs.c.ChangeIronChestPasskey, (0, xs.h)({
            un: Gs,
            mj: us
          }))
        },
        openIronChest(ss) {
          var ws;
          let {
            pos: Gs,
            mj: us
          } = ss;
          null === (ws = (0, Zs.h)()) || void 0 === ws || ws.send(xs.c.OpenIronChest, (0, xs.B)({
            un: Gs,
            mj: us
          }))
        }
      },
      zs = {
        enchantingOffer: ks.d.queries.enchantingOffer
      }
  },
  39913: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      f: () => Zs,
      i: () => Es,
      m: () => ns,
      n: () => Ks,
      o: () => os
    });
    class us extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function ns(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const cs = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Es(ss) {
      var ws;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof us || ns(ss) && cs.test(null !== (ws = ss.stack) && void 0 !== ws ? ws : "")
    }

    function Ks(ss, ws) {
      if (Es(ss)) throw ss;
      console.error(ws, ss)
    }

    function bs(ss, ws, Gs, ns, cs) {
      if (ws % ns !== 0 || ws + Gs > ss.byteLength) throw new us(`${cs}: ${Gs} bytes at ${ws}, ${ns}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function os(ss, ws, Gs, us, ns) {
      return 0 === Gs ? null : (bs(ws, Gs, us * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, ns), new ss(ws, Gs, us))
    }

    function Zs(ss, ws, Gs, us, ns) {
      return 0 === ws ? null : (bs(ss, ws, Gs, us, ns), new DataView(ss, ws, Gs))
    }
  },
  39956: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      g: () => Ms,
      h: () => ks,
      j: () => Qs,
      m: () => Ps,
      q: () => xs,
      r: () => Zs,
      u: () => Us,
      y: () => qs
    });
    class us extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let ns = null,
      cs = null,
      Es = null;
    const Ks = [];
    let bs = null;

    function os(ss, ws) {
      try {
        ss(ws)
      } catch (Gs) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Gs)
      }
    }

    function Zs() {
      return bs
    }

    function Us(ss) {
      Ks.push(ss), null !== bs && os(ss, bs)
    }

    function Ps(ss) {
      return ns ??= Promise.all([Gs.e(94), Gs.e(127), Gs.e(97), Gs.e(180), Gs.e(101), Gs.e(251), Gs.e(289), Gs.e(280), Gs.e(125), Gs.e(105), Gs.e(104), Gs.e(146), Gs.e(346), Gs.e(275), Gs.e(347), Gs.e(250), Gs.e(55), Gs.e(188), Gs.e(118), Gs.e(232), Gs.e(147), Gs.e(348), Gs.e(78)]).then((() => Gs(46319))).then((ws => {
        ws.loadAudio(ss), bs = ws;
        for (const ss of Ks) os(ss, ws);
        return ws
      })).catch((ss => {
        throw ns = null, ss
      })), ns
    }
    async function xs(ss, ws) {
      try {
        const Gs = await Ps(ss);
        await Gs.loadClientGame(ws)
      } catch (Gs) {
        throw new us(Gs)
      }
    }

    function qs(ss, ws) {
      cs = {
        running: ss,
        shell: ws
      }
    }

    function ks() {
      return Es
    }
    async function Qs(ss) {
      const ws = cs;
      if ((null === ws || void 0 === ws ? void 0 : ws.running) !== ss) throw new Error("the core's session has ended");
      const Gs = await Ps(ws.shell.audio).catch((ss => {
        throw new us(ss)
      }));
      if (null !== Es) return Es;
      if (cs !== ws || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Es = Gs.startGameHost(ss, ws.shell), null === Es) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Es
    }

    function Ms() {
      null !== Es && (null !== bs ? bs.endGameHost(Es) : Es.closeGame()), Es = null, cs = null
    }
  },
  43301: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      g: () => Ks
    });
    var us = Gs(418),
      ns = Gs(6265);
    const cs = new Set(ns.o),
      Es = new Map;

    function Ks(ss, ws) {
      let Gs = Es.get(ws);
      void 0 === Gs && (Gs = new Map, Es.set(ws, Gs));
      let ns = Gs.get(ss);
      return void 0 === ns && (ns = `${ss}${(0,us.A)(ws)}`, Gs.set(ss, ns)), ns
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);