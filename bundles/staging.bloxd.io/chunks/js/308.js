export const id = 308;
export const ids = [308];
export const modules = {
  39661: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      g: () => OU
    });
    var nU = eU(6385);

    function FU() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const jU = new BroadcastChannel(nU.l);
        jU.postMessage({
          stored: UU
        }), jU.close()
      } catch {
        return null
      }
      return UU
    }

    function OU(UU) {
      const jU = "object" === typeof UU && null !== UU ? UU.stored : null;
      return "string" === typeof jU ? jU : null
    }
  },
  39655: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      f: () => FU,
      i: () => OU
    });
    var nU = eU(6385);
    async function FU(UU, jU, eU) {
      let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const OU = pU(await UU.getItem(nU.e, jU));
      if (null === OU || FU()) return null;
      const KU = await UU.getItem(nU.h, jU);
      return FU() ? null : (await async function(UU) {
        await Promise.all([UU.removeItem(nU.e), UU.removeItem(nU.h)])
      }(UU).catch(eU), {
        pack: OU,
        source: "string" === typeof KU ? KU : null
      })
    }

    function OU(UU) {
      return (0, nU.w)() ? Promise.resolve(null) : FU(UU, !1, (UU => {
        console.error("Error removing temporary texture pack: ", UU)
      }), nU.w)
    }

    function pU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const jU = UU.metaData;
      return "object" !== typeof jU || null === jU || "string" !== typeof jU.id ? null : UU
    }
  },
  56755: (UU, jU, eU) => {
    function nU(UU) {
      return null === UU.gameSource ? "player" : "customGame"
    }
    eU.d(jU, {
      b: () => OU,
      e: () => WU,
      g: () => JU,
      k: () => nU
    });
    const FU = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function OU(UU) {
      return "" === UU || "string" === typeof UU && FU.test(UU)
    }

    function pU(UU) {
      return "object" === typeof UU && null !== UU && ("earth" === UU.type || Object.entries(UU).every((UU => {
        let [jU, eU] = UU;
        return "type" === jU || OU(eU)
      })))
    }
    const KU = /(?:src|image|image-set|cross-fade)\(/i,
      TU = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      wU = /url\(/gi,
      qU = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      uU = new Set([...qU.map((UU => new URL(UU).origin)), "https://fonts.gstatic.com"]),
      AU = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function lU(UU) {
      var jU, eU;
      if (UU.includes("\\") || KU.test(UU)) return !0;
      const nU = [...UU.matchAll(TU)];
      return nU.length !== (null !== (jU = null === (eU = UU.match(wU)) || void 0 === eU ? void 0 : eU.length) && void 0 !== jU ? jU : 0) || !nU.every((UU => {
        var jU, eU, nU;
        let {
          groups: FU
        } = UU;
        return function(UU) {
          try {
            return qU.every((jU => {
              const eU = new URL(UU, jU);
              return "data:" === eU.protocol || uU.has(eU.origin) || AU.has(eU.href)
            }))
          } catch {
            return !1
          }
        }(null !== (jU = null !== (eU = null !== (nU = null === FU || void 0 === FU ? void 0 : FU.doubleQuoted) && void 0 !== nU ? nU : null === FU || void 0 === FU ? void 0 : FU.singleQuoted) && void 0 !== eU ? eU : null === FU || void 0 === FU ? void 0 : FU.unquoted) && void 0 !== jU ? jU : "")
      }))
    }

    function JU(UU) {
      var jU, eU, nU, FU, KU, TU, wU;
      const qU = [...Object.values(null !== (jU = UU.textureOverrides) && void 0 !== jU ? jU : {}), ...Object.values(null !== (eU = UU.modelOverrides) && void 0 !== eU ? eU : {})],
        uU = [...Object.values(null !== (nU = null === (FU = UU.customCss) || void 0 === FU ? void 0 : FU.fontFaces) && void 0 !== nU ? nU : {}), ...Object.values(null !== (KU = null === (TU = UU.customCss) || void 0 === TU ? void 0 : TU.classStyles) && void 0 !== KU ? KU : {})].flatMap((UU => Object.values(null !== UU && void 0 !== UU ? UU : {})));
      return !qU.every(OU) || !Object.values(null !== (wU = UU.skyBoxes) && void 0 !== wU ? wU : {}).every(pU) || uU.some((UU => "string" === typeof UU && lU(UU)))
    }

    function WU(UU, jU) {
      if (null === UU || "player" === jU || !JU(UU)) return UU;
      const eU = {
        ...UU
      };
      return UU.textureOverrides && (eU.textureOverrides = zU(UU.textureOverrides, OU, "texture")), UU.modelOverrides && (eU.modelOverrides = zU(UU.modelOverrides, OU, "model")), UU.skyBoxes && (eU.skyBoxes = zU(UU.skyBoxes, pU, "sky")), UU.customCss && (eU.customCss = function(UU) {
        const jU = UU => zU(UU, (UU => "string" === typeof UU && !lU(UU)), "CSS"),
          {
            fontFaces: eU,
            classStyles: nU
          } = aU(UU) ? UU : {},
          FU = {};
        for (const [OU, pU] of Object.entries(aU(nU) ? nU : {})) FU[OU] = jU(pU);
        return {
          fontFaces: (Array.isArray(eU) ? eU : []).map(jU),
          classStyles: FU
        }
      }(UU.customCss)), eU
    }

    function aU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function zU(UU, jU, eU) {
      const nU = Object.entries(aU(UU) ? UU : {}),
        FU = nU.filter((UU => {
          let [, eU] = UU;
          return !jU(eU)
        }));
      if (FU.length > 0) {
        const UU = FU.map((UU => {
          let [jU] = UU;
          return jU
        }));
        console.warn(`Ignoring a custom game texture pack's ${eU} files that name another site: ${UU.join(", ")}`)
      }
      return Object.fromEntries(nU.filter((UU => {
        let [, eU] = UU;
        return jU(eU)
      })))
    }
  },
  56763: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => JU,
      c: () => tU,
      d: () => fU
    });
    var nU = eU(789),
      FU = eU(3115),
      OU = eU(6368),
      pU = eU(6385),
      KU = eU(39661),
      TU = eU(39655),
      wU = eU(56755),
      qU = eU(44434),
      uU = eU(44413),
      AU = eU(8245);
    const lU = {
      pack: null,
      gameSource: null
    };
    class JU {
      constructor(UU) {
        this.host = UU, this.ready = void 0, this.state = lU, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.ll = !1, (0, pU.p)(), this.ready = this.readStored()
      }
      readyWithin(UU) {
        return Promise.race([this.ready, new Promise((jU => {
          setTimeout(jU, UU)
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
      onPlayerPackChange(UU) {
        return this.ownListeners.add(UU), () => {
          this.ownListeners.delete(UU)
        }
      }
      isUsingCustomGameTexturePack(UU) {
        return (0, uU.f)(this.state, UU)
      }
      setGamePackConfirm(UU) {
        this.confirmGamePack = UU
      }
      subscribe(UU) {
        return this.listeners.set(UU, null), this.ready.then((() => {
          this.deliver(UU)
        })), () => {
          this.listeners.delete(UU)
        }
      }
      async setPlayerPack(UU) {
        const jU = aU(UU) ? null : UU;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(jU), this.change({
          pack: jU,
          gameSource: null
        }, !1);
        const eU = await this.storePlayerPack(jU);
        return eU && this.announce(), eU
      }
      async packForGame(UU, jU, eU) {
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== eU && void 0 !== eU ? eU : performance.now() + qU.d) - performance.now()));
        const OU = ++this.picks,
          pU = () => this.ll || this.picks !== OU || !FU(),
          KU = () => {
            this.ll || this.picks !== OU || FU() || this.usePlayerPack()
          },
          TU = (0, nU.i)(UU) ? (0, nU.v)(UU) : null;
        if (null === TU) return void this.usePlayerPack();
        let uU = null,
          lU = null;
        const JU = function(UU) {
          let jU;
          const eU = new Promise(((eU, nU) => {
            jU = setTimeout((() => {
              nU(new Error(`no answer in ${UU} ms`))
            }), UU)
          }));
          return eU.catch((() => {})), {
            passed: eU,
            clear: () => {
              clearTimeout(jU)
            }
          }
        }(2e4);
        try {
          const UU = await Promise.race([jU.packKey(TU), JU.passed]);
          if (null !== UU && this.onGamePack && this.state.gameSource === UU) return void KU();
          if (null !== UU && UU === this.skippedKey) return void(this.ll || this.picks !== OU || this.usePlayerPack());
          uU = null === UU ? null : await Promise.race([WU(TU, UU, jU), JU.passed])
        } catch (fU) {
          const UU = !this.ll && this.picks === OU && this.holdsOtherGamePack(TU);
          this.host.warn(`the texture pack of ${TU} didn't load: ${UU?"the player's own shows":"the pack in play stays"}`, fU), UU && this.usePlayerPack(), KU(), lU = {
            error: fU
          }
        } finally {
          JU.clear()
        }
        if (null !== lU) return void(pU() || this.isUsingCustomGameTexturePack(TU) || !await this.retryAfterFailure(TU, lU.error) || pU() || await this.packForGame(UU, jU, void 0, FU));
        if (pU()) return void KU();
        null !== uU && (0, wU.g)(uU.pack) && (this.host.warn(`the texture pack of ${TU} names files on other sites: the player's own shows`, null), uU = null);
        const aU = null !== uU && null !== this.playerPack && (0, AU.e)(uU.pack, this.playerPack),
          zU = null === uU || aU || await this.confirmed(uU.pack, TU) ? null : uU.key;
        pU() ? KU() : (null !== zU && (this.skippedKey = zU, uU = null), null === uU ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: uU.pack,
          gameSource: uU.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(UU) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(UU)
      }
      async confirmed(UU, jU) {
        const eU = this.confirmGamePack;
        if (null === eU) return !0;
        try {
          return await eU(UU, jU)
        } catch (nU) {
          return this.host.warn(`the texture pack prompt of ${jU} failed: the pack is skipped`, nU), !1
        }
      }
      async retryAfterFailure(UU, jU) {
        var eU;
        const nU = null === (eU = this.confirmGamePack) || void 0 === eU ? void 0 : eU.failed;
        if (void 0 === nU) return !1;
        try {
          return await nU(UU, jU)
        } catch (jU) {
          return this.host.warn(`the texture pack failure prompt of ${UU} failed: the pack is skipped`, jU), !1
        }
      }
      async readPlayerPack() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== UU && this.ownAnnouncements.delete(UU)) return;
        await this.ready;
        const jU = this.ownChanges;
        let eU;
        try {
          eU = await this.host.store.getItem(pU.b, !0)
        } catch (FU) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", FU)
        }
        if (this.ll || this.ownChanges !== jU) return;
        const nU = zU(eU);
        (0, AU.f)(nU, this.playerPack) || (this.ownChanges++, this.setOwn(nU), this.onGamePack || this.change({
          pack: nU,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.ll = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: UU,
          warn: jU
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, TU.f)(UU, !0, (UU => {
          jU("the custom game's texture pack wasn't removed from storage", UU)
        })).then((UU => {
          this.takeOneShot(UU)
        }), (UU => {
          jU("the custom game's texture pack didn't read: the player's own shows", UU)
        })), UU.getItem(pU.b, !0).then((UU => {
          this.takeStoredOwn(UU)
        }), (UU => {
          jU("the stored texture pack didn't read: the default pack shows", UU), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(UU) {
        var jU;
        null === UU || this.ll || this.changes > 0 || this.picks > 0 || ((0, wU.g)(UU.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: UU.pack,
          gameSource: null !== (jU = UU.source) && void 0 !== jU ? jU : ""
        }))
      }
      takeStoredOwn(UU) {
        if (this.playerPicked || this.ll) return;
        if (this.ownChanges++, this.setOwn(zU(UU)), this.onGamePack) return;
        const jU = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = jU : this.change(jU, !1)
      }
      async update() {
        const UU = this.playerPack,
          jU = null === UU || void 0 === UU ? void 0 : UU.metaData.id;
        if (!UU || !jU || !this.host.fetchLatest || jU === FU.e || jU === FU.r.CUSTOM) return;
        const eU = FU.s[jU];
        if (void 0 === eU || UU.metaData.version >= eU) return;
        let nU;
        try {
          nU = zU(await this.host.fetchLatest(jU))
        } catch (OU) {
          return void this.host.warn(`texture pack ${jU} didn't update to version ${eU}`, OU)
        }
        null === nU || this.ll || this.playerPack !== UU || (this.ownChanges++, this.setOwn(nU), this.onGamePack || this.change({
          pack: nU,
          gameSource: null
        }, !1), await this.storePlayerPack(nU) && this.announce())
      }
      announce() {
        const UU = (0, KU.d)();
        null !== UU && this.ownAnnouncements.add(UU)
      }
      setOwn(UU) {
        this.playerPack = UU;
        for (const eU of [...this.ownListeners]) try {
          eU()
        } catch (jU) {
          this.host.warn("a texture pack listener threw", jU)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(UU) {
        try {
          return null === UU ? (await this.host.store.removeItem(pU.b), !0) : await this.host.store.setItem(pU.b, UU)
        } catch (jU) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", jU), !1
        }
      }
      change(UU, jU) {
        if (!this.ll) {
          this.changes++, this.onGamePack = jU, this.state = UU;
          for (const UU of [...this.listeners.keys()]) this.deliver(UU)
        }
      }
      deliver(UU) {
        if (!this.ll && this.listeners.has(UU) && this.listeners.get(UU) !== this.state) {
          this.listeners.set(UU, this.state);
          try {
            UU(this.state)
          } catch (jU) {
            this.host.warn("a texture pack listener threw", jU)
          }
        }
      }
    }
    async function WU(UU, jU, eU) {
      const nU = (0, TU.c)(await eU.fetchPack(jU));
      if (null !== nU) return {
        pack: nU,
        key: jU
      };
      const FU = await eU.packKey(UU);
      if (null === FU) return null;
      const OU = (0, TU.c)(await eU.fetchPack(FU));
      if (null === OU) throw new Error(`no texture pack at ${FU}`);
      return {
        pack: OU,
        key: FU
      }
    }

    function aU(UU) {
      return null === UU || UU.metaData.id === FU.e
    }

    function zU(UU) {
      const jU = (0, TU.c)(UU);
      return aU(jU) ? null : jU
    }
    async function fU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OU.c;
      if (null === UU.pack) return null;
      const {
        packAssets: nU
      } = await eU.e(64).then((() => eU(67312)));
      return nU(UU, jU)
    }

    function tU(UU) {
      const jU = (0, pU.A)();
      return null === jU ? () => {} : (jU.onmessage = jU => {
        UU.readPlayerPack((0, KU.g)(jU.data))
      }, () => {
        jU.close()
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);