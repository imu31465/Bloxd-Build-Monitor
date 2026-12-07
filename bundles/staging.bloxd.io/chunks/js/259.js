export const id = 259;
export const ids = [259];
export const modules = {
  37138: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => Ux
    });
    var Zx = gx(5294);

    function Px() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const px = new BroadcastChannel(Zx.l);
        px.postMessage({
          stored: xx
        }), px.close()
      } catch {
        return null
      }
      return xx
    }

    function Ux(xx) {
      const px = "object" === typeof xx && null !== xx ? xx.stored : null;
      return "string" === typeof px ? px : null
    }
  },
  37132: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => Px,
      k: () => Ux
    });
    var Zx = gx(5294);
    async function Px(xx, px, gx) {
      let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Ux = bx(await xx.getItem(Zx.f, px));
      if (null === Ux || Px()) return null;
      const Fx = await xx.getItem(Zx.h, px);
      return Px() ? null : (await async function(xx) {
        await Promise.all([xx.removeItem(Zx.f), xx.removeItem(Zx.h)])
      }(xx).catch(gx), {
        pack: Ux,
        source: "string" === typeof Fx ? Fx : null
      })
    }

    function Ux(xx) {
      return (0, Zx.u)() ? Promise.resolve(null) : Px(xx, !1, (xx => {
        console.error("Error removing temporary texture pack: ", xx)
      }), Zx.u)
    }

    function bx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const px = xx.metaData;
      return "object" !== typeof px || null === px || "string" !== typeof px.id ? null : xx
    }
  },
  58033: (xx, px, gx) => {
    function Zx(xx) {
      return null === xx.gameSource ? "player" : "customGame"
    }
    gx.d(px, {
      b: () => Ux,
      d: () => lx,
      g: () => Nx,
      i: () => Zx
    });
    const Px = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Ux(xx) {
      return "" === xx || "string" === typeof xx && Px.test(xx)
    }

    function bx(xx) {
      return "object" === typeof xx && null !== xx && ("earth" === xx.type || Object.entries(xx).every((xx => {
        let [px, gx] = xx;
        return "type" === px || Ux(gx)
      })))
    }
    const Fx = /(?:src|image|image-set|cross-fade)\(/i,
      fx = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      zx = /url\(/gi,
      kx = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      sx = new Set([...kx.map((xx => new URL(xx).origin)), "https://fonts.gstatic.com"]),
      ax = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function wx(xx) {
      var px, gx;
      if (xx.includes("\\") || Fx.test(xx)) return !0;
      const Zx = [...xx.matchAll(fx)];
      return Zx.length !== (null !== (px = null === (gx = xx.match(zx)) || void 0 === gx ? void 0 : gx.length) && void 0 !== px ? px : 0) || !Zx.every((xx => {
        var px, gx, Zx;
        let {
          groups: Px
        } = xx;
        return function(xx) {
          try {
            return kx.every((px => {
              const gx = new URL(xx, px);
              return "data:" === gx.protocol || sx.has(gx.origin) || ax.has(gx.href)
            }))
          } catch {
            return !1
          }
        }(null !== (px = null !== (gx = null !== (Zx = null === Px || void 0 === Px ? void 0 : Px.doubleQuoted) && void 0 !== Zx ? Zx : null === Px || void 0 === Px ? void 0 : Px.singleQuoted) && void 0 !== gx ? gx : null === Px || void 0 === Px ? void 0 : Px.unquoted) && void 0 !== px ? px : "")
      }))
    }

    function Nx(xx) {
      var px, gx, Zx, Px, Fx, fx, zx;
      const kx = [...Object.values(null !== (px = xx.textureOverrides) && void 0 !== px ? px : {}), ...Object.values(null !== (gx = xx.modelOverrides) && void 0 !== gx ? gx : {})],
        sx = [...Object.values(null !== (Zx = null === (Px = xx.customCss) || void 0 === Px ? void 0 : Px.fontFaces) && void 0 !== Zx ? Zx : {}), ...Object.values(null !== (Fx = null === (fx = xx.customCss) || void 0 === fx ? void 0 : fx.classStyles) && void 0 !== Fx ? Fx : {})].flatMap((xx => Object.values(null !== xx && void 0 !== xx ? xx : {})));
      return !kx.every(Ux) || !Object.values(null !== (zx = xx.skyBoxes) && void 0 !== zx ? zx : {}).every(bx) || sx.some((xx => "string" === typeof xx && wx(xx)))
    }

    function lx(xx, px) {
      if (null === xx || "player" === px || !Nx(xx)) return xx;
      const gx = {
        ...xx
      };
      return xx.textureOverrides && (gx.textureOverrides = cx(xx.textureOverrides, Ux, "texture")), xx.modelOverrides && (gx.modelOverrides = cx(xx.modelOverrides, Ux, "model")), xx.skyBoxes && (gx.skyBoxes = cx(xx.skyBoxes, bx, "sky")), xx.customCss && (gx.customCss = function(xx) {
        const px = xx => cx(xx, (xx => "string" === typeof xx && !wx(xx)), "CSS"),
          {
            fontFaces: gx,
            classStyles: Zx
          } = Ix(xx) ? xx : {},
          Px = {};
        for (const [Ux, bx] of Object.entries(Ix(Zx) ? Zx : {})) Px[Ux] = px(bx);
        return {
          fontFaces: (Array.isArray(gx) ? gx : []).map(px),
          classStyles: Px
        }
      }(xx.customCss)), gx
    }

    function Ix(xx) {
      return "object" === typeof xx && null !== xx && !Array.isArray(xx)
    }

    function cx(xx, px, gx) {
      const Zx = Object.entries(Ix(xx) ? xx : {}),
        Px = Zx.filter((xx => {
          let [, gx] = xx;
          return !px(gx)
        }));
      if (Px.length > 0) {
        const xx = Px.map((xx => {
          let [px] = xx;
          return px
        }));
        console.warn(`Ignoring a custom game texture pack's ${gx} files that name another site: ${xx.join(", ")}`)
      }
      return Object.fromEntries(Zx.filter((xx => {
        let [, gx] = xx;
        return px(gx)
      })))
    }
  },
  58042: (xx, px, gx) => {
    gx.d(px, {
      b: () => Nx,
      d: () => dx,
      g: () => vx
    });
    var Zx = gx(775),
      Px = gx(2751),
      Ux = gx(5285),
      bx = gx(5294),
      Fx = gx(37138),
      fx = gx(37132),
      zx = gx(58033),
      kx = gx(44924),
      sx = gx(44902),
      ax = gx(7101);
    const wx = {
      pack: null,
      gameSource: null
    };
    class Nx {
      constructor(xx) {
        this.host = xx, this.ready = void 0, this.state = wx, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.DN = !1, (0, bx.o)(), this.ready = this.readStored()
      }
      readyWithin(xx) {
        return Promise.race([this.ready, new Promise((px => {
          setTimeout(px, xx)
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
        return (0, sx.g)(this.state, xx)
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
        const px = Ix(xx) ? null : xx;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(px), this.change({
          pack: px,
          gameSource: null
        }, !1);
        const gx = await this.storePlayerPack(px);
        return gx && this.announce(), gx
      }
      async packForGame(xx, px, gx) {
        let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== gx && void 0 !== gx ? gx : performance.now() + kx.d) - performance.now()));
        const Ux = ++this.picks,
          bx = () => this.DN || this.picks !== Ux || !Px(),
          Fx = () => {
            this.DN || this.picks !== Ux || Px() || this.usePlayerPack()
          },
          fx = (0, Zx.l)(xx) ? (0, Zx.r)(xx) : null;
        if (null === fx) return void this.usePlayerPack();
        let sx = null,
          wx = null;
        const Nx = function(xx) {
          let px;
          const gx = new Promise(((gx, Zx) => {
            px = setTimeout((() => {
              Zx(new Error(`no answer in ${xx} ms`))
            }), xx)
          }));
          return gx.catch((() => {})), {
            passed: gx,
            clear: () => {
              clearTimeout(px)
            }
          }
        }(2e4);
        try {
          const xx = await Promise.race([px.packKey(fx), Nx.passed]);
          if (null !== xx && this.onGamePack && this.state.gameSource === xx) return void Fx();
          if (null !== xx && xx === this.skippedKey) return void(this.DN || this.picks !== Ux || this.usePlayerPack());
          sx = null === xx ? null : await Promise.race([lx(fx, xx, px), Nx.passed])
        } catch (vx) {
          const xx = !this.DN && this.picks === Ux && this.holdsOtherGamePack(fx);
          this.host.warn(`the texture pack of ${fx} didn't load: ${xx?"the player's own shows":"the pack in play stays"}`, vx), xx && this.usePlayerPack(), Fx(), wx = {
            error: vx
          }
        } finally {
          Nx.clear()
        }
        if (null !== wx) return void(bx() || this.isUsingCustomGameTexturePack(fx) || !await this.retryAfterFailure(fx, wx.error) || bx() || await this.packForGame(xx, px, void 0, Px));
        if (bx()) return void Fx();
        null !== sx && (0, zx.g)(sx.pack) && (this.host.warn(`the texture pack of ${fx} names files on other sites: the player's own shows`, null), sx = null);
        const Ix = null !== sx && null !== this.playerPack && (0, ax.b)(sx.pack, this.playerPack),
          cx = null === sx || Ix || await this.confirmed(sx.pack, fx) ? null : sx.key;
        bx() ? Fx() : (null !== cx && (this.skippedKey = cx, sx = null), null === sx ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: sx.pack,
          gameSource: sx.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(xx) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(xx)
      }
      async confirmed(xx, px) {
        const gx = this.confirmGamePack;
        if (null === gx) return !0;
        try {
          return await gx(xx, px)
        } catch (Zx) {
          return this.host.warn(`the texture pack prompt of ${px} failed: the pack is skipped`, Zx), !1
        }
      }
      async retryAfterFailure(xx, px) {
        var gx;
        const Zx = null === (gx = this.confirmGamePack) || void 0 === gx ? void 0 : gx.failed;
        if (void 0 === Zx) return !1;
        try {
          return await Zx(xx, px)
        } catch (px) {
          return this.host.warn(`the texture pack failure prompt of ${xx} failed: the pack is skipped`, px), !1
        }
      }
      async readPlayerPack() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== xx && this.ownAnnouncements.delete(xx)) return;
        await this.ready;
        const px = this.ownChanges;
        let gx;
        try {
          gx = await this.host.store.getItem(bx.b, !0)
        } catch (Px) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Px)
        }
        if (this.DN || this.ownChanges !== px) return;
        const Zx = cx(gx);
        (0, ax.c)(Zx, this.playerPack) || (this.ownChanges++, this.setOwn(Zx), this.onGamePack || this.change({
          pack: Zx,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.DN = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: xx,
          warn: px
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, fx.g)(xx, !0, (xx => {
          px("the custom game's texture pack wasn't removed from storage", xx)
        })).then((xx => {
          this.takeOneShot(xx)
        }), (xx => {
          px("the custom game's texture pack didn't read: the player's own shows", xx)
        })), xx.getItem(bx.b, !0).then((xx => {
          this.takeStoredOwn(xx)
        }), (xx => {
          px("the stored texture pack didn't read: the default pack shows", xx), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(xx) {
        var px;
        null === xx || this.DN || this.changes > 0 || this.picks > 0 || ((0, zx.g)(xx.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: xx.pack,
          gameSource: null !== (px = xx.source) && void 0 !== px ? px : ""
        }))
      }
      takeStoredOwn(xx) {
        if (this.playerPicked || this.DN) return;
        if (this.ownChanges++, this.setOwn(cx(xx)), this.onGamePack) return;
        const px = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = px : this.change(px, !1)
      }
      async update() {
        const xx = this.playerPack,
          px = null === xx || void 0 === xx ? void 0 : xx.metaData.id;
        if (!xx || !px || !this.host.fetchLatest || px === Px.e || px === Px.o.CUSTOM) return;
        const gx = Px.r[px];
        if (void 0 === gx || xx.metaData.version >= gx) return;
        let Zx;
        try {
          Zx = cx(await this.host.fetchLatest(px))
        } catch (Ux) {
          return void this.host.warn(`texture pack ${px} didn't update to version ${gx}`, Ux)
        }
        null === Zx || this.DN || this.playerPack !== xx || (this.ownChanges++, this.setOwn(Zx), this.onGamePack || this.change({
          pack: Zx,
          gameSource: null
        }, !1), await this.storePlayerPack(Zx) && this.announce())
      }
      announce() {
        const xx = (0, Fx.b)();
        null !== xx && this.ownAnnouncements.add(xx)
      }
      setOwn(xx) {
        this.playerPack = xx;
        for (const gx of [...this.ownListeners]) try {
          gx()
        } catch (px) {
          this.host.warn("a texture pack listener threw", px)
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
          return null === xx ? (await this.host.store.removeItem(bx.b), !0) : await this.host.store.setItem(bx.b, xx)
        } catch (px) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", px), !1
        }
      }
      change(xx, px) {
        if (!this.DN) {
          this.changes++, this.onGamePack = px, this.state = xx;
          for (const xx of [...this.listeners.keys()]) this.deliver(xx)
        }
      }
      deliver(xx) {
        if (!this.DN && this.listeners.has(xx) && this.listeners.get(xx) !== this.state) {
          this.listeners.set(xx, this.state);
          try {
            xx(this.state)
          } catch (px) {
            this.host.warn("a texture pack listener threw", px)
          }
        }
      }
    }
    async function lx(xx, px, gx) {
      const Zx = (0, fx.d)(await gx.fetchPack(px));
      if (null !== Zx) return {
        pack: Zx,
        key: px
      };
      const Px = await gx.packKey(xx);
      if (null === Px) return null;
      const Ux = (0, fx.d)(await gx.fetchPack(Px));
      if (null === Ux) throw new Error(`no texture pack at ${Px}`);
      return {
        pack: Ux,
        key: Px
      }
    }

    function Ix(xx) {
      return null === xx || xx.metaData.id === Px.e
    }

    function cx(xx) {
      const px = (0, fx.d)(xx);
      return Ix(px) ? null : px
    }
    async function vx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ux.b;
      if (null === xx.pack) return null;
      const {
        packAssets: Zx
      } = await Promise.all([gx.e(261), gx.e(58)]).then((() => gx(67835)));
      return Zx(xx, px)
    }

    function dx(xx) {
      const px = (0, bx.w)();
      return null === px ? () => {} : (px.onmessage = px => {
        xx.readPlayerPack((0, Fx.d)(px.data))
      }, () => {
        px.close()
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);