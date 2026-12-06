export const id = 256;
export const ids = [256];
export const modules = {
  36736: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      e: () => Es
    });
    var ks = ts(5193);

    function os() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Cs = new BroadcastChannel(ks.m);
        Cs.postMessage({
          stored: ss
        }), Cs.close()
      } catch {
        return null
      }
      return ss
    }

    function Es(ss) {
      const Cs = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof Cs ? Cs : null
    }
  },
  36729: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      e: () => os,
      h: () => Es
    });
    var ks = ts(5193);
    async function os(ss, Cs, ts) {
      let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Es = Ps(await ss.getItem(ks.f, Cs));
      if (null === Es || os()) return null;
      const Os = await ss.getItem(ks.i, Cs);
      return os() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(ks.f), ss.removeItem(ks.i)])
      }(ss).catch(ts), {
        pack: Es,
        source: "string" === typeof Os ? Os : null
      })
    }

    function Es(ss) {
      return (0, ks.v)() ? Promise.resolve(null) : os(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), ks.v)
    }

    function Ps(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const Cs = ss.metaData;
      return "object" !== typeof Cs || null === Cs || "string" !== typeof Cs.id ? null : ss
    }
  },
  57481: (ss, Cs, ts) => {
    function ks(ss) {
      return null === ss.gameSource ? "player" : "customGame"
    }
    ts.d(Cs, {
      b: () => Es,
      c: () => Hs,
      g: () => fs,
      h: () => ks
    });
    const os = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Es(ss) {
      return "" === ss || "string" === typeof ss && os.test(ss)
    }

    function Ps(ss) {
      return "object" === typeof ss && null !== ss && ("earth" === ss.type || Object.entries(ss).every((ss => {
        let [Cs, ts] = ss;
        return "type" === Cs || Es(ts)
      })))
    }
    const Os = /(?:src|image|image-set|cross-fade)\(/i,
      zs = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      hs = /url\(/gi,
      ps = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      xs = new Set([...ps.map((ss => new URL(ss).origin)), "https://fonts.gstatic.com"]),
      Ds = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function qs(ss) {
      var Cs, ts;
      if (ss.includes("\\") || Os.test(ss)) return !0;
      const ks = [...ss.matchAll(zs)];
      return ks.length !== (null !== (Cs = null === (ts = ss.match(hs)) || void 0 === ts ? void 0 : ts.length) && void 0 !== Cs ? Cs : 0) || !ks.every((ss => {
        var Cs, ts, ks;
        let {
          groups: os
        } = ss;
        return function(ss) {
          try {
            return ps.every((Cs => {
              const ts = new URL(ss, Cs);
              return "data:" === ts.protocol || xs.has(ts.origin) || Ds.has(ts.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Cs = null !== (ts = null !== (ks = null === os || void 0 === os ? void 0 : os.doubleQuoted) && void 0 !== ks ? ks : null === os || void 0 === os ? void 0 : os.singleQuoted) && void 0 !== ts ? ts : null === os || void 0 === os ? void 0 : os.unquoted) && void 0 !== Cs ? Cs : "")
      }))
    }

    function fs(ss) {
      var Cs, ts, ks, os, Os, zs, hs;
      const ps = [...Object.values(null !== (Cs = ss.textureOverrides) && void 0 !== Cs ? Cs : {}), ...Object.values(null !== (ts = ss.modelOverrides) && void 0 !== ts ? ts : {})],
        xs = [...Object.values(null !== (ks = null === (os = ss.customCss) || void 0 === os ? void 0 : os.fontFaces) && void 0 !== ks ? ks : {}), ...Object.values(null !== (Os = null === (zs = ss.customCss) || void 0 === zs ? void 0 : zs.classStyles) && void 0 !== Os ? Os : {})].flatMap((ss => Object.values(null !== ss && void 0 !== ss ? ss : {})));
      return !ps.every(Es) || !Object.values(null !== (hs = ss.skyBoxes) && void 0 !== hs ? hs : {}).every(Ps) || xs.some((ss => "string" === typeof ss && qs(ss)))
    }

    function Hs(ss, Cs) {
      if (null === ss || "player" === Cs || !fs(ss)) return ss;
      const ts = {
        ...ss
      };
      return ss.textureOverrides && (ts.textureOverrides = Ms(ss.textureOverrides, Es, "texture")), ss.modelOverrides && (ts.modelOverrides = Ms(ss.modelOverrides, Es, "model")), ss.skyBoxes && (ts.skyBoxes = Ms(ss.skyBoxes, Ps, "sky")), ss.customCss && (ts.customCss = function(ss) {
        const Cs = ss => Ms(ss, (ss => "string" === typeof ss && !qs(ss)), "CSS"),
          {
            fontFaces: ts,
            classStyles: ks
          } = Ts(ss) ? ss : {},
          os = {};
        for (const [Es, Ps] of Object.entries(Ts(ks) ? ks : {})) os[Es] = Cs(Ps);
        return {
          fontFaces: (Array.isArray(ts) ? ts : []).map(Cs),
          classStyles: os
        }
      }(ss.customCss)), ts
    }

    function Ts(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function Ms(ss, Cs, ts) {
      const ks = Object.entries(Ts(ss) ? ss : {}),
        os = ks.filter((ss => {
          let [, ts] = ss;
          return !Cs(ts)
        }));
      if (os.length > 0) {
        const ss = os.map((ss => {
          let [Cs] = ss;
          return Cs
        }));
        console.warn(`Ignoring a custom game texture pack's ${ts} files that name another site: ${ss.join(", ")}`)
      }
      return Object.fromEntries(ks.filter((ss => {
        let [, ts] = ss;
        return Cs(ts)
      })))
    }
  },
  57483: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => fs,
      e: () => Xs,
      i: () => ws
    });
    var ks = ts(717),
      os = ts(2730),
      Es = ts(5179),
      Ps = ts(5193),
      Os = ts(36736),
      zs = ts(36729),
      hs = ts(57481),
      ps = ts(44391),
      xs = ts(44370),
      Ds = ts(6932);
    const qs = {
      pack: null,
      gameSource: null
    };
    class fs {
      constructor(ss) {
        this.host = ss, this.ready = void 0, this.state = qs, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Nf = !1, (0, Ps.o)(), this.ready = this.readStored()
      }
      readyWithin(ss) {
        return Promise.race([this.ready, new Promise((Cs => {
          setTimeout(Cs, ss)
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
        return (0, xs.i)(this.state, ss)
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
        const Cs = Ts(ss) ? null : ss;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Cs), this.change({
          pack: Cs,
          gameSource: null
        }, !1);
        const ts = await this.storePlayerPack(Cs);
        return ts && this.announce(), ts
      }
      async packForGame(ss, Cs, ts) {
        let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== ts && void 0 !== ts ? ts : performance.now() + ps.b) - performance.now()));
        const Es = ++this.picks,
          Ps = () => this.Nf || this.picks !== Es || !os(),
          Os = () => {
            this.Nf || this.picks !== Es || os() || this.usePlayerPack()
          },
          zs = (0, ks.j)(ss) ? (0, ks.p)(ss) : null;
        if (null === zs) return void this.usePlayerPack();
        let xs = null,
          qs = null;
        const fs = function(ss) {
          let Cs;
          const ts = new Promise(((ts, ks) => {
            Cs = setTimeout((() => {
              ks(new Error(`no answer in ${ss} ms`))
            }), ss)
          }));
          return ts.catch((() => {})), {
            passed: ts,
            clear: () => {
              clearTimeout(Cs)
            }
          }
        }(2e4);
        try {
          const ss = await Promise.race([Cs.packKey(zs), fs.passed]);
          if (null !== ss && this.onGamePack && this.state.gameSource === ss) return void Os();
          if (null !== ss && ss === this.skippedKey) return void(this.Nf || this.picks !== Es || this.usePlayerPack());
          xs = null === ss ? null : await Promise.race([Hs(zs, ss, Cs), fs.passed])
        } catch (ws) {
          const ss = !this.Nf && this.picks === Es && this.holdsOtherGamePack(zs);
          this.host.warn(`the texture pack of ${zs} didn't load: ${ss?"the player's own shows":"the pack in play stays"}`, ws), ss && this.usePlayerPack(), Os(), qs = {
            error: ws
          }
        } finally {
          fs.clear()
        }
        if (null !== qs) return void(Ps() || this.isUsingCustomGameTexturePack(zs) || !await this.retryAfterFailure(zs, qs.error) || Ps() || await this.packForGame(ss, Cs, void 0, os));
        if (Ps()) return void Os();
        null !== xs && (0, hs.g)(xs.pack) && (this.host.warn(`the texture pack of ${zs} names files on other sites: the player's own shows`, null), xs = null);
        const Ts = null !== xs && null !== this.playerPack && (0, Ds.c)(xs.pack, this.playerPack),
          Ms = null === xs || Ts || await this.confirmed(xs.pack, zs) ? null : xs.key;
        Ps() ? Os() : (null !== Ms && (this.skippedKey = Ms, xs = null), null === xs ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: xs.pack,
          gameSource: xs.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ss) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ss)
      }
      async confirmed(ss, Cs) {
        const ts = this.confirmGamePack;
        if (null === ts) return !0;
        try {
          return await ts(ss, Cs)
        } catch (ks) {
          return this.host.warn(`the texture pack prompt of ${Cs} failed: the pack is skipped`, ks), !1
        }
      }
      async retryAfterFailure(ss, Cs) {
        var ts;
        const ks = null === (ts = this.confirmGamePack) || void 0 === ts ? void 0 : ts.failed;
        if (void 0 === ks) return !1;
        try {
          return await ks(ss, Cs)
        } catch (Cs) {
          return this.host.warn(`the texture pack failure prompt of ${ss} failed: the pack is skipped`, Cs), !1
        }
      }
      async readPlayerPack() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ss && this.ownAnnouncements.delete(ss)) return;
        await this.ready;
        const Cs = this.ownChanges;
        let ts;
        try {
          ts = await this.host.store.getItem(Ps.e, !0)
        } catch (os) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", os)
        }
        if (this.Nf || this.ownChanges !== Cs) return;
        const ks = Ms(ts);
        (0, Ds.e)(ks, this.playerPack) || (this.ownChanges++, this.setOwn(ks), this.onGamePack || this.change({
          pack: ks,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Nf = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ss,
          warn: Cs
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, zs.e)(ss, !0, (ss => {
          Cs("the custom game's texture pack wasn't removed from storage", ss)
        })).then((ss => {
          this.takeOneShot(ss)
        }), (ss => {
          Cs("the custom game's texture pack didn't read: the player's own shows", ss)
        })), ss.getItem(Ps.e, !0).then((ss => {
          this.takeStoredOwn(ss)
        }), (ss => {
          Cs("the stored texture pack didn't read: the default pack shows", ss), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ss) {
        var Cs;
        null === ss || this.Nf || this.changes > 0 || this.picks > 0 || ((0, hs.g)(ss.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ss.pack,
          gameSource: null !== (Cs = ss.source) && void 0 !== Cs ? Cs : ""
        }))
      }
      takeStoredOwn(ss) {
        if (this.playerPicked || this.Nf) return;
        if (this.ownChanges++, this.setOwn(Ms(ss)), this.onGamePack) return;
        const Cs = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Cs : this.change(Cs, !1)
      }
      async update() {
        const ss = this.playerPack,
          Cs = null === ss || void 0 === ss ? void 0 : ss.metaData.id;
        if (!ss || !Cs || !this.host.fetchLatest || Cs === os.c || Cs === os.q.CUSTOM) return;
        const ts = os.t[Cs];
        if (void 0 === ts || ss.metaData.version >= ts) return;
        let ks;
        try {
          ks = Ms(await this.host.fetchLatest(Cs))
        } catch (Es) {
          return void this.host.warn(`texture pack ${Cs} didn't update to version ${ts}`, Es)
        }
        null === ks || this.Nf || this.playerPack !== ss || (this.ownChanges++, this.setOwn(ks), this.onGamePack || this.change({
          pack: ks,
          gameSource: null
        }, !1), await this.storePlayerPack(ks) && this.announce())
      }
      announce() {
        const ss = (0, Os.b)();
        null !== ss && this.ownAnnouncements.add(ss)
      }
      setOwn(ss) {
        this.playerPack = ss;
        for (const ts of [...this.ownListeners]) try {
          ts()
        } catch (Cs) {
          this.host.warn("a texture pack listener threw", Cs)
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
          return null === ss ? (await this.host.store.removeItem(Ps.e), !0) : await this.host.store.setItem(Ps.e, ss)
        } catch (Cs) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Cs), !1
        }
      }
      change(ss, Cs) {
        if (!this.Nf) {
          this.changes++, this.onGamePack = Cs, this.state = ss;
          for (const ss of [...this.listeners.keys()]) this.deliver(ss)
        }
      }
      deliver(ss) {
        if (!this.Nf && this.listeners.has(ss) && this.listeners.get(ss) !== this.state) {
          this.listeners.set(ss, this.state);
          try {
            ss(this.state)
          } catch (Cs) {
            this.host.warn("a texture pack listener threw", Cs)
          }
        }
      }
    }
    async function Hs(ss, Cs, ts) {
      const ks = (0, zs.c)(await ts.fetchPack(Cs));
      if (null !== ks) return {
        pack: ks,
        key: Cs
      };
      const os = await ts.packKey(ss);
      if (null === os) return null;
      const Es = (0, zs.c)(await ts.fetchPack(os));
      if (null === Es) throw new Error(`no texture pack at ${os}`);
      return {
        pack: Es,
        key: os
      }
    }

    function Ts(ss) {
      return null === ss || ss.metaData.id === os.c
    }

    function Ms(ss) {
      const Cs = (0, zs.c)(ss);
      return Ts(Cs) ? null : Cs
    }
    async function ws(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.c;
      if (null === ss.pack) return null;
      const {
        packAssets: ks
      } = await Promise.all([ts.e(258), ts.e(58)]).then((() => ts(67374)));
      return ks(ss, Cs)
    }

    function Xs(ss) {
      const Cs = (0, Ps.w)();
      return null === Cs ? () => {} : (Cs.onmessage = Cs => {
        ss.readPlayerPack((0, Os.e)(Cs.data))
      }, () => {
        Cs.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);