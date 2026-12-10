export const id = 265;
export const ids = [265];
export const modules = {
  37597: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      f: () => Lf
    });
    var bf = If(5542);

    function ef() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ff = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const tf = new BroadcastChannel(bf.i);
        tf.postMessage({
          stored: ff
        }), tf.close()
      } catch {
        return null
      }
      return ff
    }

    function Lf(ff) {
      const tf = "object" === typeof ff && null !== ff ? ff.stored : null;
      return "string" === typeof tf ? tf : null
    }
  },
  37593: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      f: () => ef,
      j: () => Lf
    });
    var bf = If(5542);
    async function ef(ff, tf, If) {
      let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Lf = nf(await ff.getItem(bf.f, tf));
      if (null === Lf || ef()) return null;
      const Ef = await ff.getItem(bf.g, tf);
      return ef() ? null : (await async function(ff) {
        await Promise.all([ff.removeItem(bf.f), ff.removeItem(bf.g)])
      }(ff).catch(If), {
        pack: Lf,
        source: "string" === typeof Ef ? Ef : null
      })
    }

    function Lf(ff) {
      return (0, bf.p)() ? Promise.resolve(null) : ef(ff, !1, (ff => {
        console.error("Error removing temporary texture pack: ", ff)
      }), bf.p)
    }

    function nf(ff) {
      if ("object" !== typeof ff || null === ff) return null;
      const tf = ff.metaData;
      return "object" !== typeof tf || null === tf || "string" !== typeof tf.id ? null : ff
    }
  },
  54256: (ff, tf, If) => {
    function bf(ff) {
      return null === ff.gameSource ? "player" : "customGame"
    }
    If.d(tf, {
      c: () => Lf,
      e: () => of,
      h: () => Xf,
      k: () => bf
    });
    const ef = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Lf(ff) {
      return "" === ff || "string" === typeof ff && ef.test(ff)
    }

    function nf(ff) {
      return "object" === typeof ff && null !== ff && ("earth" === ff.type || Object.entries(ff).every((ff => {
        let [tf, If] = ff;
        return "type" === tf || Lf(If)
      })))
    }
    const Ef = /(?:src|image|image-set|cross-fade)\(/i,
      af = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      df = /url\(/gi,
      sf = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Df = new Set([...sf.map((ff => new URL(ff).origin)), "https://fonts.gstatic.com"]),
      zf = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function uf(ff) {
      var tf, If;
      if (ff.includes("\\") || Ef.test(ff)) return !0;
      const bf = [...ff.matchAll(af)];
      return bf.length !== (null !== (tf = null === (If = ff.match(df)) || void 0 === If ? void 0 : If.length) && void 0 !== tf ? tf : 0) || !bf.every((ff => {
        var tf, If, bf;
        let {
          groups: ef
        } = ff;
        return function(ff) {
          try {
            return sf.every((tf => {
              const If = new URL(ff, tf);
              return "data:" === If.protocol || Df.has(If.origin) || zf.has(If.href)
            }))
          } catch {
            return !1
          }
        }(null !== (tf = null !== (If = null !== (bf = null === ef || void 0 === ef ? void 0 : ef.doubleQuoted) && void 0 !== bf ? bf : null === ef || void 0 === ef ? void 0 : ef.singleQuoted) && void 0 !== If ? If : null === ef || void 0 === ef ? void 0 : ef.unquoted) && void 0 !== tf ? tf : "")
      }))
    }

    function Xf(ff) {
      var tf, If, bf, ef, Ef, af, df;
      const sf = [...Object.values(null !== (tf = ff.textureOverrides) && void 0 !== tf ? tf : {}), ...Object.values(null !== (If = ff.modelOverrides) && void 0 !== If ? If : {})],
        Df = [...Object.values(null !== (bf = null === (ef = ff.customCss) || void 0 === ef ? void 0 : ef.fontFaces) && void 0 !== bf ? bf : {}), ...Object.values(null !== (Ef = null === (af = ff.customCss) || void 0 === af ? void 0 : af.classStyles) && void 0 !== Ef ? Ef : {})].flatMap((ff => Object.values(null !== ff && void 0 !== ff ? ff : {})));
      return !sf.every(Lf) || !Object.values(null !== (df = ff.skyBoxes) && void 0 !== df ? df : {}).every(nf) || Df.some((ff => "string" === typeof ff && uf(ff)))
    }

    function of(ff, tf) {
      if (null === ff || "player" === tf || !Xf(ff)) return ff;
      const If = {
        ...ff
      };
      return ff.textureOverrides && (If.textureOverrides = wf(ff.textureOverrides, Lf, "texture")), ff.modelOverrides && (If.modelOverrides = wf(ff.modelOverrides, Lf, "model")), ff.skyBoxes && (If.skyBoxes = wf(ff.skyBoxes, nf, "sky")), ff.customCss && (If.customCss = function(ff) {
        const tf = ff => wf(ff, (ff => "string" === typeof ff && !uf(ff)), "CSS"),
          {
            fontFaces: If,
            classStyles: bf
          } = Cf(ff) ? ff : {},
          ef = {};
        for (const [Lf, nf] of Object.entries(Cf(bf) ? bf : {})) ef[Lf] = tf(nf);
        return {
          fontFaces: (Array.isArray(If) ? If : []).map(tf),
          classStyles: ef
        }
      }(ff.customCss)), If
    }

    function Cf(ff) {
      return "object" === typeof ff && null !== ff && !Array.isArray(ff)
    }

    function wf(ff, tf, If) {
      const bf = Object.entries(Cf(ff) ? ff : {}),
        ef = bf.filter((ff => {
          let [, If] = ff;
          return !tf(If)
        }));
      if (ef.length > 0) {
        const ff = ef.map((ff => {
          let [tf] = ff;
          return tf
        }));
        console.warn(`Ignoring a custom game texture pack's ${If} files that name another site: ${ff.join(", ")}`)
      }
      return Object.fromEntries(bf.filter((ff => {
        let [, If] = ff;
        return tf(If)
      })))
    }
  },
  54264: (ff, tf, If) => {
    If.d(tf, {
      e: () => Xf,
      g: () => Jf,
      i: () => Uf
    });
    var bf = If(743),
      ef = If(2759),
      Lf = If(5534),
      nf = If(5542),
      Ef = If(37597),
      af = If(37593),
      df = If(54256),
      sf = If(42179),
      Df = If(42171),
      zf = If(7192);
    const uf = {
      pack: null,
      gameSource: null
    };
    class Xf {
      constructor(ff) {
        this.host = ff, this.ready = void 0, this.state = uf, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Cz = !1, (0, nf.m)(), this.ready = this.readStored()
      }
      readyWithin(ff) {
        return Promise.race([this.ready, new Promise((tf => {
          setTimeout(tf, ff)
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
      onPlayerPackChange(ff) {
        return this.ownListeners.add(ff), () => {
          this.ownListeners.delete(ff)
        }
      }
      isUsingCustomGameTexturePack(ff) {
        return (0, Df.h)(this.state, ff)
      }
      setGamePackConfirm(ff) {
        this.confirmGamePack = ff
      }
      subscribe(ff) {
        return this.listeners.set(ff, null), this.ready.then((() => {
          this.deliver(ff)
        })), () => {
          this.listeners.delete(ff)
        }
      }
      async setPlayerPack(ff) {
        const tf = Cf(ff) ? null : ff;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(tf), this.change({
          pack: tf,
          gameSource: null
        }, !1);
        const If = await this.storePlayerPack(tf);
        return If && this.announce(), If
      }
      async packForGame(ff, tf, If) {
        let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== If && void 0 !== If ? If : performance.now() + sf.c) - performance.now()));
        const Lf = ++this.picks,
          nf = () => this.Cz || this.picks !== Lf || !ef(),
          Ef = () => {
            this.Cz || this.picks !== Lf || ef() || this.usePlayerPack()
          },
          af = (0, bf.l)(ff) ? (0, bf.s)(ff) : null;
        if (null === af) return void this.usePlayerPack();
        let Df = null,
          uf = null;
        const Xf = function(ff) {
          let tf;
          const If = new Promise(((If, bf) => {
            tf = setTimeout((() => {
              bf(new Error(`no answer in ${ff} ms`))
            }), ff)
          }));
          return If.catch((() => {})), {
            passed: If,
            clear: () => {
              clearTimeout(tf)
            }
          }
        }(2e4);
        try {
          const ff = await Promise.race([tf.packKey(af), Xf.passed]);
          if (null !== ff && this.onGamePack && this.state.gameSource === ff) return void Ef();
          if (null !== ff && ff === this.skippedKey) return void(this.Cz || this.picks !== Lf || this.usePlayerPack());
          Df = null === ff ? null : await Promise.race([of(af, ff, tf), Xf.passed])
        } catch (Uf) {
          const ff = !this.Cz && this.picks === Lf && this.holdsOtherGamePack(af);
          this.host.warn(`the texture pack of ${af} didn't load: ${ff?"the player's own shows":"the pack in play stays"}`, Uf), ff && this.usePlayerPack(), Ef(), uf = {
            error: Uf
          }
        } finally {
          Xf.clear()
        }
        if (null !== uf) return void(nf() || this.isUsingCustomGameTexturePack(af) || !await this.retryAfterFailure(af, uf.error) || nf() || await this.packForGame(ff, tf, void 0, ef));
        if (nf()) return void Ef();
        null !== Df && (0, df.h)(Df.pack) && (this.host.warn(`the texture pack of ${af} names files on other sites: the player's own shows`, null), Df = null);
        const Cf = null !== Df && null !== this.playerPack && (0, zf.e)(Df.pack, this.playerPack),
          wf = null === Df || Cf || await this.confirmed(Df.pack, af) ? null : Df.key;
        nf() ? Ef() : (null !== wf && (this.skippedKey = wf, Df = null), null === Df ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Df.pack,
          gameSource: Df.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ff) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ff)
      }
      async confirmed(ff, tf) {
        const If = this.confirmGamePack;
        if (null === If) return !0;
        try {
          return await If(ff, tf)
        } catch (bf) {
          return this.host.warn(`the texture pack prompt of ${tf} failed: the pack is skipped`, bf), !1
        }
      }
      async retryAfterFailure(ff, tf) {
        var If;
        const bf = null === (If = this.confirmGamePack) || void 0 === If ? void 0 : If.failed;
        if (void 0 === bf) return !1;
        try {
          return await bf(ff, tf)
        } catch (tf) {
          return this.host.warn(`the texture pack failure prompt of ${ff} failed: the pack is skipped`, tf), !1
        }
      }
      async readPlayerPack() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ff && this.ownAnnouncements.delete(ff)) return;
        await this.ready;
        const tf = this.ownChanges;
        let If;
        try {
          If = await this.host.store.getItem(nf.e, !0)
        } catch (ef) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", ef)
        }
        if (this.Cz || this.ownChanges !== tf) return;
        const bf = wf(If);
        (0, zf.i)(bf, this.playerPack) || (this.ownChanges++, this.setOwn(bf), this.onGamePack || this.change({
          pack: bf,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Cz = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ff,
          warn: tf
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, af.f)(ff, !0, (ff => {
          tf("the custom game's texture pack wasn't removed from storage", ff)
        })).then((ff => {
          this.takeOneShot(ff)
        }), (ff => {
          tf("the custom game's texture pack didn't read: the player's own shows", ff)
        })), ff.getItem(nf.e, !0).then((ff => {
          this.takeStoredOwn(ff)
        }), (ff => {
          tf("the stored texture pack didn't read: the default pack shows", ff), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ff) {
        var tf;
        null === ff || this.Cz || this.changes > 0 || this.picks > 0 || ((0, df.h)(ff.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ff.pack,
          gameSource: null !== (tf = ff.source) && void 0 !== tf ? tf : ""
        }))
      }
      takeStoredOwn(ff) {
        if (this.playerPicked || this.Cz) return;
        if (this.ownChanges++, this.setOwn(wf(ff)), this.onGamePack) return;
        const tf = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = tf : this.change(tf, !1)
      }
      async update() {
        const ff = this.playerPack,
          tf = null === ff || void 0 === ff ? void 0 : ff.metaData.id;
        if (!ff || !tf || !this.host.fetchLatest || tf === ef.b || tf === ef.m.CUSTOM) return;
        const If = ef.n[tf];
        if (void 0 === If || ff.metaData.version >= If) return;
        let bf;
        try {
          bf = wf(await this.host.fetchLatest(tf))
        } catch (Lf) {
          return void this.host.warn(`texture pack ${tf} didn't update to version ${If}`, Lf)
        }
        null === bf || this.Cz || this.playerPack !== ff || (this.ownChanges++, this.setOwn(bf), this.onGamePack || this.change({
          pack: bf,
          gameSource: null
        }, !1), await this.storePlayerPack(bf) && this.announce())
      }
      announce() {
        const ff = (0, Ef.d)();
        null !== ff && this.ownAnnouncements.add(ff)
      }
      setOwn(ff) {
        this.playerPack = ff;
        for (const If of [...this.ownListeners]) try {
          If()
        } catch (tf) {
          this.host.warn("a texture pack listener threw", tf)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(ff) {
        try {
          return null === ff ? (await this.host.store.removeItem(nf.e), !0) : await this.host.store.setItem(nf.e, ff)
        } catch (tf) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", tf), !1
        }
      }
      change(ff, tf) {
        if (!this.Cz) {
          this.changes++, this.onGamePack = tf, this.state = ff;
          for (const ff of [...this.listeners.keys()]) this.deliver(ff)
        }
      }
      deliver(ff) {
        if (!this.Cz && this.listeners.has(ff) && this.listeners.get(ff) !== this.state) {
          this.listeners.set(ff, this.state);
          try {
            ff(this.state)
          } catch (tf) {
            this.host.warn("a texture pack listener threw", tf)
          }
        }
      }
    }
    async function of(ff, tf, If) {
      const bf = (0, af.d)(await If.fetchPack(tf));
      if (null !== bf) return {
        pack: bf,
        key: tf
      };
      const ef = await If.packKey(ff);
      if (null === ef) return null;
      const Lf = (0, af.d)(await If.fetchPack(ef));
      if (null === Lf) throw new Error(`no texture pack at ${ef}`);
      return {
        pack: Lf,
        key: ef
      }
    }

    function Cf(ff) {
      return null === ff || ff.metaData.id === ef.b
    }

    function wf(ff) {
      const tf = (0, af.d)(ff);
      return Cf(tf) ? null : tf
    }
    async function Uf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf.b;
      if (null === ff.pack) return null;
      const {
        packAssets: bf
      } = await Promise.all([If.e(267), If.e(59)]).then((() => If(64963)));
      return bf(ff, tf)
    }

    function Jf(ff) {
      const tf = (0, nf.s)();
      return null === tf ? () => {} : (tf.onmessage = tf => {
        ff.readPlayerPack((0, Ef.f)(tf.data))
      }, () => {
        tf.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);