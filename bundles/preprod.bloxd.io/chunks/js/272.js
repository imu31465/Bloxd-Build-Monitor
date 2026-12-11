export const id = 272;
export const ids = [272];
export const modules = {
  37696: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      c: () => vx
    });
    var Kx = Hx(5694);

    function rx() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Ex = new BroadcastChannel(Kx.h);
        Ex.postMessage({
          stored: xx
        }), Ex.close()
      } catch {
        return null
      }
      return xx
    }

    function vx(xx) {
      const Ex = "object" === typeof xx && null !== xx ? xx.stored : null;
      return "string" === typeof Ex ? Ex : null
    }
  },
  37690: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      e: () => rx,
      g: () => vx
    });
    var Kx = Hx(5694);
    async function rx(xx, Ex, Hx) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const vx = Bx(await xx.getItem(Kx.e, Ex));
      if (null === vx || rx()) return null;
      const ox = await xx.getItem(Kx.g, Ex);
      return rx() ? null : (await async function(xx) {
        await Promise.all([xx.removeItem(Kx.e), xx.removeItem(Kx.g)])
      }(xx).catch(Hx), {
        pack: vx,
        source: "string" === typeof ox ? ox : null
      })
    }

    function vx(xx) {
      return (0, Kx.l)() ? Promise.resolve(null) : rx(xx, !1, (xx => {
        console.error("Error removing temporary texture pack: ", xx)
      }), Kx.l)
    }

    function Bx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const Ex = xx.metaData;
      return "object" !== typeof Ex || null === Ex || "string" !== typeof Ex.id ? null : xx
    }
  },
  54429: (xx, Ex, Hx) => {
    function Kx(xx) {
      return null === xx.gameSource ? "player" : "customGame"
    }
    Hx.d(Ex, {
      e: () => vx,
      g: () => jx,
      k: () => Zx,
      n: () => Kx
    });
    const rx = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function vx(xx) {
      return "" === xx || "string" === typeof xx && rx.test(xx)
    }

    function Bx(xx) {
      return "object" === typeof xx && null !== xx && ("earth" === xx.type || Object.entries(xx).every((xx => {
        let [Ex, Hx] = xx;
        return "type" === Ex || vx(Hx)
      })))
    }
    const ox = /(?:src|image|image-set|cross-fade)\(/i,
      fx = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      cx = /url\(/gi,
      Tx = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      px = new Set([...Tx.map((xx => new URL(xx).origin)), "https://fonts.gstatic.com"]),
      hx = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Px(xx) {
      var Ex, Hx;
      if (xx.includes("\\") || ox.test(xx)) return !0;
      const Kx = [...xx.matchAll(fx)];
      return Kx.length !== (null !== (Ex = null === (Hx = xx.match(cx)) || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : 0) || !Kx.every((xx => {
        var Ex, Hx, Kx;
        let {
          groups: rx
        } = xx;
        return function(xx) {
          try {
            return Tx.every((Ex => {
              const Hx = new URL(xx, Ex);
              return "data:" === Hx.protocol || px.has(Hx.origin) || hx.has(Hx.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Ex = null !== (Hx = null !== (Kx = null === rx || void 0 === rx ? void 0 : rx.doubleQuoted) && void 0 !== Kx ? Kx : null === rx || void 0 === rx ? void 0 : rx.singleQuoted) && void 0 !== Hx ? Hx : null === rx || void 0 === rx ? void 0 : rx.unquoted) && void 0 !== Ex ? Ex : "")
      }))
    }

    function Zx(xx) {
      var Ex, Hx, Kx, rx, ox, fx, cx;
      const Tx = [...Object.values(null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {}), ...Object.values(null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {})],
        px = [...Object.values(null !== (Kx = null === (rx = xx.customCss) || void 0 === rx ? void 0 : rx.fontFaces) && void 0 !== Kx ? Kx : {}), ...Object.values(null !== (ox = null === (fx = xx.customCss) || void 0 === fx ? void 0 : fx.classStyles) && void 0 !== ox ? ox : {})].flatMap((xx => Object.values(null !== xx && void 0 !== xx ? xx : {})));
      return !Tx.every(vx) || !Object.values(null !== (cx = xx.skyBoxes) && void 0 !== cx ? cx : {}).every(Bx) || px.some((xx => "string" === typeof xx && Px(xx)))
    }

    function jx(xx, Ex) {
      if (null === xx || "player" === Ex || !Zx(xx)) return xx;
      const Hx = {
        ...xx
      };
      return xx.textureOverrides && (Hx.textureOverrides = Sx(xx.textureOverrides, vx, "texture")), xx.modelOverrides && (Hx.modelOverrides = Sx(xx.modelOverrides, vx, "model")), xx.skyBoxes && (Hx.skyBoxes = Sx(xx.skyBoxes, Bx, "sky")), xx.customCss && (Hx.customCss = function(xx) {
        const Ex = xx => Sx(xx, (xx => "string" === typeof xx && !Px(xx)), "CSS"),
          {
            fontFaces: Hx,
            classStyles: Kx
          } = Yx(xx) ? xx : {},
          rx = {};
        for (const [vx, Bx] of Object.entries(Yx(Kx) ? Kx : {})) rx[vx] = Ex(Bx);
        return {
          fontFaces: (Array.isArray(Hx) ? Hx : []).map(Ex),
          classStyles: rx
        }
      }(xx.customCss)), Hx
    }

    function Yx(xx) {
      return "object" === typeof xx && null !== xx && !Array.isArray(xx)
    }

    function Sx(xx, Ex, Hx) {
      const Kx = Object.entries(Yx(xx) ? xx : {}),
        rx = Kx.filter((xx => {
          let [, Hx] = xx;
          return !Ex(Hx)
        }));
      if (rx.length > 0) {
        const xx = rx.map((xx => {
          let [Ex] = xx;
          return Ex
        }));
        console.warn(`Ignoring a custom game texture pack's ${Hx} files that name another site: ${xx.join(", ")}`)
      }
      return Object.fromEntries(Kx.filter((xx => {
        let [, Hx] = xx;
        return Ex(Hx)
      })))
    }
  },
  54434: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Zx,
      i: () => Gx,
      m: () => dx
    });
    var Kx = Hx(742),
      rx = Hx(2801),
      vx = Hx(5686),
      Bx = Hx(5694),
      ox = Hx(37696),
      fx = Hx(37690),
      cx = Hx(54429),
      Tx = Hx(42376),
      px = Hx(42365),
      hx = Hx(7411);
    const Px = {
      pack: null,
      gameSource: null
    };
    class Zx {
      constructor(xx) {
        this.host = xx, this.ready = void 0, this.state = Px, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.hP = !1, (0, Bx.i)(), this.ready = this.readStored()
      }
      readyWithin(xx) {
        return Promise.race([this.ready, new Promise((Ex => {
          setTimeout(Ex, xx)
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
        return (0, px.d)(this.state, xx)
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
        const Ex = Yx(xx) ? null : xx;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Ex), this.change({
          pack: Ex,
          gameSource: null
        }, !1);
        const Hx = await this.storePlayerPack(Ex);
        return Hx && this.announce(), Hx
      }
      async packForGame(xx, Ex, Hx) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Hx && void 0 !== Hx ? Hx : performance.now() + Tx.c) - performance.now()));
        const vx = ++this.picks,
          Bx = () => this.hP || this.picks !== vx || !rx(),
          ox = () => {
            this.hP || this.picks !== vx || rx() || this.usePlayerPack()
          },
          fx = (0, Kx.l)(xx) ? (0, Kx.p)(xx) : null;
        if (null === fx) return void this.usePlayerPack();
        let px = null,
          Px = null;
        const Zx = function(xx) {
          let Ex;
          const Hx = new Promise(((Hx, Kx) => {
            Ex = setTimeout((() => {
              Kx(new Error(`no answer in ${xx} ms`))
            }), xx)
          }));
          return Hx.catch((() => {})), {
            passed: Hx,
            clear: () => {
              clearTimeout(Ex)
            }
          }
        }(2e4);
        try {
          const xx = await Promise.race([Ex.packKey(fx), Zx.passed]);
          if (null !== xx && this.onGamePack && this.state.gameSource === xx) return void ox();
          if (null !== xx && xx === this.skippedKey) return void(this.hP || this.picks !== vx || this.usePlayerPack());
          px = null === xx ? null : await Promise.race([jx(fx, xx, Ex), Zx.passed])
        } catch (dx) {
          const xx = !this.hP && this.picks === vx && this.holdsOtherGamePack(fx);
          this.host.warn(`the texture pack of ${fx} didn't load: ${xx?"the player's own shows":"the pack in play stays"}`, dx), xx && this.usePlayerPack(), ox(), Px = {
            error: dx
          }
        } finally {
          Zx.clear()
        }
        if (null !== Px) return void(Bx() || this.isUsingCustomGameTexturePack(fx) || !await this.retryAfterFailure(fx, Px.error) || Bx() || await this.packForGame(xx, Ex, void 0, rx));
        if (Bx()) return void ox();
        null !== px && (0, cx.k)(px.pack) && (this.host.warn(`the texture pack of ${fx} names files on other sites: the player's own shows`, null), px = null);
        const Yx = null !== px && null !== this.playerPack && (0, hx.e)(px.pack, this.playerPack),
          Sx = null === px || Yx || await this.confirmed(px.pack, fx) ? null : px.key;
        Bx() ? ox() : (null !== Sx && (this.skippedKey = Sx, px = null), null === px ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: px.pack,
          gameSource: px.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(xx) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(xx)
      }
      async confirmed(xx, Ex) {
        const Hx = this.confirmGamePack;
        if (null === Hx) return !0;
        try {
          return await Hx(xx, Ex)
        } catch (Kx) {
          return this.host.warn(`the texture pack prompt of ${Ex} failed: the pack is skipped`, Kx), !1
        }
      }
      async retryAfterFailure(xx, Ex) {
        var Hx;
        const Kx = null === (Hx = this.confirmGamePack) || void 0 === Hx ? void 0 : Hx.failed;
        if (void 0 === Kx) return !1;
        try {
          return await Kx(xx, Ex)
        } catch (Ex) {
          return this.host.warn(`the texture pack failure prompt of ${xx} failed: the pack is skipped`, Ex), !1
        }
      }
      async readPlayerPack() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== xx && this.ownAnnouncements.delete(xx)) return;
        await this.ready;
        const Ex = this.ownChanges;
        let Hx;
        try {
          Hx = await this.host.store.getItem(Bx.c, !0)
        } catch (rx) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", rx)
        }
        if (this.hP || this.ownChanges !== Ex) return;
        const Kx = Sx(Hx);
        (0, hx.g)(Kx, this.playerPack) || (this.ownChanges++, this.setOwn(Kx), this.onGamePack || this.change({
          pack: Kx,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.hP = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: xx,
          warn: Ex
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, fx.e)(xx, !0, (xx => {
          Ex("the custom game's texture pack wasn't removed from storage", xx)
        })).then((xx => {
          this.takeOneShot(xx)
        }), (xx => {
          Ex("the custom game's texture pack didn't read: the player's own shows", xx)
        })), xx.getItem(Bx.c, !0).then((xx => {
          this.takeStoredOwn(xx)
        }), (xx => {
          Ex("the stored texture pack didn't read: the default pack shows", xx), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(xx) {
        var Ex;
        null === xx || this.hP || this.changes > 0 || this.picks > 0 || ((0, cx.k)(xx.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: xx.pack,
          gameSource: null !== (Ex = xx.source) && void 0 !== Ex ? Ex : ""
        }))
      }
      takeStoredOwn(xx) {
        if (this.playerPicked || this.hP) return;
        if (this.ownChanges++, this.setOwn(Sx(xx)), this.onGamePack) return;
        const Ex = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Ex : this.change(Ex, !1)
      }
      async update() {
        const xx = this.playerPack,
          Ex = null === xx || void 0 === xx ? void 0 : xx.metaData.id;
        if (!xx || !Ex || !this.host.fetchLatest || Ex === rx.b || Ex === rx.l.CUSTOM) return;
        const Hx = rx.m[Ex];
        if (void 0 === Hx || xx.metaData.version >= Hx) return;
        let Kx;
        try {
          Kx = Sx(await this.host.fetchLatest(Ex))
        } catch (vx) {
          return void this.host.warn(`texture pack ${Ex} didn't update to version ${Hx}`, vx)
        }
        null === Kx || this.hP || this.playerPack !== xx || (this.ownChanges++, this.setOwn(Kx), this.onGamePack || this.change({
          pack: Kx,
          gameSource: null
        }, !1), await this.storePlayerPack(Kx) && this.announce())
      }
      announce() {
        const xx = (0, ox.b)();
        null !== xx && this.ownAnnouncements.add(xx)
      }
      setOwn(xx) {
        this.playerPack = xx;
        for (const Hx of [...this.ownListeners]) try {
          Hx()
        } catch (Ex) {
          this.host.warn("a texture pack listener threw", Ex)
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
          return null === xx ? (await this.host.store.removeItem(Bx.c), !0) : await this.host.store.setItem(Bx.c, xx)
        } catch (Ex) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Ex), !1
        }
      }
      change(xx, Ex) {
        if (!this.hP) {
          this.changes++, this.onGamePack = Ex, this.state = xx;
          for (const xx of [...this.listeners.keys()]) this.deliver(xx)
        }
      }
      deliver(xx) {
        if (!this.hP && this.listeners.has(xx) && this.listeners.get(xx) !== this.state) {
          this.listeners.set(xx, this.state);
          try {
            xx(this.state)
          } catch (Ex) {
            this.host.warn("a texture pack listener threw", Ex)
          }
        }
      }
    }
    async function jx(xx, Ex, Hx) {
      const Kx = (0, fx.c)(await Hx.fetchPack(Ex));
      if (null !== Kx) return {
        pack: Kx,
        key: Ex
      };
      const rx = await Hx.packKey(xx);
      if (null === rx) return null;
      const vx = (0, fx.c)(await Hx.fetchPack(rx));
      if (null === vx) throw new Error(`no texture pack at ${rx}`);
      return {
        pack: vx,
        key: rx
      }
    }

    function Yx(xx) {
      return null === xx || xx.metaData.id === rx.b
    }

    function Sx(xx) {
      const Ex = (0, fx.c)(xx);
      return Yx(Ex) ? null : Ex
    }
    async function dx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.e;
      if (null === xx.pack) return null;
      const {
        packAssets: Kx
      } = await Promise.all([Hx.e(274), Hx.e(59)]).then((() => Hx(64974)));
      return Kx(xx, Ex)
    }

    function Gx(xx) {
      const Ex = (0, Bx.n)();
      return null === Ex ? () => {} : (Ex.onmessage = Ex => {
        xx.readPlayerPack((0, ox.c)(Ex.data))
      }, () => {
        Ex.close()
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);