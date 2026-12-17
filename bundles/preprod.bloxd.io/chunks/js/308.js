export const id = 308;
export const ids = [308];
export const modules = {
  39231: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      e: () => HO
    });
    var TO = MO(6173);

    function SO() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const OO = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const DO = new BroadcastChannel(TO.l);
        DO.postMessage({
          stored: OO
        }), DO.close()
      } catch {
        return null
      }
      return OO
    }

    function HO(OO) {
      const DO = "object" === typeof OO && null !== OO ? OO.stored : null;
      return "string" === typeof DO ? DO : null
    }
  },
  39222: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => SO,
      h: () => HO
    });
    var TO = MO(6173);
    async function SO(OO, DO, MO) {
      let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const HO = IO(await OO.getItem(TO.h, DO));
      if (null === HO || SO()) return null;
      const uO = await OO.getItem(TO.k, DO);
      return SO() ? null : (await async function(OO) {
        await Promise.all([OO.removeItem(TO.h), OO.removeItem(TO.k)])
      }(OO).catch(MO), {
        pack: HO,
        source: "string" === typeof uO ? uO : null
      })
    }

    function HO(OO) {
      return (0, TO.s)() ? Promise.resolve(null) : SO(OO, !1, (OO => {
        console.error("Error removing temporary texture pack: ", OO)
      }), TO.s)
    }

    function IO(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const DO = OO.metaData;
      return "object" !== typeof DO || null === DO || "string" !== typeof DO.id ? null : OO
    }
  },
  56543: (OO, DO, MO) => {
    function TO(OO) {
      return null === OO.gameSource ? "player" : "customGame"
    }
    MO.d(DO, {
      d: () => HO,
      e: () => PO,
      f: () => EO,
      i: () => TO
    });
    const SO = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function HO(OO) {
      return "" === OO || "string" === typeof OO && SO.test(OO)
    }

    function IO(OO) {
      return "object" === typeof OO && null !== OO && ("earth" === OO.type || Object.entries(OO).every((OO => {
        let [DO, MO] = OO;
        return "type" === DO || HO(MO)
      })))
    }
    const uO = /(?:src|image|image-set|cross-fade)\(/i,
      kO = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      aO = /url\(/gi,
      QO = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      LO = new Set([...QO.map((OO => new URL(OO).origin)), "https://fonts.gstatic.com"]),
      gO = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function zO(OO) {
      var DO, MO;
      if (OO.includes("\\") || uO.test(OO)) return !0;
      const TO = [...OO.matchAll(kO)];
      return TO.length !== (null !== (DO = null === (MO = OO.match(aO)) || void 0 === MO ? void 0 : MO.length) && void 0 !== DO ? DO : 0) || !TO.every((OO => {
        var DO, MO, TO;
        let {
          groups: SO
        } = OO;
        return function(OO) {
          try {
            return QO.every((DO => {
              const MO = new URL(OO, DO);
              return "data:" === MO.protocol || LO.has(MO.origin) || gO.has(MO.href)
            }))
          } catch {
            return !1
          }
        }(null !== (DO = null !== (MO = null !== (TO = null === SO || void 0 === SO ? void 0 : SO.doubleQuoted) && void 0 !== TO ? TO : null === SO || void 0 === SO ? void 0 : SO.singleQuoted) && void 0 !== MO ? MO : null === SO || void 0 === SO ? void 0 : SO.unquoted) && void 0 !== DO ? DO : "")
      }))
    }

    function EO(OO) {
      var DO, MO, TO, SO, uO, kO, aO;
      const QO = [...Object.values(null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {}), ...Object.values(null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {})],
        LO = [...Object.values(null !== (TO = null === (SO = OO.customCss) || void 0 === SO ? void 0 : SO.fontFaces) && void 0 !== TO ? TO : {}), ...Object.values(null !== (uO = null === (kO = OO.customCss) || void 0 === kO ? void 0 : kO.classStyles) && void 0 !== uO ? uO : {})].flatMap((OO => Object.values(null !== OO && void 0 !== OO ? OO : {})));
      return !QO.every(HO) || !Object.values(null !== (aO = OO.skyBoxes) && void 0 !== aO ? aO : {}).every(IO) || LO.some((OO => "string" === typeof OO && zO(OO)))
    }

    function PO(OO, DO) {
      if (null === OO || "player" === DO || !EO(OO)) return OO;
      const MO = {
        ...OO
      };
      return OO.textureOverrides && (MO.textureOverrides = XO(OO.textureOverrides, HO, "texture")), OO.modelOverrides && (MO.modelOverrides = XO(OO.modelOverrides, HO, "model")), OO.skyBoxes && (MO.skyBoxes = XO(OO.skyBoxes, IO, "sky")), OO.customCss && (MO.customCss = function(OO) {
        const DO = OO => XO(OO, (OO => "string" === typeof OO && !zO(OO)), "CSS"),
          {
            fontFaces: MO,
            classStyles: TO
          } = xO(OO) ? OO : {},
          SO = {};
        for (const [HO, IO] of Object.entries(xO(TO) ? TO : {})) SO[HO] = DO(IO);
        return {
          fontFaces: (Array.isArray(MO) ? MO : []).map(DO),
          classStyles: SO
        }
      }(OO.customCss)), MO
    }

    function xO(OO) {
      return "object" === typeof OO && null !== OO && !Array.isArray(OO)
    }

    function XO(OO, DO, MO) {
      const TO = Object.entries(xO(OO) ? OO : {}),
        SO = TO.filter((OO => {
          let [, MO] = OO;
          return !DO(MO)
        }));
      if (SO.length > 0) {
        const OO = SO.map((OO => {
          let [DO] = OO;
          return DO
        }));
        console.warn(`Ignoring a custom game texture pack's ${MO} files that name another site: ${OO.join(", ")}`)
      }
      return Object.fromEntries(TO.filter((OO => {
        let [, MO] = OO;
        return DO(MO)
      })))
    }
  },
  56549: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => EO,
      f: () => wO,
      j: () => pO
    });
    var TO = MO(685),
      SO = MO(2988),
      HO = MO(6162),
      IO = MO(6173),
      uO = MO(39231),
      kO = MO(39222),
      aO = MO(56543),
      QO = MO(44103),
      LO = MO(44085),
      gO = MO(7954);
    const zO = {
      pack: null,
      gameSource: null
    };
    class EO {
      constructor(OO) {
        this.host = OO, this.ready = void 0, this.state = zO, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Vg = !1, (0, IO.o)(), this.ready = this.readStored()
      }
      readyWithin(OO) {
        return Promise.race([this.ready, new Promise((DO => {
          setTimeout(DO, OO)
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
      onPlayerPackChange(OO) {
        return this.ownListeners.add(OO), () => {
          this.ownListeners.delete(OO)
        }
      }
      isUsingCustomGameTexturePack(OO) {
        return (0, LO.h)(this.state, OO)
      }
      setGamePackConfirm(OO) {
        this.confirmGamePack = OO
      }
      subscribe(OO) {
        return this.listeners.set(OO, null), this.ready.then((() => {
          this.deliver(OO)
        })), () => {
          this.listeners.delete(OO)
        }
      }
      async setPlayerPack(OO) {
        const DO = xO(OO) ? null : OO;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(DO), this.change({
          pack: DO,
          gameSource: null
        }, !1);
        const MO = await this.storePlayerPack(DO);
        return MO && this.announce(), MO
      }
      async packForGame(OO, DO, MO) {
        let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== MO && void 0 !== MO ? MO : performance.now() + QO.c) - performance.now()));
        const HO = ++this.picks,
          IO = () => this.Vg || this.picks !== HO || !SO(),
          uO = () => {
            this.Vg || this.picks !== HO || SO() || this.usePlayerPack()
          },
          kO = (0, TO.m)(OO) ? (0, TO.w)(OO) : null;
        if (null === kO) return void this.usePlayerPack();
        let LO = null,
          zO = null;
        const EO = function(OO) {
          let DO;
          const MO = new Promise(((MO, TO) => {
            DO = setTimeout((() => {
              TO(new Error(`no answer in ${OO} ms`))
            }), OO)
          }));
          return MO.catch((() => {})), {
            passed: MO,
            clear: () => {
              clearTimeout(DO)
            }
          }
        }(2e4);
        try {
          const OO = await Promise.race([DO.packKey(kO), EO.passed]);
          if (null !== OO && this.onGamePack && this.state.gameSource === OO) return void uO();
          if (null !== OO && OO === this.skippedKey) return void(this.Vg || this.picks !== HO || this.usePlayerPack());
          LO = null === OO ? null : await Promise.race([PO(kO, OO, DO), EO.passed])
        } catch (pO) {
          const OO = !this.Vg && this.picks === HO && this.holdsOtherGamePack(kO);
          this.host.warn(`the texture pack of ${kO} didn't load: ${OO?"the player's own shows":"the pack in play stays"}`, pO), OO && this.usePlayerPack(), uO(), zO = {
            error: pO
          }
        } finally {
          EO.clear()
        }
        if (null !== zO) return void(IO() || this.isUsingCustomGameTexturePack(kO) || !await this.retryAfterFailure(kO, zO.error) || IO() || await this.packForGame(OO, DO, void 0, SO));
        if (IO()) return void uO();
        null !== LO && (0, aO.f)(LO.pack) && (this.host.warn(`the texture pack of ${kO} names files on other sites: the player's own shows`, null), LO = null);
        const xO = null !== LO && null !== this.playerPack && (0, gO.e)(LO.pack, this.playerPack),
          XO = null === LO || xO || await this.confirmed(LO.pack, kO) ? null : LO.key;
        IO() ? uO() : (null !== XO && (this.skippedKey = XO, LO = null), null === LO ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: LO.pack,
          gameSource: LO.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(OO) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(OO)
      }
      async confirmed(OO, DO) {
        const MO = this.confirmGamePack;
        if (null === MO) return !0;
        try {
          return await MO(OO, DO)
        } catch (TO) {
          return this.host.warn(`the texture pack prompt of ${DO} failed: the pack is skipped`, TO), !1
        }
      }
      async retryAfterFailure(OO, DO) {
        var MO;
        const TO = null === (MO = this.confirmGamePack) || void 0 === MO ? void 0 : MO.failed;
        if (void 0 === TO) return !1;
        try {
          return await TO(OO, DO)
        } catch (DO) {
          return this.host.warn(`the texture pack failure prompt of ${OO} failed: the pack is skipped`, DO), !1
        }
      }
      async readPlayerPack() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== OO && this.ownAnnouncements.delete(OO)) return;
        await this.ready;
        const DO = this.ownChanges;
        let MO;
        try {
          MO = await this.host.store.getItem(IO.d, !0)
        } catch (SO) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", SO)
        }
        if (this.Vg || this.ownChanges !== DO) return;
        const TO = XO(MO);
        (0, gO.h)(TO, this.playerPack) || (this.ownChanges++, this.setOwn(TO), this.onGamePack || this.change({
          pack: TO,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Vg = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: OO,
          warn: DO
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, kO.g)(OO, !0, (OO => {
          DO("the custom game's texture pack wasn't removed from storage", OO)
        })).then((OO => {
          this.takeOneShot(OO)
        }), (OO => {
          DO("the custom game's texture pack didn't read: the player's own shows", OO)
        })), OO.getItem(IO.d, !0).then((OO => {
          this.takeStoredOwn(OO)
        }), (OO => {
          DO("the stored texture pack didn't read: the default pack shows", OO), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(OO) {
        var DO;
        null === OO || this.Vg || this.changes > 0 || this.picks > 0 || ((0, aO.f)(OO.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: OO.pack,
          gameSource: null !== (DO = OO.source) && void 0 !== DO ? DO : ""
        }))
      }
      takeStoredOwn(OO) {
        if (this.playerPicked || this.Vg) return;
        if (this.ownChanges++, this.setOwn(XO(OO)), this.onGamePack) return;
        const DO = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = DO : this.change(DO, !1)
      }
      async update() {
        const OO = this.playerPack,
          DO = null === OO || void 0 === OO ? void 0 : OO.metaData.id;
        if (!OO || !DO || !this.host.fetchLatest || DO === SO.d || DO === SO.n.CUSTOM) return;
        const MO = SO.r[DO];
        if (void 0 === MO || OO.metaData.version >= MO) return;
        let TO;
        try {
          TO = XO(await this.host.fetchLatest(DO))
        } catch (HO) {
          return void this.host.warn(`texture pack ${DO} didn't update to version ${MO}`, HO)
        }
        null === TO || this.Vg || this.playerPack !== OO || (this.ownChanges++, this.setOwn(TO), this.onGamePack || this.change({
          pack: TO,
          gameSource: null
        }, !1), await this.storePlayerPack(TO) && this.announce())
      }
      announce() {
        const OO = (0, uO.d)();
        null !== OO && this.ownAnnouncements.add(OO)
      }
      setOwn(OO) {
        this.playerPack = OO;
        for (const MO of [...this.ownListeners]) try {
          MO()
        } catch (DO) {
          this.host.warn("a texture pack listener threw", DO)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(OO) {
        try {
          return null === OO ? (await this.host.store.removeItem(IO.d), !0) : await this.host.store.setItem(IO.d, OO)
        } catch (DO) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", DO), !1
        }
      }
      change(OO, DO) {
        if (!this.Vg) {
          this.changes++, this.onGamePack = DO, this.state = OO;
          for (const OO of [...this.listeners.keys()]) this.deliver(OO)
        }
      }
      deliver(OO) {
        if (!this.Vg && this.listeners.has(OO) && this.listeners.get(OO) !== this.state) {
          this.listeners.set(OO, this.state);
          try {
            OO(this.state)
          } catch (DO) {
            this.host.warn("a texture pack listener threw", DO)
          }
        }
      }
    }
    async function PO(OO, DO, MO) {
      const TO = (0, kO.d)(await MO.fetchPack(DO));
      if (null !== TO) return {
        pack: TO,
        key: DO
      };
      const SO = await MO.packKey(OO);
      if (null === SO) return null;
      const HO = (0, kO.d)(await MO.fetchPack(SO));
      if (null === HO) throw new Error(`no texture pack at ${SO}`);
      return {
        pack: HO,
        key: SO
      }
    }

    function xO(OO) {
      return null === OO || OO.metaData.id === SO.d
    }

    function XO(OO) {
      const DO = (0, kO.d)(OO);
      return xO(DO) ? null : DO
    }
    async function pO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO.c;
      if (null === OO.pack) return null;
      const {
        packAssets: TO
      } = await MO.e(64).then((() => MO(67277)));
      return TO(OO, DO)
    }

    function wO(OO) {
      const DO = (0, IO.t)();
      return null === DO ? () => {} : (DO.onmessage = DO => {
        OO.readPlayerPack((0, uO.e)(DO.data))
      }, () => {
        DO.close()
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);