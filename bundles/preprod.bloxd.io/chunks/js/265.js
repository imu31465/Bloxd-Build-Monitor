export const id = 265;
export const ids = [265];
export const modules = {
  37634: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      f: () => At
    });
    var Lt = ht(5653);

    function Rt() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const tt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const pt = new BroadcastChannel(Lt.l);
        pt.postMessage({
          stored: tt
        }), pt.close()
      } catch {
        return null
      }
      return tt
    }

    function At(tt) {
      const pt = "object" === typeof tt && null !== tt ? tt.stored : null;
      return "string" === typeof pt ? pt : null
    }
  },
  37629: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      g: () => Rt,
      h: () => At
    });
    var Lt = ht(5653);
    async function Rt(tt, pt, ht) {
      let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const At = bt(await tt.getItem(Lt.f, pt));
      if (null === At || Rt()) return null;
      const Ut = await tt.getItem(Lt.h, pt);
      return Rt() ? null : (await async function(tt) {
        await Promise.all([tt.removeItem(Lt.f), tt.removeItem(Lt.h)])
      }(tt).catch(ht), {
        pack: At,
        source: "string" === typeof Ut ? Ut : null
      })
    }

    function At(tt) {
      return (0, Lt.s)() ? Promise.resolve(null) : Rt(tt, !1, (tt => {
        console.error("Error removing temporary texture pack: ", tt)
      }), Lt.s)
    }

    function bt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const pt = tt.metaData;
      return "object" !== typeof pt || null === pt || "string" !== typeof pt.id ? null : tt
    }
  },
  58777: (tt, pt, ht) => {
    function Lt(tt) {
      return null === tt.gameSource ? "player" : "customGame"
    }
    ht.d(pt, {
      c: () => At,
      d: () => ft,
      g: () => rt,
      j: () => Lt
    });
    const Rt = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function At(tt) {
      return "" === tt || "string" === typeof tt && Rt.test(tt)
    }

    function bt(tt) {
      return "object" === typeof tt && null !== tt && ("earth" === tt.type || Object.entries(tt).every((tt => {
        let [pt, ht] = tt;
        return "type" === pt || At(ht)
      })))
    }
    const Ut = /(?:src|image|image-set|cross-fade)\(/i,
      Gt = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      et = /url\(/gi,
      kt = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      mt = new Set([...kt.map((tt => new URL(tt).origin)), "https://fonts.gstatic.com"]),
      Tt = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Ot(tt) {
      var pt, ht;
      if (tt.includes("\\") || Ut.test(tt)) return !0;
      const Lt = [...tt.matchAll(Gt)];
      return Lt.length !== (null !== (pt = null === (ht = tt.match(et)) || void 0 === ht ? void 0 : ht.length) && void 0 !== pt ? pt : 0) || !Lt.every((tt => {
        var pt, ht, Lt;
        let {
          groups: Rt
        } = tt;
        return function(tt) {
          try {
            return kt.every((pt => {
              const ht = new URL(tt, pt);
              return "data:" === ht.protocol || mt.has(ht.origin) || Tt.has(ht.href)
            }))
          } catch {
            return !1
          }
        }(null !== (pt = null !== (ht = null !== (Lt = null === Rt || void 0 === Rt ? void 0 : Rt.doubleQuoted) && void 0 !== Lt ? Lt : null === Rt || void 0 === Rt ? void 0 : Rt.singleQuoted) && void 0 !== ht ? ht : null === Rt || void 0 === Rt ? void 0 : Rt.unquoted) && void 0 !== pt ? pt : "")
      }))
    }

    function rt(tt) {
      var pt, ht, Lt, Rt, Ut, Gt, et;
      const kt = [...Object.values(null !== (pt = tt.textureOverrides) && void 0 !== pt ? pt : {}), ...Object.values(null !== (ht = tt.modelOverrides) && void 0 !== ht ? ht : {})],
        mt = [...Object.values(null !== (Lt = null === (Rt = tt.customCss) || void 0 === Rt ? void 0 : Rt.fontFaces) && void 0 !== Lt ? Lt : {}), ...Object.values(null !== (Ut = null === (Gt = tt.customCss) || void 0 === Gt ? void 0 : Gt.classStyles) && void 0 !== Ut ? Ut : {})].flatMap((tt => Object.values(null !== tt && void 0 !== tt ? tt : {})));
      return !kt.every(At) || !Object.values(null !== (et = tt.skyBoxes) && void 0 !== et ? et : {}).every(bt) || mt.some((tt => "string" === typeof tt && Ot(tt)))
    }

    function ft(tt, pt) {
      if (null === tt || "player" === pt || !rt(tt)) return tt;
      const ht = {
        ...tt
      };
      return tt.textureOverrides && (ht.textureOverrides = it(tt.textureOverrides, At, "texture")), tt.modelOverrides && (ht.modelOverrides = it(tt.modelOverrides, At, "model")), tt.skyBoxes && (ht.skyBoxes = it(tt.skyBoxes, bt, "sky")), tt.customCss && (ht.customCss = function(tt) {
        const pt = tt => it(tt, (tt => "string" === typeof tt && !Ot(tt)), "CSS"),
          {
            fontFaces: ht,
            classStyles: Lt
          } = Kt(tt) ? tt : {},
          Rt = {};
        for (const [At, bt] of Object.entries(Kt(Lt) ? Lt : {})) Rt[At] = pt(bt);
        return {
          fontFaces: (Array.isArray(ht) ? ht : []).map(pt),
          classStyles: Rt
        }
      }(tt.customCss)), ht
    }

    function Kt(tt) {
      return "object" === typeof tt && null !== tt && !Array.isArray(tt)
    }

    function it(tt, pt, ht) {
      const Lt = Object.entries(Kt(tt) ? tt : {}),
        Rt = Lt.filter((tt => {
          let [, ht] = tt;
          return !pt(ht)
        }));
      if (Rt.length > 0) {
        const tt = Rt.map((tt => {
          let [pt] = tt;
          return pt
        }));
        console.warn(`Ignoring a custom game texture pack's ${ht} files that name another site: ${tt.join(", ")}`)
      }
      return Object.fromEntries(Lt.filter((tt => {
        let [, ht] = tt;
        return pt(ht)
      })))
    }
  },
  58780: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => rt,
      g: () => ot,
      k: () => qt
    });
    var Lt = ht(741),
      Rt = ht(2707),
      At = ht(5642),
      bt = ht(5653),
      Ut = ht(37634),
      Gt = ht(37629),
      et = ht(58777),
      kt = ht(45653),
      mt = ht(45643),
      Tt = ht(7374);
    const Ot = {
      pack: null,
      gameSource: null
    };
    class rt {
      constructor(tt) {
        this.host = tt, this.ready = void 0, this.state = Ot, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Wr = !1, (0, bt.n)(), this.ready = this.readStored()
      }
      readyWithin(tt) {
        return Promise.race([this.ready, new Promise((pt => {
          setTimeout(pt, tt)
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
        return (0, mt.d)(this.state, tt)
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
        const pt = Kt(tt) ? null : tt;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(pt), this.change({
          pack: pt,
          gameSource: null
        }, !1);
        const ht = await this.storePlayerPack(pt);
        return ht && this.announce(), ht
      }
      async packForGame(tt, pt, ht) {
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== ht && void 0 !== ht ? ht : performance.now() + kt.e) - performance.now()));
        const At = ++this.picks,
          bt = () => this.Wr || this.picks !== At || !Rt(),
          Ut = () => {
            this.Wr || this.picks !== At || Rt() || this.usePlayerPack()
          },
          Gt = (0, Lt.j)(tt) ? (0, Lt.o)(tt) : null;
        if (null === Gt) return void this.usePlayerPack();
        let mt = null,
          Ot = null;
        const rt = function(tt) {
          let pt;
          const ht = new Promise(((ht, Lt) => {
            pt = setTimeout((() => {
              Lt(new Error(`no answer in ${tt} ms`))
            }), tt)
          }));
          return ht.catch((() => {})), {
            passed: ht,
            clear: () => {
              clearTimeout(pt)
            }
          }
        }(2e4);
        try {
          const tt = await Promise.race([pt.packKey(Gt), rt.passed]);
          if (null !== tt && this.onGamePack && this.state.gameSource === tt) return void Ut();
          if (null !== tt && tt === this.skippedKey) return void(this.Wr || this.picks !== At || this.usePlayerPack());
          mt = null === tt ? null : await Promise.race([ft(Gt, tt, pt), rt.passed])
        } catch (qt) {
          const tt = !this.Wr && this.picks === At && this.holdsOtherGamePack(Gt);
          this.host.warn(`the texture pack of ${Gt} didn't load: ${tt?"the player's own shows":"the pack in play stays"}`, qt), tt && this.usePlayerPack(), Ut(), Ot = {
            error: qt
          }
        } finally {
          rt.clear()
        }
        if (null !== Ot) return void(bt() || this.isUsingCustomGameTexturePack(Gt) || !await this.retryAfterFailure(Gt, Ot.error) || bt() || await this.packForGame(tt, pt, void 0, Rt));
        if (bt()) return void Ut();
        null !== mt && (0, et.g)(mt.pack) && (this.host.warn(`the texture pack of ${Gt} names files on other sites: the player's own shows`, null), mt = null);
        const Kt = null !== mt && null !== this.playerPack && (0, Tt.b)(mt.pack, this.playerPack),
          it = null === mt || Kt || await this.confirmed(mt.pack, Gt) ? null : mt.key;
        bt() ? Ut() : (null !== it && (this.skippedKey = it, mt = null), null === mt ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: mt.pack,
          gameSource: mt.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(tt) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(tt)
      }
      async confirmed(tt, pt) {
        const ht = this.confirmGamePack;
        if (null === ht) return !0;
        try {
          return await ht(tt, pt)
        } catch (Lt) {
          return this.host.warn(`the texture pack prompt of ${pt} failed: the pack is skipped`, Lt), !1
        }
      }
      async retryAfterFailure(tt, pt) {
        var ht;
        const Lt = null === (ht = this.confirmGamePack) || void 0 === ht ? void 0 : ht.failed;
        if (void 0 === Lt) return !1;
        try {
          return await Lt(tt, pt)
        } catch (pt) {
          return this.host.warn(`the texture pack failure prompt of ${tt} failed: the pack is skipped`, pt), !1
        }
      }
      async readPlayerPack() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== tt && this.ownAnnouncements.delete(tt)) return;
        await this.ready;
        const pt = this.ownChanges;
        let ht;
        try {
          ht = await this.host.store.getItem(bt.e, !0)
        } catch (Rt) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Rt)
        }
        if (this.Wr || this.ownChanges !== pt) return;
        const Lt = it(ht);
        (0, Tt.f)(Lt, this.playerPack) || (this.ownChanges++, this.setOwn(Lt), this.onGamePack || this.change({
          pack: Lt,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Wr = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: tt,
          warn: pt
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Gt.g)(tt, !0, (tt => {
          pt("the custom game's texture pack wasn't removed from storage", tt)
        })).then((tt => {
          this.takeOneShot(tt)
        }), (tt => {
          pt("the custom game's texture pack didn't read: the player's own shows", tt)
        })), tt.getItem(bt.e, !0).then((tt => {
          this.takeStoredOwn(tt)
        }), (tt => {
          pt("the stored texture pack didn't read: the default pack shows", tt), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(tt) {
        var pt;
        null === tt || this.Wr || this.changes > 0 || this.picks > 0 || ((0, et.g)(tt.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: tt.pack,
          gameSource: null !== (pt = tt.source) && void 0 !== pt ? pt : ""
        }))
      }
      takeStoredOwn(tt) {
        if (this.playerPicked || this.Wr) return;
        if (this.ownChanges++, this.setOwn(it(tt)), this.onGamePack) return;
        const pt = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = pt : this.change(pt, !1)
      }
      async update() {
        const tt = this.playerPack,
          pt = null === tt || void 0 === tt ? void 0 : tt.metaData.id;
        if (!tt || !pt || !this.host.fetchLatest || pt === Rt.c || pt === Rt.s.CUSTOM) return;
        const ht = Rt.w[pt];
        if (void 0 === ht || tt.metaData.version >= ht) return;
        let Lt;
        try {
          Lt = it(await this.host.fetchLatest(pt))
        } catch (At) {
          return void this.host.warn(`texture pack ${pt} didn't update to version ${ht}`, At)
        }
        null === Lt || this.Wr || this.playerPack !== tt || (this.ownChanges++, this.setOwn(Lt), this.onGamePack || this.change({
          pack: Lt,
          gameSource: null
        }, !1), await this.storePlayerPack(Lt) && this.announce())
      }
      announce() {
        const tt = (0, Ut.c)();
        null !== tt && this.ownAnnouncements.add(tt)
      }
      setOwn(tt) {
        this.playerPack = tt;
        for (const ht of [...this.ownListeners]) try {
          ht()
        } catch (pt) {
          this.host.warn("a texture pack listener threw", pt)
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
          return null === tt ? (await this.host.store.removeItem(bt.e), !0) : await this.host.store.setItem(bt.e, tt)
        } catch (pt) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", pt), !1
        }
      }
      change(tt, pt) {
        if (!this.Wr) {
          this.changes++, this.onGamePack = pt, this.state = tt;
          for (const tt of [...this.listeners.keys()]) this.deliver(tt)
        }
      }
      deliver(tt) {
        if (!this.Wr && this.listeners.has(tt) && this.listeners.get(tt) !== this.state) {
          this.listeners.set(tt, this.state);
          try {
            tt(this.state)
          } catch (pt) {
            this.host.warn("a texture pack listener threw", pt)
          }
        }
      }
    }
    async function ft(tt, pt, ht) {
      const Lt = (0, Gt.c)(await ht.fetchPack(pt));
      if (null !== Lt) return {
        pack: Lt,
        key: pt
      };
      const Rt = await ht.packKey(tt);
      if (null === Rt) return null;
      const At = (0, Gt.c)(await ht.fetchPack(Rt));
      if (null === At) throw new Error(`no texture pack at ${Rt}`);
      return {
        pack: At,
        key: Rt
      }
    }

    function Kt(tt) {
      return null === tt || tt.metaData.id === Rt.c
    }

    function it(tt) {
      const pt = (0, Gt.c)(tt);
      return Kt(pt) ? null : pt
    }
    async function qt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.e;
      if (null === tt.pack) return null;
      const {
        packAssets: Lt
      } = await Promise.all([ht.e(267), ht.e(58)]).then((() => ht(68653)));
      return Lt(tt, pt)
    }

    function ot(tt) {
      const pt = (0, bt.w)();
      return null === pt ? () => {} : (pt.onmessage = pt => {
        tt.readPlayerPack((0, Ut.f)(pt.data))
      }, () => {
        pt.close()
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);