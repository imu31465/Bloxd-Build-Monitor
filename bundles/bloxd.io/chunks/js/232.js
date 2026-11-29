export const id = 232;
export const ids = [232];
export const modules = {
  35589: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      i: () => nX
    });
    var fX = CX(4476);

    function aX() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const XX = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const RX = new BroadcastChannel(fX.h);
        RX.postMessage({
          stored: XX
        }), RX.close()
      } catch {
        return null
      }
      return XX
    }

    function nX(XX) {
      const RX = "object" === typeof XX && null !== XX ? XX.stored : null;
      return "string" === typeof RX ? RX : null
    }
  },
  35581: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      f: () => aX,
      j: () => nX
    });
    var fX = CX(4476);
    async function aX(XX, RX, CX) {
      let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const nX = AX(await XX.getItem(fX.e, RX));
      if (null === nX || aX()) return null;
      const oX = await XX.getItem(fX.f, RX);
      return aX() ? null : (await async function(XX) {
        await Promise.all([XX.removeItem(fX.e), XX.removeItem(fX.f)])
      }(XX).catch(CX), {
        pack: nX,
        source: "string" === typeof oX ? oX : null
      })
    }

    function nX(XX) {
      return (0, fX.p)() ? Promise.resolve(null) : aX(XX, !1, (XX => {
        console.error("Error removing temporary texture pack: ", XX)
      }), fX.p)
    }

    function AX(XX) {
      if ("object" !== typeof XX || null === XX) return null;
      const RX = XX.metaData;
      return "object" !== typeof RX || null === RX || "string" !== typeof RX.id ? null : XX
    }
  },
  55058: (XX, RX, CX) => {
    function fX(XX) {
      return null === XX.gameSource ? "player" : "customGame"
    }
    CX.d(RX, {
      d: () => nX,
      e: () => NX,
      g: () => GX,
      h: () => fX
    });
    const aX = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function nX(XX) {
      return "" === XX || "string" === typeof XX && aX.test(XX)
    }

    function AX(XX) {
      return "object" === typeof XX && null !== XX && ("earth" === XX.type || Object.entries(XX).every((XX => {
        let [RX, CX] = XX;
        return "type" === RX || nX(CX)
      })))
    }
    const oX = /(?:src|image|image-set|cross-fade)\(/i,
      iX = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      LX = /url\(/gi,
      cX = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      dX = new Set([...cX.map((XX => new URL(XX).origin)), "https://fonts.gstatic.com"]),
      hX = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function PX(XX) {
      var RX, CX;
      if (XX.includes("\\") || oX.test(XX)) return !0;
      const fX = [...XX.matchAll(iX)];
      return fX.length !== (null !== (RX = null === (CX = XX.match(LX)) || void 0 === CX ? void 0 : CX.length) && void 0 !== RX ? RX : 0) || !fX.every((XX => {
        var RX, CX, fX;
        let {
          groups: aX
        } = XX;
        return function(XX) {
          try {
            return cX.every((RX => {
              const CX = new URL(XX, RX);
              return "data:" === CX.protocol || dX.has(CX.origin) || hX.has(CX.href)
            }))
          } catch {
            return !1
          }
        }(null !== (RX = null !== (CX = null !== (fX = null === aX || void 0 === aX ? void 0 : aX.doubleQuoted) && void 0 !== fX ? fX : null === aX || void 0 === aX ? void 0 : aX.singleQuoted) && void 0 !== CX ? CX : null === aX || void 0 === aX ? void 0 : aX.unquoted) && void 0 !== RX ? RX : "")
      }))
    }

    function GX(XX) {
      var RX, CX, fX, aX, oX, iX, LX;
      const cX = [...Object.values(null !== (RX = XX.textureOverrides) && void 0 !== RX ? RX : {}), ...Object.values(null !== (CX = XX.modelOverrides) && void 0 !== CX ? CX : {})],
        dX = [...Object.values(null !== (fX = null === (aX = XX.customCss) || void 0 === aX ? void 0 : aX.fontFaces) && void 0 !== fX ? fX : {}), ...Object.values(null !== (oX = null === (iX = XX.customCss) || void 0 === iX ? void 0 : iX.classStyles) && void 0 !== oX ? oX : {})].flatMap((XX => Object.values(null !== XX && void 0 !== XX ? XX : {})));
      return !cX.every(nX) || !Object.values(null !== (LX = XX.skyBoxes) && void 0 !== LX ? LX : {}).every(AX) || dX.some((XX => "string" === typeof XX && PX(XX)))
    }

    function NX(XX, RX) {
      if (null === XX || "player" === RX || !GX(XX)) return XX;
      const CX = {
        ...XX
      };
      return XX.textureOverrides && (CX.textureOverrides = bX(XX.textureOverrides, nX, "texture")), XX.modelOverrides && (CX.modelOverrides = bX(XX.modelOverrides, nX, "model")), XX.skyBoxes && (CX.skyBoxes = bX(XX.skyBoxes, AX, "sky")), XX.customCss && (CX.customCss = function(XX) {
        const RX = XX => bX(XX, (XX => "string" === typeof XX && !PX(XX)), "CSS"),
          {
            fontFaces: CX,
            classStyles: fX
          } = eX(XX) ? XX : {},
          aX = {};
        for (const [nX, AX] of Object.entries(eX(fX) ? fX : {})) aX[nX] = RX(AX);
        return {
          fontFaces: (Array.isArray(CX) ? CX : []).map(RX),
          classStyles: aX
        }
      }(XX.customCss)), CX
    }

    function eX(XX) {
      return "object" === typeof XX && null !== XX && !Array.isArray(XX)
    }

    function bX(XX, RX, CX) {
      const fX = Object.entries(eX(XX) ? XX : {}),
        aX = fX.filter((XX => {
          let [, CX] = XX;
          return !RX(CX)
        }));
      if (aX.length > 0) {
        const XX = aX.map((XX => {
          let [RX] = XX;
          return RX
        }));
        console.warn(`Ignoring a custom game texture pack's ${CX} files that name another site: ${XX.join(", ")}`)
      }
      return Object.fromEntries(fX.filter((XX => {
        let [, CX] = XX;
        return RX(CX)
      })))
    }
  },
  55061: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => GX,
      e: () => TX,
      h: () => QX
    });
    var fX = CX(1157),
      aX = CX(2385),
      nX = CX(4463),
      AX = CX(4476),
      oX = CX(35589),
      iX = CX(35581),
      LX = CX(55058),
      cX = CX(43001),
      dX = CX(42987),
      hX = CX(5947);
    const PX = {
      pack: null,
      gameSource: null
    };
    class GX {
      constructor(XX) {
        this.host = XX, this.ready = void 0, this.state = PX, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.vG = !1, (0, AX.l)(), this.ready = this.readStored()
      }
      readyWithin(XX) {
        return Promise.race([this.ready, new Promise((RX => {
          setTimeout(RX, XX)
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
      onPlayerPackChange(XX) {
        return this.ownListeners.add(XX), () => {
          this.ownListeners.delete(XX)
        }
      }
      isUsingCustomGameTexturePack(XX) {
        return (0, dX.e)(this.state, XX)
      }
      setGamePackConfirm(XX) {
        this.confirmGamePack = XX
      }
      subscribe(XX) {
        return this.listeners.set(XX, null), this.ready.then((() => {
          this.deliver(XX)
        })), () => {
          this.listeners.delete(XX)
        }
      }
      async setPlayerPack(XX) {
        const RX = eX(XX) ? null : XX;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(RX), this.change({
          pack: RX,
          gameSource: null
        }, !1);
        const CX = await this.storePlayerPack(RX);
        return CX && this.announce(), CX
      }
      async packForGame(XX, RX, CX) {
        await this.readyWithin(Math.max(0, (null !== CX && void 0 !== CX ? CX : performance.now() + cX.c) - performance.now()));
        const aX = ++this.picks,
          nX = (0, fX.j)(XX) ? (0, fX.o)(XX) : null;
        if (null === nX) return void this.usePlayerPack();
        let AX;
        const oX = function(XX) {
          let RX;
          const CX = new Promise(((CX, fX) => {
            RX = setTimeout((() => {
              fX(new Error(`no answer in ${XX} ms`))
            }), XX)
          }));
          return CX.catch((() => {})), {
            passed: CX,
            clear: () => {
              clearTimeout(RX)
            }
          }
        }(2e4);
        try {
          const XX = await Promise.race([RX.packKey(nX), oX.passed]);
          if (null !== XX && this.onGamePack && this.state.gameSource === XX) return;
          if (null !== XX && XX === this.skippedKey) return void(this.vG || this.picks !== aX || this.usePlayerPack());
          AX = null === XX ? null : await Promise.race([NX(nX, XX, RX), oX.passed])
        } catch (dX) {
          const XX = !this.vG && this.picks === aX && this.holdsOtherGamePack(nX);
          return this.host.warn(`the texture pack of ${nX} didn't load: ${XX?"the player's own shows":"the pack in play stays"}`, dX), void(XX && this.usePlayerPack())
        } finally {
          oX.clear()
        }
        if (this.vG || this.picks !== aX) return;
        null !== AX && (0, LX.g)(AX.pack) && (this.host.warn(`the texture pack of ${nX} names files on other sites: the player's own shows`, null), AX = null);
        const iX = null === AX || await this.confirmed(AX.pack, nX) ? null : AX.key;
        this.vG || this.picks !== aX || (null !== iX && (this.skippedKey = iX, AX = null), null === AX ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: AX.pack,
          gameSource: AX.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(XX) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(XX)
      }
      async confirmed(XX, RX) {
        const CX = this.confirmGamePack;
        if (null === CX) return !0;
        try {
          return await CX(XX, RX)
        } catch (fX) {
          return this.host.warn(`the texture pack prompt of ${RX} failed: the pack is skipped`, fX), !1
        }
      }
      async readPlayerPack() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== XX && this.ownAnnouncements.delete(XX)) return;
        await this.ready;
        const RX = this.ownChanges;
        let CX;
        try {
          CX = await this.host.store.getItem(AX.c, !0)
        } catch (aX) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", aX)
        }
        if (this.vG || this.ownChanges !== RX) return;
        const fX = bX(CX);
        (0, hX.e)(fX, this.playerPack) || (this.ownChanges++, this.setOwn(fX), this.onGamePack || this.change({
          pack: fX,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.vG = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: XX,
          warn: RX
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, iX.f)(XX, !0, (XX => {
          RX("the custom game's texture pack wasn't removed from storage", XX)
        })).then((XX => {
          this.takeOneShot(XX)
        }), (XX => {
          RX("the custom game's texture pack didn't read: the player's own shows", XX)
        })), XX.getItem(AX.c, !0).then((XX => {
          this.takeStoredOwn(XX)
        }), (XX => {
          RX("the stored texture pack didn't read: the default pack shows", XX), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(XX) {
        var RX;
        null === XX || this.vG || this.changes > 0 || this.picks > 0 || ((0, LX.g)(XX.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: XX.pack,
          gameSource: null !== (RX = XX.source) && void 0 !== RX ? RX : ""
        }))
      }
      takeStoredOwn(XX) {
        if (this.playerPicked || this.vG) return;
        if (this.ownChanges++, this.setOwn(bX(XX)), this.onGamePack) return;
        const RX = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = RX : this.change(RX, !1)
      }
      async update() {
        const XX = this.playerPack,
          RX = null === XX || void 0 === XX ? void 0 : XX.metaData.id;
        if (!XX || !RX || !this.host.fetchLatest || RX === aX.e || RX === aX.m.CUSTOM) return;
        const CX = aX.q[RX];
        if (void 0 === CX || XX.metaData.version >= CX) return;
        let fX;
        try {
          fX = bX(await this.host.fetchLatest(RX))
        } catch (nX) {
          return void this.host.warn(`texture pack ${RX} didn't update to version ${CX}`, nX)
        }
        null === fX || this.vG || this.playerPack !== XX || (this.ownChanges++, this.setOwn(fX), this.onGamePack || this.change({
          pack: fX,
          gameSource: null
        }, !1), await this.storePlayerPack(fX) && this.announce())
      }
      announce() {
        const XX = (0, oX.e)();
        null !== XX && this.ownAnnouncements.add(XX)
      }
      setOwn(XX) {
        this.playerPack = XX;
        for (const CX of [...this.ownListeners]) try {
          CX()
        } catch (RX) {
          this.host.warn("a texture pack listener threw", RX)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(XX) {
        try {
          return null === XX ? (await this.host.store.removeItem(AX.c), !0) : await this.host.store.setItem(AX.c, XX)
        } catch (RX) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", RX), !1
        }
      }
      change(XX, RX) {
        if (!this.vG) {
          this.changes++, this.onGamePack = RX, this.state = XX;
          for (const XX of [...this.listeners.keys()]) this.deliver(XX)
        }
      }
      deliver(XX) {
        if (!this.vG && this.listeners.has(XX) && this.listeners.get(XX) !== this.state) {
          this.listeners.set(XX, this.state);
          try {
            XX(this.state)
          } catch (RX) {
            this.host.warn("a texture pack listener threw", RX)
          }
        }
      }
    }
    async function NX(XX, RX, CX) {
      const fX = (0, iX.c)(await CX.fetchPack(RX));
      if (null !== fX) return {
        pack: fX,
        key: RX
      };
      const aX = await CX.packKey(XX);
      if (null === aX) return null;
      const nX = (0, iX.c)(await CX.fetchPack(aX));
      if (null === nX) throw new Error(`no texture pack at ${aX}`);
      return {
        pack: nX,
        key: aX
      }
    }

    function eX(XX) {
      return null === XX || XX.metaData.id === aX.e
    }

    function bX(XX) {
      const RX = (0, iX.c)(XX);
      return eX(RX) ? null : RX
    }
    async function QX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX.b;
      if (null === XX.pack) return null;
      const {
        packAssets: fX
      } = await Promise.all([CX.e(234), CX.e(53)]).then((() => CX(65015)));
      return fX(XX, RX)
    }

    function TX(XX) {
      const RX = (0, AX.r)();
      return null === RX ? () => {} : (RX.onmessage = RX => {
        XX.readPlayerPack((0, oX.i)(RX.data))
      }, () => {
        RX.close()
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);