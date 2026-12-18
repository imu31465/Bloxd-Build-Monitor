export const id = 308;
export const ids = [308];
export const modules = {
  39163: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      h: () => ye
    });
    var Me = Ne(6303);

    function qe() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ee = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Pe = new BroadcastChannel(Me.l);
        Pe.postMessage({
          stored: ee
        }), Pe.close()
      } catch {
        return null
      }
      return ee
    }

    function ye(ee) {
      const Pe = "object" === typeof ee && null !== ee ? ee.stored : null;
      return "string" === typeof Pe ? Pe : null
    }
  },
  39154: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      i: () => qe,
      m: () => ye
    });
    var Me = Ne(6303);
    async function qe(ee, Pe, Ne) {
      let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const ye = Ye(await ee.getItem(Me.h, Pe));
      if (null === ye || qe()) return null;
      const te = await ee.getItem(Me.i, Pe);
      return qe() ? null : (await async function(ee) {
        await Promise.all([ee.removeItem(Me.h), ee.removeItem(Me.i)])
      }(ee).catch(Ne), {
        pack: ye,
        source: "string" === typeof te ? te : null
      })
    }

    function ye(ee) {
      return (0, Me.t)() ? Promise.resolve(null) : qe(ee, !1, (ee => {
        console.error("Error removing temporary texture pack: ", ee)
      }), Me.t)
    }

    function Ye(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Pe = ee.metaData;
      return "object" !== typeof Pe || null === Pe || "string" !== typeof Pe.id ? null : ee
    }
  },
  56058: (ee, Pe, Ne) => {
    function Me(ee) {
      return null === ee.gameSource ? "player" : "customGame"
    }
    Ne.d(Pe, {
      c: () => ye,
      e: () => he,
      g: () => me,
      i: () => Me
    });
    const qe = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function ye(ee) {
      return "" === ee || "string" === typeof ee && qe.test(ee)
    }

    function Ye(ee) {
      return "object" === typeof ee && null !== ee && ("earth" === ee.type || Object.entries(ee).every((ee => {
        let [Pe, Ne] = ee;
        return "type" === Pe || ye(Ne)
      })))
    }
    const te = /(?:src|image|image-set|cross-fade)\(/i,
      le = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      se = /url\(/gi,
      Qe = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      xe = new Set([...Qe.map((ee => new URL(ee).origin)), "https://fonts.gstatic.com"]),
      Re = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Le(ee) {
      var Pe, Ne;
      if (ee.includes("\\") || te.test(ee)) return !0;
      const Me = [...ee.matchAll(le)];
      return Me.length !== (null !== (Pe = null === (Ne = ee.match(se)) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Pe ? Pe : 0) || !Me.every((ee => {
        var Pe, Ne, Me;
        let {
          groups: qe
        } = ee;
        return function(ee) {
          try {
            return Qe.every((Pe => {
              const Ne = new URL(ee, Pe);
              return "data:" === Ne.protocol || xe.has(Ne.origin) || Re.has(Ne.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Pe = null !== (Ne = null !== (Me = null === qe || void 0 === qe ? void 0 : qe.doubleQuoted) && void 0 !== Me ? Me : null === qe || void 0 === qe ? void 0 : qe.singleQuoted) && void 0 !== Ne ? Ne : null === qe || void 0 === qe ? void 0 : qe.unquoted) && void 0 !== Pe ? Pe : "")
      }))
    }

    function me(ee) {
      var Pe, Ne, Me, qe, te, le, se;
      const Qe = [...Object.values(null !== (Pe = ee.textureOverrides) && void 0 !== Pe ? Pe : {}), ...Object.values(null !== (Ne = ee.modelOverrides) && void 0 !== Ne ? Ne : {})],
        xe = [...Object.values(null !== (Me = null === (qe = ee.customCss) || void 0 === qe ? void 0 : qe.fontFaces) && void 0 !== Me ? Me : {}), ...Object.values(null !== (te = null === (le = ee.customCss) || void 0 === le ? void 0 : le.classStyles) && void 0 !== te ? te : {})].flatMap((ee => Object.values(null !== ee && void 0 !== ee ? ee : {})));
      return !Qe.every(ye) || !Object.values(null !== (se = ee.skyBoxes) && void 0 !== se ? se : {}).every(Ye) || xe.some((ee => "string" === typeof ee && Le(ee)))
    }

    function he(ee, Pe) {
      if (null === ee || "player" === Pe || !me(ee)) return ee;
      const Ne = {
        ...ee
      };
      return ee.textureOverrides && (Ne.textureOverrides = He(ee.textureOverrides, ye, "texture")), ee.modelOverrides && (Ne.modelOverrides = He(ee.modelOverrides, ye, "model")), ee.skyBoxes && (Ne.skyBoxes = He(ee.skyBoxes, Ye, "sky")), ee.customCss && (Ne.customCss = function(ee) {
        const Pe = ee => He(ee, (ee => "string" === typeof ee && !Le(ee)), "CSS"),
          {
            fontFaces: Ne,
            classStyles: Me
          } = ue(ee) ? ee : {},
          qe = {};
        for (const [ye, Ye] of Object.entries(ue(Me) ? Me : {})) qe[ye] = Pe(Ye);
        return {
          fontFaces: (Array.isArray(Ne) ? Ne : []).map(Pe),
          classStyles: qe
        }
      }(ee.customCss)), Ne
    }

    function ue(ee) {
      return "object" === typeof ee && null !== ee && !Array.isArray(ee)
    }

    function He(ee, Pe, Ne) {
      const Me = Object.entries(ue(ee) ? ee : {}),
        qe = Me.filter((ee => {
          let [, Ne] = ee;
          return !Pe(Ne)
        }));
      if (qe.length > 0) {
        const ee = qe.map((ee => {
          let [Pe] = ee;
          return Pe
        }));
        console.warn(`Ignoring a custom game texture pack's ${Ne} files that name another site: ${ee.join(", ")}`)
      }
      return Object.fromEntries(Me.filter((ee => {
        let [, Ne] = ee;
        return Pe(Ne)
      })))
    }
  },
  56060: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => me,
      h: () => de,
      i: () => Xe
    });
    var Me = Ne(767),
      qe = Ne(3070),
      ye = Ne(6287),
      Ye = Ne(6303),
      te = Ne(39163),
      le = Ne(39154),
      se = Ne(56058),
      Qe = Ne(44022),
      xe = Ne(44e3),
      Re = Ne(8125);
    const Le = {
      pack: null,
      gameSource: null
    };
    class me {
      constructor(ee) {
        this.host = ee, this.ready = void 0, this.state = Le, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.DL = !1, (0, Ye.n)(), this.ready = this.readStored()
      }
      readyWithin(ee) {
        return Promise.race([this.ready, new Promise((Pe => {
          setTimeout(Pe, ee)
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
        return (0, xe.e)(this.state, ee)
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
        const Pe = ue(ee) ? null : ee;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Pe), this.change({
          pack: Pe,
          gameSource: null
        }, !1);
        const Ne = await this.storePlayerPack(Pe);
        return Ne && this.announce(), Ne
      }
      async packForGame(ee, Pe, Ne) {
        let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Ne && void 0 !== Ne ? Ne : performance.now() + Qe.d) - performance.now()));
        const ye = ++this.picks,
          Ye = () => this.DL || this.picks !== ye || !qe(),
          te = () => {
            this.DL || this.picks !== ye || qe() || this.usePlayerPack()
          },
          le = (0, Me.h)(ee) ? (0, Me.w)(ee) : null;
        if (null === le) return void this.usePlayerPack();
        let xe = null,
          Le = null;
        const me = function(ee) {
          let Pe;
          const Ne = new Promise(((Ne, Me) => {
            Pe = setTimeout((() => {
              Me(new Error(`no answer in ${ee} ms`))
            }), ee)
          }));
          return Ne.catch((() => {})), {
            passed: Ne,
            clear: () => {
              clearTimeout(Pe)
            }
          }
        }(2e4);
        try {
          const ee = await Promise.race([Pe.packKey(le), me.passed]);
          if (null !== ee && this.onGamePack && this.state.gameSource === ee) return void te();
          if (null !== ee && ee === this.skippedKey) return void(this.DL || this.picks !== ye || this.usePlayerPack());
          xe = null === ee ? null : await Promise.race([he(le, ee, Pe), me.passed])
        } catch (Xe) {
          const ee = !this.DL && this.picks === ye && this.holdsOtherGamePack(le);
          this.host.warn(`the texture pack of ${le} didn't load: ${ee?"the player's own shows":"the pack in play stays"}`, Xe), ee && this.usePlayerPack(), te(), Le = {
            error: Xe
          }
        } finally {
          me.clear()
        }
        if (null !== Le) return void(Ye() || this.isUsingCustomGameTexturePack(le) || !await this.retryAfterFailure(le, Le.error) || Ye() || await this.packForGame(ee, Pe, void 0, qe));
        if (Ye()) return void te();
        null !== xe && (0, se.g)(xe.pack) && (this.host.warn(`the texture pack of ${le} names files on other sites: the player's own shows`, null), xe = null);
        const ue = null !== xe && null !== this.playerPack && (0, Re.e)(xe.pack, this.playerPack),
          He = null === xe || ue || await this.confirmed(xe.pack, le) ? null : xe.key;
        Ye() ? te() : (null !== He && (this.skippedKey = He, xe = null), null === xe ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: xe.pack,
          gameSource: xe.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ee) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ee)
      }
      async confirmed(ee, Pe) {
        const Ne = this.confirmGamePack;
        if (null === Ne) return !0;
        try {
          return await Ne(ee, Pe)
        } catch (Me) {
          return this.host.warn(`the texture pack prompt of ${Pe} failed: the pack is skipped`, Me), !1
        }
      }
      async retryAfterFailure(ee, Pe) {
        var Ne;
        const Me = null === (Ne = this.confirmGamePack) || void 0 === Ne ? void 0 : Ne.failed;
        if (void 0 === Me) return !1;
        try {
          return await Me(ee, Pe)
        } catch (Pe) {
          return this.host.warn(`the texture pack failure prompt of ${ee} failed: the pack is skipped`, Pe), !1
        }
      }
      async readPlayerPack() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ee && this.ownAnnouncements.delete(ee)) return;
        await this.ready;
        const Pe = this.ownChanges;
        let Ne;
        try {
          Ne = await this.host.store.getItem(Ye.d, !0)
        } catch (qe) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", qe)
        }
        if (this.DL || this.ownChanges !== Pe) return;
        const Me = He(Ne);
        (0, Re.h)(Me, this.playerPack) || (this.ownChanges++, this.setOwn(Me), this.onGamePack || this.change({
          pack: Me,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.DL = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ee,
          warn: Pe
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, le.i)(ee, !0, (ee => {
          Pe("the custom game's texture pack wasn't removed from storage", ee)
        })).then((ee => {
          this.takeOneShot(ee)
        }), (ee => {
          Pe("the custom game's texture pack didn't read: the player's own shows", ee)
        })), ee.getItem(Ye.d, !0).then((ee => {
          this.takeStoredOwn(ee)
        }), (ee => {
          Pe("the stored texture pack didn't read: the default pack shows", ee), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ee) {
        var Pe;
        null === ee || this.DL || this.changes > 0 || this.picks > 0 || ((0, se.g)(ee.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ee.pack,
          gameSource: null !== (Pe = ee.source) && void 0 !== Pe ? Pe : ""
        }))
      }
      takeStoredOwn(ee) {
        if (this.playerPicked || this.DL) return;
        if (this.ownChanges++, this.setOwn(He(ee)), this.onGamePack) return;
        const Pe = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Pe : this.change(Pe, !1)
      }
      async update() {
        const ee = this.playerPack,
          Pe = null === ee || void 0 === ee ? void 0 : ee.metaData.id;
        if (!ee || !Pe || !this.host.fetchLatest || Pe === qe.e || Pe === qe.p.CUSTOM) return;
        const Ne = qe.q[Pe];
        if (void 0 === Ne || ee.metaData.version >= Ne) return;
        let Me;
        try {
          Me = He(await this.host.fetchLatest(Pe))
        } catch (ye) {
          return void this.host.warn(`texture pack ${Pe} didn't update to version ${Ne}`, ye)
        }
        null === Me || this.DL || this.playerPack !== ee || (this.ownChanges++, this.setOwn(Me), this.onGamePack || this.change({
          pack: Me,
          gameSource: null
        }, !1), await this.storePlayerPack(Me) && this.announce())
      }
      announce() {
        const ee = (0, te.e)();
        null !== ee && this.ownAnnouncements.add(ee)
      }
      setOwn(ee) {
        this.playerPack = ee;
        for (const Ne of [...this.ownListeners]) try {
          Ne()
        } catch (Pe) {
          this.host.warn("a texture pack listener threw", Pe)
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
          return null === ee ? (await this.host.store.removeItem(Ye.d), !0) : await this.host.store.setItem(Ye.d, ee)
        } catch (Pe) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Pe), !1
        }
      }
      change(ee, Pe) {
        if (!this.DL) {
          this.changes++, this.onGamePack = Pe, this.state = ee;
          for (const ee of [...this.listeners.keys()]) this.deliver(ee)
        }
      }
      deliver(ee) {
        if (!this.DL && this.listeners.has(ee) && this.listeners.get(ee) !== this.state) {
          this.listeners.set(ee, this.state);
          try {
            ee(this.state)
          } catch (Pe) {
            this.host.warn("a texture pack listener threw", Pe)
          }
        }
      }
    }
    async function he(ee, Pe, Ne) {
      const Me = (0, le.e)(await Ne.fetchPack(Pe));
      if (null !== Me) return {
        pack: Me,
        key: Pe
      };
      const qe = await Ne.packKey(ee);
      if (null === qe) return null;
      const ye = (0, le.e)(await Ne.fetchPack(qe));
      if (null === ye) throw new Error(`no texture pack at ${qe}`);
      return {
        pack: ye,
        key: qe
      }
    }

    function ue(ee) {
      return null === ee || ee.metaData.id === qe.e
    }

    function He(ee) {
      const Pe = (0, le.e)(ee);
      return ue(Pe) ? null : Pe
    }
    async function Xe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ye.b;
      if (null === ee.pack) return null;
      const {
        packAssets: Me
      } = await Ne.e(64).then((() => Ne(66737)));
      return Me(ee, Pe)
    }

    function de(ee) {
      const Pe = (0, Ye.u)();
      return null === Pe ? () => {} : (Pe.onmessage = Pe => {
        ee.readPlayerPack((0, te.h)(Pe.data))
      }, () => {
        Pe.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);