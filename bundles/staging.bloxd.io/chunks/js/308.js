export const id = 308;
export const ids = [308];
export const modules = {
  39361: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      g: () => Qk
    });
    var rk = jk(6282);

    function Yk() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Rk = new BroadcastChannel(rk.l);
        Rk.postMessage({
          stored: kk
        }), Rk.close()
      } catch {
        return null
      }
      return kk
    }

    function Qk(kk) {
      const Rk = "object" === typeof kk && null !== kk ? kk.stored : null;
      return "string" === typeof Rk ? Rk : null
    }
  },
  39354: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      d: () => Yk,
      g: () => Qk
    });
    var rk = jk(6282);
    async function Yk(kk, Rk, jk) {
      let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Qk = wk(await kk.getItem(rk.f, Rk));
      if (null === Qk || Yk()) return null;
      const Tk = await kk.getItem(rk.h, Rk);
      return Yk() ? null : (await async function(kk) {
        await Promise.all([kk.removeItem(rk.f), kk.removeItem(rk.h)])
      }(kk).catch(jk), {
        pack: Qk,
        source: "string" === typeof Tk ? Tk : null
      })
    }

    function Qk(kk) {
      return (0, rk.t)() ? Promise.resolve(null) : Yk(kk, !1, (kk => {
        console.error("Error removing temporary texture pack: ", kk)
      }), rk.t)
    }

    function wk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const Rk = kk.metaData;
      return "object" !== typeof Rk || null === Rk || "string" !== typeof Rk.id ? null : kk
    }
  },
  56339: (kk, Rk, jk) => {
    function rk(kk) {
      return null === kk.gameSource ? "player" : "customGame"
    }
    jk.d(Rk, {
      c: () => Qk,
      g: () => Lk,
      j: () => Gk,
      n: () => rk
    });
    const Yk = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Qk(kk) {
      return "" === kk || "string" === typeof kk && Yk.test(kk)
    }

    function wk(kk) {
      return "object" === typeof kk && null !== kk && ("earth" === kk.type || Object.entries(kk).every((kk => {
        let [Rk, jk] = kk;
        return "type" === Rk || Qk(jk)
      })))
    }
    const Tk = /(?:src|image|image-set|cross-fade)\(/i,
      ck = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      yk = /url\(/gi,
      Uk = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Ak = new Set([...Uk.map((kk => new URL(kk).origin)), "https://fonts.gstatic.com"]),
      Ck = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Ek(kk) {
      var Rk, jk;
      if (kk.includes("\\") || Tk.test(kk)) return !0;
      const rk = [...kk.matchAll(ck)];
      return rk.length !== (null !== (Rk = null === (jk = kk.match(yk)) || void 0 === jk ? void 0 : jk.length) && void 0 !== Rk ? Rk : 0) || !rk.every((kk => {
        var Rk, jk, rk;
        let {
          groups: Yk
        } = kk;
        return function(kk) {
          try {
            return Uk.every((Rk => {
              const jk = new URL(kk, Rk);
              return "data:" === jk.protocol || Ak.has(jk.origin) || Ck.has(jk.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Rk = null !== (jk = null !== (rk = null === Yk || void 0 === Yk ? void 0 : Yk.doubleQuoted) && void 0 !== rk ? rk : null === Yk || void 0 === Yk ? void 0 : Yk.singleQuoted) && void 0 !== jk ? jk : null === Yk || void 0 === Yk ? void 0 : Yk.unquoted) && void 0 !== Rk ? Rk : "")
      }))
    }

    function Gk(kk) {
      var Rk, jk, rk, Yk, Tk, ck, yk;
      const Uk = [...Object.values(null !== (Rk = kk.textureOverrides) && void 0 !== Rk ? Rk : {}), ...Object.values(null !== (jk = kk.modelOverrides) && void 0 !== jk ? jk : {})],
        Ak = [...Object.values(null !== (rk = null === (Yk = kk.customCss) || void 0 === Yk ? void 0 : Yk.fontFaces) && void 0 !== rk ? rk : {}), ...Object.values(null !== (Tk = null === (ck = kk.customCss) || void 0 === ck ? void 0 : ck.classStyles) && void 0 !== Tk ? Tk : {})].flatMap((kk => Object.values(null !== kk && void 0 !== kk ? kk : {})));
      return !Uk.every(Qk) || !Object.values(null !== (yk = kk.skyBoxes) && void 0 !== yk ? yk : {}).every(wk) || Ak.some((kk => "string" === typeof kk && Ek(kk)))
    }

    function Lk(kk, Rk) {
      if (null === kk || "player" === Rk || !Gk(kk)) return kk;
      const jk = {
        ...kk
      };
      return kk.textureOverrides && (jk.textureOverrides = bk(kk.textureOverrides, Qk, "texture")), kk.modelOverrides && (jk.modelOverrides = bk(kk.modelOverrides, Qk, "model")), kk.skyBoxes && (jk.skyBoxes = bk(kk.skyBoxes, wk, "sky")), kk.customCss && (jk.customCss = function(kk) {
        const Rk = kk => bk(kk, (kk => "string" === typeof kk && !Ek(kk)), "CSS"),
          {
            fontFaces: jk,
            classStyles: rk
          } = Dk(kk) ? kk : {},
          Yk = {};
        for (const [Qk, wk] of Object.entries(Dk(rk) ? rk : {})) Yk[Qk] = Rk(wk);
        return {
          fontFaces: (Array.isArray(jk) ? jk : []).map(Rk),
          classStyles: Yk
        }
      }(kk.customCss)), jk
    }

    function Dk(kk) {
      return "object" === typeof kk && null !== kk && !Array.isArray(kk)
    }

    function bk(kk, Rk, jk) {
      const rk = Object.entries(Dk(kk) ? kk : {}),
        Yk = rk.filter((kk => {
          let [, jk] = kk;
          return !Rk(jk)
        }));
      if (Yk.length > 0) {
        const kk = Yk.map((kk => {
          let [Rk] = kk;
          return Rk
        }));
        console.warn(`Ignoring a custom game texture pack's ${jk} files that name another site: ${kk.join(", ")}`)
      }
      return Object.fromEntries(rk.filter((kk => {
        let [, jk] = kk;
        return Rk(jk)
      })))
    }
  },
  56343: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Gk,
      e: () => Ik,
      g: () => Bk
    });
    var rk = jk(782),
      Yk = jk(3046),
      Qk = jk(6277),
      wk = jk(6282),
      Tk = jk(39361),
      ck = jk(39354),
      yk = jk(56339),
      Uk = jk(44193),
      Ak = jk(44173),
      Ck = jk(8059);
    const Ek = {
      pack: null,
      gameSource: null
    };
    class Gk {
      constructor(kk) {
        this.host = kk, this.ready = void 0, this.state = Ek, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.dE = !1, (0, wk.o)(), this.ready = this.readStored()
      }
      readyWithin(kk) {
        return Promise.race([this.ready, new Promise((Rk => {
          setTimeout(Rk, kk)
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
      onPlayerPackChange(kk) {
        return this.ownListeners.add(kk), () => {
          this.ownListeners.delete(kk)
        }
      }
      isUsingCustomGameTexturePack(kk) {
        return (0, Ak.e)(this.state, kk)
      }
      setGamePackConfirm(kk) {
        this.confirmGamePack = kk
      }
      subscribe(kk) {
        return this.listeners.set(kk, null), this.ready.then((() => {
          this.deliver(kk)
        })), () => {
          this.listeners.delete(kk)
        }
      }
      async setPlayerPack(kk) {
        const Rk = Dk(kk) ? null : kk;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Rk), this.change({
          pack: Rk,
          gameSource: null
        }, !1);
        const jk = await this.storePlayerPack(Rk);
        return jk && this.announce(), jk
      }
      async packForGame(kk, Rk, jk) {
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== jk && void 0 !== jk ? jk : performance.now() + Uk.c) - performance.now()));
        const Qk = ++this.picks,
          wk = () => this.dE || this.picks !== Qk || !Yk(),
          Tk = () => {
            this.dE || this.picks !== Qk || Yk() || this.usePlayerPack()
          },
          ck = (0, rk.j)(kk) ? (0, rk.t)(kk) : null;
        if (null === ck) return void this.usePlayerPack();
        let Ak = null,
          Ek = null;
        const Gk = function(kk) {
          let Rk;
          const jk = new Promise(((jk, rk) => {
            Rk = setTimeout((() => {
              rk(new Error(`no answer in ${kk} ms`))
            }), kk)
          }));
          return jk.catch((() => {})), {
            passed: jk,
            clear: () => {
              clearTimeout(Rk)
            }
          }
        }(2e4);
        try {
          const kk = await Promise.race([Rk.packKey(ck), Gk.passed]);
          if (null !== kk && this.onGamePack && this.state.gameSource === kk) return void Tk();
          if (null !== kk && kk === this.skippedKey) return void(this.dE || this.picks !== Qk || this.usePlayerPack());
          Ak = null === kk ? null : await Promise.race([Lk(ck, kk, Rk), Gk.passed])
        } catch (Bk) {
          const kk = !this.dE && this.picks === Qk && this.holdsOtherGamePack(ck);
          this.host.warn(`the texture pack of ${ck} didn't load: ${kk?"the player's own shows":"the pack in play stays"}`, Bk), kk && this.usePlayerPack(), Tk(), Ek = {
            error: Bk
          }
        } finally {
          Gk.clear()
        }
        if (null !== Ek) return void(wk() || this.isUsingCustomGameTexturePack(ck) || !await this.retryAfterFailure(ck, Ek.error) || wk() || await this.packForGame(kk, Rk, void 0, Yk));
        if (wk()) return void Tk();
        null !== Ak && (0, yk.j)(Ak.pack) && (this.host.warn(`the texture pack of ${ck} names files on other sites: the player's own shows`, null), Ak = null);
        const Dk = null !== Ak && null !== this.playerPack && (0, Ck.b)(Ak.pack, this.playerPack),
          bk = null === Ak || Dk || await this.confirmed(Ak.pack, ck) ? null : Ak.key;
        wk() ? Tk() : (null !== bk && (this.skippedKey = bk, Ak = null), null === Ak ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Ak.pack,
          gameSource: Ak.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(kk) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(kk)
      }
      async confirmed(kk, Rk) {
        const jk = this.confirmGamePack;
        if (null === jk) return !0;
        try {
          return await jk(kk, Rk)
        } catch (rk) {
          return this.host.warn(`the texture pack prompt of ${Rk} failed: the pack is skipped`, rk), !1
        }
      }
      async retryAfterFailure(kk, Rk) {
        var jk;
        const rk = null === (jk = this.confirmGamePack) || void 0 === jk ? void 0 : jk.failed;
        if (void 0 === rk) return !1;
        try {
          return await rk(kk, Rk)
        } catch (Rk) {
          return this.host.warn(`the texture pack failure prompt of ${kk} failed: the pack is skipped`, Rk), !1
        }
      }
      async readPlayerPack() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== kk && this.ownAnnouncements.delete(kk)) return;
        await this.ready;
        const Rk = this.ownChanges;
        let jk;
        try {
          jk = await this.host.store.getItem(wk.b, !0)
        } catch (Yk) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Yk)
        }
        if (this.dE || this.ownChanges !== Rk) return;
        const rk = bk(jk);
        (0, Ck.c)(rk, this.playerPack) || (this.ownChanges++, this.setOwn(rk), this.onGamePack || this.change({
          pack: rk,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.dE = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: kk,
          warn: Rk
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, ck.d)(kk, !0, (kk => {
          Rk("the custom game's texture pack wasn't removed from storage", kk)
        })).then((kk => {
          this.takeOneShot(kk)
        }), (kk => {
          Rk("the custom game's texture pack didn't read: the player's own shows", kk)
        })), kk.getItem(wk.b, !0).then((kk => {
          this.takeStoredOwn(kk)
        }), (kk => {
          Rk("the stored texture pack didn't read: the default pack shows", kk), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(kk) {
        var Rk;
        null === kk || this.dE || this.changes > 0 || this.picks > 0 || ((0, yk.j)(kk.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: kk.pack,
          gameSource: null !== (Rk = kk.source) && void 0 !== Rk ? Rk : ""
        }))
      }
      takeStoredOwn(kk) {
        if (this.playerPicked || this.dE) return;
        if (this.ownChanges++, this.setOwn(bk(kk)), this.onGamePack) return;
        const Rk = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Rk : this.change(Rk, !1)
      }
      async update() {
        const kk = this.playerPack,
          Rk = null === kk || void 0 === kk ? void 0 : kk.metaData.id;
        if (!kk || !Rk || !this.host.fetchLatest || Rk === Yk.e || Rk === Yk.r.CUSTOM) return;
        const jk = Yk.u[Rk];
        if (void 0 === jk || kk.metaData.version >= jk) return;
        let rk;
        try {
          rk = bk(await this.host.fetchLatest(Rk))
        } catch (Qk) {
          return void this.host.warn(`texture pack ${Rk} didn't update to version ${jk}`, Qk)
        }
        null === rk || this.dE || this.playerPack !== kk || (this.ownChanges++, this.setOwn(rk), this.onGamePack || this.change({
          pack: rk,
          gameSource: null
        }, !1), await this.storePlayerPack(rk) && this.announce())
      }
      announce() {
        const kk = (0, Tk.d)();
        null !== kk && this.ownAnnouncements.add(kk)
      }
      setOwn(kk) {
        this.playerPack = kk;
        for (const jk of [...this.ownListeners]) try {
          jk()
        } catch (Rk) {
          this.host.warn("a texture pack listener threw", Rk)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(kk) {
        try {
          return null === kk ? (await this.host.store.removeItem(wk.b), !0) : await this.host.store.setItem(wk.b, kk)
        } catch (Rk) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Rk), !1
        }
      }
      change(kk, Rk) {
        if (!this.dE) {
          this.changes++, this.onGamePack = Rk, this.state = kk;
          for (const kk of [...this.listeners.keys()]) this.deliver(kk)
        }
      }
      deliver(kk) {
        if (!this.dE && this.listeners.has(kk) && this.listeners.get(kk) !== this.state) {
          this.listeners.set(kk, this.state);
          try {
            kk(this.state)
          } catch (Rk) {
            this.host.warn("a texture pack listener threw", Rk)
          }
        }
      }
    }
    async function Lk(kk, Rk, jk) {
      const rk = (0, ck.b)(await jk.fetchPack(Rk));
      if (null !== rk) return {
        pack: rk,
        key: Rk
      };
      const Yk = await jk.packKey(kk);
      if (null === Yk) return null;
      const Qk = (0, ck.b)(await jk.fetchPack(Yk));
      if (null === Qk) throw new Error(`no texture pack at ${Yk}`);
      return {
        pack: Qk,
        key: Yk
      }
    }

    function Dk(kk) {
      return null === kk || kk.metaData.id === Yk.e
    }

    function bk(kk) {
      const Rk = (0, ck.b)(kk);
      return Dk(Rk) ? null : Rk
    }
    async function Bk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.e;
      if (null === kk.pack) return null;
      const {
        packAssets: rk
      } = await jk.e(64).then((() => jk(67019)));
      return rk(kk, Rk)
    }

    function Ik(kk) {
      const Rk = (0, wk.x)();
      return null === Rk ? () => {} : (Rk.onmessage = Rk => {
        kk.readPlayerPack((0, Tk.g)(Rk.data))
      }, () => {
        Rk.close()
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);