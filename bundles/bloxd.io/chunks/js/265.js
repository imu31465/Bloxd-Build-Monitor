export const id = 265;
export const ids = [265];
export const modules = {
  37625: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      d: () => VN
    });
    var tN = eN(5726);

    function ON() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const NN = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const nN = new BroadcastChannel(tN.l);
        nN.postMessage({
          stored: NN
        }), nN.close()
      } catch {
        return null
      }
      return NN
    }

    function VN(NN) {
      const nN = "object" === typeof NN && null !== NN ? NN.stored : null;
      return "string" === typeof nN ? nN : null
    }
  },
  37620: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => ON,
      h: () => VN
    });
    var tN = eN(5726);
    async function ON(NN, nN, eN) {
      let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const VN = uN(await NN.getItem(tN.f, nN));
      if (null === VN || ON()) return null;
      const KN = await NN.getItem(tN.h, nN);
      return ON() ? null : (await async function(NN) {
        await Promise.all([NN.removeItem(tN.f), NN.removeItem(tN.h)])
      }(NN).catch(eN), {
        pack: VN,
        source: "string" === typeof KN ? KN : null
      })
    }

    function VN(NN) {
      return (0, tN.v)() ? Promise.resolve(null) : ON(NN, !1, (NN => {
        console.error("Error removing temporary texture pack: ", NN)
      }), tN.v)
    }

    function uN(NN) {
      if ("object" !== typeof NN || null === NN) return null;
      const nN = NN.metaData;
      return "object" !== typeof nN || null === nN || "string" !== typeof nN.id ? null : NN
    }
  },
  58835: (NN, nN, eN) => {
    function tN(NN) {
      return null === NN.gameSource ? "player" : "customGame"
    }
    eN.d(nN, {
      b: () => VN,
      e: () => jN,
      i: () => BN,
      l: () => tN
    });
    const ON = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function VN(NN) {
      return "" === NN || "string" === typeof NN && ON.test(NN)
    }

    function uN(NN) {
      return "object" === typeof NN && null !== NN && ("earth" === NN.type || Object.entries(NN).every((NN => {
        let [nN, eN] = NN;
        return "type" === nN || VN(eN)
      })))
    }
    const KN = /(?:src|image|image-set|cross-fade)\(/i,
      HN = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      FN = /url\(/gi,
      fN = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      rN = new Set([...fN.map((NN => new URL(NN).origin)), "https://fonts.gstatic.com"]),
      dN = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function LN(NN) {
      var nN, eN;
      if (NN.includes("\\") || KN.test(NN)) return !0;
      const tN = [...NN.matchAll(HN)];
      return tN.length !== (null !== (nN = null === (eN = NN.match(FN)) || void 0 === eN ? void 0 : eN.length) && void 0 !== nN ? nN : 0) || !tN.every((NN => {
        var nN, eN, tN;
        let {
          groups: ON
        } = NN;
        return function(NN) {
          try {
            return fN.every((nN => {
              const eN = new URL(NN, nN);
              return "data:" === eN.protocol || rN.has(eN.origin) || dN.has(eN.href)
            }))
          } catch {
            return !1
          }
        }(null !== (nN = null !== (eN = null !== (tN = null === ON || void 0 === ON ? void 0 : ON.doubleQuoted) && void 0 !== tN ? tN : null === ON || void 0 === ON ? void 0 : ON.singleQuoted) && void 0 !== eN ? eN : null === ON || void 0 === ON ? void 0 : ON.unquoted) && void 0 !== nN ? nN : "")
      }))
    }

    function BN(NN) {
      var nN, eN, tN, ON, KN, HN, FN;
      const fN = [...Object.values(null !== (nN = NN.textureOverrides) && void 0 !== nN ? nN : {}), ...Object.values(null !== (eN = NN.modelOverrides) && void 0 !== eN ? eN : {})],
        rN = [...Object.values(null !== (tN = null === (ON = NN.customCss) || void 0 === ON ? void 0 : ON.fontFaces) && void 0 !== tN ? tN : {}), ...Object.values(null !== (KN = null === (HN = NN.customCss) || void 0 === HN ? void 0 : HN.classStyles) && void 0 !== KN ? KN : {})].flatMap((NN => Object.values(null !== NN && void 0 !== NN ? NN : {})));
      return !fN.every(VN) || !Object.values(null !== (FN = NN.skyBoxes) && void 0 !== FN ? FN : {}).every(uN) || rN.some((NN => "string" === typeof NN && LN(NN)))
    }

    function jN(NN, nN) {
      if (null === NN || "player" === nN || !BN(NN)) return NN;
      const eN = {
        ...NN
      };
      return NN.textureOverrides && (eN.textureOverrides = hN(NN.textureOverrides, VN, "texture")), NN.modelOverrides && (eN.modelOverrides = hN(NN.modelOverrides, VN, "model")), NN.skyBoxes && (eN.skyBoxes = hN(NN.skyBoxes, uN, "sky")), NN.customCss && (eN.customCss = function(NN) {
        const nN = NN => hN(NN, (NN => "string" === typeof NN && !LN(NN)), "CSS"),
          {
            fontFaces: eN,
            classStyles: tN
          } = TN(NN) ? NN : {},
          ON = {};
        for (const [VN, uN] of Object.entries(TN(tN) ? tN : {})) ON[VN] = nN(uN);
        return {
          fontFaces: (Array.isArray(eN) ? eN : []).map(nN),
          classStyles: ON
        }
      }(NN.customCss)), eN
    }

    function TN(NN) {
      return "object" === typeof NN && null !== NN && !Array.isArray(NN)
    }

    function hN(NN, nN, eN) {
      const tN = Object.entries(TN(NN) ? NN : {}),
        ON = tN.filter((NN => {
          let [, eN] = NN;
          return !nN(eN)
        }));
      if (ON.length > 0) {
        const NN = ON.map((NN => {
          let [nN] = NN;
          return nN
        }));
        console.warn(`Ignoring a custom game texture pack's ${eN} files that name another site: ${NN.join(", ")}`)
      }
      return Object.fromEntries(tN.filter((NN => {
        let [, eN] = NN;
        return nN(eN)
      })))
    }
  },
  58839: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => BN,
      d: () => XN,
      g: () => RN
    });
    var tN = eN(757),
      ON = eN(2788),
      VN = eN(5712),
      uN = eN(5726),
      KN = eN(37625),
      HN = eN(37620),
      FN = eN(58835),
      fN = eN(45567),
      rN = eN(45555),
      dN = eN(7475);
    const LN = {
      pack: null,
      gameSource: null
    };
    class BN {
      constructor(NN) {
        this.host = NN, this.ready = void 0, this.state = LN, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.SB = !1, (0, uN.p)(), this.ready = this.readStored()
      }
      readyWithin(NN) {
        return Promise.race([this.ready, new Promise((nN => {
          setTimeout(nN, NN)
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
      onPlayerPackChange(NN) {
        return this.ownListeners.add(NN), () => {
          this.ownListeners.delete(NN)
        }
      }
      isUsingCustomGameTexturePack(NN) {
        return (0, rN.e)(this.state, NN)
      }
      setGamePackConfirm(NN) {
        this.confirmGamePack = NN
      }
      subscribe(NN) {
        return this.listeners.set(NN, null), this.ready.then((() => {
          this.deliver(NN)
        })), () => {
          this.listeners.delete(NN)
        }
      }
      async setPlayerPack(NN) {
        const nN = TN(NN) ? null : NN;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(nN), this.change({
          pack: nN,
          gameSource: null
        }, !1);
        const eN = await this.storePlayerPack(nN);
        return eN && this.announce(), eN
      }
      async packForGame(NN, nN, eN) {
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== eN && void 0 !== eN ? eN : performance.now() + fN.e) - performance.now()));
        const VN = ++this.picks,
          uN = () => this.SB || this.picks !== VN || !ON(),
          KN = () => {
            this.SB || this.picks !== VN || ON() || this.usePlayerPack()
          },
          HN = (0, tN.k)(NN) ? (0, tN.o)(NN) : null;
        if (null === HN) return void this.usePlayerPack();
        let rN = null,
          LN = null;
        const BN = function(NN) {
          let nN;
          const eN = new Promise(((eN, tN) => {
            nN = setTimeout((() => {
              tN(new Error(`no answer in ${NN} ms`))
            }), NN)
          }));
          return eN.catch((() => {})), {
            passed: eN,
            clear: () => {
              clearTimeout(nN)
            }
          }
        }(2e4);
        try {
          const NN = await Promise.race([nN.packKey(HN), BN.passed]);
          if (null !== NN && this.onGamePack && this.state.gameSource === NN) return void KN();
          if (null !== NN && NN === this.skippedKey) return void(this.SB || this.picks !== VN || this.usePlayerPack());
          rN = null === NN ? null : await Promise.race([jN(HN, NN, nN), BN.passed])
        } catch (RN) {
          const NN = !this.SB && this.picks === VN && this.holdsOtherGamePack(HN);
          this.host.warn(`the texture pack of ${HN} didn't load: ${NN?"the player's own shows":"the pack in play stays"}`, RN), NN && this.usePlayerPack(), KN(), LN = {
            error: RN
          }
        } finally {
          BN.clear()
        }
        if (null !== LN) return void(uN() || this.isUsingCustomGameTexturePack(HN) || !await this.retryAfterFailure(HN, LN.error) || uN() || await this.packForGame(NN, nN, void 0, ON));
        if (uN()) return void KN();
        null !== rN && (0, FN.i)(rN.pack) && (this.host.warn(`the texture pack of ${HN} names files on other sites: the player's own shows`, null), rN = null);
        const TN = null !== rN && null !== this.playerPack && (0, dN.d)(rN.pack, this.playerPack),
          hN = null === rN || TN || await this.confirmed(rN.pack, HN) ? null : rN.key;
        uN() ? KN() : (null !== hN && (this.skippedKey = hN, rN = null), null === rN ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: rN.pack,
          gameSource: rN.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(NN) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(NN)
      }
      async confirmed(NN, nN) {
        const eN = this.confirmGamePack;
        if (null === eN) return !0;
        try {
          return await eN(NN, nN)
        } catch (tN) {
          return this.host.warn(`the texture pack prompt of ${nN} failed: the pack is skipped`, tN), !1
        }
      }
      async retryAfterFailure(NN, nN) {
        var eN;
        const tN = null === (eN = this.confirmGamePack) || void 0 === eN ? void 0 : eN.failed;
        if (void 0 === tN) return !1;
        try {
          return await tN(NN, nN)
        } catch (nN) {
          return this.host.warn(`the texture pack failure prompt of ${NN} failed: the pack is skipped`, nN), !1
        }
      }
      async readPlayerPack() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== NN && this.ownAnnouncements.delete(NN)) return;
        await this.ready;
        const nN = this.ownChanges;
        let eN;
        try {
          eN = await this.host.store.getItem(uN.c, !0)
        } catch (ON) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", ON)
        }
        if (this.SB || this.ownChanges !== nN) return;
        const tN = hN(eN);
        (0, dN.f)(tN, this.playerPack) || (this.ownChanges++, this.setOwn(tN), this.onGamePack || this.change({
          pack: tN,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.SB = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: NN,
          warn: nN
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, HN.g)(NN, !0, (NN => {
          nN("the custom game's texture pack wasn't removed from storage", NN)
        })).then((NN => {
          this.takeOneShot(NN)
        }), (NN => {
          nN("the custom game's texture pack didn't read: the player's own shows", NN)
        })), NN.getItem(uN.c, !0).then((NN => {
          this.takeStoredOwn(NN)
        }), (NN => {
          nN("the stored texture pack didn't read: the default pack shows", NN), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(NN) {
        var nN;
        null === NN || this.SB || this.changes > 0 || this.picks > 0 || ((0, FN.i)(NN.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: NN.pack,
          gameSource: null !== (nN = NN.source) && void 0 !== nN ? nN : ""
        }))
      }
      takeStoredOwn(NN) {
        if (this.playerPicked || this.SB) return;
        if (this.ownChanges++, this.setOwn(hN(NN)), this.onGamePack) return;
        const nN = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = nN : this.change(nN, !1)
      }
      async update() {
        const NN = this.playerPack,
          nN = null === NN || void 0 === NN ? void 0 : NN.metaData.id;
        if (!NN || !nN || !this.host.fetchLatest || nN === ON.d || nN === ON.s.CUSTOM) return;
        const eN = ON.v[nN];
        if (void 0 === eN || NN.metaData.version >= eN) return;
        let tN;
        try {
          tN = hN(await this.host.fetchLatest(nN))
        } catch (VN) {
          return void this.host.warn(`texture pack ${nN} didn't update to version ${eN}`, VN)
        }
        null === tN || this.SB || this.playerPack !== NN || (this.ownChanges++, this.setOwn(tN), this.onGamePack || this.change({
          pack: tN,
          gameSource: null
        }, !1), await this.storePlayerPack(tN) && this.announce())
      }
      announce() {
        const NN = (0, KN.c)();
        null !== NN && this.ownAnnouncements.add(NN)
      }
      setOwn(NN) {
        this.playerPack = NN;
        for (const eN of [...this.ownListeners]) try {
          eN()
        } catch (nN) {
          this.host.warn("a texture pack listener threw", nN)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(NN) {
        try {
          return null === NN ? (await this.host.store.removeItem(uN.c), !0) : await this.host.store.setItem(uN.c, NN)
        } catch (nN) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", nN), !1
        }
      }
      change(NN, nN) {
        if (!this.SB) {
          this.changes++, this.onGamePack = nN, this.state = NN;
          for (const NN of [...this.listeners.keys()]) this.deliver(NN)
        }
      }
      deliver(NN) {
        if (!this.SB && this.listeners.has(NN) && this.listeners.get(NN) !== this.state) {
          this.listeners.set(NN, this.state);
          try {
            NN(this.state)
          } catch (nN) {
            this.host.warn("a texture pack listener threw", nN)
          }
        }
      }
    }
    async function jN(NN, nN, eN) {
      const tN = (0, HN.e)(await eN.fetchPack(nN));
      if (null !== tN) return {
        pack: tN,
        key: nN
      };
      const ON = await eN.packKey(NN);
      if (null === ON) return null;
      const VN = (0, HN.e)(await eN.fetchPack(ON));
      if (null === VN) throw new Error(`no texture pack at ${ON}`);
      return {
        pack: VN,
        key: ON
      }
    }

    function TN(NN) {
      return null === NN || NN.metaData.id === ON.d
    }

    function hN(NN) {
      const nN = (0, HN.e)(NN);
      return TN(nN) ? null : nN
    }
    async function RN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VN.b;
      if (null === NN.pack) return null;
      const {
        packAssets: tN
      } = await Promise.all([eN.e(267), eN.e(58)]).then((() => eN(68753)));
      return tN(NN, nN)
    }

    function XN(NN) {
      const nN = (0, uN.z)();
      return null === nN ? () => {} : (nN.onmessage = nN => {
        NN.readPlayerPack((0, KN.d)(nN.data))
      }, () => {
        nN.close()
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);