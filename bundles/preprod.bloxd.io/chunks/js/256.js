export const id = 256;
export const ids = [256];
export const modules = {
  36806: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      h: () => TI
    });
    var WI = sI(5191);

    function QI() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const II = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const RI = new BroadcastChannel(WI.h);
        RI.postMessage({
          stored: II
        }), RI.close()
      } catch {
        return null
      }
      return II
    }

    function TI(II) {
      const RI = "object" === typeof II && null !== II ? II.stored : null;
      return "string" === typeof RI ? RI : null
    }
  },
  36799: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => QI,
      k: () => TI
    });
    var WI = sI(5191);
    async function QI(II, RI, sI) {
      let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const TI = eI(await II.getItem(WI.e, RI));
      if (null === TI || QI()) return null;
      const gI = await II.getItem(WI.g, RI);
      return QI() ? null : (await async function(II) {
        await Promise.all([II.removeItem(WI.e), II.removeItem(WI.g)])
      }(II).catch(sI), {
        pack: TI,
        source: "string" === typeof gI ? gI : null
      })
    }

    function TI(II) {
      return (0, WI.m)() ? Promise.resolve(null) : QI(II, !1, (II => {
        console.error("Error removing temporary texture pack: ", II)
      }), WI.m)
    }

    function eI(II) {
      if ("object" !== typeof II || null === II) return null;
      const RI = II.metaData;
      return "object" !== typeof RI || null === RI || "string" !== typeof RI.id ? null : II
    }
  },
  57493: (II, RI, sI) => {
    function WI(II) {
      return null === II.gameSource ? "player" : "customGame"
    }
    sI.d(RI, {
      b: () => TI,
      e: () => qI,
      g: () => JI,
      i: () => WI
    });
    const QI = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function TI(II) {
      return "" === II || "string" === typeof II && QI.test(II)
    }

    function eI(II) {
      return "object" === typeof II && null !== II && ("earth" === II.type || Object.entries(II).every((II => {
        let [RI, sI] = II;
        return "type" === RI || TI(sI)
      })))
    }
    const gI = /(?:src|image|image-set|cross-fade)\(/i,
      MI = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      OI = /url\(/gi,
      lI = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      AI = new Set([...lI.map((II => new URL(II).origin)), "https://fonts.gstatic.com"]),
      cI = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function zI(II) {
      var RI, sI;
      if (II.includes("\\") || gI.test(II)) return !0;
      const WI = [...II.matchAll(MI)];
      return WI.length !== (null !== (RI = null === (sI = II.match(OI)) || void 0 === sI ? void 0 : sI.length) && void 0 !== RI ? RI : 0) || !WI.every((II => {
        var RI, sI, WI;
        let {
          groups: QI
        } = II;
        return function(II) {
          try {
            return lI.every((RI => {
              const sI = new URL(II, RI);
              return "data:" === sI.protocol || AI.has(sI.origin) || cI.has(sI.href)
            }))
          } catch {
            return !1
          }
        }(null !== (RI = null !== (sI = null !== (WI = null === QI || void 0 === QI ? void 0 : QI.doubleQuoted) && void 0 !== WI ? WI : null === QI || void 0 === QI ? void 0 : QI.singleQuoted) && void 0 !== sI ? sI : null === QI || void 0 === QI ? void 0 : QI.unquoted) && void 0 !== RI ? RI : "")
      }))
    }

    function JI(II) {
      var RI, sI, WI, QI, gI, MI, OI;
      const lI = [...Object.values(null !== (RI = II.textureOverrides) && void 0 !== RI ? RI : {}), ...Object.values(null !== (sI = II.modelOverrides) && void 0 !== sI ? sI : {})],
        AI = [...Object.values(null !== (WI = null === (QI = II.customCss) || void 0 === QI ? void 0 : QI.fontFaces) && void 0 !== WI ? WI : {}), ...Object.values(null !== (gI = null === (MI = II.customCss) || void 0 === MI ? void 0 : MI.classStyles) && void 0 !== gI ? gI : {})].flatMap((II => Object.values(null !== II && void 0 !== II ? II : {})));
      return !lI.every(TI) || !Object.values(null !== (OI = II.skyBoxes) && void 0 !== OI ? OI : {}).every(eI) || AI.some((II => "string" === typeof II && zI(II)))
    }

    function qI(II, RI) {
      if (null === II || "player" === RI || !JI(II)) return II;
      const sI = {
        ...II
      };
      return II.textureOverrides && (sI.textureOverrides = wI(II.textureOverrides, TI, "texture")), II.modelOverrides && (sI.modelOverrides = wI(II.modelOverrides, TI, "model")), II.skyBoxes && (sI.skyBoxes = wI(II.skyBoxes, eI, "sky")), II.customCss && (sI.customCss = function(II) {
        const RI = II => wI(II, (II => "string" === typeof II && !zI(II)), "CSS"),
          {
            fontFaces: sI,
            classStyles: WI
          } = XI(II) ? II : {},
          QI = {};
        for (const [TI, eI] of Object.entries(XI(WI) ? WI : {})) QI[TI] = RI(eI);
        return {
          fontFaces: (Array.isArray(sI) ? sI : []).map(RI),
          classStyles: QI
        }
      }(II.customCss)), sI
    }

    function XI(II) {
      return "object" === typeof II && null !== II && !Array.isArray(II)
    }

    function wI(II, RI, sI) {
      const WI = Object.entries(XI(II) ? II : {}),
        QI = WI.filter((II => {
          let [, sI] = II;
          return !RI(sI)
        }));
      if (QI.length > 0) {
        const II = QI.map((II => {
          let [RI] = II;
          return RI
        }));
        console.warn(`Ignoring a custom game texture pack's ${sI} files that name another site: ${II.join(", ")}`)
      }
      return Object.fromEntries(WI.filter((II => {
        let [, sI] = II;
        return RI(sI)
      })))
    }
  },
  57499: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI,
      i: () => kI,
      l: () => EI
    });
    var WI = sI(1326),
      QI = sI(2784),
      TI = sI(5179),
      eI = sI(5191),
      gI = sI(36806),
      MI = sI(36799),
      OI = sI(57493),
      lI = sI(44442),
      AI = sI(44426),
      cI = sI(6715);
    const zI = {
      pack: null,
      gameSource: null
    };
    class JI {
      constructor(II) {
        this.host = II, this.ready = void 0, this.state = zI, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.pJ = !1, (0, eI.i)(), this.ready = this.readStored()
      }
      readyWithin(II) {
        return Promise.race([this.ready, new Promise((RI => {
          setTimeout(RI, II)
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
      onPlayerPackChange(II) {
        return this.ownListeners.add(II), () => {
          this.ownListeners.delete(II)
        }
      }
      isUsingCustomGameTexturePack(II) {
        return (0, AI.h)(this.state, II)
      }
      setGamePackConfirm(II) {
        this.confirmGamePack = II
      }
      subscribe(II) {
        return this.listeners.set(II, null), this.ready.then((() => {
          this.deliver(II)
        })), () => {
          this.listeners.delete(II)
        }
      }
      async setPlayerPack(II) {
        const RI = XI(II) ? null : II;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(RI), this.change({
          pack: RI,
          gameSource: null
        }, !1);
        const sI = await this.storePlayerPack(RI);
        return sI && this.announce(), sI
      }
      async packForGame(II, RI, sI) {
        let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== sI && void 0 !== sI ? sI : performance.now() + lI.d) - performance.now()));
        const TI = ++this.picks,
          eI = () => this.pJ || this.picks !== TI || !QI(),
          gI = () => {
            this.pJ || this.picks !== TI || QI() || this.usePlayerPack()
          },
          MI = (0, WI.k)(II) ? (0, WI.o)(II) : null;
        if (null === MI) return void this.usePlayerPack();
        let AI = null,
          zI = null;
        const JI = function(II) {
          let RI;
          const sI = new Promise(((sI, WI) => {
            RI = setTimeout((() => {
              WI(new Error(`no answer in ${II} ms`))
            }), II)
          }));
          return sI.catch((() => {})), {
            passed: sI,
            clear: () => {
              clearTimeout(RI)
            }
          }
        }(2e4);
        try {
          const II = await Promise.race([RI.packKey(MI), JI.passed]);
          if (null !== II && this.onGamePack && this.state.gameSource === II) return void gI();
          if (null !== II && II === this.skippedKey) return void(this.pJ || this.picks !== TI || this.usePlayerPack());
          AI = null === II ? null : await Promise.race([qI(MI, II, RI), JI.passed])
        } catch (EI) {
          const II = !this.pJ && this.picks === TI && this.holdsOtherGamePack(MI);
          this.host.warn(`the texture pack of ${MI} didn't load: ${II?"the player's own shows":"the pack in play stays"}`, EI), II && this.usePlayerPack(), gI(), zI = {
            error: EI
          }
        } finally {
          JI.clear()
        }
        if (null !== zI) return void(eI() || this.isUsingCustomGameTexturePack(MI) || !await this.retryAfterFailure(MI, zI.error) || eI() || await this.packForGame(II, RI, void 0, QI));
        if (eI()) return void gI();
        null !== AI && (0, OI.g)(AI.pack) && (this.host.warn(`the texture pack of ${MI} names files on other sites: the player's own shows`, null), AI = null);
        const XI = null !== AI && null !== this.playerPack && (0, cI.d)(AI.pack, this.playerPack),
          wI = null === AI || XI || await this.confirmed(AI.pack, MI) ? null : AI.key;
        eI() ? gI() : (null !== wI && (this.skippedKey = wI, AI = null), null === AI ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: AI.pack,
          gameSource: AI.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(II) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(II)
      }
      async confirmed(II, RI) {
        const sI = this.confirmGamePack;
        if (null === sI) return !0;
        try {
          return await sI(II, RI)
        } catch (WI) {
          return this.host.warn(`the texture pack prompt of ${RI} failed: the pack is skipped`, WI), !1
        }
      }
      async retryAfterFailure(II, RI) {
        var sI;
        const WI = null === (sI = this.confirmGamePack) || void 0 === sI ? void 0 : sI.failed;
        if (void 0 === WI) return !1;
        try {
          return await WI(II, RI)
        } catch (RI) {
          return this.host.warn(`the texture pack failure prompt of ${II} failed: the pack is skipped`, RI), !1
        }
      }
      async readPlayerPack() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== II && this.ownAnnouncements.delete(II)) return;
        await this.ready;
        const RI = this.ownChanges;
        let sI;
        try {
          sI = await this.host.store.getItem(eI.d, !0)
        } catch (QI) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", QI)
        }
        if (this.pJ || this.ownChanges !== RI) return;
        const WI = wI(sI);
        (0, cI.f)(WI, this.playerPack) || (this.ownChanges++, this.setOwn(WI), this.onGamePack || this.change({
          pack: WI,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.pJ = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: II,
          warn: RI
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, MI.g)(II, !0, (II => {
          RI("the custom game's texture pack wasn't removed from storage", II)
        })).then((II => {
          this.takeOneShot(II)
        }), (II => {
          RI("the custom game's texture pack didn't read: the player's own shows", II)
        })), II.getItem(eI.d, !0).then((II => {
          this.takeStoredOwn(II)
        }), (II => {
          RI("the stored texture pack didn't read: the default pack shows", II), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(II) {
        var RI;
        null === II || this.pJ || this.changes > 0 || this.picks > 0 || ((0, OI.g)(II.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: II.pack,
          gameSource: null !== (RI = II.source) && void 0 !== RI ? RI : ""
        }))
      }
      takeStoredOwn(II) {
        if (this.playerPicked || this.pJ) return;
        if (this.ownChanges++, this.setOwn(wI(II)), this.onGamePack) return;
        const RI = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = RI : this.change(RI, !1)
      }
      async update() {
        const II = this.playerPack,
          RI = null === II || void 0 === II ? void 0 : II.metaData.id;
        if (!II || !RI || !this.host.fetchLatest || RI === QI.c || RI === QI.n.CUSTOM) return;
        const sI = QI.r[RI];
        if (void 0 === sI || II.metaData.version >= sI) return;
        let WI;
        try {
          WI = wI(await this.host.fetchLatest(RI))
        } catch (TI) {
          return void this.host.warn(`texture pack ${RI} didn't update to version ${sI}`, TI)
        }
        null === WI || this.pJ || this.playerPack !== II || (this.ownChanges++, this.setOwn(WI), this.onGamePack || this.change({
          pack: WI,
          gameSource: null
        }, !1), await this.storePlayerPack(WI) && this.announce())
      }
      announce() {
        const II = (0, gI.e)();
        null !== II && this.ownAnnouncements.add(II)
      }
      setOwn(II) {
        this.playerPack = II;
        for (const sI of [...this.ownListeners]) try {
          sI()
        } catch (RI) {
          this.host.warn("a texture pack listener threw", RI)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(II) {
        try {
          return null === II ? (await this.host.store.removeItem(eI.d), !0) : await this.host.store.setItem(eI.d, II)
        } catch (RI) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", RI), !1
        }
      }
      change(II, RI) {
        if (!this.pJ) {
          this.changes++, this.onGamePack = RI, this.state = II;
          for (const II of [...this.listeners.keys()]) this.deliver(II)
        }
      }
      deliver(II) {
        if (!this.pJ && this.listeners.has(II) && this.listeners.get(II) !== this.state) {
          this.listeners.set(II, this.state);
          try {
            II(this.state)
          } catch (RI) {
            this.host.warn("a texture pack listener threw", RI)
          }
        }
      }
    }
    async function qI(II, RI, sI) {
      const WI = (0, MI.d)(await sI.fetchPack(RI));
      if (null !== WI) return {
        pack: WI,
        key: RI
      };
      const QI = await sI.packKey(II);
      if (null === QI) return null;
      const TI = (0, MI.d)(await sI.fetchPack(QI));
      if (null === TI) throw new Error(`no texture pack at ${QI}`);
      return {
        pack: TI,
        key: QI
      }
    }

    function XI(II) {
      return null === II || II.metaData.id === QI.c
    }

    function wI(II) {
      const RI = (0, MI.d)(II);
      return XI(RI) ? null : RI
    }
    async function EI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.c;
      if (null === II.pack) return null;
      const {
        packAssets: WI
      } = await Promise.all([sI.e(258), sI.e(58)]).then((() => sI(67319)));
      return WI(II, RI)
    }

    function kI(II) {
      const RI = (0, eI.n)();
      return null === RI ? () => {} : (RI.onmessage = RI => {
        II.readPlayerPack((0, gI.h)(RI.data))
      }, () => {
        RI.close()
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);