export const id = 236;
export const ids = [236];
export const modules = {
  36148: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      e: () => hx
    });
    var rx = Ox(4764);

    function Kx() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Hx = new BroadcastChannel(rx.o);
        Hx.postMessage({
          stored: xx
        }), Hx.close()
      } catch {
        return null
      }
      return xx
    }

    function hx(xx) {
      const Hx = "object" === typeof xx && null !== xx ? xx.stored : null;
      return "string" === typeof Hx ? Hx : null
    }
  },
  36141: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => Kx,
      i: () => hx
    });
    var rx = Ox(4764);
    async function Kx(xx, Hx, Ox) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const hx = cx(await xx.getItem(rx.i, Hx));
      if (null === hx || Kx()) return null;
      const Jx = await xx.getItem(rx.m, Hx);
      return Kx() ? null : (await async function(xx) {
        await Promise.all([xx.removeItem(rx.i), xx.removeItem(rx.m)])
      }(xx).catch(Ox), {
        pack: hx,
        source: "string" === typeof Jx ? Jx : null
      })
    }

    function hx(xx) {
      return (0, rx.v)() ? Promise.resolve(null) : Kx(xx, !1, (xx => {
        console.error("Error removing temporary texture pack: ", xx)
      }), rx.v)
    }

    function cx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const Hx = xx.metaData;
      return "object" !== typeof Hx || null === Hx || "string" !== typeof Hx.id ? null : xx
    }
  },
  56010: (xx, Hx, Ox) => {
    function rx(xx) {
      return null === xx.gameSource ? "player" : "customGame"
    }
    Ox.d(Hx, {
      d: () => hx,
      e: () => jx,
      g: () => Ix,
      i: () => rx
    });
    const Kx = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function hx(xx) {
      return "" === xx || "string" === typeof xx && Kx.test(xx)
    }

    function cx(xx) {
      return "object" === typeof xx && null !== xx && ("earth" === xx.type || Object.entries(xx).every((xx => {
        let [Hx, Ox] = xx;
        return "type" === Hx || hx(Ox)
      })))
    }
    const Jx = /(?:src|image|image-set|cross-fade)\(/i,
      tx = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Sx = /url\(/gi,
      Dx = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      ox = new Set([...Dx.map((xx => new URL(xx).origin)), "https://fonts.gstatic.com"]),
      ix = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Xx(xx) {
      var Hx, Ox;
      if (xx.includes("\\") || Jx.test(xx)) return !0;
      const rx = [...xx.matchAll(tx)];
      return rx.length !== (null !== (Hx = null === (Ox = xx.match(Sx)) || void 0 === Ox ? void 0 : Ox.length) && void 0 !== Hx ? Hx : 0) || !rx.every((xx => {
        var Hx, Ox, rx;
        let {
          groups: Kx
        } = xx;
        return function(xx) {
          try {
            return Dx.every((Hx => {
              const Ox = new URL(xx, Hx);
              return "data:" === Ox.protocol || ox.has(Ox.origin) || ix.has(Ox.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Hx = null !== (Ox = null !== (rx = null === Kx || void 0 === Kx ? void 0 : Kx.doubleQuoted) && void 0 !== rx ? rx : null === Kx || void 0 === Kx ? void 0 : Kx.singleQuoted) && void 0 !== Ox ? Ox : null === Kx || void 0 === Kx ? void 0 : Kx.unquoted) && void 0 !== Hx ? Hx : "")
      }))
    }

    function Ix(xx) {
      var Hx, Ox, rx, Kx, Jx, tx, Sx;
      const Dx = [...Object.values(null !== (Hx = xx.textureOverrides) && void 0 !== Hx ? Hx : {}), ...Object.values(null !== (Ox = xx.modelOverrides) && void 0 !== Ox ? Ox : {})],
        ox = [...Object.values(null !== (rx = null === (Kx = xx.customCss) || void 0 === Kx ? void 0 : Kx.fontFaces) && void 0 !== rx ? rx : {}), ...Object.values(null !== (Jx = null === (tx = xx.customCss) || void 0 === tx ? void 0 : tx.classStyles) && void 0 !== Jx ? Jx : {})].flatMap((xx => Object.values(null !== xx && void 0 !== xx ? xx : {})));
      return !Dx.every(hx) || !Object.values(null !== (Sx = xx.skyBoxes) && void 0 !== Sx ? Sx : {}).every(cx) || ox.some((xx => "string" === typeof xx && Xx(xx)))
    }

    function jx(xx, Hx) {
      if (null === xx || "player" === Hx || !Ix(xx)) return xx;
      const Ox = {
        ...xx
      };
      return xx.textureOverrides && (Ox.textureOverrides = Ax(xx.textureOverrides, hx, "texture")), xx.modelOverrides && (Ox.modelOverrides = Ax(xx.modelOverrides, hx, "model")), xx.skyBoxes && (Ox.skyBoxes = Ax(xx.skyBoxes, cx, "sky")), xx.customCss && (Ox.customCss = function(xx) {
        const Hx = xx => Ax(xx, (xx => "string" === typeof xx && !Xx(xx)), "CSS"),
          {
            fontFaces: Ox,
            classStyles: rx
          } = Nx(xx) ? xx : {},
          Kx = {};
        for (const [hx, cx] of Object.entries(Nx(rx) ? rx : {})) Kx[hx] = Hx(cx);
        return {
          fontFaces: (Array.isArray(Ox) ? Ox : []).map(Hx),
          classStyles: Kx
        }
      }(xx.customCss)), Ox
    }

    function Nx(xx) {
      return "object" === typeof xx && null !== xx && !Array.isArray(xx)
    }

    function Ax(xx, Hx, Ox) {
      const rx = Object.entries(Nx(xx) ? xx : {}),
        Kx = rx.filter((xx => {
          let [, Ox] = xx;
          return !Hx(Ox)
        }));
      if (Kx.length > 0) {
        const xx = Kx.map((xx => {
          let [Hx] = xx;
          return Hx
        }));
        console.warn(`Ignoring a custom game texture pack's ${Ox} files that name another site: ${xx.join(", ")}`)
      }
      return Object.fromEntries(rx.filter((xx => {
        let [, Ox] = xx;
        return Hx(Ox)
      })))
    }
  },
  56018: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Ix,
      c: () => Tx,
      d: () => fx
    });
    var rx = Ox(1235),
      Kx = Ox(2578),
      hx = Ox(4754),
      cx = Ox(4764),
      Jx = Ox(36148),
      tx = Ox(36141),
      Sx = Ox(56010),
      Dx = Ox(43594),
      ox = Ox(43573),
      ix = Ox(6261);
    const Xx = {
      pack: null,
      gameSource: null
    };
    class Ix {
      constructor(xx) {
        this.host = xx, this.ready = void 0, this.state = Xx, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.wI = !1, (0, cx.s)(), this.ready = this.readStored()
      }
      readyWithin(xx) {
        return Promise.race([this.ready, new Promise((Hx => {
          setTimeout(Hx, xx)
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
      onPlayerPackChange(xx) {
        return this.ownListeners.add(xx), () => {
          this.ownListeners.delete(xx)
        }
      }
      isUsingCustomGameTexturePack(xx) {
        return (0, ox.d)(this.state, xx)
      }
      setGamePackConfirm(xx) {
        this.confirmGamePack = xx
      }
      subscribe(xx) {
        return this.listeners.set(xx, null), this.ready.then((() => {
          this.deliver(xx)
        })), () => {
          this.listeners.delete(xx)
        }
      }
      async setPlayerPack(xx) {
        const Hx = Nx(xx) ? null : xx;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Hx), this.change({
          pack: Hx,
          gameSource: null
        }, !1);
        const Ox = await this.storePlayerPack(Hx);
        return Ox && this.announce(), Ox
      }
      async packForGame(xx, Hx, Ox) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Ox && void 0 !== Ox ? Ox : performance.now() + Dx.c) - performance.now()));
        const hx = ++this.picks,
          cx = () => this.wI || this.picks !== hx || !Kx(),
          Jx = () => {
            this.wI || this.picks !== hx || Kx() || this.usePlayerPack()
          },
          tx = (0, rx.l)(xx) ? (0, rx.t)(xx) : null;
        if (null === tx) return void this.usePlayerPack();
        let ox;
        const ix = function(xx) {
          let Hx;
          const Ox = new Promise(((Ox, rx) => {
            Hx = setTimeout((() => {
              rx(new Error(`no answer in ${xx} ms`))
            }), xx)
          }));
          return Ox.catch((() => {})), {
            passed: Ox,
            clear: () => {
              clearTimeout(Hx)
            }
          }
        }(2e4);
        try {
          const xx = await Promise.race([Hx.packKey(tx), ix.passed]);
          if (null !== xx && this.onGamePack && this.state.gameSource === xx) return void Jx();
          if (null !== xx && xx === this.skippedKey) return void(this.wI || this.picks !== hx || this.usePlayerPack());
          ox = null === xx ? null : await Promise.race([jx(tx, xx, Hx), ix.passed])
        } catch (Ix) {
          const xx = !this.wI && this.picks === hx && this.holdsOtherGamePack(tx);
          return this.host.warn(`the texture pack of ${tx} didn't load: ${xx?"the player's own shows":"the pack in play stays"}`, Ix), xx && this.usePlayerPack(), void Jx()
        } finally {
          ix.clear()
        }
        if (cx()) return void Jx();
        null !== ox && (0, Sx.g)(ox.pack) && (this.host.warn(`the texture pack of ${tx} names files on other sites: the player's own shows`, null), ox = null);
        const Xx = null === ox || await this.confirmed(ox.pack, tx) ? null : ox.key;
        cx() ? Jx() : (null !== Xx && (this.skippedKey = Xx, ox = null), null === ox ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: ox.pack,
          gameSource: ox.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(xx) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(xx)
      }
      async confirmed(xx, Hx) {
        const Ox = this.confirmGamePack;
        if (null === Ox) return !0;
        try {
          return await Ox(xx, Hx)
        } catch (rx) {
          return this.host.warn(`the texture pack prompt of ${Hx} failed: the pack is skipped`, rx), !1
        }
      }
      async readPlayerPack() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== xx && this.ownAnnouncements.delete(xx)) return;
        await this.ready;
        const Hx = this.ownChanges;
        let Ox;
        try {
          Ox = await this.host.store.getItem(cx.e, !0)
        } catch (Kx) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Kx)
        }
        if (this.wI || this.ownChanges !== Hx) return;
        const rx = Ax(Ox);
        (0, ix.c)(rx, this.playerPack) || (this.ownChanges++, this.setOwn(rx), this.onGamePack || this.change({
          pack: rx,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.wI = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: xx,
          warn: Hx
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, tx.e)(xx, !0, (xx => {
          Hx("the custom game's texture pack wasn't removed from storage", xx)
        })).then((xx => {
          this.takeOneShot(xx)
        }), (xx => {
          Hx("the custom game's texture pack didn't read: the player's own shows", xx)
        })), xx.getItem(cx.e, !0).then((xx => {
          this.takeStoredOwn(xx)
        }), (xx => {
          Hx("the stored texture pack didn't read: the default pack shows", xx), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(xx) {
        var Hx;
        null === xx || this.wI || this.changes > 0 || this.picks > 0 || ((0, Sx.g)(xx.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: xx.pack,
          gameSource: null !== (Hx = xx.source) && void 0 !== Hx ? Hx : ""
        }))
      }
      takeStoredOwn(xx) {
        if (this.playerPicked || this.wI) return;
        if (this.ownChanges++, this.setOwn(Ax(xx)), this.onGamePack) return;
        const Hx = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Hx : this.change(Hx, !1)
      }
      async update() {
        const xx = this.playerPack,
          Hx = null === xx || void 0 === xx ? void 0 : xx.metaData.id;
        if (!xx || !Hx || !this.host.fetchLatest || Hx === Kx.c || Hx === Kx.p.CUSTOM) return;
        const Ox = Kx.r[Hx];
        if (void 0 === Ox || xx.metaData.version >= Ox) return;
        let rx;
        try {
          rx = Ax(await this.host.fetchLatest(Hx))
        } catch (hx) {
          return void this.host.warn(`texture pack ${Hx} didn't update to version ${Ox}`, hx)
        }
        null === rx || this.wI || this.playerPack !== xx || (this.ownChanges++, this.setOwn(rx), this.onGamePack || this.change({
          pack: rx,
          gameSource: null
        }, !1), await this.storePlayerPack(rx) && this.announce())
      }
      announce() {
        const xx = (0, Jx.c)();
        null !== xx && this.ownAnnouncements.add(xx)
      }
      setOwn(xx) {
        this.playerPack = xx;
        for (const Ox of [...this.ownListeners]) try {
          Ox()
        } catch (Hx) {
          this.host.warn("a texture pack listener threw", Hx)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(xx) {
        try {
          return null === xx ? (await this.host.store.removeItem(cx.e), !0) : await this.host.store.setItem(cx.e, xx)
        } catch (Hx) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Hx), !1
        }
      }
      change(xx, Hx) {
        if (!this.wI) {
          this.changes++, this.onGamePack = Hx, this.state = xx;
          for (const xx of [...this.listeners.keys()]) this.deliver(xx)
        }
      }
      deliver(xx) {
        if (!this.wI && this.listeners.has(xx) && this.listeners.get(xx) !== this.state) {
          this.listeners.set(xx, this.state);
          try {
            xx(this.state)
          } catch (Hx) {
            this.host.warn("a texture pack listener threw", Hx)
          }
        }
      }
    }
    async function jx(xx, Hx, Ox) {
      const rx = (0, tx.d)(await Ox.fetchPack(Hx));
      if (null !== rx) return {
        pack: rx,
        key: Hx
      };
      const Kx = await Ox.packKey(xx);
      if (null === Kx) return null;
      const hx = (0, tx.d)(await Ox.fetchPack(Kx));
      if (null === hx) throw new Error(`no texture pack at ${Kx}`);
      return {
        pack: hx,
        key: Kx
      }
    }

    function Nx(xx) {
      return null === xx || xx.metaData.id === Kx.c
    }

    function Ax(xx) {
      const Hx = (0, tx.d)(xx);
      return Nx(Hx) ? null : Hx
    }
    async function fx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hx.d;
      if (null === xx.pack) return null;
      const {
        packAssets: rx
      } = await Promise.all([Ox.e(238), Ox.e(54)]).then((() => Ox(65689)));
      return rx(xx, Hx)
    }

    function Tx(xx) {
      const Hx = (0, cx.z)();
      return null === Hx ? () => {} : (Hx.onmessage = Hx => {
        xx.readPlayerPack((0, Jx.e)(Hx.data))
      }, () => {
        Hx.close()
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);