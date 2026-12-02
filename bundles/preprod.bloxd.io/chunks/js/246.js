export const id = 246;
export const ids = [246];
export const modules = {
  36645: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      h: () => fV
    });
    var tV = PV(5070);

    function pV() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const VV = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const XV = new BroadcastChannel(tV.k);
        XV.postMessage({
          stored: VV
        }), XV.close()
      } catch {
        return null
      }
      return VV
    }

    function fV(VV) {
      const XV = "object" === typeof VV && null !== VV ? VV.stored : null;
      return "string" === typeof XV ? XV : null
    }
  },
  36638: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => pV,
      f: () => fV
    });
    var tV = PV(5070);
    async function pV(VV, XV, PV) {
      let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const fV = IV(await VV.getItem(tV.h, XV));
      if (null === fV || pV()) return null;
      const SV = await VV.getItem(tV.i, XV);
      return pV() ? null : (await async function(VV) {
        await Promise.all([VV.removeItem(tV.h), VV.removeItem(tV.i)])
      }(VV).catch(PV), {
        pack: fV,
        source: "string" === typeof SV ? SV : null
      })
    }

    function fV(VV) {
      return (0, tV.r)() ? Promise.resolve(null) : pV(VV, !1, (VV => {
        console.error("Error removing temporary texture pack: ", VV)
      }), tV.r)
    }

    function IV(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const XV = VV.metaData;
      return "object" !== typeof XV || null === XV || "string" !== typeof XV.id ? null : VV
    }
  },
  56372: (VV, XV, PV) => {
    function tV(VV) {
      return null === VV.gameSource ? "player" : "customGame"
    }
    PV.d(XV, {
      e: () => fV,
      h: () => TV,
      j: () => LV,
      m: () => tV
    });
    const pV = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function fV(VV) {
      return "" === VV || "string" === typeof VV && pV.test(VV)
    }

    function IV(VV) {
      return "object" === typeof VV && null !== VV && ("earth" === VV.type || Object.entries(VV).every((VV => {
        let [XV, PV] = VV;
        return "type" === XV || fV(PV)
      })))
    }
    const SV = /(?:src|image|image-set|cross-fade)\(/i,
      gV = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      jV = /url\(/gi,
      ZV = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      cV = new Set([...ZV.map((VV => new URL(VV).origin)), "https://fonts.gstatic.com"]),
      bV = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function kV(VV) {
      var XV, PV;
      if (VV.includes("\\") || SV.test(VV)) return !0;
      const tV = [...VV.matchAll(gV)];
      return tV.length !== (null !== (XV = null === (PV = VV.match(jV)) || void 0 === PV ? void 0 : PV.length) && void 0 !== XV ? XV : 0) || !tV.every((VV => {
        var XV, PV, tV;
        let {
          groups: pV
        } = VV;
        return function(VV) {
          try {
            return ZV.every((XV => {
              const PV = new URL(VV, XV);
              return "data:" === PV.protocol || cV.has(PV.origin) || bV.has(PV.href)
            }))
          } catch {
            return !1
          }
        }(null !== (XV = null !== (PV = null !== (tV = null === pV || void 0 === pV ? void 0 : pV.doubleQuoted) && void 0 !== tV ? tV : null === pV || void 0 === pV ? void 0 : pV.singleQuoted) && void 0 !== PV ? PV : null === pV || void 0 === pV ? void 0 : pV.unquoted) && void 0 !== XV ? XV : "")
      }))
    }

    function LV(VV) {
      var XV, PV, tV, pV, SV, gV, jV;
      const ZV = [...Object.values(null !== (XV = VV.textureOverrides) && void 0 !== XV ? XV : {}), ...Object.values(null !== (PV = VV.modelOverrides) && void 0 !== PV ? PV : {})],
        cV = [...Object.values(null !== (tV = null === (pV = VV.customCss) || void 0 === pV ? void 0 : pV.fontFaces) && void 0 !== tV ? tV : {}), ...Object.values(null !== (SV = null === (gV = VV.customCss) || void 0 === gV ? void 0 : gV.classStyles) && void 0 !== SV ? SV : {})].flatMap((VV => Object.values(null !== VV && void 0 !== VV ? VV : {})));
      return !ZV.every(fV) || !Object.values(null !== (jV = VV.skyBoxes) && void 0 !== jV ? jV : {}).every(IV) || cV.some((VV => "string" === typeof VV && kV(VV)))
    }

    function TV(VV, XV) {
      if (null === VV || "player" === XV || !LV(VV)) return VV;
      const PV = {
        ...VV
      };
      return VV.textureOverrides && (PV.textureOverrides = nV(VV.textureOverrides, fV, "texture")), VV.modelOverrides && (PV.modelOverrides = nV(VV.modelOverrides, fV, "model")), VV.skyBoxes && (PV.skyBoxes = nV(VV.skyBoxes, IV, "sky")), VV.customCss && (PV.customCss = function(VV) {
        const XV = VV => nV(VV, (VV => "string" === typeof VV && !kV(VV)), "CSS"),
          {
            fontFaces: PV,
            classStyles: tV
          } = wV(VV) ? VV : {},
          pV = {};
        for (const [fV, IV] of Object.entries(wV(tV) ? tV : {})) pV[fV] = XV(IV);
        return {
          fontFaces: (Array.isArray(PV) ? PV : []).map(XV),
          classStyles: pV
        }
      }(VV.customCss)), PV
    }

    function wV(VV) {
      return "object" === typeof VV && null !== VV && !Array.isArray(VV)
    }

    function nV(VV, XV, PV) {
      const tV = Object.entries(wV(VV) ? VV : {}),
        pV = tV.filter((VV => {
          let [, PV] = VV;
          return !XV(PV)
        }));
      if (pV.length > 0) {
        const VV = pV.map((VV => {
          let [XV] = VV;
          return XV
        }));
        console.warn(`Ignoring a custom game texture pack's ${PV} files that name another site: ${VV.join(", ")}`)
      }
      return Object.fromEntries(tV.filter((VV => {
        let [, PV] = VV;
        return XV(PV)
      })))
    }
  },
  56378: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => LV,
      i: () => sV,
      l: () => eV
    });
    var tV = PV(1232),
      pV = PV(2637),
      fV = PV(5060),
      IV = PV(5070),
      SV = PV(36645),
      gV = PV(36638),
      jV = PV(56372),
      ZV = PV(44105),
      cV = PV(44087),
      bV = PV(6493);
    const kV = {
      pack: null,
      gameSource: null
    };
    class LV {
      constructor(VV) {
        this.host = VV, this.ready = void 0, this.state = kV, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.KL = !1, (0, IV.n)(), this.ready = this.readStored()
      }
      readyWithin(VV) {
        return Promise.race([this.ready, new Promise((XV => {
          setTimeout(XV, VV)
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
      onPlayerPackChange(VV) {
        return this.ownListeners.add(VV), () => {
          this.ownListeners.delete(VV)
        }
      }
      isUsingCustomGameTexturePack(VV) {
        return (0, cV.e)(this.state, VV)
      }
      setGamePackConfirm(VV) {
        this.confirmGamePack = VV
      }
      subscribe(VV) {
        return this.listeners.set(VV, null), this.ready.then((() => {
          this.deliver(VV)
        })), () => {
          this.listeners.delete(VV)
        }
      }
      async setPlayerPack(VV) {
        const XV = wV(VV) ? null : VV;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(XV), this.change({
          pack: XV,
          gameSource: null
        }, !1);
        const PV = await this.storePlayerPack(XV);
        return PV && this.announce(), PV
      }
      async packForGame(VV, XV, PV) {
        let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== PV && void 0 !== PV ? PV : performance.now() + ZV.e) - performance.now()));
        const fV = ++this.picks,
          IV = () => this.KL || this.picks !== fV || !pV(),
          SV = () => {
            this.KL || this.picks !== fV || pV() || this.usePlayerPack()
          },
          gV = (0, tV.k)(VV) ? (0, tV.p)(VV) : null;
        if (null === gV) return void this.usePlayerPack();
        let cV = null,
          kV = null;
        const LV = function(VV) {
          let XV;
          const PV = new Promise(((PV, tV) => {
            XV = setTimeout((() => {
              tV(new Error(`no answer in ${VV} ms`))
            }), VV)
          }));
          return PV.catch((() => {})), {
            passed: PV,
            clear: () => {
              clearTimeout(XV)
            }
          }
        }(2e4);
        try {
          const VV = await Promise.race([XV.packKey(gV), LV.passed]);
          if (null !== VV && this.onGamePack && this.state.gameSource === VV) return void SV();
          if (null !== VV && VV === this.skippedKey) return void(this.KL || this.picks !== fV || this.usePlayerPack());
          cV = null === VV ? null : await Promise.race([TV(gV, VV, XV), LV.passed])
        } catch (eV) {
          const VV = !this.KL && this.picks === fV && this.holdsOtherGamePack(gV);
          this.host.warn(`the texture pack of ${gV} didn't load: ${VV?"the player's own shows":"the pack in play stays"}`, eV), VV && this.usePlayerPack(), SV(), kV = {
            error: eV
          }
        } finally {
          LV.clear()
        }
        if (null !== kV) return void(IV() || this.isUsingCustomGameTexturePack(gV) || !await this.retryAfterFailure(gV, kV.error) || IV() || await this.packForGame(VV, XV, void 0, pV));
        if (IV()) return void SV();
        null !== cV && (0, jV.j)(cV.pack) && (this.host.warn(`the texture pack of ${gV} names files on other sites: the player's own shows`, null), cV = null);
        const wV = null !== cV && null !== this.playerPack && (0, bV.b)(cV.pack, this.playerPack),
          nV = null === cV || wV || await this.confirmed(cV.pack, gV) ? null : cV.key;
        IV() ? SV() : (null !== nV && (this.skippedKey = nV, cV = null), null === cV ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: cV.pack,
          gameSource: cV.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(VV) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(VV)
      }
      async confirmed(VV, XV) {
        const PV = this.confirmGamePack;
        if (null === PV) return !0;
        try {
          return await PV(VV, XV)
        } catch (tV) {
          return this.host.warn(`the texture pack prompt of ${XV} failed: the pack is skipped`, tV), !1
        }
      }
      async retryAfterFailure(VV, XV) {
        var PV;
        const tV = null === (PV = this.confirmGamePack) || void 0 === PV ? void 0 : PV.failed;
        if (void 0 === tV) return !1;
        try {
          return await tV(VV, XV)
        } catch (XV) {
          return this.host.warn(`the texture pack failure prompt of ${VV} failed: the pack is skipped`, XV), !1
        }
      }
      async readPlayerPack() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== VV && this.ownAnnouncements.delete(VV)) return;
        await this.ready;
        const XV = this.ownChanges;
        let PV;
        try {
          PV = await this.host.store.getItem(IV.d, !0)
        } catch (pV) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", pV)
        }
        if (this.KL || this.ownChanges !== XV) return;
        const tV = nV(PV);
        (0, bV.c)(tV, this.playerPack) || (this.ownChanges++, this.setOwn(tV), this.onGamePack || this.change({
          pack: tV,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.KL = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: VV,
          warn: XV
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, gV.d)(VV, !0, (VV => {
          XV("the custom game's texture pack wasn't removed from storage", VV)
        })).then((VV => {
          this.takeOneShot(VV)
        }), (VV => {
          XV("the custom game's texture pack didn't read: the player's own shows", VV)
        })), VV.getItem(IV.d, !0).then((VV => {
          this.takeStoredOwn(VV)
        }), (VV => {
          XV("the stored texture pack didn't read: the default pack shows", VV), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(VV) {
        var XV;
        null === VV || this.KL || this.changes > 0 || this.picks > 0 || ((0, jV.j)(VV.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: VV.pack,
          gameSource: null !== (XV = VV.source) && void 0 !== XV ? XV : ""
        }))
      }
      takeStoredOwn(VV) {
        if (this.playerPicked || this.KL) return;
        if (this.ownChanges++, this.setOwn(nV(VV)), this.onGamePack) return;
        const XV = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = XV : this.change(XV, !1)
      }
      async update() {
        const VV = this.playerPack,
          XV = null === VV || void 0 === VV ? void 0 : VV.metaData.id;
        if (!VV || !XV || !this.host.fetchLatest || XV === pV.b || XV === pV.o.CUSTOM) return;
        const PV = pV.s[XV];
        if (void 0 === PV || VV.metaData.version >= PV) return;
        let tV;
        try {
          tV = nV(await this.host.fetchLatest(XV))
        } catch (fV) {
          return void this.host.warn(`texture pack ${XV} didn't update to version ${PV}`, fV)
        }
        null === tV || this.KL || this.playerPack !== VV || (this.ownChanges++, this.setOwn(tV), this.onGamePack || this.change({
          pack: tV,
          gameSource: null
        }, !1), await this.storePlayerPack(tV) && this.announce())
      }
      announce() {
        const VV = (0, SV.e)();
        null !== VV && this.ownAnnouncements.add(VV)
      }
      setOwn(VV) {
        this.playerPack = VV;
        for (const PV of [...this.ownListeners]) try {
          PV()
        } catch (XV) {
          this.host.warn("a texture pack listener threw", XV)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(VV) {
        try {
          return null === VV ? (await this.host.store.removeItem(IV.d), !0) : await this.host.store.setItem(IV.d, VV)
        } catch (XV) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", XV), !1
        }
      }
      change(VV, XV) {
        if (!this.KL) {
          this.changes++, this.onGamePack = XV, this.state = VV;
          for (const VV of [...this.listeners.keys()]) this.deliver(VV)
        }
      }
      deliver(VV) {
        if (!this.KL && this.listeners.has(VV) && this.listeners.get(VV) !== this.state) {
          this.listeners.set(VV, this.state);
          try {
            VV(this.state)
          } catch (XV) {
            this.host.warn("a texture pack listener threw", XV)
          }
        }
      }
    }
    async function TV(VV, XV, PV) {
      const tV = (0, gV.c)(await PV.fetchPack(XV));
      if (null !== tV) return {
        pack: tV,
        key: XV
      };
      const pV = await PV.packKey(VV);
      if (null === pV) return null;
      const fV = (0, gV.c)(await PV.fetchPack(pV));
      if (null === fV) throw new Error(`no texture pack at ${pV}`);
      return {
        pack: fV,
        key: pV
      }
    }

    function wV(VV) {
      return null === VV || VV.metaData.id === pV.b
    }

    function nV(VV) {
      const XV = (0, gV.c)(VV);
      return wV(XV) ? null : XV
    }
    async function eV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.b;
      if (null === VV.pack) return null;
      const {
        packAssets: tV
      } = await Promise.all([PV.e(248), PV.e(56)]).then((() => PV(66068)));
      return tV(VV, XV)
    }

    function sV(VV) {
      const XV = (0, IV.s)();
      return null === XV ? () => {} : (XV.onmessage = XV => {
        VV.readPlayerPack((0, SV.h)(XV.data))
      }, () => {
        XV.close()
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);