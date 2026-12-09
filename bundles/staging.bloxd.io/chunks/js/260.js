export const id = 260;
export const ids = [260];
export const modules = {
  37317: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      g: () => ae
    });
    var le = je(5394);

    function Me() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ee = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Qe = new BroadcastChannel(le.j);
        Qe.postMessage({
          stored: ee
        }), Qe.close()
      } catch {
        return null
      }
      return ee
    }

    function ae(ee) {
      const Qe = "object" === typeof ee && null !== ee ? ee.stored : null;
      return "string" === typeof Qe ? Qe : null
    }
  },
  37311: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => Me,
      j: () => ae
    });
    var le = je(5394);
    async function Me(ee, Qe, je) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const ae = Re(await ee.getItem(le.e, Qe));
      if (null === ae || Me()) return null;
      const ne = await ee.getItem(le.i, Qe);
      return Me() ? null : (await async function(ee) {
        await Promise.all([ee.removeItem(le.e), ee.removeItem(le.i)])
      }(ee).catch(je), {
        pack: ae,
        source: "string" === typeof ne ? ne : null
      })
    }

    function ae(ee) {
      return (0, le.p)() ? Promise.resolve(null) : Me(ee, !1, (ee => {
        console.error("Error removing temporary texture pack: ", ee)
      }), le.p)
    }

    function Re(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Qe = ee.metaData;
      return "object" !== typeof Qe || null === Qe || "string" !== typeof Qe.id ? null : ee
    }
  },
  58381: (ee, Qe, je) => {
    function le(ee) {
      return null === ee.gameSource ? "player" : "customGame"
    }
    je.d(Qe, {
      e: () => ae,
      h: () => fe,
      l: () => we,
      p: () => le
    });
    const Me = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function ae(ee) {
      return "" === ee || "string" === typeof ee && Me.test(ee)
    }

    function Re(ee) {
      return "object" === typeof ee && null !== ee && ("earth" === ee.type || Object.entries(ee).every((ee => {
        let [Qe, je] = ee;
        return "type" === Qe || ae(je)
      })))
    }
    const ne = /(?:src|image|image-set|cross-fade)\(/i,
      Ye = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      re = /url\(/gi,
      oe = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Ke = new Set([...oe.map((ee => new URL(ee).origin)), "https://fonts.gstatic.com"]),
      ie = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Ae(ee) {
      var Qe, je;
      if (ee.includes("\\") || ne.test(ee)) return !0;
      const le = [...ee.matchAll(Ye)];
      return le.length !== (null !== (Qe = null === (je = ee.match(re)) || void 0 === je ? void 0 : je.length) && void 0 !== Qe ? Qe : 0) || !le.every((ee => {
        var Qe, je, le;
        let {
          groups: Me
        } = ee;
        return function(ee) {
          try {
            return oe.every((Qe => {
              const je = new URL(ee, Qe);
              return "data:" === je.protocol || Ke.has(je.origin) || ie.has(je.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Qe = null !== (je = null !== (le = null === Me || void 0 === Me ? void 0 : Me.doubleQuoted) && void 0 !== le ? le : null === Me || void 0 === Me ? void 0 : Me.singleQuoted) && void 0 !== je ? je : null === Me || void 0 === Me ? void 0 : Me.unquoted) && void 0 !== Qe ? Qe : "")
      }))
    }

    function we(ee) {
      var Qe, je, le, Me, ne, Ye, re;
      const oe = [...Object.values(null !== (Qe = ee.textureOverrides) && void 0 !== Qe ? Qe : {}), ...Object.values(null !== (je = ee.modelOverrides) && void 0 !== je ? je : {})],
        Ke = [...Object.values(null !== (le = null === (Me = ee.customCss) || void 0 === Me ? void 0 : Me.fontFaces) && void 0 !== le ? le : {}), ...Object.values(null !== (ne = null === (Ye = ee.customCss) || void 0 === Ye ? void 0 : Ye.classStyles) && void 0 !== ne ? ne : {})].flatMap((ee => Object.values(null !== ee && void 0 !== ee ? ee : {})));
      return !oe.every(ae) || !Object.values(null !== (re = ee.skyBoxes) && void 0 !== re ? re : {}).every(Re) || Ke.some((ee => "string" === typeof ee && Ae(ee)))
    }

    function fe(ee, Qe) {
      if (null === ee || "player" === Qe || !we(ee)) return ee;
      const je = {
        ...ee
      };
      return ee.textureOverrides && (je.textureOverrides = Pe(ee.textureOverrides, ae, "texture")), ee.modelOverrides && (je.modelOverrides = Pe(ee.modelOverrides, ae, "model")), ee.skyBoxes && (je.skyBoxes = Pe(ee.skyBoxes, Re, "sky")), ee.customCss && (je.customCss = function(ee) {
        const Qe = ee => Pe(ee, (ee => "string" === typeof ee && !Ae(ee)), "CSS"),
          {
            fontFaces: je,
            classStyles: le
          } = Ne(ee) ? ee : {},
          Me = {};
        for (const [ae, Re] of Object.entries(Ne(le) ? le : {})) Me[ae] = Qe(Re);
        return {
          fontFaces: (Array.isArray(je) ? je : []).map(Qe),
          classStyles: Me
        }
      }(ee.customCss)), je
    }

    function Ne(ee) {
      return "object" === typeof ee && null !== ee && !Array.isArray(ee)
    }

    function Pe(ee, Qe, je) {
      const le = Object.entries(Ne(ee) ? ee : {}),
        Me = le.filter((ee => {
          let [, je] = ee;
          return !Qe(je)
        }));
      if (Me.length > 0) {
        const ee = Me.map((ee => {
          let [Qe] = ee;
          return Qe
        }));
        console.warn(`Ignoring a custom game texture pack's ${je} files that name another site: ${ee.join(", ")}`)
      }
      return Object.fromEntries(le.filter((ee => {
        let [, je] = ee;
        return Qe(je)
      })))
    }
  },
  58386: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => we,
      e: () => pe,
      h: () => me
    });
    var le = je(746),
      Me = je(2740),
      ae = je(5386),
      Re = je(5394),
      ne = je(37317),
      Ye = je(37311),
      re = je(58381),
      oe = je(45266),
      Ke = je(45250),
      ie = je(7104);
    const Ae = {
      pack: null,
      gameSource: null
    };
    class we {
      constructor(ee) {
        this.host = ee, this.ready = void 0, this.state = Ae, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.sw = !1, (0, Re.l)(), this.ready = this.readStored()
      }
      readyWithin(ee) {
        return Promise.race([this.ready, new Promise((Qe => {
          setTimeout(Qe, ee)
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
      onPlayerPackChange(ee) {
        return this.ownListeners.add(ee), () => {
          this.ownListeners.delete(ee)
        }
      }
      isUsingCustomGameTexturePack(ee) {
        return (0, Ke.c)(this.state, ee)
      }
      setGamePackConfirm(ee) {
        this.confirmGamePack = ee
      }
      subscribe(ee) {
        return this.listeners.set(ee, null), this.ready.then((() => {
          this.deliver(ee)
        })), () => {
          this.listeners.delete(ee)
        }
      }
      async setPlayerPack(ee) {
        const Qe = Ne(ee) ? null : ee;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Qe), this.change({
          pack: Qe,
          gameSource: null
        }, !1);
        const je = await this.storePlayerPack(Qe);
        return je && this.announce(), je
      }
      async packForGame(ee, Qe, je) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== je && void 0 !== je ? je : performance.now() + oe.c) - performance.now()));
        const ae = ++this.picks,
          Re = () => this.sw || this.picks !== ae || !Me(),
          ne = () => {
            this.sw || this.picks !== ae || Me() || this.usePlayerPack()
          },
          Ye = (0, le.j)(ee) ? (0, le.p)(ee) : null;
        if (null === Ye) return void this.usePlayerPack();
        let Ke = null,
          Ae = null;
        const we = function(ee) {
          let Qe;
          const je = new Promise(((je, le) => {
            Qe = setTimeout((() => {
              le(new Error(`no answer in ${ee} ms`))
            }), ee)
          }));
          return je.catch((() => {})), {
            passed: je,
            clear: () => {
              clearTimeout(Qe)
            }
          }
        }(2e4);
        try {
          const ee = await Promise.race([Qe.packKey(Ye), we.passed]);
          if (null !== ee && this.onGamePack && this.state.gameSource === ee) return void ne();
          if (null !== ee && ee === this.skippedKey) return void(this.sw || this.picks !== ae || this.usePlayerPack());
          Ke = null === ee ? null : await Promise.race([fe(Ye, ee, Qe), we.passed])
        } catch (me) {
          const ee = !this.sw && this.picks === ae && this.holdsOtherGamePack(Ye);
          this.host.warn(`the texture pack of ${Ye} didn't load: ${ee?"the player's own shows":"the pack in play stays"}`, me), ee && this.usePlayerPack(), ne(), Ae = {
            error: me
          }
        } finally {
          we.clear()
        }
        if (null !== Ae) return void(Re() || this.isUsingCustomGameTexturePack(Ye) || !await this.retryAfterFailure(Ye, Ae.error) || Re() || await this.packForGame(ee, Qe, void 0, Me));
        if (Re()) return void ne();
        null !== Ke && (0, re.l)(Ke.pack) && (this.host.warn(`the texture pack of ${Ye} names files on other sites: the player's own shows`, null), Ke = null);
        const Ne = null !== Ke && null !== this.playerPack && (0, ie.b)(Ke.pack, this.playerPack),
          Pe = null === Ke || Ne || await this.confirmed(Ke.pack, Ye) ? null : Ke.key;
        Re() ? ne() : (null !== Pe && (this.skippedKey = Pe, Ke = null), null === Ke ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Ke.pack,
          gameSource: Ke.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ee) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ee)
      }
      async confirmed(ee, Qe) {
        const je = this.confirmGamePack;
        if (null === je) return !0;
        try {
          return await je(ee, Qe)
        } catch (le) {
          return this.host.warn(`the texture pack prompt of ${Qe} failed: the pack is skipped`, le), !1
        }
      }
      async retryAfterFailure(ee, Qe) {
        var je;
        const le = null === (je = this.confirmGamePack) || void 0 === je ? void 0 : je.failed;
        if (void 0 === le) return !1;
        try {
          return await le(ee, Qe)
        } catch (Qe) {
          return this.host.warn(`the texture pack failure prompt of ${ee} failed: the pack is skipped`, Qe), !1
        }
      }
      async readPlayerPack() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ee && this.ownAnnouncements.delete(ee)) return;
        await this.ready;
        const Qe = this.ownChanges;
        let je;
        try {
          je = await this.host.store.getItem(Re.d, !0)
        } catch (Me) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Me)
        }
        if (this.sw || this.ownChanges !== Qe) return;
        const le = Pe(je);
        (0, ie.e)(le, this.playerPack) || (this.ownChanges++, this.setOwn(le), this.onGamePack || this.change({
          pack: le,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.sw = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ee,
          warn: Qe
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Ye.f)(ee, !0, (ee => {
          Qe("the custom game's texture pack wasn't removed from storage", ee)
        })).then((ee => {
          this.takeOneShot(ee)
        }), (ee => {
          Qe("the custom game's texture pack didn't read: the player's own shows", ee)
        })), ee.getItem(Re.d, !0).then((ee => {
          this.takeStoredOwn(ee)
        }), (ee => {
          Qe("the stored texture pack didn't read: the default pack shows", ee), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ee) {
        var Qe;
        null === ee || this.sw || this.changes > 0 || this.picks > 0 || ((0, re.l)(ee.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ee.pack,
          gameSource: null !== (Qe = ee.source) && void 0 !== Qe ? Qe : ""
        }))
      }
      takeStoredOwn(ee) {
        if (this.playerPicked || this.sw) return;
        if (this.ownChanges++, this.setOwn(Pe(ee)), this.onGamePack) return;
        const Qe = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Qe : this.change(Qe, !1)
      }
      async update() {
        const ee = this.playerPack,
          Qe = null === ee || void 0 === ee ? void 0 : ee.metaData.id;
        if (!ee || !Qe || !this.host.fetchLatest || Qe === Me.b || Qe === Me.o.CUSTOM) return;
        const je = Me.r[Qe];
        if (void 0 === je || ee.metaData.version >= je) return;
        let le;
        try {
          le = Pe(await this.host.fetchLatest(Qe))
        } catch (ae) {
          return void this.host.warn(`texture pack ${Qe} didn't update to version ${je}`, ae)
        }
        null === le || this.sw || this.playerPack !== ee || (this.ownChanges++, this.setOwn(le), this.onGamePack || this.change({
          pack: le,
          gameSource: null
        }, !1), await this.storePlayerPack(le) && this.announce())
      }
      announce() {
        const ee = (0, ne.c)();
        null !== ee && this.ownAnnouncements.add(ee)
      }
      setOwn(ee) {
        this.playerPack = ee;
        for (const je of [...this.ownListeners]) try {
          je()
        } catch (Qe) {
          this.host.warn("a texture pack listener threw", Qe)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(ee) {
        try {
          return null === ee ? (await this.host.store.removeItem(Re.d), !0) : await this.host.store.setItem(Re.d, ee)
        } catch (Qe) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Qe), !1
        }
      }
      change(ee, Qe) {
        if (!this.sw) {
          this.changes++, this.onGamePack = Qe, this.state = ee;
          for (const ee of [...this.listeners.keys()]) this.deliver(ee)
        }
      }
      deliver(ee) {
        if (!this.sw && this.listeners.has(ee) && this.listeners.get(ee) !== this.state) {
          this.listeners.set(ee, this.state);
          try {
            ee(this.state)
          } catch (Qe) {
            this.host.warn("a texture pack listener threw", Qe)
          }
        }
      }
    }
    async function fe(ee, Qe, je) {
      const le = (0, Ye.c)(await je.fetchPack(Qe));
      if (null !== le) return {
        pack: le,
        key: Qe
      };
      const Me = await je.packKey(ee);
      if (null === Me) return null;
      const ae = (0, Ye.c)(await je.fetchPack(Me));
      if (null === ae) throw new Error(`no texture pack at ${Me}`);
      return {
        pack: ae,
        key: Me
      }
    }

    function Ne(ee) {
      return null === ee || ee.metaData.id === Me.b
    }

    function Pe(ee) {
      const Qe = (0, Ye.c)(ee);
      return Ne(Qe) ? null : Qe
    }
    async function me(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ae.e;
      if (null === ee.pack) return null;
      const {
        packAssets: le
      } = await Promise.all([je.e(262), je.e(58)]).then((() => je(68390)));
      return le(ee, Qe)
    }

    function pe(ee) {
      const Qe = (0, Re.r)();
      return null === Qe ? () => {} : (Qe.onmessage = Qe => {
        ee.readPlayerPack((0, ne.g)(Qe.data))
      }, () => {
        Qe.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);