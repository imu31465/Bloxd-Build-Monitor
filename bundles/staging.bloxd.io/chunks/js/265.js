export const id = 265;
export const ids = [265];
export const modules = {
  37549: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(5600);

    function ns() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ws = new BroadcastChannel(us.i);
        ws.postMessage({
          stored: ss
        }), ws.close()
      } catch {
        return null
      }
      return ss
    }

    function cs(ss) {
      const ws = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof ws ? ws : null
    }
  },
  37543: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      f: () => ns,
      h: () => cs
    });
    var us = Gs(5600);
    async function ns(ss, ws, Gs) {
      let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const cs = Es(await ss.getItem(us.d, ws));
      if (null === cs || ns()) return null;
      const Ks = await ss.getItem(us.e, ws);
      return ns() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(us.d), ss.removeItem(us.e)])
      }(ss).catch(Gs), {
        pack: cs,
        source: "string" === typeof Ks ? Ks : null
      })
    }

    function cs(ss) {
      return (0, us.r)() ? Promise.resolve(null) : ns(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), us.r)
    }

    function Es(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const ws = ss.metaData;
      return "object" !== typeof ws || null === ws || "string" !== typeof ws.id ? null : ss
    }
  },
  58480: (ss, ws, Gs) => {
    function us(ss) {
      return null === ss.gameSource ? "player" : "customGame"
    }
    Gs.d(ws, {
      d: () => cs,
      g: () => ks,
      k: () => qs,
      o: () => us
    });
    const ns = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function cs(ss) {
      return "" === ss || "string" === typeof ss && ns.test(ss)
    }

    function Es(ss) {
      return "object" === typeof ss && null !== ss && ("earth" === ss.type || Object.entries(ss).every((ss => {
        let [ws, Gs] = ss;
        return "type" === ws || cs(Gs)
      })))
    }
    const Ks = /(?:src|image|image-set|cross-fade)\(/i,
      bs = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      os = /url\(/gi,
      Zs = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Us = new Set([...Zs.map((ss => new URL(ss).origin)), "https://fonts.gstatic.com"]),
      Ps = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function xs(ss) {
      var ws, Gs;
      if (ss.includes("\\") || Ks.test(ss)) return !0;
      const us = [...ss.matchAll(bs)];
      return us.length !== (null !== (ws = null === (Gs = ss.match(os)) || void 0 === Gs ? void 0 : Gs.length) && void 0 !== ws ? ws : 0) || !us.every((ss => {
        var ws, Gs, us;
        let {
          groups: ns
        } = ss;
        return function(ss) {
          try {
            return Zs.every((ws => {
              const Gs = new URL(ss, ws);
              return "data:" === Gs.protocol || Us.has(Gs.origin) || Ps.has(Gs.href)
            }))
          } catch {
            return !1
          }
        }(null !== (ws = null !== (Gs = null !== (us = null === ns || void 0 === ns ? void 0 : ns.doubleQuoted) && void 0 !== us ? us : null === ns || void 0 === ns ? void 0 : ns.singleQuoted) && void 0 !== Gs ? Gs : null === ns || void 0 === ns ? void 0 : ns.unquoted) && void 0 !== ws ? ws : "")
      }))
    }

    function qs(ss) {
      var ws, Gs, us, ns, Ks, bs, os;
      const Zs = [...Object.values(null !== (ws = ss.textureOverrides) && void 0 !== ws ? ws : {}), ...Object.values(null !== (Gs = ss.modelOverrides) && void 0 !== Gs ? Gs : {})],
        Us = [...Object.values(null !== (us = null === (ns = ss.customCss) || void 0 === ns ? void 0 : ns.fontFaces) && void 0 !== us ? us : {}), ...Object.values(null !== (Ks = null === (bs = ss.customCss) || void 0 === bs ? void 0 : bs.classStyles) && void 0 !== Ks ? Ks : {})].flatMap((ss => Object.values(null !== ss && void 0 !== ss ? ss : {})));
      return !Zs.every(cs) || !Object.values(null !== (os = ss.skyBoxes) && void 0 !== os ? os : {}).every(Es) || Us.some((ss => "string" === typeof ss && xs(ss)))
    }

    function ks(ss, ws) {
      if (null === ss || "player" === ws || !qs(ss)) return ss;
      const Gs = {
        ...ss
      };
      return ss.textureOverrides && (Gs.textureOverrides = Ms(ss.textureOverrides, cs, "texture")), ss.modelOverrides && (Gs.modelOverrides = Ms(ss.modelOverrides, cs, "model")), ss.skyBoxes && (Gs.skyBoxes = Ms(ss.skyBoxes, Es, "sky")), ss.customCss && (Gs.customCss = function(ss) {
        const ws = ss => Ms(ss, (ss => "string" === typeof ss && !xs(ss)), "CSS"),
          {
            fontFaces: Gs,
            classStyles: us
          } = Qs(ss) ? ss : {},
          ns = {};
        for (const [cs, Es] of Object.entries(Qs(us) ? us : {})) ns[cs] = ws(Es);
        return {
          fontFaces: (Array.isArray(Gs) ? Gs : []).map(ws),
          classStyles: ns
        }
      }(ss.customCss)), Gs
    }

    function Qs(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function Ms(ss, ws, Gs) {
      const us = Object.entries(Qs(ss) ? ss : {}),
        ns = us.filter((ss => {
          let [, Gs] = ss;
          return !ws(Gs)
        }));
      if (ns.length > 0) {
        const ss = ns.map((ss => {
          let [ws] = ss;
          return ws
        }));
        console.warn(`Ignoring a custom game texture pack's ${Gs} files that name another site: ${ss.join(", ")}`)
      }
      return Object.fromEntries(us.filter((ss => {
        let [, Gs] = ss;
        return ws(Gs)
      })))
    }
  },
  58482: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => qs,
      e: () => Cs,
      g: () => ls
    });
    var us = Gs(716),
      ns = Gs(2667),
      cs = Gs(5588),
      Es = Gs(5600),
      Ks = Gs(37549),
      bs = Gs(37543),
      os = Gs(58480),
      Zs = Gs(45284),
      Us = Gs(45269),
      Ps = Gs(7326);
    const xs = {
      pack: null,
      gameSource: null
    };
    class qs {
      constructor(ss) {
        this.host = ss, this.ready = void 0, this.state = xs, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.SP = !1, (0, Es.l)(), this.ready = this.readStored()
      }
      readyWithin(ss) {
        return Promise.race([this.ready, new Promise((ws => {
          setTimeout(ws, ss)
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
        return (0, Us.f)(this.state, ss)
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
        const ws = Qs(ss) ? null : ss;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(ws), this.change({
          pack: ws,
          gameSource: null
        }, !1);
        const Gs = await this.storePlayerPack(ws);
        return Gs && this.announce(), Gs
      }
      async packForGame(ss, ws, Gs) {
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Gs && void 0 !== Gs ? Gs : performance.now() + Zs.e) - performance.now()));
        const cs = ++this.picks,
          Es = () => this.SP || this.picks !== cs || !ns(),
          Ks = () => {
            this.SP || this.picks !== cs || ns() || this.usePlayerPack()
          },
          bs = (0, us.l)(ss) ? (0, us.o)(ss) : null;
        if (null === bs) return void this.usePlayerPack();
        let Us = null,
          xs = null;
        const qs = function(ss) {
          let ws;
          const Gs = new Promise(((Gs, us) => {
            ws = setTimeout((() => {
              us(new Error(`no answer in ${ss} ms`))
            }), ss)
          }));
          return Gs.catch((() => {})), {
            passed: Gs,
            clear: () => {
              clearTimeout(ws)
            }
          }
        }(2e4);
        try {
          const ss = await Promise.race([ws.packKey(bs), qs.passed]);
          if (null !== ss && this.onGamePack && this.state.gameSource === ss) return void Ks();
          if (null !== ss && ss === this.skippedKey) return void(this.SP || this.picks !== cs || this.usePlayerPack());
          Us = null === ss ? null : await Promise.race([ks(bs, ss, ws), qs.passed])
        } catch (ls) {
          const ss = !this.SP && this.picks === cs && this.holdsOtherGamePack(bs);
          this.host.warn(`the texture pack of ${bs} didn't load: ${ss?"the player's own shows":"the pack in play stays"}`, ls), ss && this.usePlayerPack(), Ks(), xs = {
            error: ls
          }
        } finally {
          qs.clear()
        }
        if (null !== xs) return void(Es() || this.isUsingCustomGameTexturePack(bs) || !await this.retryAfterFailure(bs, xs.error) || Es() || await this.packForGame(ss, ws, void 0, ns));
        if (Es()) return void Ks();
        null !== Us && (0, os.k)(Us.pack) && (this.host.warn(`the texture pack of ${bs} names files on other sites: the player's own shows`, null), Us = null);
        const Qs = null !== Us && null !== this.playerPack && (0, Ps.b)(Us.pack, this.playerPack),
          Ms = null === Us || Qs || await this.confirmed(Us.pack, bs) ? null : Us.key;
        Es() ? Ks() : (null !== Ms && (this.skippedKey = Ms, Us = null), null === Us ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Us.pack,
          gameSource: Us.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ss) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ss)
      }
      async confirmed(ss, ws) {
        const Gs = this.confirmGamePack;
        if (null === Gs) return !0;
        try {
          return await Gs(ss, ws)
        } catch (us) {
          return this.host.warn(`the texture pack prompt of ${ws} failed: the pack is skipped`, us), !1
        }
      }
      async retryAfterFailure(ss, ws) {
        var Gs;
        const us = null === (Gs = this.confirmGamePack) || void 0 === Gs ? void 0 : Gs.failed;
        if (void 0 === us) return !1;
        try {
          return await us(ss, ws)
        } catch (ws) {
          return this.host.warn(`the texture pack failure prompt of ${ss} failed: the pack is skipped`, ws), !1
        }
      }
      async readPlayerPack() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ss && this.ownAnnouncements.delete(ss)) return;
        await this.ready;
        const ws = this.ownChanges;
        let Gs;
        try {
          Gs = await this.host.store.getItem(Es.b, !0)
        } catch (ns) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", ns)
        }
        if (this.SP || this.ownChanges !== ws) return;
        const us = Ms(Gs);
        (0, Ps.f)(us, this.playerPack) || (this.ownChanges++, this.setOwn(us), this.onGamePack || this.change({
          pack: us,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.SP = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ss,
          warn: ws
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, bs.f)(ss, !0, (ss => {
          ws("the custom game's texture pack wasn't removed from storage", ss)
        })).then((ss => {
          this.takeOneShot(ss)
        }), (ss => {
          ws("the custom game's texture pack didn't read: the player's own shows", ss)
        })), ss.getItem(Es.b, !0).then((ss => {
          this.takeStoredOwn(ss)
        }), (ss => {
          ws("the stored texture pack didn't read: the default pack shows", ss), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ss) {
        var ws;
        null === ss || this.SP || this.changes > 0 || this.picks > 0 || ((0, os.k)(ss.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ss.pack,
          gameSource: null !== (ws = ss.source) && void 0 !== ws ? ws : ""
        }))
      }
      takeStoredOwn(ss) {
        if (this.playerPicked || this.SP) return;
        if (this.ownChanges++, this.setOwn(Ms(ss)), this.onGamePack) return;
        const ws = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = ws : this.change(ws, !1)
      }
      async update() {
        const ss = this.playerPack,
          ws = null === ss || void 0 === ss ? void 0 : ss.metaData.id;
        if (!ss || !ws || !this.host.fetchLatest || ws === ns.e || ws === ns.r.CUSTOM) return;
        const Gs = ns.v[ws];
        if (void 0 === Gs || ss.metaData.version >= Gs) return;
        let us;
        try {
          us = Ms(await this.host.fetchLatest(ws))
        } catch (cs) {
          return void this.host.warn(`texture pack ${ws} didn't update to version ${Gs}`, cs)
        }
        null === us || this.SP || this.playerPack !== ss || (this.ownChanges++, this.setOwn(us), this.onGamePack || this.change({
          pack: us,
          gameSource: null
        }, !1), await this.storePlayerPack(us) && this.announce())
      }
      announce() {
        const ss = (0, Ks.e)();
        null !== ss && this.ownAnnouncements.add(ss)
      }
      setOwn(ss) {
        this.playerPack = ss;
        for (const Gs of [...this.ownListeners]) try {
          Gs()
        } catch (ws) {
          this.host.warn("a texture pack listener threw", ws)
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
          return null === ss ? (await this.host.store.removeItem(Es.b), !0) : await this.host.store.setItem(Es.b, ss)
        } catch (ws) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", ws), !1
        }
      }
      change(ss, ws) {
        if (!this.SP) {
          this.changes++, this.onGamePack = ws, this.state = ss;
          for (const ss of [...this.listeners.keys()]) this.deliver(ss)
        }
      }
      deliver(ss) {
        if (!this.SP && this.listeners.has(ss) && this.listeners.get(ss) !== this.state) {
          this.listeners.set(ss, this.state);
          try {
            ss(this.state)
          } catch (ws) {
            this.host.warn("a texture pack listener threw", ws)
          }
        }
      }
    }
    async function ks(ss, ws, Gs) {
      const us = (0, bs.e)(await Gs.fetchPack(ws));
      if (null !== us) return {
        pack: us,
        key: ws
      };
      const ns = await Gs.packKey(ss);
      if (null === ns) return null;
      const cs = (0, bs.e)(await Gs.fetchPack(ns));
      if (null === cs) throw new Error(`no texture pack at ${ns}`);
      return {
        pack: cs,
        key: ns
      }
    }

    function Qs(ss) {
      return null === ss || ss.metaData.id === ns.e
    }

    function Ms(ss) {
      const ws = (0, bs.e)(ss);
      return Qs(ws) ? null : ws
    }
    async function ls(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs.e;
      if (null === ss.pack) return null;
      const {
        packAssets: us
      } = await Promise.all([Gs.e(267), Gs.e(58)]).then((() => Gs(68442)));
      return us(ss, ws)
    }

    function Cs(ss) {
      const ws = (0, Es.t)();
      return null === ws ? () => {} : (ws.onmessage = ws => {
        ss.readPlayerPack((0, Ks.i)(ws.data))
      }, () => {
        ws.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);