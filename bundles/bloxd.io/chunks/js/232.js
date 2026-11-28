export const id = 232;
export const ids = [232];
export const modules = {
  35550: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    var eJ = cJ(4549);

    function sJ() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const JJ = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ZJ = new BroadcastChannel(eJ.h);
        ZJ.postMessage({
          stored: JJ
        }), ZJ.close()
      } catch {
        return null
      }
      return JJ
    }

    function nJ(JJ) {
      const ZJ = "object" === typeof JJ && null !== JJ ? JJ.stored : null;
      return "string" === typeof ZJ ? ZJ : null
    }
  },
  35545: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      f: () => sJ,
      j: () => nJ
    });
    var eJ = cJ(4549);
    async function sJ(JJ, ZJ, cJ) {
      let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const nJ = WJ(await JJ.getItem(eJ.f, ZJ));
      if (null === nJ || sJ()) return null;
      const PJ = await JJ.getItem(eJ.g, ZJ);
      return sJ() ? null : (await async function(JJ) {
        await Promise.all([JJ.removeItem(eJ.f), JJ.removeItem(eJ.g)])
      }(JJ).catch(cJ), {
        pack: nJ,
        source: "string" === typeof PJ ? PJ : null
      })
    }

    function nJ(JJ) {
      return (0, eJ.q)() ? Promise.resolve(null) : sJ(JJ, !1, (JJ => {
        console.error("Error removing temporary texture pack: ", JJ)
      }), eJ.q)
    }

    function WJ(JJ) {
      if ("object" !== typeof JJ || null === JJ) return null;
      const ZJ = JJ.metaData;
      return "object" !== typeof ZJ || null === ZJ || "string" !== typeof ZJ.id ? null : JJ
    }
  },
  55293: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return null === JJ.gameSource ? "player" : "customGame"
    }
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => tJ,
      g: () => CJ,
      i: () => eJ
    });
    const sJ = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function nJ(JJ) {
      return "" === JJ || "string" === typeof JJ && sJ.test(JJ)
    }

    function WJ(JJ) {
      return "object" === typeof JJ && null !== JJ && ("earth" === JJ.type || Object.entries(JJ).every((JJ => {
        let [ZJ, cJ] = JJ;
        return "type" === ZJ || nJ(cJ)
      })))
    }
    const PJ = /(?:src|image|image-set|cross-fade)\(/i,
      xJ = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      FJ = /url\(/gi,
      iJ = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      hJ = new Set([...iJ.map((JJ => new URL(JJ).origin)), "https://fonts.gstatic.com"]),
      SJ = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function RJ(JJ) {
      var ZJ, cJ;
      if (JJ.includes("\\") || PJ.test(JJ)) return !0;
      const eJ = [...JJ.matchAll(xJ)];
      return eJ.length !== (null !== (ZJ = null === (cJ = JJ.match(FJ)) || void 0 === cJ ? void 0 : cJ.length) && void 0 !== ZJ ? ZJ : 0) || !eJ.every((JJ => {
        var ZJ, cJ, eJ;
        let {
          groups: sJ
        } = JJ;
        return function(JJ) {
          try {
            return iJ.every((ZJ => {
              const cJ = new URL(JJ, ZJ);
              return "data:" === cJ.protocol || hJ.has(cJ.origin) || SJ.has(cJ.href)
            }))
          } catch {
            return !1
          }
        }(null !== (ZJ = null !== (cJ = null !== (eJ = null === sJ || void 0 === sJ ? void 0 : sJ.doubleQuoted) && void 0 !== eJ ? eJ : null === sJ || void 0 === sJ ? void 0 : sJ.singleQuoted) && void 0 !== cJ ? cJ : null === sJ || void 0 === sJ ? void 0 : sJ.unquoted) && void 0 !== ZJ ? ZJ : "")
      }))
    }

    function CJ(JJ) {
      var ZJ, cJ, eJ, sJ, PJ, xJ, FJ;
      const iJ = [...Object.values(null !== (ZJ = JJ.textureOverrides) && void 0 !== ZJ ? ZJ : {}), ...Object.values(null !== (cJ = JJ.modelOverrides) && void 0 !== cJ ? cJ : {})],
        hJ = [...Object.values(null !== (eJ = null === (sJ = JJ.customCss) || void 0 === sJ ? void 0 : sJ.fontFaces) && void 0 !== eJ ? eJ : {}), ...Object.values(null !== (PJ = null === (xJ = JJ.customCss) || void 0 === xJ ? void 0 : xJ.classStyles) && void 0 !== PJ ? PJ : {})].flatMap((JJ => Object.values(null !== JJ && void 0 !== JJ ? JJ : {})));
      return !iJ.every(nJ) || !Object.values(null !== (FJ = JJ.skyBoxes) && void 0 !== FJ ? FJ : {}).every(WJ) || hJ.some((JJ => "string" === typeof JJ && RJ(JJ)))
    }

    function tJ(JJ, ZJ) {
      if (null === JJ || "player" === ZJ || !CJ(JJ)) return JJ;
      const cJ = {
        ...JJ
      };
      return JJ.textureOverrides && (cJ.textureOverrides = pJ(JJ.textureOverrides, nJ, "texture")), JJ.modelOverrides && (cJ.modelOverrides = pJ(JJ.modelOverrides, nJ, "model")), JJ.skyBoxes && (cJ.skyBoxes = pJ(JJ.skyBoxes, WJ, "sky")), JJ.customCss && (cJ.customCss = function(JJ) {
        const ZJ = JJ => pJ(JJ, (JJ => "string" === typeof JJ && !RJ(JJ)), "CSS"),
          {
            fontFaces: cJ,
            classStyles: eJ
          } = gJ(JJ) ? JJ : {},
          sJ = {};
        for (const [nJ, WJ] of Object.entries(gJ(eJ) ? eJ : {})) sJ[nJ] = ZJ(WJ);
        return {
          fontFaces: (Array.isArray(cJ) ? cJ : []).map(ZJ),
          classStyles: sJ
        }
      }(JJ.customCss)), cJ
    }

    function gJ(JJ) {
      return "object" === typeof JJ && null !== JJ && !Array.isArray(JJ)
    }

    function pJ(JJ, ZJ, cJ) {
      const eJ = Object.entries(gJ(JJ) ? JJ : {}),
        sJ = eJ.filter((JJ => {
          let [, cJ] = JJ;
          return !ZJ(cJ)
        }));
      if (sJ.length > 0) {
        const JJ = sJ.map((JJ => {
          let [ZJ] = JJ;
          return ZJ
        }));
        console.warn(`Ignoring a custom game texture pack's ${cJ} files that name another site: ${JJ.join(", ")}`)
      }
      return Object.fromEntries(eJ.filter((JJ => {
        let [, cJ] = JJ;
        return ZJ(cJ)
      })))
    }
  },
  55299: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => CJ,
      f: () => jJ,
      j: () => qJ
    });
    var eJ = cJ(1084),
      sJ = cJ(2333),
      nJ = cJ(4538),
      WJ = cJ(4549),
      PJ = cJ(35550),
      xJ = cJ(35545),
      FJ = cJ(55293),
      iJ = cJ(42969),
      hJ = cJ(42948),
      SJ = cJ(6056);
    const RJ = {
      pack: null,
      gameSource: null
    };
    class CJ {
      constructor(JJ) {
        this.host = JJ, this.ready = void 0, this.state = RJ, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.KC = !1, (0, WJ.k)(), this.ready = this.readStored()
      }
      readyWithin(JJ) {
        return Promise.race([this.ready, new Promise((ZJ => {
          setTimeout(ZJ, JJ)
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
      onPlayerPackChange(JJ) {
        return this.ownListeners.add(JJ), () => {
          this.ownListeners.delete(JJ)
        }
      }
      isUsingCustomGameTexturePack(JJ) {
        return (0, hJ.e)(this.state, JJ)
      }
      setGamePackConfirm(JJ) {
        this.confirmGamePack = JJ
      }
      subscribe(JJ) {
        return this.listeners.set(JJ, null), this.ready.then((() => {
          this.deliver(JJ)
        })), () => {
          this.listeners.delete(JJ)
        }
      }
      async setPlayerPack(JJ) {
        const ZJ = gJ(JJ) ? null : JJ;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(ZJ), this.change({
          pack: ZJ,
          gameSource: null
        }, !1);
        const cJ = await this.storePlayerPack(ZJ);
        return cJ && this.announce(), cJ
      }
      async packForGame(JJ, ZJ, cJ) {
        await this.readyWithin(Math.max(0, (null !== cJ && void 0 !== cJ ? cJ : performance.now() + iJ.d) - performance.now()));
        const sJ = ++this.picks,
          nJ = (0, eJ.k)(JJ) ? (0, eJ.q)(JJ) : null;
        if (null === nJ) return void this.usePlayerPack();
        let WJ;
        const PJ = function(JJ) {
          let ZJ;
          const cJ = new Promise(((cJ, eJ) => {
            ZJ = setTimeout((() => {
              eJ(new Error(`no answer in ${JJ} ms`))
            }), JJ)
          }));
          return cJ.catch((() => {})), {
            passed: cJ,
            clear: () => {
              clearTimeout(ZJ)
            }
          }
        }(2e4);
        try {
          const JJ = await Promise.race([ZJ.packKey(nJ), PJ.passed]);
          if (null !== JJ && this.onGamePack && this.state.gameSource === JJ) return;
          if (null !== JJ && JJ === this.skippedKey) return void(this.KC || this.picks !== sJ || this.usePlayerPack());
          WJ = null === JJ ? null : await Promise.race([tJ(nJ, JJ, ZJ), PJ.passed])
        } catch (hJ) {
          const JJ = !this.KC && this.picks === sJ && this.holdsOtherGamePack(nJ);
          return this.host.warn(`the texture pack of ${nJ} didn't load: ${JJ?"the player's own shows":"the pack in play stays"}`, hJ), void(JJ && this.usePlayerPack())
        } finally {
          PJ.clear()
        }
        if (this.KC || this.picks !== sJ) return;
        null !== WJ && (0, FJ.g)(WJ.pack) && (this.host.warn(`the texture pack of ${nJ} names files on other sites: the player's own shows`, null), WJ = null);
        const xJ = null === WJ || await this.confirmed(WJ.pack, nJ) ? null : WJ.key;
        this.KC || this.picks !== sJ || (null !== xJ && (this.skippedKey = xJ, WJ = null), null === WJ ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: WJ.pack,
          gameSource: WJ.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(JJ) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(JJ)
      }
      async confirmed(JJ, ZJ) {
        const cJ = this.confirmGamePack;
        if (null === cJ) return !0;
        try {
          return await cJ(JJ, ZJ)
        } catch (eJ) {
          return this.host.warn(`the texture pack prompt of ${ZJ} failed: the pack is skipped`, eJ), !1
        }
      }
      async readPlayerPack() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== JJ && this.ownAnnouncements.delete(JJ)) return;
        await this.ready;
        const ZJ = this.ownChanges;
        let cJ;
        try {
          cJ = await this.host.store.getItem(WJ.c, !0)
        } catch (sJ) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", sJ)
        }
        if (this.KC || this.ownChanges !== ZJ) return;
        const eJ = pJ(cJ);
        (0, SJ.d)(eJ, this.playerPack) || (this.ownChanges++, this.setOwn(eJ), this.onGamePack || this.change({
          pack: eJ,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.KC = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: JJ,
          warn: ZJ
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, xJ.f)(JJ, !0, (JJ => {
          ZJ("the custom game's texture pack wasn't removed from storage", JJ)
        })).then((JJ => {
          this.takeOneShot(JJ)
        }), (JJ => {
          ZJ("the custom game's texture pack didn't read: the player's own shows", JJ)
        })), JJ.getItem(WJ.c, !0).then((JJ => {
          this.takeStoredOwn(JJ)
        }), (JJ => {
          ZJ("the stored texture pack didn't read: the default pack shows", JJ), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(JJ) {
        var ZJ;
        null === JJ || this.KC || this.changes > 0 || this.picks > 0 || ((0, FJ.g)(JJ.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: JJ.pack,
          gameSource: null !== (ZJ = JJ.source) && void 0 !== ZJ ? ZJ : ""
        }))
      }
      takeStoredOwn(JJ) {
        if (this.playerPicked || this.KC) return;
        if (this.ownChanges++, this.setOwn(pJ(JJ)), this.onGamePack) return;
        const ZJ = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = ZJ : this.change(ZJ, !1)
      }
      async update() {
        const JJ = this.playerPack,
          ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.metaData.id;
        if (!JJ || !ZJ || !this.host.fetchLatest || ZJ === sJ.c || ZJ === sJ.r.CUSTOM) return;
        const cJ = sJ.s[ZJ];
        if (void 0 === cJ || JJ.metaData.version >= cJ) return;
        let eJ;
        try {
          eJ = pJ(await this.host.fetchLatest(ZJ))
        } catch (nJ) {
          return void this.host.warn(`texture pack ${ZJ} didn't update to version ${cJ}`, nJ)
        }
        null === eJ || this.KC || this.playerPack !== JJ || (this.ownChanges++, this.setOwn(eJ), this.onGamePack || this.change({
          pack: eJ,
          gameSource: null
        }, !1), await this.storePlayerPack(eJ) && this.announce())
      }
      announce() {
        const JJ = (0, PJ.b)();
        null !== JJ && this.ownAnnouncements.add(JJ)
      }
      setOwn(JJ) {
        this.playerPack = JJ;
        for (const cJ of [...this.ownListeners]) try {
          cJ()
        } catch (ZJ) {
          this.host.warn("a texture pack listener threw", ZJ)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(JJ) {
        try {
          return null === JJ ? (await this.host.store.removeItem(WJ.c), !0) : await this.host.store.setItem(WJ.c, JJ)
        } catch (ZJ) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", ZJ), !1
        }
      }
      change(JJ, ZJ) {
        if (!this.KC) {
          this.changes++, this.onGamePack = ZJ, this.state = JJ;
          for (const JJ of [...this.listeners.keys()]) this.deliver(JJ)
        }
      }
      deliver(JJ) {
        if (!this.KC && this.listeners.has(JJ) && this.listeners.get(JJ) !== this.state) {
          this.listeners.set(JJ, this.state);
          try {
            JJ(this.state)
          } catch (ZJ) {
            this.host.warn("a texture pack listener threw", ZJ)
          }
        }
      }
    }
    async function tJ(JJ, ZJ, cJ) {
      const eJ = (0, xJ.e)(await cJ.fetchPack(ZJ));
      if (null !== eJ) return {
        pack: eJ,
        key: ZJ
      };
      const sJ = await cJ.packKey(JJ);
      if (null === sJ) return null;
      const nJ = (0, xJ.e)(await cJ.fetchPack(sJ));
      if (null === nJ) throw new Error(`no texture pack at ${sJ}`);
      return {
        pack: nJ,
        key: sJ
      }
    }

    function gJ(JJ) {
      return null === JJ || JJ.metaData.id === sJ.c
    }

    function pJ(JJ) {
      const ZJ = (0, xJ.e)(JJ);
      return gJ(ZJ) ? null : ZJ
    }
    async function qJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nJ.e;
      if (null === JJ.pack) return null;
      const {
        packAssets: eJ
      } = await Promise.all([cJ.e(234), cJ.e(53)]).then((() => cJ(65100)));
      return eJ(JJ, ZJ)
    }

    function jJ(JJ) {
      const ZJ = (0, WJ.u)();
      return null === ZJ ? () => {} : (ZJ.onmessage = ZJ => {
        JJ.readPlayerPack((0, PJ.f)(ZJ.data))
      }, () => {
        ZJ.close()
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);