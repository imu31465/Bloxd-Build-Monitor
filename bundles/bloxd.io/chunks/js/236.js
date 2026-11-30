export const id = 236;
export const ids = [236];
export const modules = {
  35872: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      f: () => Ds
    });
    var Ts = fs(4712);

    function ws() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Qs = new BroadcastChannel(Ts.l);
        Qs.postMessage({
          stored: ss
        }), Qs.close()
      } catch {
        return null
      }
      return ss
    }

    function Ds(ss) {
      const Qs = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof Qs ? Qs : null
    }
  },
  35865: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      e: () => ws,
      i: () => Ds
    });
    var Ts = fs(4712);
    async function ws(ss, Qs, fs) {
      let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Ds = Ks(await ss.getItem(Ts.h, Qs));
      if (null === Ds || ws()) return null;
      const ls = await ss.getItem(Ts.i, Qs);
      return ws() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(Ts.h), ss.removeItem(Ts.i)])
      }(ss).catch(fs), {
        pack: Ds,
        source: "string" === typeof ls ? ls : null
      })
    }

    function Ds(ss) {
      return (0, Ts.u)() ? Promise.resolve(null) : ws(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), Ts.u)
    }

    function Ks(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const Qs = ss.metaData;
      return "object" !== typeof Qs || null === Qs || "string" !== typeof Qs.id ? null : ss
    }
  },
  55437: (ss, Qs, fs) => {
    function Ts(ss) {
      return null === ss.gameSource ? "player" : "customGame"
    }
    fs.d(Qs, {
      b: () => Ds,
      d: () => As,
      e: () => Os,
      f: () => Ts
    });
    const ws = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Ds(ss) {
      return "" === ss || "string" === typeof ss && ws.test(ss)
    }

    function Ks(ss) {
      return "object" === typeof ss && null !== ss && ("earth" === ss.type || Object.entries(ss).every((ss => {
        let [Qs, fs] = ss;
        return "type" === Qs || Ds(fs)
      })))
    }
    const ls = /(?:src|image|image-set|cross-fade)\(/i,
      Fs = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      vs = /url\(/gi,
      Us = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Hs = new Set([...Us.map((ss => new URL(ss).origin)), "https://fonts.gstatic.com"]),
      as = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Bs(ss) {
      var Qs, fs;
      if (ss.includes("\\") || ls.test(ss)) return !0;
      const Ts = [...ss.matchAll(Fs)];
      return Ts.length !== (null !== (Qs = null === (fs = ss.match(vs)) || void 0 === fs ? void 0 : fs.length) && void 0 !== Qs ? Qs : 0) || !Ts.every((ss => {
        var Qs, fs, Ts;
        let {
          groups: ws
        } = ss;
        return function(ss) {
          try {
            return Us.every((Qs => {
              const fs = new URL(ss, Qs);
              return "data:" === fs.protocol || Hs.has(fs.origin) || as.has(fs.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Qs = null !== (fs = null !== (Ts = null === ws || void 0 === ws ? void 0 : ws.doubleQuoted) && void 0 !== Ts ? Ts : null === ws || void 0 === ws ? void 0 : ws.singleQuoted) && void 0 !== fs ? fs : null === ws || void 0 === ws ? void 0 : ws.unquoted) && void 0 !== Qs ? Qs : "")
      }))
    }

    function Os(ss) {
      var Qs, fs, Ts, ws, ls, Fs, vs;
      const Us = [...Object.values(null !== (Qs = ss.textureOverrides) && void 0 !== Qs ? Qs : {}), ...Object.values(null !== (fs = ss.modelOverrides) && void 0 !== fs ? fs : {})],
        Hs = [...Object.values(null !== (Ts = null === (ws = ss.customCss) || void 0 === ws ? void 0 : ws.fontFaces) && void 0 !== Ts ? Ts : {}), ...Object.values(null !== (ls = null === (Fs = ss.customCss) || void 0 === Fs ? void 0 : Fs.classStyles) && void 0 !== ls ? ls : {})].flatMap((ss => Object.values(null !== ss && void 0 !== ss ? ss : {})));
      return !Us.every(Ds) || !Object.values(null !== (vs = ss.skyBoxes) && void 0 !== vs ? vs : {}).every(Ks) || Hs.some((ss => "string" === typeof ss && Bs(ss)))
    }

    function As(ss, Qs) {
      if (null === ss || "player" === Qs || !Os(ss)) return ss;
      const fs = {
        ...ss
      };
      return ss.textureOverrides && (fs.textureOverrides = ys(ss.textureOverrides, Ds, "texture")), ss.modelOverrides && (fs.modelOverrides = ys(ss.modelOverrides, Ds, "model")), ss.skyBoxes && (fs.skyBoxes = ys(ss.skyBoxes, Ks, "sky")), ss.customCss && (fs.customCss = function(ss) {
        const Qs = ss => ys(ss, (ss => "string" === typeof ss && !Bs(ss)), "CSS"),
          {
            fontFaces: fs,
            classStyles: Ts
          } = Ms(ss) ? ss : {},
          ws = {};
        for (const [Ds, Ks] of Object.entries(Ms(Ts) ? Ts : {})) ws[Ds] = Qs(Ks);
        return {
          fontFaces: (Array.isArray(fs) ? fs : []).map(Qs),
          classStyles: ws
        }
      }(ss.customCss)), fs
    }

    function Ms(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function ys(ss, Qs, fs) {
      const Ts = Object.entries(Ms(ss) ? ss : {}),
        ws = Ts.filter((ss => {
          let [, fs] = ss;
          return !Qs(fs)
        }));
      if (ws.length > 0) {
        const ss = ws.map((ss => {
          let [Qs] = ss;
          return Qs
        }));
        console.warn(`Ignoring a custom game texture pack's ${fs} files that name another site: ${ss.join(", ")}`)
      }
      return Object.fromEntries(Ts.filter((ss => {
        let [, fs] = ss;
        return Qs(fs)
      })))
    }
  },
  55441: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Os,
      f: () => ns,
      j: () => es
    });
    var Ts = fs(1132),
      ws = fs(2385),
      Ds = fs(4701),
      Ks = fs(4712),
      ls = fs(35872),
      Fs = fs(35865),
      vs = fs(55437),
      Us = fs(43228),
      Hs = fs(43213),
      as = fs(6181);
    const Bs = {
      pack: null,
      gameSource: null
    };
    class Os {
      constructor(ss) {
        this.host = ss, this.ready = void 0, this.state = Bs, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.nO = !1, (0, Ks.p)(), this.ready = this.readStored()
      }
      readyWithin(ss) {
        return Promise.race([this.ready, new Promise((Qs => {
          setTimeout(Qs, ss)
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
        return (0, Hs.e)(this.state, ss)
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
        const Qs = Ms(ss) ? null : ss;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Qs), this.change({
          pack: Qs,
          gameSource: null
        }, !1);
        const fs = await this.storePlayerPack(Qs);
        return fs && this.announce(), fs
      }
      async packForGame(ss, Qs, fs) {
        let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== fs && void 0 !== fs ? fs : performance.now() + Us.c) - performance.now()));
        const Ds = ++this.picks,
          Ks = () => this.nO || this.picks !== Ds || !ws(),
          ls = () => {
            this.nO || this.picks !== Ds || ws() || this.usePlayerPack()
          },
          Fs = (0, Ts.i)(ss) ? (0, Ts.m)(ss) : null;
        if (null === Fs) return void this.usePlayerPack();
        let Hs;
        const as = function(ss) {
          let Qs;
          const fs = new Promise(((fs, Ts) => {
            Qs = setTimeout((() => {
              Ts(new Error(`no answer in ${ss} ms`))
            }), ss)
          }));
          return fs.catch((() => {})), {
            passed: fs,
            clear: () => {
              clearTimeout(Qs)
            }
          }
        }(2e4);
        try {
          const ss = await Promise.race([Qs.packKey(Fs), as.passed]);
          if (null !== ss && this.onGamePack && this.state.gameSource === ss) return void ls();
          if (null !== ss && ss === this.skippedKey) return void(this.nO || this.picks !== Ds || this.usePlayerPack());
          Hs = null === ss ? null : await Promise.race([As(Fs, ss, Qs), as.passed])
        } catch (Os) {
          const ss = !this.nO && this.picks === Ds && this.holdsOtherGamePack(Fs);
          return this.host.warn(`the texture pack of ${Fs} didn't load: ${ss?"the player's own shows":"the pack in play stays"}`, Os), ss && this.usePlayerPack(), void ls()
        } finally {
          as.clear()
        }
        if (Ks()) return void ls();
        null !== Hs && (0, vs.e)(Hs.pack) && (this.host.warn(`the texture pack of ${Fs} names files on other sites: the player's own shows`, null), Hs = null);
        const Bs = null === Hs || await this.confirmed(Hs.pack, Fs) ? null : Hs.key;
        Ks() ? ls() : (null !== Bs && (this.skippedKey = Bs, Hs = null), null === Hs ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Hs.pack,
          gameSource: Hs.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ss) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ss)
      }
      async confirmed(ss, Qs) {
        const fs = this.confirmGamePack;
        if (null === fs) return !0;
        try {
          return await fs(ss, Qs)
        } catch (Ts) {
          return this.host.warn(`the texture pack prompt of ${Qs} failed: the pack is skipped`, Ts), !1
        }
      }
      async readPlayerPack() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ss && this.ownAnnouncements.delete(ss)) return;
        await this.ready;
        const Qs = this.ownChanges;
        let fs;
        try {
          fs = await this.host.store.getItem(Ks.e, !0)
        } catch (ws) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", ws)
        }
        if (this.nO || this.ownChanges !== Qs) return;
        const Ts = ys(fs);
        (0, as.d)(Ts, this.playerPack) || (this.ownChanges++, this.setOwn(Ts), this.onGamePack || this.change({
          pack: Ts,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.nO = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ss,
          warn: Qs
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Fs.e)(ss, !0, (ss => {
          Qs("the custom game's texture pack wasn't removed from storage", ss)
        })).then((ss => {
          this.takeOneShot(ss)
        }), (ss => {
          Qs("the custom game's texture pack didn't read: the player's own shows", ss)
        })), ss.getItem(Ks.e, !0).then((ss => {
          this.takeStoredOwn(ss)
        }), (ss => {
          Qs("the stored texture pack didn't read: the default pack shows", ss), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ss) {
        var Qs;
        null === ss || this.nO || this.changes > 0 || this.picks > 0 || ((0, vs.e)(ss.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ss.pack,
          gameSource: null !== (Qs = ss.source) && void 0 !== Qs ? Qs : ""
        }))
      }
      takeStoredOwn(ss) {
        if (this.playerPicked || this.nO) return;
        if (this.ownChanges++, this.setOwn(ys(ss)), this.onGamePack) return;
        const Qs = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Qs : this.change(Qs, !1)
      }
      async update() {
        const ss = this.playerPack,
          Qs = null === ss || void 0 === ss ? void 0 : ss.metaData.id;
        if (!ss || !Qs || !this.host.fetchLatest || Qs === ws.b || Qs === ws.p.CUSTOM) return;
        const fs = ws.t[Qs];
        if (void 0 === fs || ss.metaData.version >= fs) return;
        let Ts;
        try {
          Ts = ys(await this.host.fetchLatest(Qs))
        } catch (Ds) {
          return void this.host.warn(`texture pack ${Qs} didn't update to version ${fs}`, Ds)
        }
        null === Ts || this.nO || this.playerPack !== ss || (this.ownChanges++, this.setOwn(Ts), this.onGamePack || this.change({
          pack: Ts,
          gameSource: null
        }, !1), await this.storePlayerPack(Ts) && this.announce())
      }
      announce() {
        const ss = (0, ls.b)();
        null !== ss && this.ownAnnouncements.add(ss)
      }
      setOwn(ss) {
        this.playerPack = ss;
        for (const fs of [...this.ownListeners]) try {
          fs()
        } catch (Qs) {
          this.host.warn("a texture pack listener threw", Qs)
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
          return null === ss ? (await this.host.store.removeItem(Ks.e), !0) : await this.host.store.setItem(Ks.e, ss)
        } catch (Qs) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Qs), !1
        }
      }
      change(ss, Qs) {
        if (!this.nO) {
          this.changes++, this.onGamePack = Qs, this.state = ss;
          for (const ss of [...this.listeners.keys()]) this.deliver(ss)
        }
      }
      deliver(ss) {
        if (!this.nO && this.listeners.has(ss) && this.listeners.get(ss) !== this.state) {
          this.listeners.set(ss, this.state);
          try {
            ss(this.state)
          } catch (Qs) {
            this.host.warn("a texture pack listener threw", Qs)
          }
        }
      }
    }
    async function As(ss, Qs, fs) {
      const Ts = (0, Fs.c)(await fs.fetchPack(Qs));
      if (null !== Ts) return {
        pack: Ts,
        key: Qs
      };
      const ws = await fs.packKey(ss);
      if (null === ws) return null;
      const Ds = (0, Fs.c)(await fs.fetchPack(ws));
      if (null === Ds) throw new Error(`no texture pack at ${ws}`);
      return {
        pack: Ds,
        key: ws
      }
    }

    function Ms(ss) {
      return null === ss || ss.metaData.id === ws.b
    }

    function ys(ss) {
      const Qs = (0, Fs.c)(ss);
      return Ms(Qs) ? null : Qs
    }
    async function es(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ds.c;
      if (null === ss.pack) return null;
      const {
        packAssets: Ts
      } = await Promise.all([fs.e(238), fs.e(54)]).then((() => fs(65361)));
      return Ts(ss, Qs)
    }

    function ns(ss) {
      const Qs = (0, Ks.x)();
      return null === Qs ? () => {} : (Qs.onmessage = Qs => {
        ss.readPlayerPack((0, ls.f)(Qs.data))
      }, () => {
        Qs.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);