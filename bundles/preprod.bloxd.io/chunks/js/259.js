export const id = 259;
export const ids = [259];
export const modules = {
  37036: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(5331);

    function Vb() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const bb = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Lb = new BroadcastChannel(Yb.n);
        Lb.postMessage({
          stored: bb
        }), Lb.close()
      } catch {
        return null
      }
      return bb
    }

    function Hb(bb) {
      const Lb = "object" === typeof bb && null !== bb ? bb.stored : null;
      return "string" === typeof Lb ? Lb : null
    }
  },
  37027: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      g: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(5331);
    async function Vb(bb, Lb, Qb) {
      let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Hb = Sb(await bb.getItem(Yb.f, Lb));
      if (null === Hb || Vb()) return null;
      const rb = await bb.getItem(Yb.j, Lb);
      return Vb() ? null : (await async function(bb) {
        await Promise.all([bb.removeItem(Yb.f), bb.removeItem(Yb.j)])
      }(bb).catch(Qb), {
        pack: Hb,
        source: "string" === typeof rb ? rb : null
      })
    }

    function Hb(bb) {
      return (0, Yb.u)() ? Promise.resolve(null) : Vb(bb, !1, (bb => {
        console.error("Error removing temporary texture pack: ", bb)
      }), Yb.u)
    }

    function Sb(bb) {
      if ("object" !== typeof bb || null === bb) return null;
      const Lb = bb.metaData;
      return "object" !== typeof Lb || null === Lb || "string" !== typeof Lb.id ? null : bb
    }
  },
  58219: (bb, Lb, Qb) => {
    function Yb(bb) {
      return null === bb.gameSource ? "player" : "customGame"
    }
    Qb.d(Lb, {
      d: () => Hb,
      h: () => Tb,
      k: () => Gb,
      l: () => Yb
    });
    const Vb = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Hb(bb) {
      return "" === bb || "string" === typeof bb && Vb.test(bb)
    }

    function Sb(bb) {
      return "object" === typeof bb && null !== bb && ("earth" === bb.type || Object.entries(bb).every((bb => {
        let [Lb, Qb] = bb;
        return "type" === Lb || Hb(Qb)
      })))
    }
    const rb = /(?:src|image|image-set|cross-fade)\(/i,
      fb = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      mb = /url\(/gi,
      Ab = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Fb = new Set([...Ab.map((bb => new URL(bb).origin)), "https://fonts.gstatic.com"]),
      wb = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Xb(bb) {
      var Lb, Qb;
      if (bb.includes("\\") || rb.test(bb)) return !0;
      const Yb = [...bb.matchAll(fb)];
      return Yb.length !== (null !== (Lb = null === (Qb = bb.match(mb)) || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : 0) || !Yb.every((bb => {
        var Lb, Qb, Yb;
        let {
          groups: Vb
        } = bb;
        return function(bb) {
          try {
            return Ab.every((Lb => {
              const Qb = new URL(bb, Lb);
              return "data:" === Qb.protocol || Fb.has(Qb.origin) || wb.has(Qb.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Lb = null !== (Qb = null !== (Yb = null === Vb || void 0 === Vb ? void 0 : Vb.doubleQuoted) && void 0 !== Yb ? Yb : null === Vb || void 0 === Vb ? void 0 : Vb.singleQuoted) && void 0 !== Qb ? Qb : null === Vb || void 0 === Vb ? void 0 : Vb.unquoted) && void 0 !== Lb ? Lb : "")
      }))
    }

    function Gb(bb) {
      var Lb, Qb, Yb, Vb, rb, fb, mb;
      const Ab = [...Object.values(null !== (Lb = bb.textureOverrides) && void 0 !== Lb ? Lb : {}), ...Object.values(null !== (Qb = bb.modelOverrides) && void 0 !== Qb ? Qb : {})],
        Fb = [...Object.values(null !== (Yb = null === (Vb = bb.customCss) || void 0 === Vb ? void 0 : Vb.fontFaces) && void 0 !== Yb ? Yb : {}), ...Object.values(null !== (rb = null === (fb = bb.customCss) || void 0 === fb ? void 0 : fb.classStyles) && void 0 !== rb ? rb : {})].flatMap((bb => Object.values(null !== bb && void 0 !== bb ? bb : {})));
      return !Ab.every(Hb) || !Object.values(null !== (mb = bb.skyBoxes) && void 0 !== mb ? mb : {}).every(Sb) || Fb.some((bb => "string" === typeof bb && Xb(bb)))
    }

    function Tb(bb, Lb) {
      if (null === bb || "player" === Lb || !Gb(bb)) return bb;
      const Qb = {
        ...bb
      };
      return bb.textureOverrides && (Qb.textureOverrides = ib(bb.textureOverrides, Hb, "texture")), bb.modelOverrides && (Qb.modelOverrides = ib(bb.modelOverrides, Hb, "model")), bb.skyBoxes && (Qb.skyBoxes = ib(bb.skyBoxes, Sb, "sky")), bb.customCss && (Qb.customCss = function(bb) {
        const Lb = bb => ib(bb, (bb => "string" === typeof bb && !Xb(bb)), "CSS"),
          {
            fontFaces: Qb,
            classStyles: Yb
          } = kb(bb) ? bb : {},
          Vb = {};
        for (const [Hb, Sb] of Object.entries(kb(Yb) ? Yb : {})) Vb[Hb] = Lb(Sb);
        return {
          fontFaces: (Array.isArray(Qb) ? Qb : []).map(Lb),
          classStyles: Vb
        }
      }(bb.customCss)), Qb
    }

    function kb(bb) {
      return "object" === typeof bb && null !== bb && !Array.isArray(bb)
    }

    function ib(bb, Lb, Qb) {
      const Yb = Object.entries(kb(bb) ? bb : {}),
        Vb = Yb.filter((bb => {
          let [, Qb] = bb;
          return !Lb(Qb)
        }));
      if (Vb.length > 0) {
        const bb = Vb.map((bb => {
          let [Lb] = bb;
          return Lb
        }));
        console.warn(`Ignoring a custom game texture pack's ${Qb} files that name another site: ${bb.join(", ")}`)
      }
      return Object.fromEntries(Yb.filter((bb => {
        let [, Qb] = bb;
        return Lb(Qb)
      })))
    }
  },
  58227: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Gb,
      d: () => lb,
      e: () => ab
    });
    var Yb = Qb(760),
      Vb = Qb(2737),
      Hb = Qb(5320),
      Sb = Qb(5331),
      rb = Qb(37036),
      fb = Qb(37027),
      mb = Qb(58219),
      Ab = Qb(44965),
      Fb = Qb(44956),
      wb = Qb(7081);
    const Xb = {
      pack: null,
      gameSource: null
    };
    class Gb {
      constructor(bb) {
        this.host = bb, this.ready = void 0, this.state = Xb, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.lG = !1, (0, Sb.o)(), this.ready = this.readStored()
      }
      readyWithin(bb) {
        return Promise.race([this.ready, new Promise((Lb => {
          setTimeout(Lb, bb)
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
      onPlayerPackChange(bb) {
        return this.ownListeners.add(bb), () => {
          this.ownListeners.delete(bb)
        }
      }
      isUsingCustomGameTexturePack(bb) {
        return (0, Fb.h)(this.state, bb)
      }
      setGamePackConfirm(bb) {
        this.confirmGamePack = bb
      }
      subscribe(bb) {
        return this.listeners.set(bb, null), this.ready.then((() => {
          this.deliver(bb)
        })), () => {
          this.listeners.delete(bb)
        }
      }
      async setPlayerPack(bb) {
        const Lb = kb(bb) ? null : bb;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Lb), this.change({
          pack: Lb,
          gameSource: null
        }, !1);
        const Qb = await this.storePlayerPack(Lb);
        return Qb && this.announce(), Qb
      }
      async packForGame(bb, Lb, Qb) {
        let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Qb && void 0 !== Qb ? Qb : performance.now() + Ab.e) - performance.now()));
        const Hb = ++this.picks,
          Sb = () => this.lG || this.picks !== Hb || !Vb(),
          rb = () => {
            this.lG || this.picks !== Hb || Vb() || this.usePlayerPack()
          },
          fb = (0, Yb.l)(bb) ? (0, Yb.s)(bb) : null;
        if (null === fb) return void this.usePlayerPack();
        let Fb = null,
          Xb = null;
        const Gb = function(bb) {
          let Lb;
          const Qb = new Promise(((Qb, Yb) => {
            Lb = setTimeout((() => {
              Yb(new Error(`no answer in ${bb} ms`))
            }), bb)
          }));
          return Qb.catch((() => {})), {
            passed: Qb,
            clear: () => {
              clearTimeout(Lb)
            }
          }
        }(2e4);
        try {
          const bb = await Promise.race([Lb.packKey(fb), Gb.passed]);
          if (null !== bb && this.onGamePack && this.state.gameSource === bb) return void rb();
          if (null !== bb && bb === this.skippedKey) return void(this.lG || this.picks !== Hb || this.usePlayerPack());
          Fb = null === bb ? null : await Promise.race([Tb(fb, bb, Lb), Gb.passed])
        } catch (ab) {
          const bb = !this.lG && this.picks === Hb && this.holdsOtherGamePack(fb);
          this.host.warn(`the texture pack of ${fb} didn't load: ${bb?"the player's own shows":"the pack in play stays"}`, ab), bb && this.usePlayerPack(), rb(), Xb = {
            error: ab
          }
        } finally {
          Gb.clear()
        }
        if (null !== Xb) return void(Sb() || this.isUsingCustomGameTexturePack(fb) || !await this.retryAfterFailure(fb, Xb.error) || Sb() || await this.packForGame(bb, Lb, void 0, Vb));
        if (Sb()) return void rb();
        null !== Fb && (0, mb.k)(Fb.pack) && (this.host.warn(`the texture pack of ${fb} names files on other sites: the player's own shows`, null), Fb = null);
        const kb = null !== Fb && null !== this.playerPack && (0, wb.d)(Fb.pack, this.playerPack),
          ib = null === Fb || kb || await this.confirmed(Fb.pack, fb) ? null : Fb.key;
        Sb() ? rb() : (null !== ib && (this.skippedKey = ib, Fb = null), null === Fb ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Fb.pack,
          gameSource: Fb.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(bb) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(bb)
      }
      async confirmed(bb, Lb) {
        const Qb = this.confirmGamePack;
        if (null === Qb) return !0;
        try {
          return await Qb(bb, Lb)
        } catch (Yb) {
          return this.host.warn(`the texture pack prompt of ${Lb} failed: the pack is skipped`, Yb), !1
        }
      }
      async retryAfterFailure(bb, Lb) {
        var Qb;
        const Yb = null === (Qb = this.confirmGamePack) || void 0 === Qb ? void 0 : Qb.failed;
        if (void 0 === Yb) return !1;
        try {
          return await Yb(bb, Lb)
        } catch (Lb) {
          return this.host.warn(`the texture pack failure prompt of ${bb} failed: the pack is skipped`, Lb), !1
        }
      }
      async readPlayerPack() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== bb && this.ownAnnouncements.delete(bb)) return;
        await this.ready;
        const Lb = this.ownChanges;
        let Qb;
        try {
          Qb = await this.host.store.getItem(Sb.c, !0)
        } catch (Vb) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Vb)
        }
        if (this.lG || this.ownChanges !== Lb) return;
        const Yb = ib(Qb);
        (0, wb.f)(Yb, this.playerPack) || (this.ownChanges++, this.setOwn(Yb), this.onGamePack || this.change({
          pack: Yb,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.lG = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: bb,
          warn: Lb
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, fb.g)(bb, !0, (bb => {
          Lb("the custom game's texture pack wasn't removed from storage", bb)
        })).then((bb => {
          this.takeOneShot(bb)
        }), (bb => {
          Lb("the custom game's texture pack didn't read: the player's own shows", bb)
        })), bb.getItem(Sb.c, !0).then((bb => {
          this.takeStoredOwn(bb)
        }), (bb => {
          Lb("the stored texture pack didn't read: the default pack shows", bb), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(bb) {
        var Lb;
        null === bb || this.lG || this.changes > 0 || this.picks > 0 || ((0, mb.k)(bb.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: bb.pack,
          gameSource: null !== (Lb = bb.source) && void 0 !== Lb ? Lb : ""
        }))
      }
      takeStoredOwn(bb) {
        if (this.playerPicked || this.lG) return;
        if (this.ownChanges++, this.setOwn(ib(bb)), this.onGamePack) return;
        const Lb = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Lb : this.change(Lb, !1)
      }
      async update() {
        const bb = this.playerPack,
          Lb = null === bb || void 0 === bb ? void 0 : bb.metaData.id;
        if (!bb || !Lb || !this.host.fetchLatest || Lb === Vb.c || Lb === Vb.p.CUSTOM) return;
        const Qb = Vb.r[Lb];
        if (void 0 === Qb || bb.metaData.version >= Qb) return;
        let Yb;
        try {
          Yb = ib(await this.host.fetchLatest(Lb))
        } catch (Hb) {
          return void this.host.warn(`texture pack ${Lb} didn't update to version ${Qb}`, Hb)
        }
        null === Yb || this.lG || this.playerPack !== bb || (this.ownChanges++, this.setOwn(Yb), this.onGamePack || this.change({
          pack: Yb,
          gameSource: null
        }, !1), await this.storePlayerPack(Yb) && this.announce())
      }
      announce() {
        const bb = (0, rb.d)();
        null !== bb && this.ownAnnouncements.add(bb)
      }
      setOwn(bb) {
        this.playerPack = bb;
        for (const Qb of [...this.ownListeners]) try {
          Qb()
        } catch (Lb) {
          this.host.warn("a texture pack listener threw", Lb)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(bb) {
        try {
          return null === bb ? (await this.host.store.removeItem(Sb.c), !0) : await this.host.store.setItem(Sb.c, bb)
        } catch (Lb) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Lb), !1
        }
      }
      change(bb, Lb) {
        if (!this.lG) {
          this.changes++, this.onGamePack = Lb, this.state = bb;
          for (const bb of [...this.listeners.keys()]) this.deliver(bb)
        }
      }
      deliver(bb) {
        if (!this.lG && this.listeners.has(bb) && this.listeners.get(bb) !== this.state) {
          this.listeners.set(bb, this.state);
          try {
            bb(this.state)
          } catch (Lb) {
            this.host.warn("a texture pack listener threw", Lb)
          }
        }
      }
    }
    async function Tb(bb, Lb, Qb) {
      const Yb = (0, fb.d)(await Qb.fetchPack(Lb));
      if (null !== Yb) return {
        pack: Yb,
        key: Lb
      };
      const Vb = await Qb.packKey(bb);
      if (null === Vb) return null;
      const Hb = (0, fb.d)(await Qb.fetchPack(Vb));
      if (null === Hb) throw new Error(`no texture pack at ${Vb}`);
      return {
        pack: Hb,
        key: Vb
      }
    }

    function kb(bb) {
      return null === bb || bb.metaData.id === Vb.c
    }

    function ib(bb) {
      const Lb = (0, fb.d)(bb);
      return kb(Lb) ? null : Lb
    }
    async function ab(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hb.e;
      if (null === bb.pack) return null;
      const {
        packAssets: Yb
      } = await Promise.all([Qb.e(261), Qb.e(58)]).then((() => Qb(68257)));
      return Yb(bb, Lb)
    }

    function lb(bb) {
      const Lb = (0, Sb.x)();
      return null === Lb ? () => {} : (Lb.onmessage = Lb => {
        bb.readPlayerPack((0, rb.h)(Lb.data))
      }, () => {
        Lb.close()
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);