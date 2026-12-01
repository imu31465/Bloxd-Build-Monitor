export const id = 246;
export const ids = [246];
export const modules = {
  36234: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      f: () => vF
    });
    var HF = pF(4806);

    function oF() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const FF = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const jF = new BroadcastChannel(HF.l);
        jF.postMessage({
          stored: FF
        }), jF.close()
      } catch {
        return null
      }
      return FF
    }

    function vF(FF) {
      const jF = "object" === typeof FF && null !== FF ? FF.stored : null;
      return "string" === typeof jF ? jF : null
    }
  },
  36229: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      g: () => oF,
      h: () => vF
    });
    var HF = pF(4806);
    async function oF(FF, jF, pF) {
      let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const vF = WF(await FF.getItem(HF.e, jF));
      if (null === vF || oF()) return null;
      const tF = await FF.getItem(HF.i, jF);
      return oF() ? null : (await async function(FF) {
        await Promise.all([FF.removeItem(HF.e), FF.removeItem(HF.i)])
      }(FF).catch(pF), {
        pack: vF,
        source: "string" === typeof tF ? tF : null
      })
    }

    function vF(FF) {
      return (0, HF.r)() ? Promise.resolve(null) : oF(FF, !1, (FF => {
        console.error("Error removing temporary texture pack: ", FF)
      }), HF.r)
    }

    function WF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const jF = FF.metaData;
      return "object" !== typeof jF || null === jF || "string" !== typeof jF.id ? null : FF
    }
  },
  56032: (FF, jF, pF) => {
    function HF(FF) {
      return null === FF.gameSource ? "player" : "customGame"
    }
    pF.d(jF, {
      c: () => vF,
      e: () => sF,
      g: () => lF,
      k: () => HF
    });
    const oF = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function vF(FF) {
      return "" === FF || "string" === typeof FF && oF.test(FF)
    }

    function WF(FF) {
      return "object" === typeof FF && null !== FF && ("earth" === FF.type || Object.entries(FF).every((FF => {
        let [jF, pF] = FF;
        return "type" === jF || vF(pF)
      })))
    }
    const tF = /(?:src|image|image-set|cross-fade)\(/i,
      KF = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      zF = /url\(/gi,
      CF = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      qF = new Set([...CF.map((FF => new URL(FF).origin)), "https://fonts.gstatic.com"]),
      gF = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function iF(FF) {
      var jF, pF;
      if (FF.includes("\\") || tF.test(FF)) return !0;
      const HF = [...FF.matchAll(KF)];
      return HF.length !== (null !== (jF = null === (pF = FF.match(zF)) || void 0 === pF ? void 0 : pF.length) && void 0 !== jF ? jF : 0) || !HF.every((FF => {
        var jF, pF, HF;
        let {
          groups: oF
        } = FF;
        return function(FF) {
          try {
            return CF.every((jF => {
              const pF = new URL(FF, jF);
              return "data:" === pF.protocol || qF.has(pF.origin) || gF.has(pF.href)
            }))
          } catch {
            return !1
          }
        }(null !== (jF = null !== (pF = null !== (HF = null === oF || void 0 === oF ? void 0 : oF.doubleQuoted) && void 0 !== HF ? HF : null === oF || void 0 === oF ? void 0 : oF.singleQuoted) && void 0 !== pF ? pF : null === oF || void 0 === oF ? void 0 : oF.unquoted) && void 0 !== jF ? jF : "")
      }))
    }

    function lF(FF) {
      var jF, pF, HF, oF, tF, KF, zF;
      const CF = [...Object.values(null !== (jF = FF.textureOverrides) && void 0 !== jF ? jF : {}), ...Object.values(null !== (pF = FF.modelOverrides) && void 0 !== pF ? pF : {})],
        qF = [...Object.values(null !== (HF = null === (oF = FF.customCss) || void 0 === oF ? void 0 : oF.fontFaces) && void 0 !== HF ? HF : {}), ...Object.values(null !== (tF = null === (KF = FF.customCss) || void 0 === KF ? void 0 : KF.classStyles) && void 0 !== tF ? tF : {})].flatMap((FF => Object.values(null !== FF && void 0 !== FF ? FF : {})));
      return !CF.every(vF) || !Object.values(null !== (zF = FF.skyBoxes) && void 0 !== zF ? zF : {}).every(WF) || qF.some((FF => "string" === typeof FF && iF(FF)))
    }

    function sF(FF, jF) {
      if (null === FF || "player" === jF || !lF(FF)) return FF;
      const pF = {
        ...FF
      };
      return FF.textureOverrides && (pF.textureOverrides = yF(FF.textureOverrides, vF, "texture")), FF.modelOverrides && (pF.modelOverrides = yF(FF.modelOverrides, vF, "model")), FF.skyBoxes && (pF.skyBoxes = yF(FF.skyBoxes, WF, "sky")), FF.customCss && (pF.customCss = function(FF) {
        const jF = FF => yF(FF, (FF => "string" === typeof FF && !iF(FF)), "CSS"),
          {
            fontFaces: pF,
            classStyles: HF
          } = ZF(FF) ? FF : {},
          oF = {};
        for (const [vF, WF] of Object.entries(ZF(HF) ? HF : {})) oF[vF] = jF(WF);
        return {
          fontFaces: (Array.isArray(pF) ? pF : []).map(jF),
          classStyles: oF
        }
      }(FF.customCss)), pF
    }

    function ZF(FF) {
      return "object" === typeof FF && null !== FF && !Array.isArray(FF)
    }

    function yF(FF, jF, pF) {
      const HF = Object.entries(ZF(FF) ? FF : {}),
        oF = HF.filter((FF => {
          let [, pF] = FF;
          return !jF(pF)
        }));
      if (oF.length > 0) {
        const FF = oF.map((FF => {
          let [jF] = FF;
          return jF
        }));
        console.warn(`Ignoring a custom game texture pack's ${pF} files that name another site: ${FF.join(", ")}`)
      }
      return Object.fromEntries(HF.filter((FF => {
        let [, pF] = FF;
        return jF(pF)
      })))
    }
  },
  56041: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF,
      i: () => RF,
      k: () => JF
    });
    var HF = pF(1200),
      oF = pF(2443),
      vF = pF(4792),
      WF = pF(4806),
      tF = pF(36234),
      KF = pF(36229),
      zF = pF(56032),
      CF = pF(43612),
      qF = pF(43597),
      gF = pF(6327);
    const iF = {
      pack: null,
      gameSource: null
    };
    class lF {
      constructor(FF) {
        this.host = FF, this.ready = void 0, this.state = iF, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.xl = !1, (0, WF.p)(), this.ready = this.readStored()
      }
      readyWithin(FF) {
        return Promise.race([this.ready, new Promise((jF => {
          setTimeout(jF, FF)
        }))])
      }
      current() {
        return this.state
      }
      playerState() {
        return {
          pack: this.playerPack,
          gameSource: null
        }
      }
      onPlayerPackChange(FF) {
        return this.ownListeners.add(FF), () => {
          this.ownListeners.delete(FF)
        }
      }
      isUsingCustomGameTexturePack(FF) {
        return (0, qF.h)(this.state, FF)
      }
      setGamePackConfirm(FF) {
        this.confirmGamePack = FF
      }
      subscribe(FF) {
        return this.listeners.set(FF, null), this.ready.then((() => {
          this.deliver(FF)
        })), () => {
          this.listeners.delete(FF)
        }
      }
      async setPlayerPack(FF) {
        const jF = ZF(FF) ? null : FF;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(jF), this.change({
          pack: jF,
          gameSource: null
        }, !1);
        const pF = await this.storePlayerPack(jF);
        return pF && this.announce(), pF
      }
      async packForGame(FF, jF, pF) {
        let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== pF && void 0 !== pF ? pF : performance.now() + CF.b) - performance.now()));
        const vF = ++this.picks,
          WF = () => this.xl || this.picks !== vF || !oF(),
          tF = () => {
            this.xl || this.picks !== vF || oF() || this.usePlayerPack()
          },
          KF = (0, HF.k)(FF) ? (0, HF.m)(FF) : null;
        if (null === KF) return void this.usePlayerPack();
        let qF = null,
          iF = null;
        const lF = function(FF) {
          let jF;
          const pF = new Promise(((pF, HF) => {
            jF = setTimeout((() => {
              HF(new Error(`no answer in ${FF} ms`))
            }), FF)
          }));
          return pF.catch((() => {})), {
            passed: pF,
            clear: () => {
              clearTimeout(jF)
            }
          }
        }(2e4);
        try {
          const FF = await Promise.race([jF.packKey(KF), lF.passed]);
          if (null !== FF && this.onGamePack && this.state.gameSource === FF) return void tF();
          if (null !== FF && FF === this.skippedKey) return void(this.xl || this.picks !== vF || this.usePlayerPack());
          qF = null === FF ? null : await Promise.race([sF(KF, FF, jF), lF.passed])
        } catch (JF) {
          const FF = !this.xl && this.picks === vF && this.holdsOtherGamePack(KF);
          this.host.warn(`the texture pack of ${KF} didn't load: ${FF?"the player's own shows":"the pack in play stays"}`, JF), FF && this.usePlayerPack(), tF(), iF = {
            error: JF
          }
        } finally {
          lF.clear()
        }
        if (null !== iF) return void(WF() || this.isUsingCustomGameTexturePack(KF) || !await this.retryAfterFailure(KF, iF.error) || WF() || await this.packForGame(FF, jF, void 0, oF));
        if (WF()) return void tF();
        null !== qF && (0, zF.g)(qF.pack) && (this.host.warn(`the texture pack of ${KF} names files on other sites: the player's own shows`, null), qF = null);
        const ZF = null !== qF && null !== this.playerPack && (0, gF.b)(qF.pack, this.playerPack),
          yF = null === qF || ZF || await this.confirmed(qF.pack, KF) ? null : qF.key;
        WF() ? tF() : (null !== yF && (this.skippedKey = yF, qF = null), null === qF ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: qF.pack,
          gameSource: qF.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(FF) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(FF)
      }
      async confirmed(FF, jF) {
        const pF = this.confirmGamePack;
        if (null === pF) return !0;
        try {
          return await pF(FF, jF)
        } catch (HF) {
          return this.host.warn(`the texture pack prompt of ${jF} failed: the pack is skipped`, HF), !1
        }
      }
      async retryAfterFailure(FF, jF) {
        var pF;
        const HF = null === (pF = this.confirmGamePack) || void 0 === pF ? void 0 : pF.failed;
        if (void 0 === HF) return !1;
        try {
          return await HF(FF, jF)
        } catch (jF) {
          return this.host.warn(`the texture pack failure prompt of ${FF} failed: the pack is skipped`, jF), !1
        }
      }
      async readPlayerPack() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== FF && this.ownAnnouncements.delete(FF)) return;
        await this.ready;
        const jF = this.ownChanges;
        let pF;
        try {
          pF = await this.host.store.getItem(WF.c, !0)
        } catch (oF) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", oF)
        }
        if (this.xl || this.ownChanges !== jF) return;
        const HF = yF(pF);
        (0, gF.d)(HF, this.playerPack) || (this.ownChanges++, this.setOwn(HF), this.onGamePack || this.change({
          pack: HF,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.xl = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: FF,
          warn: jF
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, KF.g)(FF, !0, (FF => {
          jF("the custom game's texture pack wasn't removed from storage", FF)
        })).then((FF => {
          this.takeOneShot(FF)
        }), (FF => {
          jF("the custom game's texture pack didn't read: the player's own shows", FF)
        })), FF.getItem(WF.c, !0).then((FF => {
          this.takeStoredOwn(FF)
        }), (FF => {
          jF("the stored texture pack didn't read: the default pack shows", FF), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(FF) {
        var jF;
        null === FF || this.xl || this.changes > 0 || this.picks > 0 || ((0, zF.g)(FF.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: FF.pack,
          gameSource: null !== (jF = FF.source) && void 0 !== jF ? jF : ""
        }))
      }
      takeStoredOwn(FF) {
        if (this.playerPicked || this.xl) return;
        if (this.ownChanges++, this.setOwn(yF(FF)), this.onGamePack) return;
        const jF = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = jF : this.change(jF, !1)
      }
      async update() {
        const FF = this.playerPack,
          jF = null === FF || void 0 === FF ? void 0 : FF.metaData.id;
        if (!FF || !jF || !this.host.fetchLatest || jF === oF.e || jF === oF.r.CUSTOM) return;
        const pF = oF.v[jF];
        if (void 0 === pF || FF.metaData.version >= pF) return;
        let HF;
        try {
          HF = yF(await this.host.fetchLatest(jF))
        } catch (vF) {
          return void this.host.warn(`texture pack ${jF} didn't update to version ${pF}`, vF)
        }
        null === HF || this.xl || this.playerPack !== FF || (this.ownChanges++, this.setOwn(HF), this.onGamePack || this.change({
          pack: HF,
          gameSource: null
        }, !1), await this.storePlayerPack(HF) && this.announce())
      }
      announce() {
        const FF = (0, tF.e)();
        null !== FF && this.ownAnnouncements.add(FF)
      }
      setOwn(FF) {
        this.playerPack = FF;
        for (const pF of [...this.ownListeners]) try {
          pF()
        } catch (jF) {
          this.host.warn("a texture pack listener threw", jF)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(FF) {
        try {
          return null === FF ? (await this.host.store.removeItem(WF.c), !0) : await this.host.store.setItem(WF.c, FF)
        } catch (jF) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", jF), !1
        }
      }
      change(FF, jF) {
        if (!this.xl) {
          this.changes++, this.onGamePack = jF, this.state = FF;
          for (const FF of [...this.listeners.keys()]) this.deliver(FF)
        }
      }
      deliver(FF) {
        if (!this.xl && this.listeners.has(FF) && this.listeners.get(FF) !== this.state) {
          this.listeners.set(FF, this.state);
          try {
            FF(this.state)
          } catch (jF) {
            this.host.warn("a texture pack listener threw", jF)
          }
        }
      }
    }
    async function sF(FF, jF, pF) {
      const HF = (0, KF.e)(await pF.fetchPack(jF));
      if (null !== HF) return {
        pack: HF,
        key: jF
      };
      const oF = await pF.packKey(FF);
      if (null === oF) return null;
      const vF = (0, KF.e)(await pF.fetchPack(oF));
      if (null === vF) throw new Error(`no texture pack at ${oF}`);
      return {
        pack: vF,
        key: oF
      }
    }

    function ZF(FF) {
      return null === FF || FF.metaData.id === oF.e
    }

    function yF(FF) {
      const jF = (0, KF.e)(FF);
      return ZF(jF) ? null : jF
    }
    async function JF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vF.d;
      if (null === FF.pack) return null;
      const {
        packAssets: HF
      } = await Promise.all([pF.e(248), pF.e(56)]).then((() => pF(65937)));
      return HF(FF, jF)
    }

    function RF(FF) {
      const jF = (0, WF.u)();
      return null === jF ? () => {} : (jF.onmessage = jF => {
        FF.readPlayerPack((0, tF.f)(jF.data))
      }, () => {
        jF.close()
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);