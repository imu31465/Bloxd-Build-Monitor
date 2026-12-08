export const id = 260;
export const ids = [260];
export const modules = {
  37329: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(5418);

    function fP() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const PP = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const JP = new BroadcastChannel(AP.k);
        JP.postMessage({
          stored: PP
        }), JP.close()
      } catch {
        return null
      }
      return PP
    }

    function sP(PP) {
      const JP = "object" === typeof PP && null !== PP ? PP.stored : null;
      return "string" === typeof JP ? JP : null
    }
  },
  37323: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      f: () => fP,
      h: () => sP
    });
    var AP = RP(5418);
    async function fP(PP, JP, RP) {
      let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const sP = SP(await PP.getItem(AP.g, JP));
      if (null === sP || fP()) return null;
      const GP = await PP.getItem(AP.i, JP);
      return fP() ? null : (await async function(PP) {
        await Promise.all([PP.removeItem(AP.g), PP.removeItem(AP.i)])
      }(PP).catch(RP), {
        pack: sP,
        source: "string" === typeof GP ? GP : null
      })
    }

    function sP(PP) {
      return (0, AP.s)() ? Promise.resolve(null) : fP(PP, !1, (PP => {
        console.error("Error removing temporary texture pack: ", PP)
      }), AP.s)
    }

    function SP(PP) {
      if ("object" !== typeof PP || null === PP) return null;
      const JP = PP.metaData;
      return "object" !== typeof JP || null === JP || "string" !== typeof JP.id ? null : PP
    }
  },
  58638: (PP, JP, RP) => {
    function AP(PP) {
      return null === PP.gameSource ? "player" : "customGame"
    }
    RP.d(JP, {
      e: () => sP,
      g: () => zP,
      h: () => yP,
      k: () => AP
    });
    const fP = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function sP(PP) {
      return "" === PP || "string" === typeof PP && fP.test(PP)
    }

    function SP(PP) {
      return "object" === typeof PP && null !== PP && ("earth" === PP.type || Object.entries(PP).every((PP => {
        let [JP, RP] = PP;
        return "type" === JP || sP(RP)
      })))
    }
    const GP = /(?:src|image|image-set|cross-fade)\(/i,
      lP = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      wP = /url\(/gi,
      IP = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      gP = new Set([...IP.map((PP => new URL(PP).origin)), "https://fonts.gstatic.com"]),
      jP = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function vP(PP) {
      var JP, RP;
      if (PP.includes("\\") || GP.test(PP)) return !0;
      const AP = [...PP.matchAll(lP)];
      return AP.length !== (null !== (JP = null === (RP = PP.match(wP)) || void 0 === RP ? void 0 : RP.length) && void 0 !== JP ? JP : 0) || !AP.every((PP => {
        var JP, RP, AP;
        let {
          groups: fP
        } = PP;
        return function(PP) {
          try {
            return IP.every((JP => {
              const RP = new URL(PP, JP);
              return "data:" === RP.protocol || gP.has(RP.origin) || jP.has(RP.href)
            }))
          } catch {
            return !1
          }
        }(null !== (JP = null !== (RP = null !== (AP = null === fP || void 0 === fP ? void 0 : fP.doubleQuoted) && void 0 !== AP ? AP : null === fP || void 0 === fP ? void 0 : fP.singleQuoted) && void 0 !== RP ? RP : null === fP || void 0 === fP ? void 0 : fP.unquoted) && void 0 !== JP ? JP : "")
      }))
    }

    function yP(PP) {
      var JP, RP, AP, fP, GP, lP, wP;
      const IP = [...Object.values(null !== (JP = PP.textureOverrides) && void 0 !== JP ? JP : {}), ...Object.values(null !== (RP = PP.modelOverrides) && void 0 !== RP ? RP : {})],
        gP = [...Object.values(null !== (AP = null === (fP = PP.customCss) || void 0 === fP ? void 0 : fP.fontFaces) && void 0 !== AP ? AP : {}), ...Object.values(null !== (GP = null === (lP = PP.customCss) || void 0 === lP ? void 0 : lP.classStyles) && void 0 !== GP ? GP : {})].flatMap((PP => Object.values(null !== PP && void 0 !== PP ? PP : {})));
      return !IP.every(sP) || !Object.values(null !== (wP = PP.skyBoxes) && void 0 !== wP ? wP : {}).every(SP) || gP.some((PP => "string" === typeof PP && vP(PP)))
    }

    function zP(PP, JP) {
      if (null === PP || "player" === JP || !yP(PP)) return PP;
      const RP = {
        ...PP
      };
      return PP.textureOverrides && (RP.textureOverrides = xP(PP.textureOverrides, sP, "texture")), PP.modelOverrides && (RP.modelOverrides = xP(PP.modelOverrides, sP, "model")), PP.skyBoxes && (RP.skyBoxes = xP(PP.skyBoxes, SP, "sky")), PP.customCss && (RP.customCss = function(PP) {
        const JP = PP => xP(PP, (PP => "string" === typeof PP && !vP(PP)), "CSS"),
          {
            fontFaces: RP,
            classStyles: AP
          } = pP(PP) ? PP : {},
          fP = {};
        for (const [sP, SP] of Object.entries(pP(AP) ? AP : {})) fP[sP] = JP(SP);
        return {
          fontFaces: (Array.isArray(RP) ? RP : []).map(JP),
          classStyles: fP
        }
      }(PP.customCss)), RP
    }

    function pP(PP) {
      return "object" === typeof PP && null !== PP && !Array.isArray(PP)
    }

    function xP(PP, JP, RP) {
      const AP = Object.entries(pP(PP) ? PP : {}),
        fP = AP.filter((PP => {
          let [, RP] = PP;
          return !JP(RP)
        }));
      if (fP.length > 0) {
        const PP = fP.map((PP => {
          let [JP] = PP;
          return JP
        }));
        console.warn(`Ignoring a custom game texture pack's ${RP} files that name another site: ${PP.join(", ")}`)
      }
      return Object.fromEntries(AP.filter((PP => {
        let [, RP] = PP;
        return JP(RP)
      })))
    }
  },
  58640: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yP,
      d: () => HP,
      f: () => LP
    });
    var AP = RP(779),
      fP = RP(2780),
      sP = RP(5402),
      SP = RP(5418),
      GP = RP(37329),
      lP = RP(37323),
      wP = RP(58638),
      IP = RP(45365),
      gP = RP(45343),
      jP = RP(7129);
    const vP = {
      pack: null,
      gameSource: null
    };
    class yP {
      constructor(PP) {
        this.host = PP, this.ready = void 0, this.state = vP, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Yy = !1, (0, SP.m)(), this.ready = this.readStored()
      }
      readyWithin(PP) {
        return Promise.race([this.ready, new Promise((JP => {
          setTimeout(JP, PP)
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
      onPlayerPackChange(PP) {
        return this.ownListeners.add(PP), () => {
          this.ownListeners.delete(PP)
        }
      }
      isUsingCustomGameTexturePack(PP) {
        return (0, gP.g)(this.state, PP)
      }
      setGamePackConfirm(PP) {
        this.confirmGamePack = PP
      }
      subscribe(PP) {
        return this.listeners.set(PP, null), this.ready.then((() => {
          this.deliver(PP)
        })), () => {
          this.listeners.delete(PP)
        }
      }
      async setPlayerPack(PP) {
        const JP = pP(PP) ? null : PP;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(JP), this.change({
          pack: JP,
          gameSource: null
        }, !1);
        const RP = await this.storePlayerPack(JP);
        return RP && this.announce(), RP
      }
      async packForGame(PP, JP, RP) {
        let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== RP && void 0 !== RP ? RP : performance.now() + IP.d) - performance.now()));
        const sP = ++this.picks,
          SP = () => this.Yy || this.picks !== sP || !fP(),
          GP = () => {
            this.Yy || this.picks !== sP || fP() || this.usePlayerPack()
          },
          lP = (0, AP.o)(PP) ? (0, AP.u)(PP) : null;
        if (null === lP) return void this.usePlayerPack();
        let gP = null,
          vP = null;
        const yP = function(PP) {
          let JP;
          const RP = new Promise(((RP, AP) => {
            JP = setTimeout((() => {
              AP(new Error(`no answer in ${PP} ms`))
            }), PP)
          }));
          return RP.catch((() => {})), {
            passed: RP,
            clear: () => {
              clearTimeout(JP)
            }
          }
        }(2e4);
        try {
          const PP = await Promise.race([JP.packKey(lP), yP.passed]);
          if (null !== PP && this.onGamePack && this.state.gameSource === PP) return void GP();
          if (null !== PP && PP === this.skippedKey) return void(this.Yy || this.picks !== sP || this.usePlayerPack());
          gP = null === PP ? null : await Promise.race([zP(lP, PP, JP), yP.passed])
        } catch (LP) {
          const PP = !this.Yy && this.picks === sP && this.holdsOtherGamePack(lP);
          this.host.warn(`the texture pack of ${lP} didn't load: ${PP?"the player's own shows":"the pack in play stays"}`, LP), PP && this.usePlayerPack(), GP(), vP = {
            error: LP
          }
        } finally {
          yP.clear()
        }
        if (null !== vP) return void(SP() || this.isUsingCustomGameTexturePack(lP) || !await this.retryAfterFailure(lP, vP.error) || SP() || await this.packForGame(PP, JP, void 0, fP));
        if (SP()) return void GP();
        null !== gP && (0, wP.h)(gP.pack) && (this.host.warn(`the texture pack of ${lP} names files on other sites: the player's own shows`, null), gP = null);
        const pP = null !== gP && null !== this.playerPack && (0, jP.b)(gP.pack, this.playerPack),
          xP = null === gP || pP || await this.confirmed(gP.pack, lP) ? null : gP.key;
        SP() ? GP() : (null !== xP && (this.skippedKey = xP, gP = null), null === gP ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: gP.pack,
          gameSource: gP.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(PP) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(PP)
      }
      async confirmed(PP, JP) {
        const RP = this.confirmGamePack;
        if (null === RP) return !0;
        try {
          return await RP(PP, JP)
        } catch (AP) {
          return this.host.warn(`the texture pack prompt of ${JP} failed: the pack is skipped`, AP), !1
        }
      }
      async retryAfterFailure(PP, JP) {
        var RP;
        const AP = null === (RP = this.confirmGamePack) || void 0 === RP ? void 0 : RP.failed;
        if (void 0 === AP) return !1;
        try {
          return await AP(PP, JP)
        } catch (JP) {
          return this.host.warn(`the texture pack failure prompt of ${PP} failed: the pack is skipped`, JP), !1
        }
      }
      async readPlayerPack() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== PP && this.ownAnnouncements.delete(PP)) return;
        await this.ready;
        const JP = this.ownChanges;
        let RP;
        try {
          RP = await this.host.store.getItem(SP.c, !0)
        } catch (fP) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", fP)
        }
        if (this.Yy || this.ownChanges !== JP) return;
        const AP = xP(RP);
        (0, jP.c)(AP, this.playerPack) || (this.ownChanges++, this.setOwn(AP), this.onGamePack || this.change({
          pack: AP,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Yy = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: PP,
          warn: JP
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, lP.f)(PP, !0, (PP => {
          JP("the custom game's texture pack wasn't removed from storage", PP)
        })).then((PP => {
          this.takeOneShot(PP)
        }), (PP => {
          JP("the custom game's texture pack didn't read: the player's own shows", PP)
        })), PP.getItem(SP.c, !0).then((PP => {
          this.takeStoredOwn(PP)
        }), (PP => {
          JP("the stored texture pack didn't read: the default pack shows", PP), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(PP) {
        var JP;
        null === PP || this.Yy || this.changes > 0 || this.picks > 0 || ((0, wP.h)(PP.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: PP.pack,
          gameSource: null !== (JP = PP.source) && void 0 !== JP ? JP : ""
        }))
      }
      takeStoredOwn(PP) {
        if (this.playerPicked || this.Yy) return;
        if (this.ownChanges++, this.setOwn(xP(PP)), this.onGamePack) return;
        const JP = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = JP : this.change(JP, !1)
      }
      async update() {
        const PP = this.playerPack,
          JP = null === PP || void 0 === PP ? void 0 : PP.metaData.id;
        if (!PP || !JP || !this.host.fetchLatest || JP === fP.e || JP === fP.o.CUSTOM) return;
        const RP = fP.q[JP];
        if (void 0 === RP || PP.metaData.version >= RP) return;
        let AP;
        try {
          AP = xP(await this.host.fetchLatest(JP))
        } catch (sP) {
          return void this.host.warn(`texture pack ${JP} didn't update to version ${RP}`, sP)
        }
        null === AP || this.Yy || this.playerPack !== PP || (this.ownChanges++, this.setOwn(AP), this.onGamePack || this.change({
          pack: AP,
          gameSource: null
        }, !1), await this.storePlayerPack(AP) && this.announce())
      }
      announce() {
        const PP = (0, GP.b)();
        null !== PP && this.ownAnnouncements.add(PP)
      }
      setOwn(PP) {
        this.playerPack = PP;
        for (const RP of [...this.ownListeners]) try {
          RP()
        } catch (JP) {
          this.host.warn("a texture pack listener threw", JP)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(PP) {
        try {
          return null === PP ? (await this.host.store.removeItem(SP.c), !0) : await this.host.store.setItem(SP.c, PP)
        } catch (JP) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", JP), !1
        }
      }
      change(PP, JP) {
        if (!this.Yy) {
          this.changes++, this.onGamePack = JP, this.state = PP;
          for (const PP of [...this.listeners.keys()]) this.deliver(PP)
        }
      }
      deliver(PP) {
        if (!this.Yy && this.listeners.has(PP) && this.listeners.get(PP) !== this.state) {
          this.listeners.set(PP, this.state);
          try {
            PP(this.state)
          } catch (JP) {
            this.host.warn("a texture pack listener threw", JP)
          }
        }
      }
    }
    async function zP(PP, JP, RP) {
      const AP = (0, lP.b)(await RP.fetchPack(JP));
      if (null !== AP) return {
        pack: AP,
        key: JP
      };
      const fP = await RP.packKey(PP);
      if (null === fP) return null;
      const sP = (0, lP.b)(await RP.fetchPack(fP));
      if (null === sP) throw new Error(`no texture pack at ${fP}`);
      return {
        pack: sP,
        key: fP
      }
    }

    function pP(PP) {
      return null === PP || PP.metaData.id === fP.e
    }

    function xP(PP) {
      const JP = (0, lP.b)(PP);
      return pP(JP) ? null : JP
    }
    async function LP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP.c;
      if (null === PP.pack) return null;
      const {
        packAssets: AP
      } = await Promise.all([RP.e(262), RP.e(58)]).then((() => RP(68465)));
      return AP(PP, JP)
    }

    function HP(PP) {
      const JP = (0, SP.u)();
      return null === JP ? () => {} : (JP.onmessage = JP => {
        PP.readPlayerPack((0, GP.c)(JP.data))
      }, () => {
        JP.close()
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);