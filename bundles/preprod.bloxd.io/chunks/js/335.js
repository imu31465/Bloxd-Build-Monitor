export const id = 335;
export const ids = [335];
export const modules = {
  44712: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      h: () => Sk
    });
    const Xk = "The world isn't loaded, so no blocks can be seen.",
      Sk = "The world isn't loaded, so nothing in it can be seen."
  },
  44845: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => bk,
      E: () => gk,
      F: () => zk,
      G: () => Ek,
      J: () => Dk,
      N: () => Ge,
      O: () => Lk,
      R: () => Ik,
      U: () => sk,
      V: () => jk,
      X: () => ke,
      _: () => Se,
      ab: () => Xe,
      b: () => oe,
      bb: () => hk,
      c: () => Bk,
      f: () => rk,
      j: () => Te,
      m: () => Wk,
      o: () => Hk,
      p: () => mk,
      s: () => vk,
      w: () => Mk,
      x: () => tk
    });
    var Xk = Ck(1935),
      Sk = Ck(1175),
      Tk = Ck(26),
      wk = Ck(1627),
      ik = Ck(4728),
      Gk = Ck(8398),
      Vk = Ck(8602),
      Yk = Ck(981),
      dk = Ck(7096);
    let uk, Kk = !1,
      Qk = !1,
      Jk = !1,
      Pk = !1;
    const xk = 1300,
      ck = 3e3;
    let Ak = 0,
      yk = !1;
    const Uk = new dk.b(Xe);
    let Rk = !1,
      lk = 0;
    const pk = 2;
    let nk = !1,
      fk = !1,
      Zk = !1;
    const ak = new Set,
      qk = new Set;

    function bk() {
      return Kk
    }

    function rk() {
      return Rk
    }

    function Mk() {
      return Zk
    }

    function jk() {
      return (0, wk.q)() && !Zk
    }

    function Lk(kk) {
      let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (kk !== Zk) {
        Zk = kk;
        for (const kk of [...qk]) kk(Zk);
        ek && Xe()
      }
    }

    function zk(kk) {
      return qk.add(kk), () => {
        qk.delete(kk)
      }
    }

    function hk() {
      (0, Gk.h)(ik.x.Menu, (0, wk.q)() ? 0 : ik.x.Menu)
    }

    function Dk() {
      Rk = !1, lk = 0, hk(), Xe()
    }

    function Ek(kk) {
      return ak.add(kk), () => {
        ak.delete(kk)
      }
    }

    function sk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      Qk = !1, kk !== Kk && (Kk = kk, Nk(), Jk = !Kk && nk, Kk ? (mk(), Rk = !1, lk = 0) : jk() && !nk && (Rk = !0), nk = !1, Kk && !jk() && ie(), Ve(ek), Jk && Xe())
    }

    function Ik(kk) {
      fk = kk
    }

    function tk() {
      return fk
    }

    function Wk() {
      yk = !0
    }

    function Hk() {
      yk = !1, Uk.start()
    }

    function vk() {
      document.fullscreenElement ? (Rk = !1, Xe()) : yk = !1
    }

    function mk() {
      yk = !1, Uk.cancel()
    }

    function Ok() {
      return yk || Uk.isPending()
    }

    function gk() {
      Qk = !1, Pk || !0 !== (0, dk.g)() || (Pk = !0, uk = setTimeout(Fk, xk))
    }

    function Nk() {
      Pk = !1, clearTimeout(uk), uk = void 0
    }

    function Bk() {
      return (!Qk || performance.now() - Ak > ck) && (Qk = (0, Vk.K)().lockPointer(), Ak = performance.now()), Qk
    }

    function Fk() {
      uk = void 0, ee() && Ce() && Bk()
    }
    async function ke() {
      if ((0, dk.e)()) return;
      const kk = performance.now() + ck;
      for (;
        (Qk || Ok() || void 0 !== uk) && performance.now() < kk;) await (0, Sk.g)()
    }

    function ee() {
      return jk() && !Kk && !Ok() && !fk && !(0, Xk.m)()
    }

    function Ce() {
      return ((0, Yk.g)(navigator.userAgent) ? Boolean(document.fullscreenElement) : Jk) || (0, dk.c)()
    }

    function Xe() {
      jk() ? ee() && !Rk && Ce() && Bk() : Kk && !nk && ie()
    }

    function Se() {
      Rk ? (0, dk.e)() ? we() : lk = pk : Xe()
    }

    function oe() {
      lk > 0 && 0 === --lk && we()
    }

    function Te() {
      lk = 0
    }

    function we() {
      ee() && !0 === (0, dk.g)() && Bk()
    }

    function ie() {
      nk = !0, (0, Vk.K)().unlockPointer()
    }

    function Ge() {
      Qk = !1, Jk = !1, Nk(), mk(), fk = !1, Rk = !1, lk = 0, nk = !1;
      const kk = Kk;
      Kk = !1, kk && Ve(performance.now())
    }

    function Ve(kk) {
      for (const ek of [...ak]) ek(Kk, kk);
      Tk.k.Xd("pointerLockUpdate", Kk)
    }
  },
  43558: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      e: () => Pk,
      g: () => xk,
      j: () => Yk,
      k: () => Qk,
      l: () => uk,
      o: () => Vk,
      q: () => Kk,
      r: () => dk
    });
    var Xk = Ck(42255);
    const Sk = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Tk = null,
      wk = null,
      ik = null,
      Gk = Sk;

    function Vk(kk) {
      Tk = kk
    }

    function Yk() {
      return Tk
    }

    function dk(kk) {
      wk = kk, Gk = null === kk ? Sk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk
    }

    function uk() {
      return wk
    }

    function Kk(kk) {
      ik = kk
    }

    function Qk() {
      return ik
    }

    function Jk() {
      var kk, ek;
      return !0 === (null === (kk = wk) || void 0 === kk || null === (ek = kk.currentViewer) || void 0 === ek ? void 0 : ek.inPlayback)
    }

    function Pk(kk, ek, Ck) {
      let Sk = "off";
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.recording) ? Sk = "rec" : ek ? Sk = "busy" : !0 === (null === kk || void 0 === kk ? void 0 : kk.clipping) && (Sk = "clip"), "off" === Sk && 0 === Ck ? null : {
        recState: Sk,
        recorderMiB: Math.round(Ck / Xk.g)
      }
    }

    function xk() {
      var kk, ek;
      return Pk(null !== (kk = null === (ek = wk) || void 0 === ek ? void 0 : ek.recorder.current) && void 0 !== kk ? kk : null, Gk.busy(), Gk.memoryBytes())
    }
  },
  44703: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk
    });
    var Xk = Ck(44712),
      Sk = Ck(43151);

    function Tk(kk) {
      return {
        current: () => kk,
        watch: () => () => {}
      }
    }

    function wk() {}
    const ik = Object.freeze([0, 0, 0]),
      Gk = {
        states: {
          health: Tk({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Tk({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Tk({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Tk({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Tk({}),
          creativeVisibility: Tk({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Tk(null),
          heldItemAim: Tk({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Tk(!1),
          gliderBoostFuel: Tk(0),
          flight: Tk({
            canFly: !1,
            flying: !1
          }),
          crafting: Tk({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Tk({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Tk({}),
          fullInventory: Tk(!1),
          crosshairTarget: Tk({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Tk(!0),
          freeCamera: Tk({
            allowed: !1,
            movesFly: !1
          }),
          replay: Tk(null),
          replayEdits: Tk(null),
          replayRecorder: Tk(Sk.e),
          replayVideoExporting: Tk(!1)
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
            CG: 0,
            ti: null,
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
          playReplayFromStart: wk,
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
          worldCodeAiChunk: () => Xk.d,
          worldCodeAiGameState: () => Xk.h
        },
        lookups: {
          localPos: () => ik,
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
  44638: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => nk,
      C: () => lk,
      E: () => qk,
      G: () => yk,
      H: () => Uk,
      K: () => Pk,
      M: () => fk,
      P: () => rk,
      Q: () => Qk,
      S: () => hk,
      U: () => ck,
      X: () => xk,
      Y: () => Ak,
      Z: () => Rk,
      c: () => Sk,
      g: () => jk,
      h: () => Mk,
      j: () => bk,
      l: () => Kk,
      n: () => Jk,
      p: () => ak,
      r: () => zk,
      v: () => pk,
      y: () => Lk,
      z: () => Zk
    });
    var Xk = Ck(4130);
    const Sk = {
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
      CreatorPurchaseAnswer: 99,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Tk(kk, ek) {
      return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => ek(kk))) : kk : Array.from(kk, (kk => ek(kk)))
    }

    function wk(kk) {
      if ("string" !== typeof kk) return kk;
      for (let ek = 0; ek < kk.length; ek++) {
        const Ck = kk.charCodeAt(ek);
        if (Ck >= 55296 && Ck <= 57343) return Gk.decode(ik.encode(kk))
      }
      return kk
    }
    const ik = new TextEncoder,
      Gk = new TextDecoder;

    function Vk(kk) {
      return kk
    }
    let Yk;

    function dk(kk) {
      return null === kk || "object" !== typeof kk ? kk : [wk(kk.policy), wk(kk.zi)]
    }

    function uk(kk) {
      return null === kk || "object" !== typeof kk ? kk : [Tk(kk.CT, Vk), Tk(kk.bi, Vk)]
    }

    function Kk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Qw), wk(ek.Jw)];
      var ek
    }

    function Qk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.id, ek.accepted];
      var ek
    }

    function Jk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.VX, wk(ek.YX), ek.dX, wk(ek.QX), ek.cX, ek.AX, ek.sG, wk(ek.IG), wk(ek.tG)];
      var ek
    }

    function Pk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.Di, Vk), ek.Ei];
      var ek
    }

    function xk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.xw, (kk => wk(kk))), wk(ek.Aw), ek.yw];
      var ek
    }

    function ck(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [Tk(ek.TG, Vk), wk(ek.wG), wk(ek.iG), ek.GG];
      var ek
    }

    function Ak(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.CS), wk(ek.XS)];
      var ek
    }

    function yk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.QG)];
      var ek
    }

    function Uk(kk) {
      return wk(kk)
    }

    function Rk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Wi), wk(ek.Hi), wk(ek.policy), wk(ek.zi), Tk(ek.mi, (kk => wk(kk)))];
      var ek
    }

    function lk(kk) {
      return dk(kk)
    }

    function pk(kk) {
      return dk(kk)
    }

    function nk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Pw)];
      var ek
    }

    function fk(kk) {
      return kk
    }

    function Zk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Oi), wk(ek.gi)];
      var ek
    }

    function ak(kk) {
      return wk(kk)
    }

    function qk(kk) {
      return uk(kk)
    }

    function bk(kk) {
      return uk(kk)
    }

    function rk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.BY)];
      var ek
    }

    function Mk(kk) {
      return (Yk ??= (0, Xk.h)().map((kk => kk.name)), Yk).map((ek => {
        return "string" === typeof(Ck = kk[ek]) ? wk(Ck) : Tk(Ck, Vk);
        var Ck
      }))
    }

    function jk(kk) {
      return wk(kk)
    }

    function Lk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Uw), wk(ek.Rw)];
      var ek
    }

    function zk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [wk(ek.Ww), ek.accepted, ek.Hw];
      var ek
    }

    function hk(kk) {
      return null === (ek = kk) || "object" !== typeof ek ? ek : [ek.lw, ek.pw, ek.nw];
      var ek
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);