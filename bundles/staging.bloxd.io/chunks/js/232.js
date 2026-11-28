export const id = 232;
export const ids = [232];
export const modules = {
  35553: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      e: () => Kt
    });
    var dt = bt(4472);

    function qt() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const tt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const jt = new BroadcastChannel(dt.n);
        jt.postMessage({
          stored: tt
        }), jt.close()
      } catch {
        return null
      }
      return tt
    }

    function Kt(tt) {
      const jt = "object" === typeof tt && null !== tt ? tt.stored : null;
      return "string" === typeof jt ? jt : null
    }
  },
  35546: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      i: () => qt,
      m: () => Kt
    });
    var dt = bt(4472);
    async function qt(tt, jt, bt) {
      let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Kt = Wt(await tt.getItem(dt.h, jt));
      if (null === Kt || qt()) return null;
      const Dt = await tt.getItem(dt.j, jt);
      return qt() ? null : (await async function(tt) {
        await Promise.all([tt.removeItem(dt.h), tt.removeItem(dt.j)])
      }(tt).catch(bt), {
        pack: Kt,
        source: "string" === typeof Dt ? Dt : null
      })
    }

    function Kt(tt) {
      return (0, dt.v)() ? Promise.resolve(null) : qt(tt, !1, (tt => {
        console.error("Error removing temporary texture pack: ", tt)
      }), dt.v)
    }

    function Wt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const jt = tt.metaData;
      return "object" !== typeof jt || null === jt || "string" !== typeof jt.id ? null : tt
    }
  },
  55054: (tt, jt, bt) => {
    function dt(tt) {
      return null === tt.gameSource ? "player" : "customGame"
    }
    bt.d(jt, {
      e: () => Kt,
      h: () => nt,
      i: () => Tt,
      m: () => dt
    });
    const qt = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Kt(tt) {
      return "" === tt || "string" === typeof tt && qt.test(tt)
    }

    function Wt(tt) {
      return "object" === typeof tt && null !== tt && ("earth" === tt.type || Object.entries(tt).every((tt => {
        let [jt, bt] = tt;
        return "type" === jt || Kt(bt)
      })))
    }
    const Dt = /(?:src|image|image-set|cross-fade)\(/i,
      Qt = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Ct = /url\(/gi,
      Jt = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Vt = new Set([...Jt.map((tt => new URL(tt).origin)), "https://fonts.gstatic.com"]),
      pt = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function It(tt) {
      var jt, bt;
      if (tt.includes("\\") || Dt.test(tt)) return !0;
      const dt = [...tt.matchAll(Qt)];
      return dt.length !== (null !== (jt = null === (bt = tt.match(Ct)) || void 0 === bt ? void 0 : bt.length) && void 0 !== jt ? jt : 0) || !dt.every((tt => {
        var jt, bt, dt;
        let {
          groups: qt
        } = tt;
        return function(tt) {
          try {
            return Jt.every((jt => {
              const bt = new URL(tt, jt);
              return "data:" === bt.protocol || Vt.has(bt.origin) || pt.has(bt.href)
            }))
          } catch {
            return !1
          }
        }(null !== (jt = null !== (bt = null !== (dt = null === qt || void 0 === qt ? void 0 : qt.doubleQuoted) && void 0 !== dt ? dt : null === qt || void 0 === qt ? void 0 : qt.singleQuoted) && void 0 !== bt ? bt : null === qt || void 0 === qt ? void 0 : qt.unquoted) && void 0 !== jt ? jt : "")
      }))
    }

    function Tt(tt) {
      var jt, bt, dt, qt, Dt, Qt, Ct;
      const Jt = [...Object.values(null !== (jt = tt.textureOverrides) && void 0 !== jt ? jt : {}), ...Object.values(null !== (bt = tt.modelOverrides) && void 0 !== bt ? bt : {})],
        Vt = [...Object.values(null !== (dt = null === (qt = tt.customCss) || void 0 === qt ? void 0 : qt.fontFaces) && void 0 !== dt ? dt : {}), ...Object.values(null !== (Dt = null === (Qt = tt.customCss) || void 0 === Qt ? void 0 : Qt.classStyles) && void 0 !== Dt ? Dt : {})].flatMap((tt => Object.values(null !== tt && void 0 !== tt ? tt : {})));
      return !Jt.every(Kt) || !Object.values(null !== (Ct = tt.skyBoxes) && void 0 !== Ct ? Ct : {}).every(Wt) || Vt.some((tt => "string" === typeof tt && It(tt)))
    }

    function nt(tt, jt) {
      if (null === tt || "player" === jt || !Tt(tt)) return tt;
      const bt = {
        ...tt
      };
      return tt.textureOverrides && (bt.textureOverrides = rt(tt.textureOverrides, Kt, "texture")), tt.modelOverrides && (bt.modelOverrides = rt(tt.modelOverrides, Kt, "model")), tt.skyBoxes && (bt.skyBoxes = rt(tt.skyBoxes, Wt, "sky")), tt.customCss && (bt.customCss = function(tt) {
        const jt = tt => rt(tt, (tt => "string" === typeof tt && !It(tt)), "CSS"),
          {
            fontFaces: bt,
            classStyles: dt
          } = ot(tt) ? tt : {},
          qt = {};
        for (const [Kt, Wt] of Object.entries(ot(dt) ? dt : {})) qt[Kt] = jt(Wt);
        return {
          fontFaces: (Array.isArray(bt) ? bt : []).map(jt),
          classStyles: qt
        }
      }(tt.customCss)), bt
    }

    function ot(tt) {
      return "object" === typeof tt && null !== tt && !Array.isArray(tt)
    }

    function rt(tt, jt, bt) {
      const dt = Object.entries(ot(tt) ? tt : {}),
        qt = dt.filter((tt => {
          let [, bt] = tt;
          return !jt(bt)
        }));
      if (qt.length > 0) {
        const tt = qt.map((tt => {
          let [jt] = tt;
          return jt
        }));
        console.warn(`Ignoring a custom game texture pack's ${bt} files that name another site: ${tt.join(", ")}`)
      }
      return Object.fromEntries(dt.filter((tt => {
        let [, bt] = tt;
        return jt(bt)
      })))
    }
  },
  55057: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Tt,
      g: () => Rt,
      j: () => it
    });
    var dt = bt(1076),
      qt = bt(2316),
      Kt = bt(4461),
      Wt = bt(4472),
      Dt = bt(35553),
      Qt = bt(35546),
      Ct = bt(55054),
      Jt = bt(42824),
      Vt = bt(42810),
      pt = bt(5985);
    const It = {
      pack: null,
      gameSource: null
    };
    class Tt {
      constructor(tt) {
        this.host = tt, this.ready = void 0, this.state = It, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.iI = !1, (0, Wt.p)(), this.ready = this.readStored()
      }
      readyWithin(tt) {
        return Promise.race([this.ready, new Promise((jt => {
          setTimeout(jt, tt)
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
      onPlayerPackChange(tt) {
        return this.ownListeners.add(tt), () => {
          this.ownListeners.delete(tt)
        }
      }
      isUsingCustomGameTexturePack(tt) {
        return (0, Vt.d)(this.state, tt)
      }
      setGamePackConfirm(tt) {
        this.confirmGamePack = tt
      }
      subscribe(tt) {
        return this.listeners.set(tt, null), this.ready.then((() => {
          this.deliver(tt)
        })), () => {
          this.listeners.delete(tt)
        }
      }
      async setPlayerPack(tt) {
        const jt = ot(tt) ? null : tt;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(jt), this.change({
          pack: jt,
          gameSource: null
        }, !1);
        const bt = await this.storePlayerPack(jt);
        return bt && this.announce(), bt
      }
      async packForGame(tt, jt, bt) {
        await this.readyWithin(Math.max(0, (null !== bt && void 0 !== bt ? bt : performance.now() + Jt.c) - performance.now()));
        const qt = ++this.picks,
          Kt = (0, dt.m)(tt) ? (0, dt.q)(tt) : null;
        if (null === Kt) return void this.usePlayerPack();
        let Wt;
        const Dt = function(tt) {
          let jt;
          const bt = new Promise(((bt, dt) => {
            jt = setTimeout((() => {
              dt(new Error(`no answer in ${tt} ms`))
            }), tt)
          }));
          return bt.catch((() => {})), {
            passed: bt,
            clear: () => {
              clearTimeout(jt)
            }
          }
        }(2e4);
        try {
          const tt = await Promise.race([jt.packKey(Kt), Dt.passed]);
          if (null !== tt && this.onGamePack && this.state.gameSource === tt) return;
          if (null !== tt && tt === this.skippedKey) return void(this.iI || this.picks !== qt || this.usePlayerPack());
          Wt = null === tt ? null : await Promise.race([nt(Kt, tt, jt), Dt.passed])
        } catch (Vt) {
          const tt = !this.iI && this.picks === qt && this.holdsOtherGamePack(Kt);
          return this.host.warn(`the texture pack of ${Kt} didn't load: ${tt?"the player's own shows":"the pack in play stays"}`, Vt), void(tt && this.usePlayerPack())
        } finally {
          Dt.clear()
        }
        if (this.iI || this.picks !== qt) return;
        null !== Wt && (0, Ct.i)(Wt.pack) && (this.host.warn(`the texture pack of ${Kt} names files on other sites: the player's own shows`, null), Wt = null);
        const Qt = null === Wt || await this.confirmed(Wt.pack, Kt) ? null : Wt.key;
        this.iI || this.picks !== qt || (null !== Qt && (this.skippedKey = Qt, Wt = null), null === Wt ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Wt.pack,
          gameSource: Wt.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(tt) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(tt)
      }
      async confirmed(tt, jt) {
        const bt = this.confirmGamePack;
        if (null === bt) return !0;
        try {
          return await bt(tt, jt)
        } catch (dt) {
          return this.host.warn(`the texture pack prompt of ${jt} failed: the pack is skipped`, dt), !1
        }
      }
      async readPlayerPack() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== tt && this.ownAnnouncements.delete(tt)) return;
        await this.ready;
        const jt = this.ownChanges;
        let bt;
        try {
          bt = await this.host.store.getItem(Wt.d, !0)
        } catch (qt) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", qt)
        }
        if (this.iI || this.ownChanges !== jt) return;
        const dt = rt(bt);
        (0, pt.d)(dt, this.playerPack) || (this.ownChanges++, this.setOwn(dt), this.onGamePack || this.change({
          pack: dt,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.iI = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: tt,
          warn: jt
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Qt.i)(tt, !0, (tt => {
          jt("the custom game's texture pack wasn't removed from storage", tt)
        })).then((tt => {
          this.takeOneShot(tt)
        }), (tt => {
          jt("the custom game's texture pack didn't read: the player's own shows", tt)
        })), tt.getItem(Wt.d, !0).then((tt => {
          this.takeStoredOwn(tt)
        }), (tt => {
          jt("the stored texture pack didn't read: the default pack shows", tt), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(tt) {
        var jt;
        null === tt || this.iI || this.changes > 0 || this.picks > 0 || ((0, Ct.i)(tt.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: tt.pack,
          gameSource: null !== (jt = tt.source) && void 0 !== jt ? jt : ""
        }))
      }
      takeStoredOwn(tt) {
        if (this.playerPicked || this.iI) return;
        if (this.ownChanges++, this.setOwn(rt(tt)), this.onGamePack) return;
        const jt = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = jt : this.change(jt, !1)
      }
      async update() {
        const tt = this.playerPack,
          jt = null === tt || void 0 === tt ? void 0 : tt.metaData.id;
        if (!tt || !jt || !this.host.fetchLatest || jt === qt.d || jt === qt.v.CUSTOM) return;
        const bt = qt.x[jt];
        if (void 0 === bt || tt.metaData.version >= bt) return;
        let dt;
        try {
          dt = rt(await this.host.fetchLatest(jt))
        } catch (Kt) {
          return void this.host.warn(`texture pack ${jt} didn't update to version ${bt}`, Kt)
        }
        null === dt || this.iI || this.playerPack !== tt || (this.ownChanges++, this.setOwn(dt), this.onGamePack || this.change({
          pack: dt,
          gameSource: null
        }, !1), await this.storePlayerPack(dt) && this.announce())
      }
      announce() {
        const tt = (0, Dt.c)();
        null !== tt && this.ownAnnouncements.add(tt)
      }
      setOwn(tt) {
        this.playerPack = tt;
        for (const bt of [...this.ownListeners]) try {
          bt()
        } catch (jt) {
          this.host.warn("a texture pack listener threw", jt)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(tt) {
        try {
          return null === tt ? (await this.host.store.removeItem(Wt.d), !0) : await this.host.store.setItem(Wt.d, tt)
        } catch (jt) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", jt), !1
        }
      }
      change(tt, jt) {
        if (!this.iI) {
          this.changes++, this.onGamePack = jt, this.state = tt;
          for (const tt of [...this.listeners.keys()]) this.deliver(tt)
        }
      }
      deliver(tt) {
        if (!this.iI && this.listeners.has(tt) && this.listeners.get(tt) !== this.state) {
          this.listeners.set(tt, this.state);
          try {
            tt(this.state)
          } catch (jt) {
            this.host.warn("a texture pack listener threw", jt)
          }
        }
      }
    }
    async function nt(tt, jt, bt) {
      const dt = (0, Qt.e)(await bt.fetchPack(jt));
      if (null !== dt) return {
        pack: dt,
        key: jt
      };
      const qt = await bt.packKey(tt);
      if (null === qt) return null;
      const Kt = (0, Qt.e)(await bt.fetchPack(qt));
      if (null === Kt) throw new Error(`no texture pack at ${qt}`);
      return {
        pack: Kt,
        key: qt
      }
    }

    function ot(tt) {
      return null === tt || tt.metaData.id === qt.d
    }

    function rt(tt) {
      const jt = (0, Qt.e)(tt);
      return ot(jt) ? null : jt
    }
    async function it(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kt.e;
      if (null === tt.pack) return null;
      const {
        packAssets: dt
      } = await Promise.all([bt.e(234), bt.e(53)]).then((() => bt(64883)));
      return dt(tt, jt)
    }

    function Rt(tt) {
      const jt = (0, Wt.x)();
      return null === jt ? () => {} : (jt.onmessage = jt => {
        tt.readPlayerPack((0, Dt.e)(jt.data))
      }, () => {
        jt.close()
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);