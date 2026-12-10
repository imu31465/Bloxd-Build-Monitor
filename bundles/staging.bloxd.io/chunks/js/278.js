export const id = 278;
export const ids = [278];
export const modules = {
  41953: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf,
      e: () => ef
    });
    const bf = "The world isn't loaded, so no blocks can be seen.",
      ef = "The world isn't loaded, so nothing in it can be seen."
  },
  41971: (ff, tf, If) => {
    function bf(ff) {
      return !(!ff.lobbyLeaderboardInfo && !ff.lobbyManage)
    }
    If.d(tf, {
      c: () => bf
    })
  },
  41891: (ff, tf, If) => {
    If.d(tf, {
      d: () => of,
      e: () => Jf,
      i: () => Uf,
      k: () => Cf
    });
    var bf = If(28),
      ef = If(41900),
      Lf = If(39900),
      nf = If(41904),
      Ef = If(41884),
      af = If(41908),
      df = If(41923);

    function sf(ff) {
      var tf, If;
      const bf = (0, Lf.i)();
      return bf ? null === (tf = (0, ef.b)(bf.api, ff[0], ff[1], ff[2])) || void 0 === tf || null === (If = tf.persisted) || void 0 === If ? void 0 : If.shared : void 0
    }

    function Df(ff) {
      return `${ff[0]},${ff[1]},${ff[2]}`
    }
    const zf = new Map;
    let uf = null,
      Xf = 0;

    function of() {
      return Xf
    }

    function Cf(ff) {
      const tf = null !== uf && uf.key === Df(ff.pos) ? uf.type : null;
      if (null === tf) return ff;
      let If = null;
      if ("Iron" === tf) {
        const {
          cachedPasskey: tf,
          ...bf
        } = wf(ff.pos);
        If = {
          Aa: null !== tf && void 0 !== tf ? tf : [0, 0, 0, 0],
          ...bf
        }
      }
      return {
        ...ff,
        type: tf,
        ironChest: If
      }
    }

    function wf(ff) {
      const tf = sf(ff),
        If = null === tf || void 0 === tf ? void 0 : tf.ownerDbId,
        bf = function(ff) {
          var tf;
          let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sf(ff);
          const bf = Df(ff),
            ef = zf.get(bf);
          return ef ? ef.lastOpened < (null !== (tf = null === If || void 0 === If ? void 0 : If.passkeyLastUpdated) && void 0 !== tf ? tf : 0) ? (zf.delete(bf), null) : [...ef.Aa] : null
        }(ff, tf);
      return void 0 === If ? {
        cachedPasskey: bf
      } : {
        ownerDbId: If,
        cachedPasskey: bf
      }
    }(0, df.g)(nf.d, (ff => {
      const tf = (0, af.f)(nf.d, ff);
      if (!(0, af.c)(tf) || tf.Pt) return;
      if (Xf++, !tf.Yt || null === tf.jt) return void(uf = null);
      const If = Df(tf.jt);
      uf = {
        key: If,
        type: tf.Vt
      }, null !== tf.Rt && zf.set(If, {
        Aa: [...tf.Rt],
        lastOpened: Date.now()
      })
    })), (0, df.d)((() => {
      zf.clear(), uf = null, Xf++
    })), (0, df.f)((() => {
      null !== uf && (uf = null, Xf++, bf.f.Os("chestToggleFromServer", !1, !0))
    }));
    const Uf = {
        boardEditRequested: {
          watch: ff => (0, bf.g)("EditBoard", (tf => {
            let {
              pos: If
            } = tf;
            if (null === If) return void ff(null);
            const bf = (0, Lf.i)(),
              ef = (0, Lf.u)();
            bf && ef && ff(ef.readBoardToEdit(bf.api, bf.chunks, If))
          }))
        },
        ironChestOpenRequested: {
          watch: ff => (0, bf.g)("OpenIronChest", (tf => {
            let {
              pos: If
            } = tf;
            ff(function(ff) {
              return {
                pos: ff,
                ...wf(ff)
              }
            }(If))
          }))
        }
      },
      Jf = {
        writeOnBoard(ff) {
          var tf;
          let {
            pos: If,
            text: bf,
            Xd: ef,
            textSize: nf
          } = ff;
          null === (tf = (0, Lf.i)()) || void 0 === tf || tf.send(Ef.d.UpdateBoard, (0, Ef.db)({
            zd: If,
            ud: bf,
            Xd: ef,
            od: nf
          }))
        },
        writeBook(ff) {
          var tf;
          let {
            pages: If,
            title: bf,
            published: ef
          } = ff;
          null === (tf = (0, Lf.i)()) || void 0 === tf || tf.send(Ef.d.UpdateBook, (0, Ef.eb)({
            Is: If,
            bs: bf,
            es: ef
          }))
        },
        writeNameTag(ff) {
          var tf;
          null === (tf = (0, Lf.i)()) || void 0 === tf || tf.send(Ef.d.UpdateNameTag, ff)
        },
        setCustomLobbyBlock(ff) {
          let {
            pos: tf,
            blockName: If
          } = ff;
          const bf = (0, Lf.u)(),
            ef = (0, Lf.i)();
          bf && ef && ef.send(Ef.d.SetCustomLobbyBlock, (0, Ef.Q)({
            Rc: bf.blockIdOf(If),
            jc: tf
          }))
        }
      }
  },
  41937: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      e: () => nf,
      g: () => Ef
    });
    var bf = If(41866),
      ef = If(6953),
      Lf = If(39900);

    function nf() {
      var ff;
      const tf = null === (ff = (0, Lf.i)()) || void 0 === ff ? void 0 : ff.api.localId;
      return void 0 === tf || tf === bf.sd ? null : String(tf)
    }

    function Ef(ff) {
      const tf = (0, Lf.i)();
      if (null !== tf) return ff(tf);
      let If = null;
      const bf = (0, ef.q)((() => {
        const tf = (0, Lf.i)();
        null !== tf && null === If && (bf(), If = ff(tf))
      }));
      return () => {
        var ff;
        bf(), null === (ff = If) || void 0 === ff || ff()
      }
    }

    function af(ff, tf, If) {
      return {
        current: () => {
          const If = (0, Lf.i)();
          return null === If ? tf : ff(If)()
        },
        watch: tf => Ef((bf => {
          const ef = ff(bf);
          let Lf = ef();
          return tf(Lf), If((() => {
            const ff = ef();
            ff !== Lf && (Lf = ff, tf(ff))
          }))
        }))
      }
    }
  },
  41932: (ff, tf, If) => {
    If.d(tf, {
      e: () => df
    });
    var bf = If(39900),
      ef = If(41937),
      Lf = If(41945);

    function nf() {
      var ff, tf;
      return null !== (ff = null === (tf = (0, bf.i)()) || void 0 === tf ? void 0 : tf.itemBridgeSources) && void 0 !== ff ? ff : Lf.b
    }

    function Ef(ff) {
      return {
        current: () => nf().states[ff].current(),
        watch: tf => (0, ef.g)((If => {
          const bf = If.itemBridgeSources.states[ff];
          return tf(bf.current()), bf.watch(tf)
        }))
      }
    }

    function af(ff) {
      return {
        watch: tf => (0, ef.g)((If => If.itemBridgeSources.events[ff].watch(tf)))
      }
    }
    const df = {
      states: {
        inventory: Ef("inventory"),
        hotbar: Ef("hotbar"),
        crafting: Ef("crafting"),
        heldItemAim: Ef("heldItemAim")
      },
      events: {
        hotbarSlotRequested: af("hotbarSlotRequested"),
        hotbarScrolled: af("hotbarScrolled"),
        numberKeyPressed: af("numberKeyPressed"),
        inventoryDropRequested: af("inventoryDropRequested"),
        chestToggled: af("chestToggled"),
        chestRefreshed: af("chestRefreshed"),
        inventorySynced: af("inventorySynced"),
        enchantingTableOpened: af("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ff => nf().commands.selectHotbarSlot(ff),
        removeInventoryItem: ff => nf().commands.removeInventoryItem(ff),
        swapInventorySlots: ff => nf().commands.swapInventorySlots(ff),
        moveInventoryItem: ff => nf().commands.moveInventoryItem(ff),
        quickMoveInventoryItem: ff => nf().commands.quickMoveInventoryItem(ff),
        closeChest: ff => nf().commands.closeChest(ff),
        focusCrafting: ff => nf().commands.focusCrafting(ff),
        craftRecipe: ff => nf().commands.craftRecipe(ff),
        salvageItem: ff => nf().commands.salvageItem(ff),
        enchantItem: ff => nf().commands.enchantItem(ff)
      },
      queries: {
        enchantingOffer: ff => nf().queries.enchantingOffer(ff)
      }
    }
  },
  41945: (ff, tf, If) => {
    If.d(tf, {
      b: () => af
    });
    var bf = If(41953),
      ef = If(40610);

    function Lf(ff) {
      return {
        current: () => ff,
        watch: () => () => {}
      }
    }

    function nf() {}
    const Ef = Object.freeze([0, 0, 0]),
      af = {
        states: {
          health: Lf({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Lf({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Lf({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Lf({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Lf({}),
          creativeVisibility: Lf({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Lf(null),
          heldItemAim: Lf({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Lf(!1),
          gliderBoostFuel: Lf(0),
          flight: Lf({
            canFly: !1,
            flying: !1
          }),
          crafting: Lf({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Lf({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Lf({}),
          fullInventory: Lf(!1),
          crosshairTarget: Lf({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Lf(!0),
          freeCamera: Lf({
            allowed: !1,
            movesFly: !1
          }),
          replay: Lf(null),
          replayEdits: Lf(null),
          replayRecorder: Lf(ef.c),
          replayVideoExporting: Lf(!1)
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
          selectHotbarSlot: nf,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: nf,
          setInventoryOpen: nf,
          changeIronChestPasskey: nf,
          dragReplayCamera: nf,
          applyTemporaryThirdPerson: nf,
          holdEmoteWheel: nf,
          recordFlyingMiddleText: nf,
          focusCrafting: nf,
          craftRecipe: () => ({
            dd: 0,
            zc: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: nf,
          setShopOpen: nf,
          buyShopItem: nf,
          saveBedwarsQuickBuy: nf,
          lobbyManage: nf,
          sendChatMessage: () => !1,
          ignorePlayer: nf,
          reportPlayer: nf,
          reportWorldCodeChat: nf,
          requestDiscordReportKey: nf,
          reportLobbyOrGame: nf,
          playEmote: nf,
          updateMyCosmetic: nf,
          writeOnBoard: nf,
          writeBook: nf,
          writeNameTag: nf,
          setCustomLobbyBlock: nf,
          openIronChest: nf,
          sendCodeCollab: nf,
          clickCodeBlock: nf,
          bindCustomButtonKeys: nf,
          pressCustomButton: nf,
          moveReplayFreecam: nf,
          holdReplayFreecamVertical: nf,
          respawn: nf,
          wakeUp: nf,
          requestLeaderboard: nf,
          completeTask: nf,
          setServerCookie: nf,
          achievementRequest: nf,
          answerUiRequest: nf,
          chooseRewardedAd: nf,
          setCameraZoom: nf,
          setFreeCameraMovesFly: nf,
          setBlockHighlight: nf,
          setCrosshairInteractPrompt: nf,
          setLookSensitivity: nf,
          replayAction: nf,
          setReplayPlaying: nf,
          seekReplay: nf,
          setReplayCameraMode: nf,
          syncReplayCameraMode: nf,
          setReplayCameraKeyframe: nf,
          moveReplayCameraKeyframe: nf,
          deleteReplayCameraKeyframes: nf,
          setReplayPlaybackMark: nf,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: nf,
          exportReplayVideo: nf,
          toggleRecording: nf,
          saveClip: nf,
          setRecorderPrefs: nf,
          setReplayViewerOpen: nf
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => bf.b,
          worldCodeAiGameState: () => bf.e
        },
        lookups: {
          localPos: () => Ef,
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
  41875: (ff, tf, If) => {
    If.d(tf, {
      b: () => lf,
      e: () => Kf,
      h: () => Bf,
      l: () => kf,
      n: () => Tf
    });
    var bf = If(41959),
      ef = If(429),
      Lf = If(2439),
      nf = If(2445),
      Ef = If(5567),
      af = If(40613),
      df = If(1628),
      sf = If(39900),
      Df = If(6974),
      zf = If(3924),
      uf = If(41884),
      Xf = If(41891),
      of = If(41932);
    let Cf = null;

    function wf(ff) {
      const tf = new Map,
        If = If => {
          if ("string" !== typeof If) return;
          let bf = tf.get(If);
          return void 0 === bf && (bf = ff(If), void 0 !== bf && tf.set(If, bf)), bf
        };
      return new Proxy({}, {
        get: (ff, tf) => If(tf),
        has: (ff, tf) => void 0 !== If(tf)
      })
    }

    function Uf(ff) {
      const tf = (0, Ef.e)(ff);
      return void 0 !== tf && (0, Ef.h)(tf) === ff
    }

    function Jf(ff) {
      var tf;
      const If = null === (tf = (0, sf.i)()) || void 0 === tf ? void 0 : tf.tables;
      if (void 0 === If || !Uf(ff)) return;
      const bf = {
          displayName: If.getDisplayName(ff)
        },
        ef = If.getItemStat(ff, "description");
      void 0 !== ef && null !== ef && (bf.description = ef);
      const {
        rootName: Lf
      } = If.getMetaInfo(ff);
      Lf !== ff && (bf.rootName = Lf);
      const nf = If.getItemStat(ff, "armourReduction");
      return void 0 !== nf && null !== nf && (bf.armourReduction = nf), bf
    }(0, sf.w)((ff => {
      Cf = ff
    }));
    const rf = (0, nf.e)("DisplayName", "Description");

    function Tf() {
      return Boolean(Lf.d.get("useInventory") && Lf.d.get("useFullInventory"))
    }
    let Of = null;
    const kf = {
        inventory: function() {
          const ff = of.e.states.inventory;
          let tf = null;
          const If = ff => {
            var If;
            return null === ff.chest ? ff : ((null === (If = tf) || void 0 === If ? void 0 : If.from) === ff && tf.chestVersion === (0, Xf.d)() || (tf = {
              from: ff,
              chestVersion: (0, Xf.d)(),
              view: {
                ...ff,
                chest: (0, Xf.k)(ff.chest)
              }
            }), tf.view)
          };
          return {
            current: () => If(ff.current()),
            watch: tf => ff.watch((ff => {
              tf(If(ff))
            }))
          }
        }(),
        crafting: of.e.states.crafting,
        stationItems: {
          current() {
            var ff;
            return (null === (ff = Of) || void 0 === ff ? void 0 : ff.namesVersion) !== (0, Ef.l)() && (Of = {
              namesVersion: (0, Ef.l)(),
              items: {
                enchantable: wf((ff => {
                  const tf = (0, Ef.e)(ff);
                  return void 0 !== tf && null !== Cf && Cf.enchantmentPerksOf(tf).length > 0 || void 0
                })),
                salvageable: wf((ff => !(!Uf(ff) || null === (0, af.d)(ff)) || void 0))
              }
            }), Of.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ff = null;
          const tf = () => {
            var tf;
            return (null === (tf = ff) || void 0 === tf ? void 0 : tf.namesVersion) !== (0, Ef.l)() && (ff = {
              namesVersion: (0, Ef.l)(),
              infos: wf(Jf)
            }), ff.infos
          };
          return {
            current: tf,
            watch: If => (0, nf.p)((bf => {
              bf.some(rf) && (ff = null, If(tf()))
            }))
          }
        }(),
        creativeVisibility: (0, nf.j)((function() {
          const ff = {};
          for (const ef of null !== (tf = null === (If = Cf) || void 0 === If ? void 0 : If.creativeItemIds()) && void 0 !== tf ? tf : []) {
            var tf, If, nf, af;
            const df = (0, Ef.h)(ef);
            if (void 0 === df) continue;
            const sf = null !== (nf = Lf.d.get((0, bf.g)(df, "showInCreativeInven"))) && void 0 !== nf ? nf : null === (af = Cf) || void 0 === af ? void 0 : af.showInCreativeInvenOf(ef);
            "boolean" === typeof sf && (ff[df] = sf)
          }
          return {
            publicLobby: (0, ef.w)((0, df.c)().lobbyName),
            shownInGame: ff
          }
        }), ["connectedGameChanged"], (0, nf.e)("ShowInCreativeInven")),
        fullInventory: (0, nf.j)(Tf, [], (0, nf.h)("useInventory", "useFullInventory"))
      },
      Kf = {
        inventoryDropRequested: of.e.events.inventoryDropRequested,
        chestToggled: of.e.events.chestToggled,
        chestRefreshed: of.e.events.chestRefreshed,
        inventorySynced: of.e.events.inventorySynced,
        enchantingTableOpened: of.e.events.enchantingTableOpened
      },
      lf = {
        removeInventoryItem: of.e.commands.removeInventoryItem,
        swapInventorySlots: of.e.commands.swapInventorySlots,
        moveInventoryItem: of.e.commands.moveInventoryItem,
        quickMoveInventoryItem: of.e.commands.quickMoveInventoryItem,
        closeChest: of.e.commands.closeChest,
        setInventoryOpen(ff) {
          (0, Df.h)(zf.x.InventoryOpen, ff ? zf.x.InventoryOpen : 0)
        },
        focusCrafting: of.e.commands.focusCrafting,
        craftRecipe: of.e.commands.craftRecipe,
        salvageItem: of.e.commands.salvageItem,
        enchantItem: of.e.commands.enchantItem,
        changeIronChestPasskey(ff) {
          var tf;
          let {
            pos: If,
            Aa: bf
          } = ff;
          null === (tf = (0, sf.i)()) || void 0 === tf || tf.send(uf.d.ChangeIronChestPasskey, (0, uf.n)({
            jt: If,
            Aa: bf
          }))
        },
        openIronChest(ff) {
          var tf;
          let {
            pos: If,
            Aa: bf
          } = ff;
          null === (tf = (0, sf.i)()) || void 0 === tf || tf.send(uf.d.OpenIronChest, (0, uf.J)({
            jt: If,
            Aa: bf
          }))
        }
      },
      Bf = {
        enchantingOffer: of.e.queries.enchantingOffer
      }
  },
  39865: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf,
      f: () => sf,
      h: () => nf,
      k: () => ef,
      m: () => Ef,
      o: () => df
    });
    class bf extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function ef(ff) {
      return ff instanceof RangeError && /call stack/i.test(ff.message) || ff instanceof Error && "InternalError" === ff.name && /recursion/i.test(ff.message)
    }
    const Lf = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function nf(ff) {
      var tf;
      return ff instanceof WebAssembly.RuntimeError || ff instanceof bf || ef(ff) && Lf.test(null !== (tf = ff.stack) && void 0 !== tf ? tf : "")
    }

    function Ef(ff, tf) {
      if (nf(ff)) throw ff;
      console.error(tf, ff)
    }

    function af(ff, tf, If, ef, Lf) {
      if (tf % ef !== 0 || tf + If > ff.byteLength) throw new bf(`${Lf}: ${If} bytes at ${tf}, ${ef}-aligned, outside ${ff.byteLength} bytes of memory`)
    }

    function df(ff, tf, If, bf, ef) {
      return 0 === If ? null : (af(tf, If, bf * ff.BYTES_PER_ELEMENT, ff.BYTES_PER_ELEMENT, ef), new ff(tf, If, bf))
    }

    function sf(ff, tf, If, bf, ef) {
      return 0 === tf ? null : (af(ff, tf, If, bf, ef), new DataView(ff, tf, If))
    }
  },
  39900: (ff, tf, If) => {
    If.d(tf, {
      A: () => Xf,
      d: () => bf,
      f: () => wf,
      i: () => of,
      m: () => Cf,
      p: () => zf,
      r: () => uf,
      u: () => sf,
      w: () => Df
    });
    class bf extends Error {
      constructor(ff) {
        super(`the join's code did not load: ${ff instanceof Error?ff.message:String(ff)}`, {
          cause: ff
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ff || void 0 === ff ? void 0 : ff.request
      }
    }
    let ef = null,
      Lf = null,
      nf = null;
    const Ef = [];
    let af = null;

    function df(ff, tf) {
      try {
        ff(tf)
      } catch (If) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", If)
      }
    }

    function sf() {
      return af
    }

    function Df(ff) {
      null === af ? Ef.push(ff) : df(ff, af)
    }

    function zf(ff) {
      return ef ??= Promise.all([If.e(97), If.e(131), If.e(190), If.e(104), If.e(253), If.e(284), If.e(129), If.e(272), If.e(308), If.e(125), If.e(309), If.e(118), If.e(251), If.e(107), If.e(56), If.e(122), If.e(198), If.e(290), If.e(152), If.e(310), If.e(79)]).then((() => If(44191))).then((tf => {
        tf.loadAudio(ff), af = tf;
        for (const ff of Ef.splice(0)) df(ff, tf);
        return tf
      })).catch((ff => {
        throw ef = null, ff
      })), ef
    }
    async function uf(ff, tf) {
      try {
        const If = await zf(ff);
        await If.loadClientGame(tf)
      } catch (If) {
        throw new bf(If)
      }
    }

    function Xf(ff, tf) {
      Lf = {
        running: ff,
        shell: tf
      }
    }

    function of() {
      return nf
    }
    async function Cf(ff) {
      const tf = Lf;
      if ((null === tf || void 0 === tf ? void 0 : tf.running) !== ff) throw new Error("the core's session has ended");
      const If = await zf(tf.shell.audio).catch((ff => {
        throw new bf(ff)
      }));
      if (null !== nf) return nf;
      if (Lf !== tf || ff.isStopped) throw new Error("the core stopped while the game code loaded");
      if (nf = If.startGameHost(ff, tf.shell), null === nf) throw new Error("the core's shared tables didn't read, so the game can't start");
      return nf
    }

    function wf() {
      null !== nf && (null !== af ? af.endGameHost(nf) : nf.closeGame()), nf = null, Lf = null
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);