export const id = 256;
export const ids = [256];
export const modules = {
  36625: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      e: () => Ys
    });
    var Ps = qs(5093);

    function as() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Ms = new BroadcastChannel(Ps.m);
        Ms.postMessage({
          stored: ss
        }), Ms.close()
      } catch {
        return null
      }
      return ss
    }

    function Ys(ss) {
      const Ms = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof Ms ? Ms : null
    }
  },
  36618: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      h: () => as,
      k: () => Ys
    });
    var Ps = qs(5093);
    async function as(ss, Ms, qs) {
      let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Ys = bs(await ss.getItem(Ps.f, Ms));
      if (null === Ys || as()) return null;
      const gs = await ss.getItem(Ps.i, Ms);
      return as() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(Ps.f), ss.removeItem(Ps.i)])
      }(ss).catch(qs), {
        pack: Ys,
        source: "string" === typeof gs ? gs : null
      })
    }

    function Ys(ss) {
      return (0, Ps.v)() ? Promise.resolve(null) : as(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), Ps.v)
    }

    function bs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const Ms = ss.metaData;
      return "object" !== typeof Ms || null === Ms || "string" !== typeof Ms.id ? null : ss
    }
  },
  57508: (ss, Ms, qs) => {
    function Ps(ss) {
      return null === ss.gameSource ? "player" : "customGame"
    }
    qs.d(Ms, {
      e: () => Ys,
      i: () => Os,
      k: () => Bs,
      n: () => Ps
    });
    const as = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Ys(ss) {
      return "" === ss || "string" === typeof ss && as.test(ss)
    }

    function bs(ss) {
      return "object" === typeof ss && null !== ss && ("earth" === ss.type || Object.entries(ss).every((ss => {
        let [Ms, qs] = ss;
        return "type" === Ms || Ys(qs)
      })))
    }
    const gs = /(?:src|image|image-set|cross-fade)\(/i,
      vs = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Fs = /url\(/gi,
      zs = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Xs = new Set([...zs.map((ss => new URL(ss).origin)), "https://fonts.gstatic.com"]),
      ds = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function os(ss) {
      var Ms, qs;
      if (ss.includes("\\") || gs.test(ss)) return !0;
      const Ps = [...ss.matchAll(vs)];
      return Ps.length !== (null !== (Ms = null === (qs = ss.match(Fs)) || void 0 === qs ? void 0 : qs.length) && void 0 !== Ms ? Ms : 0) || !Ps.every((ss => {
        var Ms, qs, Ps;
        let {
          groups: as
        } = ss;
        return function(ss) {
          try {
            return zs.every((Ms => {
              const qs = new URL(ss, Ms);
              return "data:" === qs.protocol || Xs.has(qs.origin) || ds.has(qs.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Ms = null !== (qs = null !== (Ps = null === as || void 0 === as ? void 0 : as.doubleQuoted) && void 0 !== Ps ? Ps : null === as || void 0 === as ? void 0 : as.singleQuoted) && void 0 !== qs ? qs : null === as || void 0 === as ? void 0 : as.unquoted) && void 0 !== Ms ? Ms : "")
      }))
    }

    function Bs(ss) {
      var Ms, qs, Ps, as, gs, vs, Fs;
      const zs = [...Object.values(null !== (Ms = ss.textureOverrides) && void 0 !== Ms ? Ms : {}), ...Object.values(null !== (qs = ss.modelOverrides) && void 0 !== qs ? qs : {})],
        Xs = [...Object.values(null !== (Ps = null === (as = ss.customCss) || void 0 === as ? void 0 : as.fontFaces) && void 0 !== Ps ? Ps : {}), ...Object.values(null !== (gs = null === (vs = ss.customCss) || void 0 === vs ? void 0 : vs.classStyles) && void 0 !== gs ? gs : {})].flatMap((ss => Object.values(null !== ss && void 0 !== ss ? ss : {})));
      return !zs.every(Ys) || !Object.values(null !== (Fs = ss.skyBoxes) && void 0 !== Fs ? Fs : {}).every(bs) || Xs.some((ss => "string" === typeof ss && os(ss)))
    }

    function Os(ss, Ms) {
      if (null === ss || "player" === Ms || !Bs(ss)) return ss;
      const qs = {
        ...ss
      };
      return ss.textureOverrides && (qs.textureOverrides = Ds(ss.textureOverrides, Ys, "texture")), ss.modelOverrides && (qs.modelOverrides = Ds(ss.modelOverrides, Ys, "model")), ss.skyBoxes && (qs.skyBoxes = Ds(ss.skyBoxes, bs, "sky")), ss.customCss && (qs.customCss = function(ss) {
        const Ms = ss => Ds(ss, (ss => "string" === typeof ss && !os(ss)), "CSS"),
          {
            fontFaces: qs,
            classStyles: Ps
          } = is(ss) ? ss : {},
          as = {};
        for (const [Ys, bs] of Object.entries(is(Ps) ? Ps : {})) as[Ys] = Ms(bs);
        return {
          fontFaces: (Array.isArray(qs) ? qs : []).map(Ms),
          classStyles: as
        }
      }(ss.customCss)), qs
    }

    function is(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function Ds(ss, Ms, qs) {
      const Ps = Object.entries(is(ss) ? ss : {}),
        as = Ps.filter((ss => {
          let [, qs] = ss;
          return !Ms(qs)
        }));
      if (as.length > 0) {
        const ss = as.map((ss => {
          let [Ms] = ss;
          return Ms
        }));
        console.warn(`Ignoring a custom game texture pack's ${qs} files that name another site: ${ss.join(", ")}`)
      }
      return Object.fromEntries(Ps.filter((ss => {
        let [, qs] = ss;
        return Ms(qs)
      })))
    }
  },
  57517: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Bs,
      d: () => Gs,
      g: () => ts
    });
    var Ps = qs(782),
      as = qs(2713),
      Ys = qs(5084),
      bs = qs(5093),
      gs = qs(36625),
      vs = qs(36618),
      Fs = qs(57508),
      zs = qs(44335),
      Xs = qs(44318),
      ds = qs(6770);
    const os = {
      pack: null,
      gameSource: null
    };
    class Bs {
      constructor(ss) {
        this.host = ss, this.ready = void 0, this.state = os, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.kB = !1, (0, bs.o)(), this.ready = this.readStored()
      }
      readyWithin(ss) {
        return Promise.race([this.ready, new Promise((Ms => {
          setTimeout(Ms, ss)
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
      onPlayerPackChange(ss) {
        return this.ownListeners.add(ss), () => {
          this.ownListeners.delete(ss)
        }
      }
      isUsingCustomGameTexturePack(ss) {
        return (0, Xs.h)(this.state, ss)
      }
      setGamePackConfirm(ss) {
        this.confirmGamePack = ss
      }
      subscribe(ss) {
        return this.listeners.set(ss, null), this.ready.then((() => {
          this.deliver(ss)
        })), () => {
          this.listeners.delete(ss)
        }
      }
      async setPlayerPack(ss) {
        const Ms = is(ss) ? null : ss;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Ms), this.change({
          pack: Ms,
          gameSource: null
        }, !1);
        const qs = await this.storePlayerPack(Ms);
        return qs && this.announce(), qs
      }
      async packForGame(ss, Ms, qs) {
        let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== qs && void 0 !== qs ? qs : performance.now() + zs.e) - performance.now()));
        const Ys = ++this.picks,
          bs = () => this.kB || this.picks !== Ys || !as(),
          gs = () => {
            this.kB || this.picks !== Ys || as() || this.usePlayerPack()
          },
          vs = (0, Ps.o)(ss) ? (0, Ps.u)(ss) : null;
        if (null === vs) return void this.usePlayerPack();
        let Xs = null,
          os = null;
        const Bs = function(ss) {
          let Ms;
          const qs = new Promise(((qs, Ps) => {
            Ms = setTimeout((() => {
              Ps(new Error(`no answer in ${ss} ms`))
            }), ss)
          }));
          return qs.catch((() => {})), {
            passed: qs,
            clear: () => {
              clearTimeout(Ms)
            }
          }
        }(2e4);
        try {
          const ss = await Promise.race([Ms.packKey(vs), Bs.passed]);
          if (null !== ss && this.onGamePack && this.state.gameSource === ss) return void gs();
          if (null !== ss && ss === this.skippedKey) return void(this.kB || this.picks !== Ys || this.usePlayerPack());
          Xs = null === ss ? null : await Promise.race([Os(vs, ss, Ms), Bs.passed])
        } catch (ts) {
          const ss = !this.kB && this.picks === Ys && this.holdsOtherGamePack(vs);
          this.host.warn(`the texture pack of ${vs} didn't load: ${ss?"the player's own shows":"the pack in play stays"}`, ts), ss && this.usePlayerPack(), gs(), os = {
            error: ts
          }
        } finally {
          Bs.clear()
        }
        if (null !== os) return void(bs() || this.isUsingCustomGameTexturePack(vs) || !await this.retryAfterFailure(vs, os.error) || bs() || await this.packForGame(ss, Ms, void 0, as));
        if (bs()) return void gs();
        null !== Xs && (0, Fs.k)(Xs.pack) && (this.host.warn(`the texture pack of ${vs} names files on other sites: the player's own shows`, null), Xs = null);
        const is = null !== Xs && null !== this.playerPack && (0, ds.e)(Xs.pack, this.playerPack),
          Ds = null === Xs || is || await this.confirmed(Xs.pack, vs) ? null : Xs.key;
        bs() ? gs() : (null !== Ds && (this.skippedKey = Ds, Xs = null), null === Xs ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Xs.pack,
          gameSource: Xs.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ss) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ss)
      }
      async confirmed(ss, Ms) {
        const qs = this.confirmGamePack;
        if (null === qs) return !0;
        try {
          return await qs(ss, Ms)
        } catch (Ps) {
          return this.host.warn(`the texture pack prompt of ${Ms} failed: the pack is skipped`, Ps), !1
        }
      }
      async retryAfterFailure(ss, Ms) {
        var qs;
        const Ps = null === (qs = this.confirmGamePack) || void 0 === qs ? void 0 : qs.failed;
        if (void 0 === Ps) return !1;
        try {
          return await Ps(ss, Ms)
        } catch (Ms) {
          return this.host.warn(`the texture pack failure prompt of ${ss} failed: the pack is skipped`, Ms), !1
        }
      }
      async readPlayerPack() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ss && this.ownAnnouncements.delete(ss)) return;
        await this.ready;
        const Ms = this.ownChanges;
        let qs;
        try {
          qs = await this.host.store.getItem(bs.b, !0)
        } catch (as) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", as)
        }
        if (this.kB || this.ownChanges !== Ms) return;
        const Ps = Ds(qs);
        (0, ds.g)(Ps, this.playerPack) || (this.ownChanges++, this.setOwn(Ps), this.onGamePack || this.change({
          pack: Ps,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.kB = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ss,
          warn: Ms
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, vs.h)(ss, !0, (ss => {
          Ms("the custom game's texture pack wasn't removed from storage", ss)
        })).then((ss => {
          this.takeOneShot(ss)
        }), (ss => {
          Ms("the custom game's texture pack didn't read: the player's own shows", ss)
        })), ss.getItem(bs.b, !0).then((ss => {
          this.takeStoredOwn(ss)
        }), (ss => {
          Ms("the stored texture pack didn't read: the default pack shows", ss), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ss) {
        var Ms;
        null === ss || this.kB || this.changes > 0 || this.picks > 0 || ((0, Fs.k)(ss.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ss.pack,
          gameSource: null !== (Ms = ss.source) && void 0 !== Ms ? Ms : ""
        }))
      }
      takeStoredOwn(ss) {
        if (this.playerPicked || this.kB) return;
        if (this.ownChanges++, this.setOwn(Ds(ss)), this.onGamePack) return;
        const Ms = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Ms : this.change(Ms, !1)
      }
      async update() {
        const ss = this.playerPack,
          Ms = null === ss || void 0 === ss ? void 0 : ss.metaData.id;
        if (!ss || !Ms || !this.host.fetchLatest || Ms === as.b || Ms === as.l.CUSTOM) return;
        const qs = as.n[Ms];
        if (void 0 === qs || ss.metaData.version >= qs) return;
        let Ps;
        try {
          Ps = Ds(await this.host.fetchLatest(Ms))
        } catch (Ys) {
          return void this.host.warn(`texture pack ${Ms} didn't update to version ${qs}`, Ys)
        }
        null === Ps || this.kB || this.playerPack !== ss || (this.ownChanges++, this.setOwn(Ps), this.onGamePack || this.change({
          pack: Ps,
          gameSource: null
        }, !1), await this.storePlayerPack(Ps) && this.announce())
      }
      announce() {
        const ss = (0, gs.b)();
        null !== ss && this.ownAnnouncements.add(ss)
      }
      setOwn(ss) {
        this.playerPack = ss;
        for (const qs of [...this.ownListeners]) try {
          qs()
        } catch (Ms) {
          this.host.warn("a texture pack listener threw", Ms)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(ss) {
        try {
          return null === ss ? (await this.host.store.removeItem(bs.b), !0) : await this.host.store.setItem(bs.b, ss)
        } catch (Ms) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Ms), !1
        }
      }
      change(ss, Ms) {
        if (!this.kB) {
          this.changes++, this.onGamePack = Ms, this.state = ss;
          for (const ss of [...this.listeners.keys()]) this.deliver(ss)
        }
      }
      deliver(ss) {
        if (!this.kB && this.listeners.has(ss) && this.listeners.get(ss) !== this.state) {
          this.listeners.set(ss, this.state);
          try {
            ss(this.state)
          } catch (Ms) {
            this.host.warn("a texture pack listener threw", Ms)
          }
        }
      }
    }
    async function Os(ss, Ms, qs) {
      const Ps = (0, vs.d)(await qs.fetchPack(Ms));
      if (null !== Ps) return {
        pack: Ps,
        key: Ms
      };
      const as = await qs.packKey(ss);
      if (null === as) return null;
      const Ys = (0, vs.d)(await qs.fetchPack(as));
      if (null === Ys) throw new Error(`no texture pack at ${as}`);
      return {
        pack: Ys,
        key: as
      }
    }

    function is(ss) {
      return null === ss || ss.metaData.id === as.b
    }

    function Ds(ss) {
      const Ms = (0, vs.d)(ss);
      return is(Ms) ? null : Ms
    }
    async function ts(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.d;
      if (null === ss.pack) return null;
      const {
        packAssets: Ps
      } = await Promise.all([qs.e(258), qs.e(58)]).then((() => qs(67495)));
      return Ps(ss, Ms)
    }

    function Gs(ss) {
      const Ms = (0, bs.x)();
      return null === Ms ? () => {} : (Ms.onmessage = Ms => {
        ss.readPlayerPack((0, gs.e)(Ms.data))
      }, () => {
        Ms.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);