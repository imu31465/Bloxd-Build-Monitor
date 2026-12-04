export const id = 256;
export const ids = [256];
export const modules = {
  36894: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      g: () => Gs
    });
    var fs = xs(5134);

    function Bs() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ds = new BroadcastChannel(fs.m);
        ds.postMessage({
          stored: ss
        }), ds.close()
      } catch {
        return null
      }
      return ss
    }

    function Gs(ss) {
      const ds = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof ds ? ds : null
    }
  },
  36885: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      d: () => Bs,
      g: () => Gs
    });
    var fs = xs(5134);
    async function Bs(ss, ds, xs) {
      let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Gs = Ys(await ss.getItem(fs.g, ds));
      if (null === Gs || Bs()) return null;
      const Xs = await ss.getItem(fs.i, ds);
      return Bs() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(fs.g), ss.removeItem(fs.i)])
      }(ss).catch(xs), {
        pack: Gs,
        source: "string" === typeof Xs ? Xs : null
      })
    }

    function Gs(ss) {
      return (0, fs.v)() ? Promise.resolve(null) : Bs(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), fs.v)
    }

    function Ys(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const ds = ss.metaData;
      return "object" !== typeof ds || null === ds || "string" !== typeof ds.id ? null : ss
    }
  },
  57516: (ss, ds, xs) => {
    function fs(ss) {
      return null === ss.gameSource ? "player" : "customGame"
    }
    xs.d(ds, {
      b: () => Gs,
      c: () => Vs,
      e: () => Ls,
      g: () => fs
    });
    const Bs = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Gs(ss) {
      return "" === ss || "string" === typeof ss && Bs.test(ss)
    }

    function Ys(ss) {
      return "object" === typeof ss && null !== ss && ("earth" === ss.type || Object.entries(ss).every((ss => {
        let [ds, xs] = ss;
        return "type" === ds || Gs(xs)
      })))
    }
    const Xs = /(?:src|image|image-set|cross-fade)\(/i,
      rs = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Es = /url\(/gi,
      qs = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Ns = new Set([...qs.map((ss => new URL(ss).origin)), "https://fonts.gstatic.com"]),
      Ks = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function ws(ss) {
      var ds, xs;
      if (ss.includes("\\") || Xs.test(ss)) return !0;
      const fs = [...ss.matchAll(rs)];
      return fs.length !== (null !== (ds = null === (xs = ss.match(Es)) || void 0 === xs ? void 0 : xs.length) && void 0 !== ds ? ds : 0) || !fs.every((ss => {
        var ds, xs, fs;
        let {
          groups: Bs
        } = ss;
        return function(ss) {
          try {
            return qs.every((ds => {
              const xs = new URL(ss, ds);
              return "data:" === xs.protocol || Ns.has(xs.origin) || Ks.has(xs.href)
            }))
          } catch {
            return !1
          }
        }(null !== (ds = null !== (xs = null !== (fs = null === Bs || void 0 === Bs ? void 0 : Bs.doubleQuoted) && void 0 !== fs ? fs : null === Bs || void 0 === Bs ? void 0 : Bs.singleQuoted) && void 0 !== xs ? xs : null === Bs || void 0 === Bs ? void 0 : Bs.unquoted) && void 0 !== ds ? ds : "")
      }))
    }

    function Ls(ss) {
      var ds, xs, fs, Bs, Xs, rs, Es;
      const qs = [...Object.values(null !== (ds = ss.textureOverrides) && void 0 !== ds ? ds : {}), ...Object.values(null !== (xs = ss.modelOverrides) && void 0 !== xs ? xs : {})],
        Ns = [...Object.values(null !== (fs = null === (Bs = ss.customCss) || void 0 === Bs ? void 0 : Bs.fontFaces) && void 0 !== fs ? fs : {}), ...Object.values(null !== (Xs = null === (rs = ss.customCss) || void 0 === rs ? void 0 : rs.classStyles) && void 0 !== Xs ? Xs : {})].flatMap((ss => Object.values(null !== ss && void 0 !== ss ? ss : {})));
      return !qs.every(Gs) || !Object.values(null !== (Es = ss.skyBoxes) && void 0 !== Es ? Es : {}).every(Ys) || Ns.some((ss => "string" === typeof ss && ws(ss)))
    }

    function Vs(ss, ds) {
      if (null === ss || "player" === ds || !Ls(ss)) return ss;
      const xs = {
        ...ss
      };
      return ss.textureOverrides && (xs.textureOverrides = is(ss.textureOverrides, Gs, "texture")), ss.modelOverrides && (xs.modelOverrides = is(ss.modelOverrides, Gs, "model")), ss.skyBoxes && (xs.skyBoxes = is(ss.skyBoxes, Ys, "sky")), ss.customCss && (xs.customCss = function(ss) {
        const ds = ss => is(ss, (ss => "string" === typeof ss && !ws(ss)), "CSS"),
          {
            fontFaces: xs,
            classStyles: fs
          } = Fs(ss) ? ss : {},
          Bs = {};
        for (const [Gs, Ys] of Object.entries(Fs(fs) ? fs : {})) Bs[Gs] = ds(Ys);
        return {
          fontFaces: (Array.isArray(xs) ? xs : []).map(ds),
          classStyles: Bs
        }
      }(ss.customCss)), xs
    }

    function Fs(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function is(ss, ds, xs) {
      const fs = Object.entries(Fs(ss) ? ss : {}),
        Bs = fs.filter((ss => {
          let [, xs] = ss;
          return !ds(xs)
        }));
      if (Bs.length > 0) {
        const ss = Bs.map((ss => {
          let [ds] = ss;
          return ds
        }));
        console.warn(`Ignoring a custom game texture pack's ${xs} files that name another site: ${ss.join(", ")}`)
      }
      return Object.fromEntries(fs.filter((ss => {
        let [, xs] = ss;
        return ds(xs)
      })))
    }
  },
  57524: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls,
      e: () => ps,
      i: () => Os
    });
    var fs = xs(755),
      Bs = xs(2732),
      Gs = xs(5127),
      Ys = xs(5134),
      Xs = xs(36894),
      rs = xs(36885),
      Es = xs(57516),
      qs = xs(44597),
      Ns = xs(44582),
      Ks = xs(6853);
    const ws = {
      pack: null,
      gameSource: null
    };
    class Ls {
      constructor(ss) {
        this.host = ss, this.ready = void 0, this.state = ws, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.UK = !1, (0, Ys.p)(), this.ready = this.readStored()
      }
      readyWithin(ss) {
        return Promise.race([this.ready, new Promise((ds => {
          setTimeout(ds, ss)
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
        return (0, Ns.e)(this.state, ss)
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
        const ds = Fs(ss) ? null : ss;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(ds), this.change({
          pack: ds,
          gameSource: null
        }, !1);
        const xs = await this.storePlayerPack(ds);
        return xs && this.announce(), xs
      }
      async packForGame(ss, ds, xs) {
        let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== xs && void 0 !== xs ? xs : performance.now() + qs.e) - performance.now()));
        const Gs = ++this.picks,
          Ys = () => this.UK || this.picks !== Gs || !Bs(),
          Xs = () => {
            this.UK || this.picks !== Gs || Bs() || this.usePlayerPack()
          },
          rs = (0, fs.l)(ss) ? (0, fs.n)(ss) : null;
        if (null === rs) return void this.usePlayerPack();
        let Ns = null,
          ws = null;
        const Ls = function(ss) {
          let ds;
          const xs = new Promise(((xs, fs) => {
            ds = setTimeout((() => {
              fs(new Error(`no answer in ${ss} ms`))
            }), ss)
          }));
          return xs.catch((() => {})), {
            passed: xs,
            clear: () => {
              clearTimeout(ds)
            }
          }
        }(2e4);
        try {
          const ss = await Promise.race([ds.packKey(rs), Ls.passed]);
          if (null !== ss && this.onGamePack && this.state.gameSource === ss) return void Xs();
          if (null !== ss && ss === this.skippedKey) return void(this.UK || this.picks !== Gs || this.usePlayerPack());
          Ns = null === ss ? null : await Promise.race([Vs(rs, ss, ds), Ls.passed])
        } catch (Os) {
          const ss = !this.UK && this.picks === Gs && this.holdsOtherGamePack(rs);
          this.host.warn(`the texture pack of ${rs} didn't load: ${ss?"the player's own shows":"the pack in play stays"}`, Os), ss && this.usePlayerPack(), Xs(), ws = {
            error: Os
          }
        } finally {
          Ls.clear()
        }
        if (null !== ws) return void(Ys() || this.isUsingCustomGameTexturePack(rs) || !await this.retryAfterFailure(rs, ws.error) || Ys() || await this.packForGame(ss, ds, void 0, Bs));
        if (Ys()) return void Xs();
        null !== Ns && (0, Es.e)(Ns.pack) && (this.host.warn(`the texture pack of ${rs} names files on other sites: the player's own shows`, null), Ns = null);
        const Fs = null !== Ns && null !== this.playerPack && (0, Ks.e)(Ns.pack, this.playerPack),
          is = null === Ns || Fs || await this.confirmed(Ns.pack, rs) ? null : Ns.key;
        Ys() ? Xs() : (null !== is && (this.skippedKey = is, Ns = null), null === Ns ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Ns.pack,
          gameSource: Ns.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ss) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ss)
      }
      async confirmed(ss, ds) {
        const xs = this.confirmGamePack;
        if (null === xs) return !0;
        try {
          return await xs(ss, ds)
        } catch (fs) {
          return this.host.warn(`the texture pack prompt of ${ds} failed: the pack is skipped`, fs), !1
        }
      }
      async retryAfterFailure(ss, ds) {
        var xs;
        const fs = null === (xs = this.confirmGamePack) || void 0 === xs ? void 0 : xs.failed;
        if (void 0 === fs) return !1;
        try {
          return await fs(ss, ds)
        } catch (ds) {
          return this.host.warn(`the texture pack failure prompt of ${ss} failed: the pack is skipped`, ds), !1
        }
      }
      async readPlayerPack() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ss && this.ownAnnouncements.delete(ss)) return;
        await this.ready;
        const ds = this.ownChanges;
        let xs;
        try {
          xs = await this.host.store.getItem(Ys.d, !0)
        } catch (Bs) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Bs)
        }
        if (this.UK || this.ownChanges !== ds) return;
        const fs = is(xs);
        (0, Ks.g)(fs, this.playerPack) || (this.ownChanges++, this.setOwn(fs), this.onGamePack || this.change({
          pack: fs,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.UK = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ss,
          warn: ds
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, rs.d)(ss, !0, (ss => {
          ds("the custom game's texture pack wasn't removed from storage", ss)
        })).then((ss => {
          this.takeOneShot(ss)
        }), (ss => {
          ds("the custom game's texture pack didn't read: the player's own shows", ss)
        })), ss.getItem(Ys.d, !0).then((ss => {
          this.takeStoredOwn(ss)
        }), (ss => {
          ds("the stored texture pack didn't read: the default pack shows", ss), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ss) {
        var ds;
        null === ss || this.UK || this.changes > 0 || this.picks > 0 || ((0, Es.e)(ss.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ss.pack,
          gameSource: null !== (ds = ss.source) && void 0 !== ds ? ds : ""
        }))
      }
      takeStoredOwn(ss) {
        if (this.playerPicked || this.UK) return;
        if (this.ownChanges++, this.setOwn(is(ss)), this.onGamePack) return;
        const ds = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = ds : this.change(ds, !1)
      }
      async update() {
        const ss = this.playerPack,
          ds = null === ss || void 0 === ss ? void 0 : ss.metaData.id;
        if (!ss || !ds || !this.host.fetchLatest || ds === Bs.d || ds === Bs.m.CUSTOM) return;
        const xs = Bs.p[ds];
        if (void 0 === xs || ss.metaData.version >= xs) return;
        let fs;
        try {
          fs = is(await this.host.fetchLatest(ds))
        } catch (Gs) {
          return void this.host.warn(`texture pack ${ds} didn't update to version ${xs}`, Gs)
        }
        null === fs || this.UK || this.playerPack !== ss || (this.ownChanges++, this.setOwn(fs), this.onGamePack || this.change({
          pack: fs,
          gameSource: null
        }, !1), await this.storePlayerPack(fs) && this.announce())
      }
      announce() {
        const ss = (0, Xs.d)();
        null !== ss && this.ownAnnouncements.add(ss)
      }
      setOwn(ss) {
        this.playerPack = ss;
        for (const xs of [...this.ownListeners]) try {
          xs()
        } catch (ds) {
          this.host.warn("a texture pack listener threw", ds)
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
          return null === ss ? (await this.host.store.removeItem(Ys.d), !0) : await this.host.store.setItem(Ys.d, ss)
        } catch (ds) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", ds), !1
        }
      }
      change(ss, ds) {
        if (!this.UK) {
          this.changes++, this.onGamePack = ds, this.state = ss;
          for (const ss of [...this.listeners.keys()]) this.deliver(ss)
        }
      }
      deliver(ss) {
        if (!this.UK && this.listeners.has(ss) && this.listeners.get(ss) !== this.state) {
          this.listeners.set(ss, this.state);
          try {
            ss(this.state)
          } catch (ds) {
            this.host.warn("a texture pack listener threw", ds)
          }
        }
      }
    }
    async function Vs(ss, ds, xs) {
      const fs = (0, rs.b)(await xs.fetchPack(ds));
      if (null !== fs) return {
        pack: fs,
        key: ds
      };
      const Bs = await xs.packKey(ss);
      if (null === Bs) return null;
      const Gs = (0, rs.b)(await xs.fetchPack(Bs));
      if (null === Gs) throw new Error(`no texture pack at ${Bs}`);
      return {
        pack: Gs,
        key: Bs
      }
    }

    function Fs(ss) {
      return null === ss || ss.metaData.id === Bs.d
    }

    function is(ss) {
      const ds = (0, rs.b)(ss);
      return Fs(ds) ? null : ds
    }
    async function Os(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.d;
      if (null === ss.pack) return null;
      const {
        packAssets: fs
      } = await Promise.all([xs.e(258), xs.e(58)]).then((() => xs(67381)));
      return fs(ss, ds)
    }

    function ps(ss) {
      const ds = (0, Ys.z)();
      return null === ds ? () => {} : (ds.onmessage = ds => {
        ss.readPlayerPack((0, Xs.g)(ds.data))
      }, () => {
        ds.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);