export const id = 278;
export const ids = [278];
export const modules = {
  37614: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      d: () => rT
    });
    var dT = NT(5802);

    function yT() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const TT = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const wT = new BroadcastChannel(dT.k);
        wT.postMessage({
          stored: TT
        }), wT.close()
      } catch {
        return null
      }
      return TT
    }

    function rT(TT) {
      const wT = "object" === typeof TT && null !== TT ? TT.stored : null;
      return "string" === typeof wT ? wT : null
    }
  },
  37605: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      f: () => yT,
      i: () => rT
    });
    var dT = NT(5802);
    async function yT(TT, wT, NT) {
      let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const rT = xT(await TT.getItem(dT.e, wT));
      if (null === rT || yT()) return null;
      const YT = await TT.getItem(dT.i, wT);
      return yT() ? null : (await async function(TT) {
        await Promise.all([TT.removeItem(dT.e), TT.removeItem(dT.i)])
      }(TT).catch(NT), {
        pack: rT,
        source: "string" === typeof YT ? YT : null
      })
    }

    function rT(TT) {
      return (0, dT.q)() ? Promise.resolve(null) : yT(TT, !1, (TT => {
        console.error("Error removing temporary texture pack: ", TT)
      }), dT.q)
    }

    function xT(TT) {
      if ("object" !== typeof TT || null === TT) return null;
      const wT = TT.metaData;
      return "object" !== typeof wT || null === wT || "string" !== typeof wT.id ? null : TT
    }
  },
  54399: (TT, wT, NT) => {
    function dT(TT) {
      return null === TT.gameSource ? "player" : "customGame"
    }
    NT.d(wT, {
      b: () => rT,
      e: () => FT,
      g: () => BT,
      h: () => dT
    });
    const yT = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function rT(TT) {
      return "" === TT || "string" === typeof TT && yT.test(TT)
    }

    function xT(TT) {
      return "object" === typeof TT && null !== TT && ("earth" === TT.type || Object.entries(TT).every((TT => {
        let [wT, NT] = TT;
        return "type" === wT || rT(NT)
      })))
    }
    const YT = /(?:src|image|image-set|cross-fade)\(/i,
      GT = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      oT = /url\(/gi,
      VT = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      hT = new Set([...VT.map((TT => new URL(TT).origin)), "https://fonts.gstatic.com"]),
      mT = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function WT(TT) {
      var wT, NT;
      if (TT.includes("\\") || YT.test(TT)) return !0;
      const dT = [...TT.matchAll(GT)];
      return dT.length !== (null !== (wT = null === (NT = TT.match(oT)) || void 0 === NT ? void 0 : NT.length) && void 0 !== wT ? wT : 0) || !dT.every((TT => {
        var wT, NT, dT;
        let {
          groups: yT
        } = TT;
        return function(TT) {
          try {
            return VT.every((wT => {
              const NT = new URL(TT, wT);
              return "data:" === NT.protocol || hT.has(NT.origin) || mT.has(NT.href)
            }))
          } catch {
            return !1
          }
        }(null !== (wT = null !== (NT = null !== (dT = null === yT || void 0 === yT ? void 0 : yT.doubleQuoted) && void 0 !== dT ? dT : null === yT || void 0 === yT ? void 0 : yT.singleQuoted) && void 0 !== NT ? NT : null === yT || void 0 === yT ? void 0 : yT.unquoted) && void 0 !== wT ? wT : "")
      }))
    }

    function BT(TT) {
      var wT, NT, dT, yT, YT, GT, oT;
      const VT = [...Object.values(null !== (wT = TT.textureOverrides) && void 0 !== wT ? wT : {}), ...Object.values(null !== (NT = TT.modelOverrides) && void 0 !== NT ? NT : {})],
        hT = [...Object.values(null !== (dT = null === (yT = TT.customCss) || void 0 === yT ? void 0 : yT.fontFaces) && void 0 !== dT ? dT : {}), ...Object.values(null !== (YT = null === (GT = TT.customCss) || void 0 === GT ? void 0 : GT.classStyles) && void 0 !== YT ? YT : {})].flatMap((TT => Object.values(null !== TT && void 0 !== TT ? TT : {})));
      return !VT.every(rT) || !Object.values(null !== (oT = TT.skyBoxes) && void 0 !== oT ? oT : {}).every(xT) || hT.some((TT => "string" === typeof TT && WT(TT)))
    }

    function FT(TT, wT) {
      if (null === TT || "player" === wT || !BT(TT)) return TT;
      const NT = {
        ...TT
      };
      return TT.textureOverrides && (NT.textureOverrides = ST(TT.textureOverrides, rT, "texture")), TT.modelOverrides && (NT.modelOverrides = ST(TT.modelOverrides, rT, "model")), TT.skyBoxes && (NT.skyBoxes = ST(TT.skyBoxes, xT, "sky")), TT.customCss && (NT.customCss = function(TT) {
        const wT = TT => ST(TT, (TT => "string" === typeof TT && !WT(TT)), "CSS"),
          {
            fontFaces: NT,
            classStyles: dT
          } = RT(TT) ? TT : {},
          yT = {};
        for (const [rT, xT] of Object.entries(RT(dT) ? dT : {})) yT[rT] = wT(xT);
        return {
          fontFaces: (Array.isArray(NT) ? NT : []).map(wT),
          classStyles: yT
        }
      }(TT.customCss)), NT
    }

    function RT(TT) {
      return "object" === typeof TT && null !== TT && !Array.isArray(TT)
    }

    function ST(TT, wT, NT) {
      const dT = Object.entries(RT(TT) ? TT : {}),
        yT = dT.filter((TT => {
          let [, NT] = TT;
          return !wT(NT)
        }));
      if (yT.length > 0) {
        const TT = yT.map((TT => {
          let [wT] = TT;
          return wT
        }));
        console.warn(`Ignoring a custom game texture pack's ${NT} files that name another site: ${TT.join(", ")}`)
      }
      return Object.fromEntries(dT.filter((TT => {
        let [, NT] = TT;
        return wT(NT)
      })))
    }
  },
  54408: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => BT,
      e: () => DT,
      h: () => AT
    });
    var dT = NT(741),
      yT = NT(2859),
      rT = NT(5785),
      xT = NT(5802),
      YT = NT(37614),
      GT = NT(37605),
      oT = NT(54399),
      VT = NT(42141),
      hT = NT(42130),
      mT = NT(7473);
    const WT = {
      pack: null,
      gameSource: null
    };
    class BT {
      constructor(TT) {
        this.host = TT, this.ready = void 0, this.state = WT, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.kW = !1, (0, xT.o)(), this.ready = this.readStored()
      }
      readyWithin(TT) {
        return Promise.race([this.ready, new Promise((wT => {
          setTimeout(wT, TT)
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
      onPlayerPackChange(TT) {
        return this.ownListeners.add(TT), () => {
          this.ownListeners.delete(TT)
        }
      }
      isUsingCustomGameTexturePack(TT) {
        return (0, hT.h)(this.state, TT)
      }
      setGamePackConfirm(TT) {
        this.confirmGamePack = TT
      }
      subscribe(TT) {
        return this.listeners.set(TT, null), this.ready.then((() => {
          this.deliver(TT)
        })), () => {
          this.listeners.delete(TT)
        }
      }
      async setPlayerPack(TT) {
        const wT = RT(TT) ? null : TT;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(wT), this.change({
          pack: wT,
          gameSource: null
        }, !1);
        const NT = await this.storePlayerPack(wT);
        return NT && this.announce(), NT
      }
      async packForGame(TT, wT, NT) {
        let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== NT && void 0 !== NT ? NT : performance.now() + VT.d) - performance.now()));
        const rT = ++this.picks,
          xT = () => this.kW || this.picks !== rT || !yT(),
          YT = () => {
            this.kW || this.picks !== rT || yT() || this.usePlayerPack()
          },
          GT = (0, dT.l)(TT) ? (0, dT.s)(TT) : null;
        if (null === GT) return void this.usePlayerPack();
        let hT = null,
          WT = null;
        const BT = function(TT) {
          let wT;
          const NT = new Promise(((NT, dT) => {
            wT = setTimeout((() => {
              dT(new Error(`no answer in ${TT} ms`))
            }), TT)
          }));
          return NT.catch((() => {})), {
            passed: NT,
            clear: () => {
              clearTimeout(wT)
            }
          }
        }(2e4);
        try {
          const TT = await Promise.race([wT.packKey(GT), BT.passed]);
          if (null !== TT && this.onGamePack && this.state.gameSource === TT) return void YT();
          if (null !== TT && TT === this.skippedKey) return void(this.kW || this.picks !== rT || this.usePlayerPack());
          hT = null === TT ? null : await Promise.race([FT(GT, TT, wT), BT.passed])
        } catch (AT) {
          const TT = !this.kW && this.picks === rT && this.holdsOtherGamePack(GT);
          this.host.warn(`the texture pack of ${GT} didn't load: ${TT?"the player's own shows":"the pack in play stays"}`, AT), TT && this.usePlayerPack(), YT(), WT = {
            error: AT
          }
        } finally {
          BT.clear()
        }
        if (null !== WT) return void(xT() || this.isUsingCustomGameTexturePack(GT) || !await this.retryAfterFailure(GT, WT.error) || xT() || await this.packForGame(TT, wT, void 0, yT));
        if (xT()) return void YT();
        null !== hT && (0, oT.g)(hT.pack) && (this.host.warn(`the texture pack of ${GT} names files on other sites: the player's own shows`, null), hT = null);
        const RT = null !== hT && null !== this.playerPack && (0, mT.d)(hT.pack, this.playerPack),
          ST = null === hT || RT || await this.confirmed(hT.pack, GT) ? null : hT.key;
        xT() ? YT() : (null !== ST && (this.skippedKey = ST, hT = null), null === hT ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: hT.pack,
          gameSource: hT.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(TT) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(TT)
      }
      async confirmed(TT, wT) {
        const NT = this.confirmGamePack;
        if (null === NT) return !0;
        try {
          return await NT(TT, wT)
        } catch (dT) {
          return this.host.warn(`the texture pack prompt of ${wT} failed: the pack is skipped`, dT), !1
        }
      }
      async retryAfterFailure(TT, wT) {
        var NT;
        const dT = null === (NT = this.confirmGamePack) || void 0 === NT ? void 0 : NT.failed;
        if (void 0 === dT) return !1;
        try {
          return await dT(TT, wT)
        } catch (wT) {
          return this.host.warn(`the texture pack failure prompt of ${TT} failed: the pack is skipped`, wT), !1
        }
      }
      async readPlayerPack() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== TT && this.ownAnnouncements.delete(TT)) return;
        await this.ready;
        const wT = this.ownChanges;
        let NT;
        try {
          NT = await this.host.store.getItem(xT.b, !0)
        } catch (yT) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", yT)
        }
        if (this.kW || this.ownChanges !== wT) return;
        const dT = ST(NT);
        (0, mT.g)(dT, this.playerPack) || (this.ownChanges++, this.setOwn(dT), this.onGamePack || this.change({
          pack: dT,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.kW = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: TT,
          warn: wT
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, GT.f)(TT, !0, (TT => {
          wT("the custom game's texture pack wasn't removed from storage", TT)
        })).then((TT => {
          this.takeOneShot(TT)
        }), (TT => {
          wT("the custom game's texture pack didn't read: the player's own shows", TT)
        })), TT.getItem(xT.b, !0).then((TT => {
          this.takeStoredOwn(TT)
        }), (TT => {
          wT("the stored texture pack didn't read: the default pack shows", TT), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(TT) {
        var wT;
        null === TT || this.kW || this.changes > 0 || this.picks > 0 || ((0, oT.g)(TT.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: TT.pack,
          gameSource: null !== (wT = TT.source) && void 0 !== wT ? wT : ""
        }))
      }
      takeStoredOwn(TT) {
        if (this.playerPicked || this.kW) return;
        if (this.ownChanges++, this.setOwn(ST(TT)), this.onGamePack) return;
        const wT = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = wT : this.change(wT, !1)
      }
      async update() {
        const TT = this.playerPack,
          wT = null === TT || void 0 === TT ? void 0 : TT.metaData.id;
        if (!TT || !wT || !this.host.fetchLatest || wT === yT.d || wT === yT.m.CUSTOM) return;
        const NT = yT.p[wT];
        if (void 0 === NT || TT.metaData.version >= NT) return;
        let dT;
        try {
          dT = ST(await this.host.fetchLatest(wT))
        } catch (rT) {
          return void this.host.warn(`texture pack ${wT} didn't update to version ${NT}`, rT)
        }
        null === dT || this.kW || this.playerPack !== TT || (this.ownChanges++, this.setOwn(dT), this.onGamePack || this.change({
          pack: dT,
          gameSource: null
        }, !1), await this.storePlayerPack(dT) && this.announce())
      }
      announce() {
        const TT = (0, YT.b)();
        null !== TT && this.ownAnnouncements.add(TT)
      }
      setOwn(TT) {
        this.playerPack = TT;
        for (const NT of [...this.ownListeners]) try {
          NT()
        } catch (wT) {
          this.host.warn("a texture pack listener threw", wT)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(TT) {
        try {
          return null === TT ? (await this.host.store.removeItem(xT.b), !0) : await this.host.store.setItem(xT.b, TT)
        } catch (wT) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", wT), !1
        }
      }
      change(TT, wT) {
        if (!this.kW) {
          this.changes++, this.onGamePack = wT, this.state = TT;
          for (const TT of [...this.listeners.keys()]) this.deliver(TT)
        }
      }
      deliver(TT) {
        if (!this.kW && this.listeners.has(TT) && this.listeners.get(TT) !== this.state) {
          this.listeners.set(TT, this.state);
          try {
            TT(this.state)
          } catch (wT) {
            this.host.warn("a texture pack listener threw", wT)
          }
        }
      }
    }
    async function FT(TT, wT, NT) {
      const dT = (0, GT.d)(await NT.fetchPack(wT));
      if (null !== dT) return {
        pack: dT,
        key: wT
      };
      const yT = await NT.packKey(TT);
      if (null === yT) return null;
      const rT = (0, GT.d)(await NT.fetchPack(yT));
      if (null === rT) throw new Error(`no texture pack at ${yT}`);
      return {
        pack: rT,
        key: yT
      }
    }

    function RT(TT) {
      return null === TT || TT.metaData.id === yT.d
    }

    function ST(TT) {
      const wT = (0, GT.d)(TT);
      return RT(wT) ? null : wT
    }
    async function AT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rT.e;
      if (null === TT.pack) return null;
      const {
        packAssets: dT
      } = await Promise.all([NT.e(280), NT.e(59)]).then((() => NT(64965)));
      return dT(TT, wT)
    }

    function DT(TT) {
      const wT = (0, xT.r)();
      return null === wT ? () => {} : (wT.onmessage = wT => {
        TT.readPlayerPack((0, YT.d)(wT.data))
      }, () => {
        wT.close()
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);