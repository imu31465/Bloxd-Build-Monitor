export const id = 304;
export const ids = [304];
export const modules = {
  39503: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      e: () => mI
    });
    var pI = iI(6305);

    function rI() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const II = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const JI = new BroadcastChannel(pI.l);
        JI.postMessage({
          stored: II
        }), JI.close()
      } catch {
        return null
      }
      return II
    }

    function mI(II) {
      const JI = "object" === typeof II && null !== II ? II.stored : null;
      return "string" === typeof JI ? JI : null
    }
  },
  39496: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      g: () => rI,
      j: () => mI
    });
    var pI = iI(6305);
    async function rI(II, JI, iI) {
      let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const mI = EI(await II.getItem(pI.f, JI));
      if (null === mI || rI()) return null;
      const gI = await II.getItem(pI.j, JI);
      return rI() ? null : (await async function(II) {
        await Promise.all([II.removeItem(pI.f), II.removeItem(pI.j)])
      }(II).catch(iI), {
        pack: mI,
        source: "string" === typeof gI ? gI : null
      })
    }

    function mI(II) {
      return (0, pI.r)() ? Promise.resolve(null) : rI(II, !1, (II => {
        console.error("Error removing temporary texture pack: ", II)
      }), pI.r)
    }

    function EI(II) {
      if ("object" !== typeof II || null === II) return null;
      const JI = II.metaData;
      return "object" !== typeof JI || null === JI || "string" !== typeof JI.id ? null : II
    }
  },
  57187: (II, JI, iI) => {
    function pI(II) {
      return null === II.gameSource ? "player" : "customGame"
    }
    iI.d(JI, {
      d: () => mI,
      h: () => DI,
      k: () => PI,
      o: () => pI
    });
    const rI = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function mI(II) {
      return "" === II || "string" === typeof II && rI.test(II)
    }

    function EI(II) {
      return "object" === typeof II && null !== II && ("earth" === II.type || Object.entries(II).every((II => {
        let [JI, iI] = II;
        return "type" === JI || mI(iI)
      })))
    }
    const gI = /(?:src|image|image-set|cross-fade)\(/i,
      wI = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      MI = /url\(/gi,
      uI = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      xI = new Set([...uI.map((II => new URL(II).origin)), "https://fonts.gstatic.com"]),
      kI = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function eI(II) {
      var JI, iI;
      if (II.includes("\\") || gI.test(II)) return !0;
      const pI = [...II.matchAll(wI)];
      return pI.length !== (null !== (JI = null === (iI = II.match(MI)) || void 0 === iI ? void 0 : iI.length) && void 0 !== JI ? JI : 0) || !pI.every((II => {
        var JI, iI, pI;
        let {
          groups: rI
        } = II;
        return function(II) {
          try {
            return uI.every((JI => {
              const iI = new URL(II, JI);
              return "data:" === iI.protocol || xI.has(iI.origin) || kI.has(iI.href)
            }))
          } catch {
            return !1
          }
        }(null !== (JI = null !== (iI = null !== (pI = null === rI || void 0 === rI ? void 0 : rI.doubleQuoted) && void 0 !== pI ? pI : null === rI || void 0 === rI ? void 0 : rI.singleQuoted) && void 0 !== iI ? iI : null === rI || void 0 === rI ? void 0 : rI.unquoted) && void 0 !== JI ? JI : "")
      }))
    }

    function PI(II) {
      var JI, iI, pI, rI, gI, wI, MI;
      const uI = [...Object.values(null !== (JI = II.textureOverrides) && void 0 !== JI ? JI : {}), ...Object.values(null !== (iI = II.modelOverrides) && void 0 !== iI ? iI : {})],
        xI = [...Object.values(null !== (pI = null === (rI = II.customCss) || void 0 === rI ? void 0 : rI.fontFaces) && void 0 !== pI ? pI : {}), ...Object.values(null !== (gI = null === (wI = II.customCss) || void 0 === wI ? void 0 : wI.classStyles) && void 0 !== gI ? gI : {})].flatMap((II => Object.values(null !== II && void 0 !== II ? II : {})));
      return !uI.every(mI) || !Object.values(null !== (MI = II.skyBoxes) && void 0 !== MI ? MI : {}).every(EI) || xI.some((II => "string" === typeof II && eI(II)))
    }

    function DI(II, JI) {
      if (null === II || "player" === JI || !PI(II)) return II;
      const iI = {
        ...II
      };
      return II.textureOverrides && (iI.textureOverrides = XI(II.textureOverrides, mI, "texture")), II.modelOverrides && (iI.modelOverrides = XI(II.modelOverrides, mI, "model")), II.skyBoxes && (iI.skyBoxes = XI(II.skyBoxes, EI, "sky")), II.customCss && (iI.customCss = function(II) {
        const JI = II => XI(II, (II => "string" === typeof II && !eI(II)), "CSS"),
          {
            fontFaces: iI,
            classStyles: pI
          } = LI(II) ? II : {},
          rI = {};
        for (const [mI, EI] of Object.entries(LI(pI) ? pI : {})) rI[mI] = JI(EI);
        return {
          fontFaces: (Array.isArray(iI) ? iI : []).map(JI),
          classStyles: rI
        }
      }(II.customCss)), iI
    }

    function LI(II) {
      return "object" === typeof II && null !== II && !Array.isArray(II)
    }

    function XI(II, JI, iI) {
      const pI = Object.entries(LI(II) ? II : {}),
        rI = pI.filter((II => {
          let [, iI] = II;
          return !JI(iI)
        }));
      if (rI.length > 0) {
        const II = rI.map((II => {
          let [JI] = II;
          return JI
        }));
        console.warn(`Ignoring a custom game texture pack's ${iI} files that name another site: ${II.join(", ")}`)
      }
      return Object.fromEntries(pI.filter((II => {
        let [, iI] = II;
        return JI(iI)
      })))
    }
  },
  57193: (II, JI, iI) => {
    iI.d(JI, {
      b: () => PI,
      c: () => qI,
      g: () => HI
    });
    var pI = iI(792),
      rI = iI(3070),
      mI = iI(6287),
      EI = iI(6305),
      gI = iI(39503),
      wI = iI(39496),
      MI = iI(57187),
      uI = iI(44494),
      xI = iI(44482),
      kI = iI(8096);
    const eI = {
      pack: null,
      gameSource: null
    };
    class PI {
      constructor(II) {
        this.host = II, this.ready = void 0, this.state = eI, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.De = !1, (0, EI.o)(), this.ready = this.readStored()
      }
      readyWithin(II) {
        return Promise.race([this.ready, new Promise((JI => {
          setTimeout(JI, II)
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
        return (0, xI.g)(this.state, II)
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
        const JI = LI(II) ? null : II;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(JI), this.change({
          pack: JI,
          gameSource: null
        }, !1);
        const iI = await this.storePlayerPack(JI);
        return iI && this.announce(), iI
      }
      async packForGame(II, JI, iI) {
        let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== iI && void 0 !== iI ? iI : performance.now() + uI.e) - performance.now()));
        const mI = ++this.picks,
          EI = () => this.De || this.picks !== mI || !rI(),
          gI = () => {
            this.De || this.picks !== mI || rI() || this.usePlayerPack()
          },
          wI = (0, pI.k)(II) ? (0, pI.y)(II) : null;
        if (null === wI) return void this.usePlayerPack();
        let xI = null,
          eI = null;
        const PI = function(II) {
          let JI;
          const iI = new Promise(((iI, pI) => {
            JI = setTimeout((() => {
              pI(new Error(`no answer in ${II} ms`))
            }), II)
          }));
          return iI.catch((() => {})), {
            passed: iI,
            clear: () => {
              clearTimeout(JI)
            }
          }
        }(2e4);
        try {
          const II = await Promise.race([JI.packKey(wI), PI.passed]);
          if (null !== II && this.onGamePack && this.state.gameSource === II) return void gI();
          if (null !== II && II === this.skippedKey) return void(this.De || this.picks !== mI || this.usePlayerPack());
          xI = null === II ? null : await Promise.race([DI(wI, II, JI), PI.passed])
        } catch (HI) {
          const II = !this.De && this.picks === mI && this.holdsOtherGamePack(wI);
          this.host.warn(`the texture pack of ${wI} didn't load: ${II?"the player's own shows":"the pack in play stays"}`, HI), II && this.usePlayerPack(), gI(), eI = {
            error: HI
          }
        } finally {
          PI.clear()
        }
        if (null !== eI) return void(EI() || this.isUsingCustomGameTexturePack(wI) || !await this.retryAfterFailure(wI, eI.error) || EI() || await this.packForGame(II, JI, void 0, rI));
        if (EI()) return void gI();
        null !== xI && (0, MI.k)(xI.pack) && (this.host.warn(`the texture pack of ${wI} names files on other sites: the player's own shows`, null), xI = null);
        const LI = null !== xI && null !== this.playerPack && (0, kI.c)(xI.pack, this.playerPack),
          XI = null === xI || LI || await this.confirmed(xI.pack, wI) ? null : xI.key;
        EI() ? gI() : (null !== XI && (this.skippedKey = XI, xI = null), null === xI ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: xI.pack,
          gameSource: xI.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(II) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(II)
      }
      async confirmed(II, JI) {
        const iI = this.confirmGamePack;
        if (null === iI) return !0;
        try {
          return await iI(II, JI)
        } catch (pI) {
          return this.host.warn(`the texture pack prompt of ${JI} failed: the pack is skipped`, pI), !1
        }
      }
      async retryAfterFailure(II, JI) {
        var iI;
        const pI = null === (iI = this.confirmGamePack) || void 0 === iI ? void 0 : iI.failed;
        if (void 0 === pI) return !1;
        try {
          return await pI(II, JI)
        } catch (JI) {
          return this.host.warn(`the texture pack failure prompt of ${II} failed: the pack is skipped`, JI), !1
        }
      }
      async readPlayerPack() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== II && this.ownAnnouncements.delete(II)) return;
        await this.ready;
        const JI = this.ownChanges;
        let iI;
        try {
          iI = await this.host.store.getItem(EI.d, !0)
        } catch (rI) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", rI)
        }
        if (this.De || this.ownChanges !== JI) return;
        const pI = XI(iI);
        (0, kI.f)(pI, this.playerPack) || (this.ownChanges++, this.setOwn(pI), this.onGamePack || this.change({
          pack: pI,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.De = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: II,
          warn: JI
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, wI.g)(II, !0, (II => {
          JI("the custom game's texture pack wasn't removed from storage", II)
        })).then((II => {
          this.takeOneShot(II)
        }), (II => {
          JI("the custom game's texture pack didn't read: the player's own shows", II)
        })), II.getItem(EI.d, !0).then((II => {
          this.takeStoredOwn(II)
        }), (II => {
          JI("the stored texture pack didn't read: the default pack shows", II), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(II) {
        var JI;
        null === II || this.De || this.changes > 0 || this.picks > 0 || ((0, MI.k)(II.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: II.pack,
          gameSource: null !== (JI = II.source) && void 0 !== JI ? JI : ""
        }))
      }
      takeStoredOwn(II) {
        if (this.playerPicked || this.De) return;
        if (this.ownChanges++, this.setOwn(XI(II)), this.onGamePack) return;
        const JI = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = JI : this.change(JI, !1)
      }
      async update() {
        const II = this.playerPack,
          JI = null === II || void 0 === II ? void 0 : II.metaData.id;
        if (!II || !JI || !this.host.fetchLatest || JI === rI.b || JI === rI.o.CUSTOM) return;
        const iI = rI.p[JI];
        if (void 0 === iI || II.metaData.version >= iI) return;
        let pI;
        try {
          pI = XI(await this.host.fetchLatest(JI))
        } catch (mI) {
          return void this.host.warn(`texture pack ${JI} didn't update to version ${iI}`, mI)
        }
        null === pI || this.De || this.playerPack !== II || (this.ownChanges++, this.setOwn(pI), this.onGamePack || this.change({
          pack: pI,
          gameSource: null
        }, !1), await this.storePlayerPack(pI) && this.announce())
      }
      announce() {
        const II = (0, gI.b)();
        null !== II && this.ownAnnouncements.add(II)
      }
      setOwn(II) {
        this.playerPack = II;
        for (const iI of [...this.ownListeners]) try {
          iI()
        } catch (JI) {
          this.host.warn("a texture pack listener threw", JI)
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
          return null === II ? (await this.host.store.removeItem(EI.d), !0) : await this.host.store.setItem(EI.d, II)
        } catch (JI) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", JI), !1
        }
      }
      change(II, JI) {
        if (!this.De) {
          this.changes++, this.onGamePack = JI, this.state = II;
          for (const II of [...this.listeners.keys()]) this.deliver(II)
        }
      }
      deliver(II) {
        if (!this.De && this.listeners.has(II) && this.listeners.get(II) !== this.state) {
          this.listeners.set(II, this.state);
          try {
            II(this.state)
          } catch (JI) {
            this.host.warn("a texture pack listener threw", JI)
          }
        }
      }
    }
    async function DI(II, JI, iI) {
      const pI = (0, wI.e)(await iI.fetchPack(JI));
      if (null !== pI) return {
        pack: pI,
        key: JI
      };
      const rI = await iI.packKey(II);
      if (null === rI) return null;
      const mI = (0, wI.e)(await iI.fetchPack(rI));
      if (null === mI) throw new Error(`no texture pack at ${rI}`);
      return {
        pack: mI,
        key: rI
      }
    }

    function LI(II) {
      return null === II || II.metaData.id === rI.b
    }

    function XI(II) {
      const JI = (0, wI.e)(II);
      return LI(JI) ? null : JI
    }
    async function HI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI.d;
      if (null === II.pack) return null;
      const {
        packAssets: pI
      } = await iI.e(64).then((() => iI(67622)));
      return pI(II, JI)
    }

    function qI(II) {
      const JI = (0, EI.s)();
      return null === JI ? () => {} : (JI.onmessage = JI => {
        II.readPlayerPack((0, gI.e)(JI.data))
      }, () => {
        JI.close()
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);