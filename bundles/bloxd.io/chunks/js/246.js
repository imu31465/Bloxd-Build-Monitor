export const id = 246;
export const ids = [246];
export const modules = {
  36312: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      f: () => Ee
    });
    var Be = Pe(4704);

    function fe() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ee = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Me = new BroadcastChannel(Be.k);
        Me.postMessage({
          stored: ee
        }), Me.close()
      } catch {
        return null
      }
      return ee
    }

    function Ee(ee) {
      const Me = "object" === typeof ee && null !== ee ? ee.stored : null;
      return "string" === typeof Me ? Me : null
    }
  },
  36310: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => fe,
      i: () => Ee
    });
    var Be = Pe(4704);
    async function fe(ee, Me, Pe) {
      let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Ee = Ne(await ee.getItem(Be.f, Me));
      if (null === Ee || fe()) return null;
      const Qe = await ee.getItem(Be.g, Me);
      return fe() ? null : (await async function(ee) {
        await Promise.all([ee.removeItem(Be.f), ee.removeItem(Be.g)])
      }(ee).catch(Pe), {
        pack: Ee,
        source: "string" === typeof Qe ? Qe : null
      })
    }

    function Ee(ee) {
      return (0, Be.t)() ? Promise.resolve(null) : fe(ee, !1, (ee => {
        console.error("Error removing temporary texture pack: ", ee)
      }), Be.t)
    }

    function Ne(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Me = ee.metaData;
      return "object" !== typeof Me || null === Me || "string" !== typeof Me.id ? null : ee
    }
  },
  56322: (ee, Me, Pe) => {
    function Be(ee) {
      return null === ee.gameSource ? "player" : "customGame"
    }
    Pe.d(Me, {
      d: () => Ee,
      e: () => me,
      h: () => de,
      k: () => Be
    });
    const fe = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Ee(ee) {
      return "" === ee || "string" === typeof ee && fe.test(ee)
    }

    function Ne(ee) {
      return "object" === typeof ee && null !== ee && ("earth" === ee.type || Object.entries(ee).every((ee => {
        let [Me, Pe] = ee;
        return "type" === Me || Ee(Pe)
      })))
    }
    const Qe = /(?:src|image|image-set|cross-fade)\(/i,
      Fe = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      ge = /url\(/gi,
      Ue = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Ke = new Set([...Ue.map((ee => new URL(ee).origin)), "https://fonts.gstatic.com"]),
      ke = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function ie(ee) {
      var Me, Pe;
      if (ee.includes("\\") || Qe.test(ee)) return !0;
      const Be = [...ee.matchAll(Fe)];
      return Be.length !== (null !== (Me = null === (Pe = ee.match(ge)) || void 0 === Pe ? void 0 : Pe.length) && void 0 !== Me ? Me : 0) || !Be.every((ee => {
        var Me, Pe, Be;
        let {
          groups: fe
        } = ee;
        return function(ee) {
          try {
            return Ue.every((Me => {
              const Pe = new URL(ee, Me);
              return "data:" === Pe.protocol || Ke.has(Pe.origin) || ke.has(Pe.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Me = null !== (Pe = null !== (Be = null === fe || void 0 === fe ? void 0 : fe.doubleQuoted) && void 0 !== Be ? Be : null === fe || void 0 === fe ? void 0 : fe.singleQuoted) && void 0 !== Pe ? Pe : null === fe || void 0 === fe ? void 0 : fe.unquoted) && void 0 !== Me ? Me : "")
      }))
    }

    function de(ee) {
      var Me, Pe, Be, fe, Qe, Fe, ge;
      const Ue = [...Object.values(null !== (Me = ee.textureOverrides) && void 0 !== Me ? Me : {}), ...Object.values(null !== (Pe = ee.modelOverrides) && void 0 !== Pe ? Pe : {})],
        Ke = [...Object.values(null !== (Be = null === (fe = ee.customCss) || void 0 === fe ? void 0 : fe.fontFaces) && void 0 !== Be ? Be : {}), ...Object.values(null !== (Qe = null === (Fe = ee.customCss) || void 0 === Fe ? void 0 : Fe.classStyles) && void 0 !== Qe ? Qe : {})].flatMap((ee => Object.values(null !== ee && void 0 !== ee ? ee : {})));
      return !Ue.every(Ee) || !Object.values(null !== (ge = ee.skyBoxes) && void 0 !== ge ? ge : {}).every(Ne) || Ke.some((ee => "string" === typeof ee && ie(ee)))
    }

    function me(ee, Me) {
      if (null === ee || "player" === Me || !de(ee)) return ee;
      const Pe = {
        ...ee
      };
      return ee.textureOverrides && (Pe.textureOverrides = Re(ee.textureOverrides, Ee, "texture")), ee.modelOverrides && (Pe.modelOverrides = Re(ee.modelOverrides, Ee, "model")), ee.skyBoxes && (Pe.skyBoxes = Re(ee.skyBoxes, Ne, "sky")), ee.customCss && (Pe.customCss = function(ee) {
        const Me = ee => Re(ee, (ee => "string" === typeof ee && !ie(ee)), "CSS"),
          {
            fontFaces: Pe,
            classStyles: Be
          } = Oe(ee) ? ee : {},
          fe = {};
        for (const [Ee, Ne] of Object.entries(Oe(Be) ? Be : {})) fe[Ee] = Me(Ne);
        return {
          fontFaces: (Array.isArray(Pe) ? Pe : []).map(Me),
          classStyles: fe
        }
      }(ee.customCss)), Pe
    }

    function Oe(ee) {
      return "object" === typeof ee && null !== ee && !Array.isArray(ee)
    }

    function Re(ee, Me, Pe) {
      const Be = Object.entries(Oe(ee) ? ee : {}),
        fe = Be.filter((ee => {
          let [, Pe] = ee;
          return !Me(Pe)
        }));
      if (fe.length > 0) {
        const ee = fe.map((ee => {
          let [Me] = ee;
          return Me
        }));
        console.warn(`Ignoring a custom game texture pack's ${Pe} files that name another site: ${ee.join(", ")}`)
      }
      return Object.fromEntries(Be.filter((ee => {
        let [, Pe] = ee;
        return Me(Pe)
      })))
    }
  },
  56324: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => de,
      d: () => Ze,
      h: () => ue
    });
    var Be = Pe(1211),
      fe = Pe(2535),
      Ee = Pe(4691),
      Ne = Pe(4704),
      Qe = Pe(36312),
      Fe = Pe(36310),
      ge = Pe(56322),
      Ue = Pe(43808),
      Ke = Pe(43789),
      ke = Pe(6220);
    const ie = {
      pack: null,
      gameSource: null
    };
    class de {
      constructor(ee) {
        this.host = ee, this.ready = void 0, this.state = ie, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Jd = !1, (0, Ne.o)(), this.ready = this.readStored()
      }
      readyWithin(ee) {
        return Promise.race([this.ready, new Promise((Me => {
          setTimeout(Me, ee)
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
        return (0, Ke.h)(this.state, ee)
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
        const Me = Oe(ee) ? null : ee;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Me), this.change({
          pack: Me,
          gameSource: null
        }, !1);
        const Pe = await this.storePlayerPack(Me);
        return Pe && this.announce(), Pe
      }
      async packForGame(ee, Me, Pe) {
        let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Pe && void 0 !== Pe ? Pe : performance.now() + Ue.e) - performance.now()));
        const Ee = ++this.picks,
          Ne = () => this.Jd || this.picks !== Ee || !fe(),
          Qe = () => {
            this.Jd || this.picks !== Ee || fe() || this.usePlayerPack()
          },
          Fe = (0, Be.m)(ee) ? (0, Be.s)(ee) : null;
        if (null === Fe) return void this.usePlayerPack();
        let Ke = null,
          ie = null;
        const de = function(ee) {
          let Me;
          const Pe = new Promise(((Pe, Be) => {
            Me = setTimeout((() => {
              Be(new Error(`no answer in ${ee} ms`))
            }), ee)
          }));
          return Pe.catch((() => {})), {
            passed: Pe,
            clear: () => {
              clearTimeout(Me)
            }
          }
        }(2e4);
        try {
          const ee = await Promise.race([Me.packKey(Fe), de.passed]);
          if (null !== ee && this.onGamePack && this.state.gameSource === ee) return void Qe();
          if (null !== ee && ee === this.skippedKey) return void(this.Jd || this.picks !== Ee || this.usePlayerPack());
          Ke = null === ee ? null : await Promise.race([me(Fe, ee, Me), de.passed])
        } catch (ue) {
          const ee = !this.Jd && this.picks === Ee && this.holdsOtherGamePack(Fe);
          this.host.warn(`the texture pack of ${Fe} didn't load: ${ee?"the player's own shows":"the pack in play stays"}`, ue), ee && this.usePlayerPack(), Qe(), ie = {
            error: ue
          }
        } finally {
          de.clear()
        }
        if (null !== ie) return void(Ne() || this.isUsingCustomGameTexturePack(Fe) || !await this.retryAfterFailure(Fe, ie.error) || Ne() || await this.packForGame(ee, Me, void 0, fe));
        if (Ne()) return void Qe();
        null !== Ke && (0, ge.h)(Ke.pack) && (this.host.warn(`the texture pack of ${Fe} names files on other sites: the player's own shows`, null), Ke = null);
        const Oe = null !== Ke && null !== this.playerPack && (0, ke.d)(Ke.pack, this.playerPack),
          Re = null === Ke || Oe || await this.confirmed(Ke.pack, Fe) ? null : Ke.key;
        Ne() ? Qe() : (null !== Re && (this.skippedKey = Re, Ke = null), null === Ke ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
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
      async confirmed(ee, Me) {
        const Pe = this.confirmGamePack;
        if (null === Pe) return !0;
        try {
          return await Pe(ee, Me)
        } catch (Be) {
          return this.host.warn(`the texture pack prompt of ${Me} failed: the pack is skipped`, Be), !1
        }
      }
      async retryAfterFailure(ee, Me) {
        var Pe;
        const Be = null === (Pe = this.confirmGamePack) || void 0 === Pe ? void 0 : Pe.failed;
        if (void 0 === Be) return !1;
        try {
          return await Be(ee, Me)
        } catch (Me) {
          return this.host.warn(`the texture pack failure prompt of ${ee} failed: the pack is skipped`, Me), !1
        }
      }
      async readPlayerPack() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ee && this.ownAnnouncements.delete(ee)) return;
        await this.ready;
        const Me = this.ownChanges;
        let Pe;
        try {
          Pe = await this.host.store.getItem(Ne.e, !0)
        } catch (fe) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", fe)
        }
        if (this.Jd || this.ownChanges !== Me) return;
        const Be = Re(Pe);
        (0, ke.e)(Be, this.playerPack) || (this.ownChanges++, this.setOwn(Be), this.onGamePack || this.change({
          pack: Be,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Jd = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ee,
          warn: Me
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Fe.g)(ee, !0, (ee => {
          Me("the custom game's texture pack wasn't removed from storage", ee)
        })).then((ee => {
          this.takeOneShot(ee)
        }), (ee => {
          Me("the custom game's texture pack didn't read: the player's own shows", ee)
        })), ee.getItem(Ne.e, !0).then((ee => {
          this.takeStoredOwn(ee)
        }), (ee => {
          Me("the stored texture pack didn't read: the default pack shows", ee), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ee) {
        var Me;
        null === ee || this.Jd || this.changes > 0 || this.picks > 0 || ((0, ge.h)(ee.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ee.pack,
          gameSource: null !== (Me = ee.source) && void 0 !== Me ? Me : ""
        }))
      }
      takeStoredOwn(ee) {
        if (this.playerPicked || this.Jd) return;
        if (this.ownChanges++, this.setOwn(Re(ee)), this.onGamePack) return;
        const Me = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Me : this.change(Me, !1)
      }
      async update() {
        const ee = this.playerPack,
          Me = null === ee || void 0 === ee ? void 0 : ee.metaData.id;
        if (!ee || !Me || !this.host.fetchLatest || Me === fe.b || Me === fe.o.CUSTOM) return;
        const Pe = fe.r[Me];
        if (void 0 === Pe || ee.metaData.version >= Pe) return;
        let Be;
        try {
          Be = Re(await this.host.fetchLatest(Me))
        } catch (Ee) {
          return void this.host.warn(`texture pack ${Me} didn't update to version ${Pe}`, Ee)
        }
        null === Be || this.Jd || this.playerPack !== ee || (this.ownChanges++, this.setOwn(Be), this.onGamePack || this.change({
          pack: Be,
          gameSource: null
        }, !1), await this.storePlayerPack(Be) && this.announce())
      }
      announce() {
        const ee = (0, Qe.c)();
        null !== ee && this.ownAnnouncements.add(ee)
      }
      setOwn(ee) {
        this.playerPack = ee;
        for (const Pe of [...this.ownListeners]) try {
          Pe()
        } catch (Me) {
          this.host.warn("a texture pack listener threw", Me)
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
          return null === ee ? (await this.host.store.removeItem(Ne.e), !0) : await this.host.store.setItem(Ne.e, ee)
        } catch (Me) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Me), !1
        }
      }
      change(ee, Me) {
        if (!this.Jd) {
          this.changes++, this.onGamePack = Me, this.state = ee;
          for (const ee of [...this.listeners.keys()]) this.deliver(ee)
        }
      }
      deliver(ee) {
        if (!this.Jd && this.listeners.has(ee) && this.listeners.get(ee) !== this.state) {
          this.listeners.set(ee, this.state);
          try {
            ee(this.state)
          } catch (Me) {
            this.host.warn("a texture pack listener threw", Me)
          }
        }
      }
    }
    async function me(ee, Me, Pe) {
      const Be = (0, Fe.e)(await Pe.fetchPack(Me));
      if (null !== Be) return {
        pack: Be,
        key: Me
      };
      const fe = await Pe.packKey(ee);
      if (null === fe) return null;
      const Ee = (0, Fe.e)(await Pe.fetchPack(fe));
      if (null === Ee) throw new Error(`no texture pack at ${fe}`);
      return {
        pack: Ee,
        key: fe
      }
    }

    function Oe(ee) {
      return null === ee || ee.metaData.id === fe.b
    }

    function Re(ee) {
      const Me = (0, Fe.e)(ee);
      return Oe(Me) ? null : Me
    }
    async function ue(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ee.c;
      if (null === ee.pack) return null;
      const {
        packAssets: Be
      } = await Promise.all([Pe.e(248), Pe.e(56)]).then((() => Pe(66208)));
      return Be(ee, Me)
    }

    function Ze(ee) {
      const Me = (0, Ne.v)();
      return null === Me ? () => {} : (Me.onmessage = Me => {
        ee.readPlayerPack((0, Qe.f)(Me.data))
      }, () => {
        Me.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);