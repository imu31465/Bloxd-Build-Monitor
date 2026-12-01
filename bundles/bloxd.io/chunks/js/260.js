export const id = 260;
export const ids = [260];
export const modules = {
  42214: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      e: () => sr
    });
    const pr = "The world isn't loaded, so no blocks can be seen.",
      sr = "The world isn't loaded, so nothing in it can be seen."
  },
  41445: (rr, Lr, tr) => {
    function pr(rr) {
      return !(!rr.lobbyLeaderboardInfo && !rr.lobbyManage)
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  38957: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      c: () => pr
    });
    const pr = 3,
      sr = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38962: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      f: () => sr
    });
    let pr = () => null;

    function sr(rr) {
      pr = rr
    }

    function Kr(rr, Lr) {
      return pr(rr, Lr)
    }
  },
  43371: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => ar,
      h: () => wr,
      j: () => vr,
      n: () => er
    });
    var pr = tr(33),
      sr = tr(43374),
      Kr = tr(38416),
      Cr = tr(43378),
      br = tr(43366),
      kr = tr(43381),
      Sr = tr(43399);

    function Rr(rr) {
      var Lr, tr;
      const pr = (0, Kr.g)();
      return pr ? null === (Lr = (0, sr.b)(pr.api, rr[0], rr[1], rr[2])) || void 0 === Lr || null === (tr = Lr.persisted) || void 0 === tr ? void 0 : tr.shared : void 0
    }

    function Nr(rr) {
      return `${rr[0]},${rr[1]},${rr[2]}`
    }
    const yr = new Map;
    let qr = null,
      Br = 0;

    function ar() {
      return Br
    }

    function er(rr) {
      const Lr = null !== qr && qr.key === Nr(rr.pos) ? qr.type : null;
      if (null === Lr) return rr;
      let tr = null;
      if ("Iron" === Lr) {
        const {
          cachedPasskey: Lr,
          ...pr
        } = Zr(rr.pos);
        tr = {
          lb: null !== Lr && void 0 !== Lr ? Lr : [0, 0, 0, 0],
          ...pr
        }
      }
      return {
        ...rr,
        type: Lr,
        ironChest: tr
      }
    }

    function Zr(rr) {
      const Lr = Rr(rr),
        tr = null === Lr || void 0 === Lr ? void 0 : Lr.ownerDbId,
        pr = function(rr) {
          var Lr;
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr(rr);
          const pr = Nr(rr),
            sr = yr.get(pr);
          return sr ? sr.lastOpened < (null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.passkeyLastUpdated) && void 0 !== Lr ? Lr : 0) ? (yr.delete(pr), null) : [...sr.lb] : null
        }(rr, Lr);
      return void 0 === tr ? {
        cachedPasskey: pr
      } : {
        ownerDbId: tr,
        cachedPasskey: pr
      }
    }(0, Sr.m)(Cr.c, (rr => {
      const Lr = (0, kr.f)(Cr.c, rr);
      if (!(0, kr.d)(Lr) || Lr.ss) return;
      if (Br++, !Lr.zp || null === Lr.Ls) return void(qr = null);
      const tr = Nr(Lr.Ls);
      qr = {
        key: tr,
        type: Lr.rs
      }, null !== Lr.ps && yr.set(tr, {
        lb: [...Lr.ps],
        lastOpened: Date.now()
      })
    })), (0, Sr.h)((() => {
      yr.clear(), qr = null, Br++
    })), (0, Sr.l)((() => {
      null !== qr && (qr = null, Br++, pr.l.qN("chestToggleFromServer", !1, !0))
    }));
    const vr = {
        boardEditRequested: {
          watch: rr => (0, pr.o)("EditBoard", (Lr => {
            let {
              pos: tr
            } = Lr;
            if (null === tr) return void rr(null);
            const pr = (0, Kr.g)(),
              sr = (0, Kr.p)();
            pr && sr && rr(sr.readBoardToEdit(pr.api, pr.chunks, tr))
          }))
        },
        ironChestOpenRequested: {
          watch: rr => (0, pr.o)("OpenIronChest", (Lr => {
            let {
              pos: tr
            } = Lr;
            rr(function(rr) {
              return {
                pos: rr,
                ...Zr(rr)
              }
            }(tr))
          }))
        }
      },
      wr = {
        writeOnBoard(rr) {
          var Lr;
          let {
            pos: tr,
            text: pr,
            QC: sr,
            textSize: Cr
          } = rr;
          null === (Lr = (0, Kr.g)()) || void 0 === Lr || Lr.send(br.d.UpdateBoard, (0, br.cb)({
            hC: tr,
            mC: pr,
            QC: sr,
            VC: Cr
          }))
        },
        writeBook(rr) {
          var Lr;
          let {
            pages: tr,
            title: pr,
            published: sr
          } = rr;
          null === (Lr = (0, Kr.g)()) || void 0 === Lr || Lr.send(br.d.UpdateBook, (0, br.fb)({
            OC: tr,
            dC: pr,
            IC: sr
          }))
        },
        writeNameTag(rr) {
          var Lr;
          null === (Lr = (0, Kr.g)()) || void 0 === Lr || Lr.send(br.d.UpdateNameTag, rr)
        },
        setCustomLobbyBlock(rr) {
          let {
            pos: Lr,
            blockName: tr
          } = rr;
          const pr = (0, Kr.p)(),
            sr = (0, Kr.g)();
          pr && sr && sr.send(br.d.SetCustomLobbyBlock, (0, br.S)({
            Jb: pr.blockIdOf(tr),
            Tb: Lr
          }))
        }
      }
  },
  43410: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr,
      f: () => Cr,
      g: () => br
    });
    var pr = tr(43357),
      sr = tr(6067),
      Kr = tr(38416);

    function Cr() {
      var rr;
      const Lr = null === (rr = (0, Kr.g)()) || void 0 === rr ? void 0 : rr.api.localId;
      return void 0 === Lr || Lr === pr.bd ? null : String(Lr)
    }

    function br(rr) {
      const Lr = (0, Kr.g)();
      if (null !== Lr) return rr(Lr);
      let tr = null;
      const pr = (0, sr.w)((() => {
        const Lr = (0, Kr.g)();
        null !== Lr && null === tr && (pr(), tr = rr(Lr))
      }));
      return () => {
        var rr;
        pr(), null === (rr = tr) || void 0 === rr || rr()
      }
    }

    function kr(rr, Lr, tr) {
      return {
        current: () => {
          const tr = (0, Kr.g)();
          return null === tr ? Lr : rr(tr)()
        },
        watch: Lr => br((pr => {
          const sr = rr(pr);
          let Kr = sr();
          return Lr(Kr), tr((() => {
            const rr = sr();
            rr !== Kr && (Kr = rr, Lr(rr))
          }))
        }))
      }
    }
  },
  43401: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr
    });
    var pr = tr(38416),
      sr = tr(43410),
      Kr = tr(43418);

    function Cr() {
      var rr, Lr;
      return null !== (rr = null === (Lr = (0, pr.g)()) || void 0 === Lr ? void 0 : Lr.itemBridgeSources) && void 0 !== rr ? rr : Kr.e
    }

    function br(rr) {
      return {
        current: () => Cr().states[rr].current(),
        watch: Lr => (0, sr.g)((tr => {
          const pr = tr.itemBridgeSources.states[rr];
          return Lr(pr.current()), pr.watch(Lr)
        }))
      }
    }

    function kr(rr) {
      return {
        watch: Lr => (0, sr.g)((tr => tr.itemBridgeSources.events[rr].watch(Lr)))
      }
    }
    const Sr = {
      states: {
        inventory: br("inventory"),
        hotbar: br("hotbar"),
        crafting: br("crafting"),
        heldItemAim: br("heldItemAim")
      },
      events: {
        hotbarSlotRequested: kr("hotbarSlotRequested"),
        hotbarScrolled: kr("hotbarScrolled"),
        numberKeyPressed: kr("numberKeyPressed"),
        inventoryDropRequested: kr("inventoryDropRequested"),
        chestToggled: kr("chestToggled"),
        chestRefreshed: kr("chestRefreshed"),
        inventorySynced: kr("inventorySynced"),
        enchantingTableOpened: kr("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: rr => Cr().commands.selectHotbarSlot(rr),
        removeInventoryItem: rr => Cr().commands.removeInventoryItem(rr),
        swapInventorySlots: rr => Cr().commands.swapInventorySlots(rr),
        moveInventoryItem: rr => Cr().commands.moveInventoryItem(rr),
        quickMoveInventoryItem: rr => Cr().commands.quickMoveInventoryItem(rr),
        closeChest: rr => Cr().commands.closeChest(rr),
        focusCrafting: rr => Cr().commands.focusCrafting(rr),
        craftRecipe: rr => Cr().commands.craftRecipe(rr),
        salvageItem: rr => Cr().commands.salvageItem(rr),
        enchantItem: rr => Cr().commands.enchantItem(rr)
      },
      queries: {
        enchantingOffer: rr => Cr().queries.enchantingOffer(rr)
      }
    }
  },
  43418: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr
    });
    var pr = tr(42214),
      sr = tr(38957);

    function Kr(rr) {
      return {
        current: () => rr,
        watch: () => () => {}
      }
    }

    function Cr() {}
    const br = Object.freeze([0, 0, 0]),
      kr = {
        states: {
          health: Kr({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Kr({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Kr({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Kr({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Kr({}),
          creativeVisibility: Kr({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Kr(null),
          heldItemAim: Kr({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Kr(!1),
          gliderBoostFuel: Kr(0),
          flight: Kr({
            canFly: !1,
            flying: !1
          }),
          crafting: Kr({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Kr({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Kr({}),
          fullInventory: Kr(!1),
          crosshairTarget: Kr({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Kr(!0),
          freeCamera: Kr({
            allowed: !1,
            movesFly: !1
          }),
          replay: Kr(null),
          replayEdits: Kr(null),
          replayRecorder: Kr(sr.b),
          replayVideoExporting: Kr(!1)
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
          selectHotbarSlot: Cr,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Cr,
          setInventoryOpen: Cr,
          changeIronChestPasskey: Cr,
          dragReplayCamera: Cr,
          applyTemporaryThirdPerson: Cr,
          holdEmoteWheel: Cr,
          recordFlyingMiddleText: Cr,
          focusCrafting: Cr,
          craftRecipe: () => ({
            Xb: 0,
            lC: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Cr,
          setShopOpen: Cr,
          buyShopItem: Cr,
          lobbyManage: Cr,
          sendChatMessage: () => !1,
          ignorePlayer: Cr,
          reportPlayer: Cr,
          reportWorldCodeChat: Cr,
          requestDiscordReportKey: Cr,
          reportLobbyOrGame: Cr,
          playEmote: Cr,
          updateMyCosmetic: Cr,
          writeOnBoard: Cr,
          writeBook: Cr,
          writeNameTag: Cr,
          setCustomLobbyBlock: Cr,
          openIronChest: Cr,
          sendCodeCollab: Cr,
          clickCodeBlock: Cr,
          bindCustomButtonKeys: Cr,
          pressCustomButton: Cr,
          moveReplayFreecam: Cr,
          holdReplayFreecamVertical: Cr,
          respawn: Cr,
          wakeUp: Cr,
          requestLeaderboard: Cr,
          completeTask: Cr,
          setServerCookie: Cr,
          achievementRequest: Cr,
          answerUiRequest: Cr,
          chooseRewardedAd: Cr,
          setCameraZoom: Cr,
          setFreeCameraMovesFly: Cr,
          setBlockHighlight: Cr,
          setCrosshairInteractPrompt: Cr,
          setLookSensitivity: Cr,
          replayAction: Cr,
          setReplayPlaying: Cr,
          seekReplay: Cr,
          setReplayCameraMode: Cr,
          syncReplayCameraMode: Cr,
          setReplayCameraKeyframe: Cr,
          moveReplayCameraKeyframe: Cr,
          deleteReplayCameraKeyframes: Cr,
          setReplayPlaybackMark: Cr,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Cr,
          exportReplayVideo: Cr,
          toggleRecording: Cr,
          saveClip: Cr,
          setRecorderPrefs: Cr,
          setReplayViewerOpen: Cr
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => pr.b,
          worldCodeAiGameState: () => pr.e
        },
        lookups: {
          localPos: () => br,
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
  43361: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => fr,
      h: () => lr,
      l: () => ur,
      o: () => cr,
      q: () => jr
    });
    var pr = tr(41614),
      sr = tr(1362),
      Kr = tr(2266),
      Cr = tr(2275),
      br = tr(4846),
      kr = tr(38962),
      Sr = tr(1516),
      Rr = tr(38416),
      Nr = tr(6096),
      yr = tr(3609),
      qr = tr(43366),
      Br = tr(43371),
      ar = tr(43401);
    let er = null;

    function Zr(rr) {
      const Lr = new Map,
        tr = tr => {
          if ("string" !== typeof tr) return;
          let pr = Lr.get(tr);
          return void 0 === pr && (pr = rr(tr), void 0 !== pr && Lr.set(tr, pr)), pr
        };
      return new Proxy({}, {
        get: (rr, Lr) => tr(Lr),
        has: (rr, Lr) => void 0 !== tr(Lr)
      })
    }

    function vr(rr) {
      const Lr = (0, br.c)(rr);
      return void 0 !== Lr && (0, br.d)(Lr) === rr
    }

    function wr(rr) {
      var Lr;
      const tr = null === (Lr = (0, Rr.g)()) || void 0 === Lr ? void 0 : Lr.tables;
      if (void 0 === tr || !vr(rr)) return;
      const pr = {
          displayName: tr.getDisplayName(rr)
        },
        sr = tr.getItemStat(rr, "description");
      void 0 !== sr && null !== sr && (pr.description = sr);
      const {
        rootName: Kr
      } = tr.getMetaInfo(rr);
      Kr !== rr && (pr.rootName = Kr);
      const Cr = tr.getItemStat(rr, "armourReduction");
      return void 0 !== Cr && null !== Cr && (pr.armourReduction = Cr), pr
    }(0, Rr.q)((rr => {
      er = rr
    }));
    const xr = (0, Cr.j)("DisplayName", "Description");

    function jr() {
      return Boolean(Kr.e.get("useInventory") && Kr.e.get("useFullInventory"))
    }
    let gr = null;
    const cr = {
        inventory: function() {
          const rr = ar.b.states.inventory;
          let Lr = null;
          const tr = rr => {
            var tr;
            return null === rr.chest ? rr : ((null === (tr = Lr) || void 0 === tr ? void 0 : tr.from) === rr && Lr.chestVersion === (0, Br.e)() || (Lr = {
              from: rr,
              chestVersion: (0, Br.e)(),
              view: {
                ...rr,
                chest: (0, Br.n)(rr.chest)
              }
            }), Lr.view)
          };
          return {
            current: () => tr(rr.current()),
            watch: Lr => rr.watch((rr => {
              Lr(tr(rr))
            }))
          }
        }(),
        crafting: ar.b.states.crafting,
        stationItems: {
          current() {
            var rr;
            return (null === (rr = gr) || void 0 === rr ? void 0 : rr.namesVersion) !== (0, br.e)() && (gr = {
              namesVersion: (0, br.e)(),
              items: {
                enchantable: Zr((rr => {
                  const Lr = (0, br.c)(rr);
                  return void 0 !== Lr && null !== er && er.enchantmentPerksOf(Lr).length > 0 || void 0
                })),
                salvageable: Zr((rr => !(!vr(rr) || null === (0, kr.d)(rr)) || void 0))
              }
            }), gr.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let rr = null;
          const Lr = () => {
            var Lr;
            return (null === (Lr = rr) || void 0 === Lr ? void 0 : Lr.namesVersion) !== (0, br.e)() && (rr = {
              namesVersion: (0, br.e)(),
              infos: Zr(wr)
            }), rr.infos
          };
          return {
            current: Lr,
            watch: tr => (0, Cr.s)((pr => {
              pr.some(xr) && (rr = null, tr(Lr()))
            }))
          }
        }(),
        creativeVisibility: (0, Cr.n)((function() {
          const rr = {};
          for (const sr of null !== (Lr = null === (tr = er) || void 0 === tr ? void 0 : tr.creativeItemIds()) && void 0 !== Lr ? Lr : []) {
            var Lr, tr, Cr, kr;
            const Sr = (0, br.d)(sr);
            if (void 0 === Sr) continue;
            const Rr = null !== (Cr = Kr.e.get((0, pr.d)(Sr, "showInCreativeInven"))) && void 0 !== Cr ? Cr : null === (kr = er) || void 0 === kr ? void 0 : kr.showInCreativeInvenOf(sr);
            "boolean" === typeof Rr && (rr[Sr] = Rr)
          }
          return {
            publicLobby: (0, sr.J)((0, Sr.b)().lobbyName),
            shownInGame: rr
          }
        }), ["connectedGameChanged"], (0, Cr.j)("ShowInCreativeInven")),
        fullInventory: (0, Cr.n)(jr, [], (0, Cr.m)("useInventory", "useFullInventory"))
      },
      lr = {
        inventoryDropRequested: ar.b.events.inventoryDropRequested,
        chestToggled: ar.b.events.chestToggled,
        chestRefreshed: ar.b.events.chestRefreshed,
        inventorySynced: ar.b.events.inventorySynced,
        enchantingTableOpened: ar.b.events.enchantingTableOpened
      },
      fr = {
        removeInventoryItem: ar.b.commands.removeInventoryItem,
        swapInventorySlots: ar.b.commands.swapInventorySlots,
        moveInventoryItem: ar.b.commands.moveInventoryItem,
        quickMoveInventoryItem: ar.b.commands.quickMoveInventoryItem,
        closeChest: ar.b.commands.closeChest,
        setInventoryOpen(rr) {
          (0, Nr.i)(yr.v.InventoryOpen, rr ? yr.v.InventoryOpen : 0)
        },
        focusCrafting: ar.b.commands.focusCrafting,
        craftRecipe: ar.b.commands.craftRecipe,
        salvageItem: ar.b.commands.salvageItem,
        enchantItem: ar.b.commands.enchantItem,
        changeIronChestPasskey(rr) {
          var Lr;
          let {
            pos: tr,
            lb: pr
          } = rr;
          null === (Lr = (0, Rr.g)()) || void 0 === Lr || Lr.send(qr.d.ChangeIronChestPasskey, (0, qr.l)({
            Ls: tr,
            lb: pr
          }))
        },
        openIronChest(rr) {
          var Lr;
          let {
            pos: tr,
            lb: pr
          } = rr;
          null === (Lr = (0, Rr.g)()) || void 0 === Lr || Lr.send(qr.d.OpenIronChest, (0, qr.J)({
            Ls: tr,
            lb: pr
          }))
        }
      },
      ur = {
        enchantingOffer: ar.b.queries.enchantingOffer
      }
  },
  38376: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      g: () => Rr,
      i: () => Cr,
      l: () => sr,
      o: () => br,
      r: () => Sr
    });
    class pr extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sr(rr) {
      return rr instanceof RangeError && /call stack/i.test(rr.message) || rr instanceof Error && "InternalError" === rr.name && /recursion/i.test(rr.message)
    }
    const Kr = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Cr(rr) {
      var Lr;
      return rr instanceof WebAssembly.RuntimeError || rr instanceof pr || sr(rr) && Kr.test(null !== (Lr = rr.stack) && void 0 !== Lr ? Lr : "")
    }

    function br(rr, Lr) {
      if (Cr(rr)) throw rr;
      console.error(Lr, rr)
    }

    function kr(rr, Lr, tr, sr, Kr) {
      if (Lr % sr !== 0 || Lr + tr > rr.byteLength) throw new pr(`${Kr}: ${tr} bytes at ${Lr}, ${sr}-aligned, outside ${rr.byteLength} bytes of memory`)
    }

    function Sr(rr, Lr, tr, pr, sr) {
      return 0 === tr ? null : (kr(Lr, tr, pr * rr.BYTES_PER_ELEMENT, rr.BYTES_PER_ELEMENT, sr), new rr(Lr, tr, pr))
    }

    function Rr(rr, Lr, tr, pr, sr) {
      return 0 === Lr ? null : (kr(rr, Lr, tr, pr, sr), new DataView(rr, Lr, tr))
    }
  },
  38416: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      f: () => Zr,
      g: () => ar,
      j: () => er,
      m: () => yr,
      o: () => qr,
      p: () => Rr,
      q: () => Nr,
      s: () => Br
    });
    class pr extends Error {
      constructor(rr) {
        super(`the join's code did not load: ${rr instanceof Error?rr.message:String(rr)}`, {
          cause: rr
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === rr || void 0 === rr ? void 0 : rr.request
      }
    }
    let sr = null,
      Kr = null,
      Cr = null;
    const br = [];
    let kr = null;

    function Sr(rr, Lr) {
      try {
        rr(Lr)
      } catch (tr) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", tr)
      }
    }

    function Rr() {
      return kr
    }

    function Nr(rr) {
      br.push(rr), null !== kr && Sr(rr, kr)
    }

    function yr(rr) {
      return sr ??= Promise.all([tr.e(89), tr.e(119), tr.e(92), tr.e(177), tr.e(95), tr.e(236), tr.e(268), tr.e(118), tr.e(257), tr.e(136), tr.e(98), tr.e(320), tr.e(97), tr.e(235), tr.e(53), tr.e(190), tr.e(222), tr.e(224), tr.e(293), tr.e(137), tr.e(110), tr.e(73)]).then((() => tr(44485))).then((Lr => {
        Lr.loadAudio(rr), kr = Lr;
        for (const rr of br) Sr(rr, Lr);
        return Lr
      })).catch((rr => {
        throw sr = null, rr
      })), sr
    }
    async function qr(rr, Lr) {
      try {
        const tr = await yr(rr);
        await tr.loadClientGame(Lr)
      } catch (tr) {
        throw new pr(tr)
      }
    }

    function Br(rr, Lr) {
      Kr = {
        running: rr,
        shell: Lr
      }
    }

    function ar() {
      return Cr
    }
    async function er(rr) {
      const Lr = Kr;
      if ((null === Lr || void 0 === Lr ? void 0 : Lr.running) !== rr) throw new Error("the core's session has ended");
      const tr = await yr(Lr.shell.audio).catch((rr => {
        throw new pr(rr)
      }));
      if (null !== Cr) return Cr;
      if (Kr !== Lr || rr.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Cr = tr.startGameHost(rr, Lr.shell), null === Cr) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Cr
    }

    function Zr() {
      null !== Cr && (null !== kr ? kr.endGameHost(Cr) : Cr.closeGame()), Cr = null, Kr = null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);