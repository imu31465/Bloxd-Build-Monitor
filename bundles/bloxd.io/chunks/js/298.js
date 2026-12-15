export const id = 298;
export const ids = [298];
export const modules = {
  39089: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      d: () => UD
    });
    var kD = FD(6005);

    function sD() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const DD = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const JD = new BroadcastChannel(kD.g);
        JD.postMessage({
          stored: DD
        }), JD.close()
      } catch {
        return null
      }
      return DD
    }

    function UD(DD) {
      const JD = "object" === typeof DD && null !== DD ? DD.stored : null;
      return "string" === typeof JD ? JD : null
    }
  },
  39086: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      c: () => sD,
      g: () => UD
    });
    var kD = FD(6005);
    async function sD(DD, JD, FD) {
      let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const UD = xD(await DD.getItem(kD.c, JD));
      if (null === UD || sD()) return null;
      const dD = await DD.getItem(kD.f, JD);
      return sD() ? null : (await async function(DD) {
        await Promise.all([DD.removeItem(kD.c), DD.removeItem(kD.f)])
      }(DD).catch(FD), {
        pack: UD,
        source: "string" === typeof dD ? dD : null
      })
    }

    function UD(DD) {
      return (0, kD.n)() ? Promise.resolve(null) : sD(DD, !1, (DD => {
        console.error("Error removing temporary texture pack: ", DD)
      }), kD.n)
    }

    function xD(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const JD = DD.metaData;
      return "object" !== typeof JD || null === JD || "string" !== typeof JD.id ? null : DD
    }
  },
  56500: (DD, JD, FD) => {
    function kD(DD) {
      return null === DD.gameSource ? "player" : "customGame"
    }
    FD.d(JD, {
      c: () => UD,
      d: () => hD,
      e: () => yD,
      f: () => kD
    });
    const sD = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function UD(DD) {
      return "" === DD || "string" === typeof DD && sD.test(DD)
    }

    function xD(DD) {
      return "object" === typeof DD && null !== DD && ("earth" === DD.type || Object.entries(DD).every((DD => {
        let [JD, FD] = DD;
        return "type" === JD || UD(FD)
      })))
    }
    const dD = /(?:src|image|image-set|cross-fade)\(/i,
      uD = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      pD = /url\(/gi,
      zD = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      jD = new Set([...zD.map((DD => new URL(DD).origin)), "https://fonts.gstatic.com"]),
      tD = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function eD(DD) {
      var JD, FD;
      if (DD.includes("\\") || dD.test(DD)) return !0;
      const kD = [...DD.matchAll(uD)];
      return kD.length !== (null !== (JD = null === (FD = DD.match(pD)) || void 0 === FD ? void 0 : FD.length) && void 0 !== JD ? JD : 0) || !kD.every((DD => {
        var JD, FD, kD;
        let {
          groups: sD
        } = DD;
        return function(DD) {
          try {
            return zD.every((JD => {
              const FD = new URL(DD, JD);
              return "data:" === FD.protocol || jD.has(FD.origin) || tD.has(FD.href)
            }))
          } catch {
            return !1
          }
        }(null !== (JD = null !== (FD = null !== (kD = null === sD || void 0 === sD ? void 0 : sD.doubleQuoted) && void 0 !== kD ? kD : null === sD || void 0 === sD ? void 0 : sD.singleQuoted) && void 0 !== FD ? FD : null === sD || void 0 === sD ? void 0 : sD.unquoted) && void 0 !== JD ? JD : "")
      }))
    }

    function yD(DD) {
      var JD, FD, kD, sD, dD, uD, pD;
      const zD = [...Object.values(null !== (JD = DD.textureOverrides) && void 0 !== JD ? JD : {}), ...Object.values(null !== (FD = DD.modelOverrides) && void 0 !== FD ? FD : {})],
        jD = [...Object.values(null !== (kD = null === (sD = DD.customCss) || void 0 === sD ? void 0 : sD.fontFaces) && void 0 !== kD ? kD : {}), ...Object.values(null !== (dD = null === (uD = DD.customCss) || void 0 === uD ? void 0 : uD.classStyles) && void 0 !== dD ? dD : {})].flatMap((DD => Object.values(null !== DD && void 0 !== DD ? DD : {})));
      return !zD.every(UD) || !Object.values(null !== (pD = DD.skyBoxes) && void 0 !== pD ? pD : {}).every(xD) || jD.some((DD => "string" === typeof DD && eD(DD)))
    }

    function hD(DD, JD) {
      if (null === DD || "player" === JD || !yD(DD)) return DD;
      const FD = {
        ...DD
      };
      return DD.textureOverrides && (FD.textureOverrides = GD(DD.textureOverrides, UD, "texture")), DD.modelOverrides && (FD.modelOverrides = GD(DD.modelOverrides, UD, "model")), DD.skyBoxes && (FD.skyBoxes = GD(DD.skyBoxes, xD, "sky")), DD.customCss && (FD.customCss = function(DD) {
        const JD = DD => GD(DD, (DD => "string" === typeof DD && !eD(DD)), "CSS"),
          {
            fontFaces: FD,
            classStyles: kD
          } = rD(DD) ? DD : {},
          sD = {};
        for (const [UD, xD] of Object.entries(rD(kD) ? kD : {})) sD[UD] = JD(xD);
        return {
          fontFaces: (Array.isArray(FD) ? FD : []).map(JD),
          classStyles: sD
        }
      }(DD.customCss)), FD
    }

    function rD(DD) {
      return "object" === typeof DD && null !== DD && !Array.isArray(DD)
    }

    function GD(DD, JD, FD) {
      const kD = Object.entries(rD(DD) ? DD : {}),
        sD = kD.filter((DD => {
          let [, FD] = DD;
          return !JD(FD)
        }));
      if (sD.length > 0) {
        const DD = sD.map((DD => {
          let [JD] = DD;
          return JD
        }));
        console.warn(`Ignoring a custom game texture pack's ${FD} files that name another site: ${DD.join(", ")}`)
      }
      return Object.fromEntries(kD.filter((DD => {
        let [, FD] = DD;
        return JD(FD)
      })))
    }
  },
  56506: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => yD,
      e: () => LD,
      i: () => BD
    });
    var kD = FD(734),
      sD = FD(3047),
      UD = FD(5997),
      xD = FD(6005),
      dD = FD(39089),
      uD = FD(39086),
      pD = FD(56500),
      zD = FD(44120),
      jD = FD(44098),
      tD = FD(7788);
    const eD = {
      pack: null,
      gameSource: null
    };
    class yD {
      constructor(DD) {
        this.host = DD, this.ready = void 0, this.state = eD, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.ue = !1, (0, xD.k)(), this.ready = this.readStored()
      }
      readyWithin(DD) {
        return Promise.race([this.ready, new Promise((JD => {
          setTimeout(JD, DD)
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
      onPlayerPackChange(DD) {
        return this.ownListeners.add(DD), () => {
          this.ownListeners.delete(DD)
        }
      }
      isUsingCustomGameTexturePack(DD) {
        return (0, jD.e)(this.state, DD)
      }
      setGamePackConfirm(DD) {
        this.confirmGamePack = DD
      }
      subscribe(DD) {
        return this.listeners.set(DD, null), this.ready.then((() => {
          this.deliver(DD)
        })), () => {
          this.listeners.delete(DD)
        }
      }
      async setPlayerPack(DD) {
        const JD = rD(DD) ? null : DD;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(JD), this.change({
          pack: JD,
          gameSource: null
        }, !1);
        const FD = await this.storePlayerPack(JD);
        return FD && this.announce(), FD
      }
      async packForGame(DD, JD, FD) {
        let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== FD && void 0 !== FD ? FD : performance.now() + zD.b) - performance.now()));
        const UD = ++this.picks,
          xD = () => this.ue || this.picks !== UD || !sD(),
          dD = () => {
            this.ue || this.picks !== UD || sD() || this.usePlayerPack()
          },
          uD = (0, kD.n)(DD) ? (0, kD.y)(DD) : null;
        if (null === uD) return void this.usePlayerPack();
        let jD = null,
          eD = null;
        const yD = function(DD) {
          let JD;
          const FD = new Promise(((FD, kD) => {
            JD = setTimeout((() => {
              kD(new Error(`no answer in ${DD} ms`))
            }), DD)
          }));
          return FD.catch((() => {})), {
            passed: FD,
            clear: () => {
              clearTimeout(JD)
            }
          }
        }(2e4);
        try {
          const DD = await Promise.race([JD.packKey(uD), yD.passed]);
          if (null !== DD && this.onGamePack && this.state.gameSource === DD) return void dD();
          if (null !== DD && DD === this.skippedKey) return void(this.ue || this.picks !== UD || this.usePlayerPack());
          jD = null === DD ? null : await Promise.race([hD(uD, DD, JD), yD.passed])
        } catch (BD) {
          const DD = !this.ue && this.picks === UD && this.holdsOtherGamePack(uD);
          this.host.warn(`the texture pack of ${uD} didn't load: ${DD?"the player's own shows":"the pack in play stays"}`, BD), DD && this.usePlayerPack(), dD(), eD = {
            error: BD
          }
        } finally {
          yD.clear()
        }
        if (null !== eD) return void(xD() || this.isUsingCustomGameTexturePack(uD) || !await this.retryAfterFailure(uD, eD.error) || xD() || await this.packForGame(DD, JD, void 0, sD));
        if (xD()) return void dD();
        null !== jD && (0, pD.e)(jD.pack) && (this.host.warn(`the texture pack of ${uD} names files on other sites: the player's own shows`, null), jD = null);
        const rD = null !== jD && null !== this.playerPack && (0, tD.e)(jD.pack, this.playerPack),
          GD = null === jD || rD || await this.confirmed(jD.pack, uD) ? null : jD.key;
        xD() ? dD() : (null !== GD && (this.skippedKey = GD, jD = null), null === jD ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: jD.pack,
          gameSource: jD.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(DD) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(DD)
      }
      async confirmed(DD, JD) {
        const FD = this.confirmGamePack;
        if (null === FD) return !0;
        try {
          return await FD(DD, JD)
        } catch (kD) {
          return this.host.warn(`the texture pack prompt of ${JD} failed: the pack is skipped`, kD), !1
        }
      }
      async retryAfterFailure(DD, JD) {
        var FD;
        const kD = null === (FD = this.confirmGamePack) || void 0 === FD ? void 0 : FD.failed;
        if (void 0 === kD) return !1;
        try {
          return await kD(DD, JD)
        } catch (JD) {
          return this.host.warn(`the texture pack failure prompt of ${DD} failed: the pack is skipped`, JD), !1
        }
      }
      async readPlayerPack() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== DD && this.ownAnnouncements.delete(DD)) return;
        await this.ready;
        const JD = this.ownChanges;
        let FD;
        try {
          FD = await this.host.store.getItem(xD.b, !0)
        } catch (sD) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", sD)
        }
        if (this.ue || this.ownChanges !== JD) return;
        const kD = GD(FD);
        (0, tD.g)(kD, this.playerPack) || (this.ownChanges++, this.setOwn(kD), this.onGamePack || this.change({
          pack: kD,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.ue = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: DD,
          warn: JD
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, uD.c)(DD, !0, (DD => {
          JD("the custom game's texture pack wasn't removed from storage", DD)
        })).then((DD => {
          this.takeOneShot(DD)
        }), (DD => {
          JD("the custom game's texture pack didn't read: the player's own shows", DD)
        })), DD.getItem(xD.b, !0).then((DD => {
          this.takeStoredOwn(DD)
        }), (DD => {
          JD("the stored texture pack didn't read: the default pack shows", DD), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(DD) {
        var JD;
        null === DD || this.ue || this.changes > 0 || this.picks > 0 || ((0, pD.e)(DD.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: DD.pack,
          gameSource: null !== (JD = DD.source) && void 0 !== JD ? JD : ""
        }))
      }
      takeStoredOwn(DD) {
        if (this.playerPicked || this.ue) return;
        if (this.ownChanges++, this.setOwn(GD(DD)), this.onGamePack) return;
        const JD = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = JD : this.change(JD, !1)
      }
      async update() {
        const DD = this.playerPack,
          JD = null === DD || void 0 === DD ? void 0 : DD.metaData.id;
        if (!DD || !JD || !this.host.fetchLatest || JD === sD.c || JD === sD.p.CUSTOM) return;
        const FD = sD.r[JD];
        if (void 0 === FD || DD.metaData.version >= FD) return;
        let kD;
        try {
          kD = GD(await this.host.fetchLatest(JD))
        } catch (UD) {
          return void this.host.warn(`texture pack ${JD} didn't update to version ${FD}`, UD)
        }
        null === kD || this.ue || this.playerPack !== DD || (this.ownChanges++, this.setOwn(kD), this.onGamePack || this.change({
          pack: kD,
          gameSource: null
        }, !1), await this.storePlayerPack(kD) && this.announce())
      }
      announce() {
        const DD = (0, dD.c)();
        null !== DD && this.ownAnnouncements.add(DD)
      }
      setOwn(DD) {
        this.playerPack = DD;
        for (const FD of [...this.ownListeners]) try {
          FD()
        } catch (JD) {
          this.host.warn("a texture pack listener threw", JD)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(DD) {
        try {
          return null === DD ? (await this.host.store.removeItem(xD.b), !0) : await this.host.store.setItem(xD.b, DD)
        } catch (JD) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", JD), !1
        }
      }
      change(DD, JD) {
        if (!this.ue) {
          this.changes++, this.onGamePack = JD, this.state = DD;
          for (const DD of [...this.listeners.keys()]) this.deliver(DD)
        }
      }
      deliver(DD) {
        if (!this.ue && this.listeners.has(DD) && this.listeners.get(DD) !== this.state) {
          this.listeners.set(DD, this.state);
          try {
            DD(this.state)
          } catch (JD) {
            this.host.warn("a texture pack listener threw", JD)
          }
        }
      }
    }
    async function hD(DD, JD, FD) {
      const kD = (0, uD.b)(await FD.fetchPack(JD));
      if (null !== kD) return {
        pack: kD,
        key: JD
      };
      const sD = await FD.packKey(DD);
      if (null === sD) return null;
      const UD = (0, uD.b)(await FD.fetchPack(sD));
      if (null === UD) throw new Error(`no texture pack at ${sD}`);
      return {
        pack: UD,
        key: sD
      }
    }

    function rD(DD) {
      return null === DD || DD.metaData.id === sD.c
    }

    function GD(DD) {
      const JD = (0, uD.b)(DD);
      return rD(JD) ? null : JD
    }
    async function BD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.e;
      if (null === DD.pack) return null;
      const {
        packAssets: kD
      } = await Promise.all([FD.e(300), FD.e(62)]).then((() => FD(67148)));
      return kD(DD, JD)
    }

    function LD(DD) {
      const JD = (0, xD.o)();
      return null === JD ? () => {} : (JD.onmessage = JD => {
        DD.readPlayerPack((0, dD.d)(JD.data))
      }, () => {
        JD.close()
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);