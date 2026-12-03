export const id = 256;
export const ids = [256];
export const modules = {
  36956: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      h: () => gU
    });
    var tU = FU(5258);

    function aU() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const uU = new BroadcastChannel(tU.f);
        uU.postMessage({
          stored: UU
        }), uU.close()
      } catch {
        return null
      }
      return UU
    }

    function gU(UU) {
      const uU = "object" === typeof UU && null !== UU ? UU.stored : null;
      return "string" === typeof uU ? uU : null
    }
  },
  36948: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      c: () => aU,
      g: () => gU
    });
    var tU = FU(5258);
    async function aU(UU, uU, FU) {
      let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const gU = pU(await UU.getItem(tU.d, uU));
      if (null === gU || aU()) return null;
      const nU = await UU.getItem(tU.e, uU);
      return aU() ? null : (await async function(UU) {
        await Promise.all([UU.removeItem(tU.d), UU.removeItem(tU.e)])
      }(UU).catch(FU), {
        pack: gU,
        source: "string" === typeof nU ? nU : null
      })
    }

    function gU(UU) {
      return (0, tU.o)() ? Promise.resolve(null) : aU(UU, !1, (UU => {
        console.error("Error removing temporary texture pack: ", UU)
      }), tU.o)
    }

    function pU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const uU = UU.metaData;
      return "object" !== typeof uU || null === uU || "string" !== typeof uU.id ? null : UU
    }
  },
  57681: (UU, uU, FU) => {
    function tU(UU) {
      return null === UU.gameSource ? "player" : "customGame"
    }
    FU.d(uU, {
      b: () => gU,
      d: () => LU,
      g: () => xU,
      h: () => tU
    });
    const aU = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function gU(UU) {
      return "" === UU || "string" === typeof UU && aU.test(UU)
    }

    function pU(UU) {
      return "object" === typeof UU && null !== UU && ("earth" === UU.type || Object.entries(UU).every((UU => {
        let [uU, FU] = UU;
        return "type" === uU || gU(FU)
      })))
    }
    const nU = /(?:src|image|image-set|cross-fade)\(/i,
      NU = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      dU = /url\(/gi,
      AU = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      oU = new Set([...AU.map((UU => new URL(UU).origin)), "https://fonts.gstatic.com"]),
      WU = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function KU(UU) {
      var uU, FU;
      if (UU.includes("\\") || nU.test(UU)) return !0;
      const tU = [...UU.matchAll(NU)];
      return tU.length !== (null !== (uU = null === (FU = UU.match(dU)) || void 0 === FU ? void 0 : FU.length) && void 0 !== uU ? uU : 0) || !tU.every((UU => {
        var uU, FU, tU;
        let {
          groups: aU
        } = UU;
        return function(UU) {
          try {
            return AU.every((uU => {
              const FU = new URL(UU, uU);
              return "data:" === FU.protocol || oU.has(FU.origin) || WU.has(FU.href)
            }))
          } catch {
            return !1
          }
        }(null !== (uU = null !== (FU = null !== (tU = null === aU || void 0 === aU ? void 0 : aU.doubleQuoted) && void 0 !== tU ? tU : null === aU || void 0 === aU ? void 0 : aU.singleQuoted) && void 0 !== FU ? FU : null === aU || void 0 === aU ? void 0 : aU.unquoted) && void 0 !== uU ? uU : "")
      }))
    }

    function xU(UU) {
      var uU, FU, tU, aU, nU, NU, dU;
      const AU = [...Object.values(null !== (uU = UU.textureOverrides) && void 0 !== uU ? uU : {}), ...Object.values(null !== (FU = UU.modelOverrides) && void 0 !== FU ? FU : {})],
        oU = [...Object.values(null !== (tU = null === (aU = UU.customCss) || void 0 === aU ? void 0 : aU.fontFaces) && void 0 !== tU ? tU : {}), ...Object.values(null !== (nU = null === (NU = UU.customCss) || void 0 === NU ? void 0 : NU.classStyles) && void 0 !== nU ? nU : {})].flatMap((UU => Object.values(null !== UU && void 0 !== UU ? UU : {})));
      return !AU.every(gU) || !Object.values(null !== (dU = UU.skyBoxes) && void 0 !== dU ? dU : {}).every(pU) || oU.some((UU => "string" === typeof UU && KU(UU)))
    }

    function LU(UU, uU) {
      if (null === UU || "player" === uU || !xU(UU)) return UU;
      const FU = {
        ...UU
      };
      return UU.textureOverrides && (FU.textureOverrides = bU(UU.textureOverrides, gU, "texture")), UU.modelOverrides && (FU.modelOverrides = bU(UU.modelOverrides, gU, "model")), UU.skyBoxes && (FU.skyBoxes = bU(UU.skyBoxes, pU, "sky")), UU.customCss && (FU.customCss = function(UU) {
        const uU = UU => bU(UU, (UU => "string" === typeof UU && !KU(UU)), "CSS"),
          {
            fontFaces: FU,
            classStyles: tU
          } = eU(UU) ? UU : {},
          aU = {};
        for (const [gU, pU] of Object.entries(eU(tU) ? tU : {})) aU[gU] = uU(pU);
        return {
          fontFaces: (Array.isArray(FU) ? FU : []).map(uU),
          classStyles: aU
        }
      }(UU.customCss)), FU
    }

    function eU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function bU(UU, uU, FU) {
      const tU = Object.entries(eU(UU) ? UU : {}),
        aU = tU.filter((UU => {
          let [, FU] = UU;
          return !uU(FU)
        }));
      if (aU.length > 0) {
        const UU = aU.map((UU => {
          let [uU] = UU;
          return uU
        }));
        console.warn(`Ignoring a custom game texture pack's ${FU} files that name another site: ${UU.join(", ")}`)
      }
      return Object.fromEntries(tU.filter((UU => {
        let [, FU] = UU;
        return uU(FU)
      })))
    }
  },
  57689: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => xU,
      e: () => CU,
      i: () => qU
    });
    var tU = FU(1299),
      aU = FU(2769),
      gU = FU(5242),
      pU = FU(5258),
      nU = FU(36956),
      NU = FU(36948),
      dU = FU(57681),
      AU = FU(44644),
      oU = FU(44622),
      WU = FU(6665);
    const KU = {
      pack: null,
      gameSource: null
    };
    class xU {
      constructor(UU) {
        this.host = UU, this.ready = void 0, this.state = KU, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Rx = !1, (0, pU.j)(), this.ready = this.readStored()
      }
      readyWithin(UU) {
        return Promise.race([this.ready, new Promise((uU => {
          setTimeout(uU, UU)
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
        return (0, oU.g)(this.state, UU)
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
        const uU = eU(UU) ? null : UU;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(uU), this.change({
          pack: uU,
          gameSource: null
        }, !1);
        const FU = await this.storePlayerPack(uU);
        return FU && this.announce(), FU
      }
      async packForGame(UU, uU, FU) {
        let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== FU && void 0 !== FU ? FU : performance.now() + AU.d) - performance.now()));
        const gU = ++this.picks,
          pU = () => this.Rx || this.picks !== gU || !aU(),
          nU = () => {
            this.Rx || this.picks !== gU || aU() || this.usePlayerPack()
          },
          NU = (0, tU.g)(UU) ? (0, tU.o)(UU) : null;
        if (null === NU) return void this.usePlayerPack();
        let oU = null,
          KU = null;
        const xU = function(UU) {
          let uU;
          const FU = new Promise(((FU, tU) => {
            uU = setTimeout((() => {
              tU(new Error(`no answer in ${UU} ms`))
            }), UU)
          }));
          return FU.catch((() => {})), {
            passed: FU,
            clear: () => {
              clearTimeout(uU)
            }
          }
        }(2e4);
        try {
          const UU = await Promise.race([uU.packKey(NU), xU.passed]);
          if (null !== UU && this.onGamePack && this.state.gameSource === UU) return void nU();
          if (null !== UU && UU === this.skippedKey) return void(this.Rx || this.picks !== gU || this.usePlayerPack());
          oU = null === UU ? null : await Promise.race([LU(NU, UU, uU), xU.passed])
        } catch (qU) {
          const UU = !this.Rx && this.picks === gU && this.holdsOtherGamePack(NU);
          this.host.warn(`the texture pack of ${NU} didn't load: ${UU?"the player's own shows":"the pack in play stays"}`, qU), UU && this.usePlayerPack(), nU(), KU = {
            error: qU
          }
        } finally {
          xU.clear()
        }
        if (null !== KU) return void(pU() || this.isUsingCustomGameTexturePack(NU) || !await this.retryAfterFailure(NU, KU.error) || pU() || await this.packForGame(UU, uU, void 0, aU));
        if (pU()) return void nU();
        null !== oU && (0, dU.g)(oU.pack) && (this.host.warn(`the texture pack of ${NU} names files on other sites: the player's own shows`, null), oU = null);
        const eU = null !== oU && null !== this.playerPack && (0, WU.d)(oU.pack, this.playerPack),
          bU = null === oU || eU || await this.confirmed(oU.pack, NU) ? null : oU.key;
        pU() ? nU() : (null !== bU && (this.skippedKey = bU, oU = null), null === oU ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: oU.pack,
          gameSource: oU.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(UU) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(UU)
      }
      async confirmed(UU, uU) {
        const FU = this.confirmGamePack;
        if (null === FU) return !0;
        try {
          return await FU(UU, uU)
        } catch (tU) {
          return this.host.warn(`the texture pack prompt of ${uU} failed: the pack is skipped`, tU), !1
        }
      }
      async retryAfterFailure(UU, uU) {
        var FU;
        const tU = null === (FU = this.confirmGamePack) || void 0 === FU ? void 0 : FU.failed;
        if (void 0 === tU) return !1;
        try {
          return await tU(UU, uU)
        } catch (uU) {
          return this.host.warn(`the texture pack failure prompt of ${UU} failed: the pack is skipped`, uU), !1
        }
      }
      async readPlayerPack() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== UU && this.ownAnnouncements.delete(UU)) return;
        await this.ready;
        const uU = this.ownChanges;
        let FU;
        try {
          FU = await this.host.store.getItem(pU.c, !0)
        } catch (aU) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", aU)
        }
        if (this.Rx || this.ownChanges !== uU) return;
        const tU = bU(FU);
        (0, WU.e)(tU, this.playerPack) || (this.ownChanges++, this.setOwn(tU), this.onGamePack || this.change({
          pack: tU,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Rx = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: UU,
          warn: uU
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, NU.c)(UU, !0, (UU => {
          uU("the custom game's texture pack wasn't removed from storage", UU)
        })).then((UU => {
          this.takeOneShot(UU)
        }), (UU => {
          uU("the custom game's texture pack didn't read: the player's own shows", UU)
        })), UU.getItem(pU.c, !0).then((UU => {
          this.takeStoredOwn(UU)
        }), (UU => {
          uU("the stored texture pack didn't read: the default pack shows", UU), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(UU) {
        var uU;
        null === UU || this.Rx || this.changes > 0 || this.picks > 0 || ((0, dU.g)(UU.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: UU.pack,
          gameSource: null !== (uU = UU.source) && void 0 !== uU ? uU : ""
        }))
      }
      takeStoredOwn(UU) {
        if (this.playerPicked || this.Rx) return;
        if (this.ownChanges++, this.setOwn(bU(UU)), this.onGamePack) return;
        const uU = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = uU : this.change(uU, !1)
      }
      async update() {
        const UU = this.playerPack,
          uU = null === UU || void 0 === UU ? void 0 : UU.metaData.id;
        if (!UU || !uU || !this.host.fetchLatest || uU === aU.c || uU === aU.o.CUSTOM) return;
        const FU = aU.s[uU];
        if (void 0 === FU || UU.metaData.version >= FU) return;
        let tU;
        try {
          tU = bU(await this.host.fetchLatest(uU))
        } catch (gU) {
          return void this.host.warn(`texture pack ${uU} didn't update to version ${FU}`, gU)
        }
        null === tU || this.Rx || this.playerPack !== UU || (this.ownChanges++, this.setOwn(tU), this.onGamePack || this.change({
          pack: tU,
          gameSource: null
        }, !1), await this.storePlayerPack(tU) && this.announce())
      }
      announce() {
        const UU = (0, nU.d)();
        null !== UU && this.ownAnnouncements.add(UU)
      }
      setOwn(UU) {
        this.playerPack = UU;
        for (const FU of [...this.ownListeners]) try {
          FU()
        } catch (uU) {
          this.host.warn("a texture pack listener threw", uU)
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
          return null === UU ? (await this.host.store.removeItem(pU.c), !0) : await this.host.store.setItem(pU.c, UU)
        } catch (uU) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", uU), !1
        }
      }
      change(UU, uU) {
        if (!this.Rx) {
          this.changes++, this.onGamePack = uU, this.state = UU;
          for (const UU of [...this.listeners.keys()]) this.deliver(UU)
        }
      }
      deliver(UU) {
        if (!this.Rx && this.listeners.has(UU) && this.listeners.get(UU) !== this.state) {
          this.listeners.set(UU, this.state);
          try {
            UU(this.state)
          } catch (uU) {
            this.host.warn("a texture pack listener threw", uU)
          }
        }
      }
    }
    async function LU(UU, uU, FU) {
      const tU = (0, NU.b)(await FU.fetchPack(uU));
      if (null !== tU) return {
        pack: tU,
        key: uU
      };
      const aU = await FU.packKey(UU);
      if (null === aU) return null;
      const gU = (0, NU.b)(await FU.fetchPack(aU));
      if (null === gU) throw new Error(`no texture pack at ${aU}`);
      return {
        pack: gU,
        key: aU
      }
    }

    function eU(UU) {
      return null === UU || UU.metaData.id === aU.c
    }

    function bU(UU) {
      const uU = (0, NU.b)(UU);
      return eU(uU) ? null : uU
    }
    async function qU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gU.c;
      if (null === UU.pack) return null;
      const {
        packAssets: tU
      } = await Promise.all([FU.e(258), FU.e(58)]).then((() => FU(67538)));
      return tU(UU, uU)
    }

    function CU(UU) {
      const uU = (0, pU.q)();
      return null === uU ? () => {} : (uU.onmessage = uU => {
        UU.readPlayerPack((0, nU.h)(uU.data))
      }, () => {
        uU.close()
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);