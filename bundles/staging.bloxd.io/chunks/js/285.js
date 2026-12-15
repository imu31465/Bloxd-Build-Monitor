export const id = 285;
export const ids = [285];
export const modules = {
  38442: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      h: () => zO
    });
    var kO = EO(5790);

    function LO() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const OO = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const yO = new BroadcastChannel(kO.m);
        yO.postMessage({
          stored: OO
        }), yO.close()
      } catch {
        return null
      }
      return OO
    }

    function zO(OO) {
      const yO = "object" === typeof OO && null !== OO ? OO.stored : null;
      return "string" === typeof yO ? yO : null
    }
  },
  38433: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      i: () => LO,
      j: () => zO
    });
    var kO = EO(5790);
    async function LO(OO, yO, EO) {
      let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const zO = nO(await OO.getItem(kO.i, yO));
      if (null === zO || LO()) return null;
      const dO = await OO.getItem(kO.l, yO);
      return LO() ? null : (await async function(OO) {
        await Promise.all([OO.removeItem(kO.i), OO.removeItem(kO.l)])
      }(OO).catch(EO), {
        pack: zO,
        source: "string" === typeof dO ? dO : null
      })
    }

    function zO(OO) {
      return (0, kO.t)() ? Promise.resolve(null) : LO(OO, !1, (OO => {
        console.error("Error removing temporary texture pack: ", OO)
      }), kO.t)
    }

    function nO(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const yO = OO.metaData;
      return "object" !== typeof yO || null === yO || "string" !== typeof yO.id ? null : OO
    }
  },
  55462: (OO, yO, EO) => {
    function kO(OO) {
      return null === OO.gameSource ? "player" : "customGame"
    }
    EO.d(yO, {
      b: () => zO,
      c: () => wO,
      e: () => gO,
      f: () => kO
    });
    const LO = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function zO(OO) {
      return "" === OO || "string" === typeof OO && LO.test(OO)
    }

    function nO(OO) {
      return "object" === typeof OO && null !== OO && ("earth" === OO.type || Object.entries(OO).every((OO => {
        let [yO, EO] = OO;
        return "type" === yO || zO(EO)
      })))
    }
    const dO = /(?:src|image|image-set|cross-fade)\(/i,
      BO = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      HO = /url\(/gi,
      QO = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      hO = new Set([...QO.map((OO => new URL(OO).origin)), "https://fonts.gstatic.com"]),
      VO = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function tO(OO) {
      var yO, EO;
      if (OO.includes("\\") || dO.test(OO)) return !0;
      const kO = [...OO.matchAll(BO)];
      return kO.length !== (null !== (yO = null === (EO = OO.match(HO)) || void 0 === EO ? void 0 : EO.length) && void 0 !== yO ? yO : 0) || !kO.every((OO => {
        var yO, EO, kO;
        let {
          groups: LO
        } = OO;
        return function(OO) {
          try {
            return QO.every((yO => {
              const EO = new URL(OO, yO);
              return "data:" === EO.protocol || hO.has(EO.origin) || VO.has(EO.href)
            }))
          } catch {
            return !1
          }
        }(null !== (yO = null !== (EO = null !== (kO = null === LO || void 0 === LO ? void 0 : LO.doubleQuoted) && void 0 !== kO ? kO : null === LO || void 0 === LO ? void 0 : LO.singleQuoted) && void 0 !== EO ? EO : null === LO || void 0 === LO ? void 0 : LO.unquoted) && void 0 !== yO ? yO : "")
      }))
    }

    function gO(OO) {
      var yO, EO, kO, LO, dO, BO, HO;
      const QO = [...Object.values(null !== (yO = OO.textureOverrides) && void 0 !== yO ? yO : {}), ...Object.values(null !== (EO = OO.modelOverrides) && void 0 !== EO ? EO : {})],
        hO = [...Object.values(null !== (kO = null === (LO = OO.customCss) || void 0 === LO ? void 0 : LO.fontFaces) && void 0 !== kO ? kO : {}), ...Object.values(null !== (dO = null === (BO = OO.customCss) || void 0 === BO ? void 0 : BO.classStyles) && void 0 !== dO ? dO : {})].flatMap((OO => Object.values(null !== OO && void 0 !== OO ? OO : {})));
      return !QO.every(zO) || !Object.values(null !== (HO = OO.skyBoxes) && void 0 !== HO ? HO : {}).every(nO) || hO.some((OO => "string" === typeof OO && tO(OO)))
    }

    function wO(OO, yO) {
      if (null === OO || "player" === yO || !gO(OO)) return OO;
      const EO = {
        ...OO
      };
      return OO.textureOverrides && (EO.textureOverrides = DO(OO.textureOverrides, zO, "texture")), OO.modelOverrides && (EO.modelOverrides = DO(OO.modelOverrides, zO, "model")), OO.skyBoxes && (EO.skyBoxes = DO(OO.skyBoxes, nO, "sky")), OO.customCss && (EO.customCss = function(OO) {
        const yO = OO => DO(OO, (OO => "string" === typeof OO && !tO(OO)), "CSS"),
          {
            fontFaces: EO,
            classStyles: kO
          } = bO(OO) ? OO : {},
          LO = {};
        for (const [zO, nO] of Object.entries(bO(kO) ? kO : {})) LO[zO] = yO(nO);
        return {
          fontFaces: (Array.isArray(EO) ? EO : []).map(yO),
          classStyles: LO
        }
      }(OO.customCss)), EO
    }

    function bO(OO) {
      return "object" === typeof OO && null !== OO && !Array.isArray(OO)
    }

    function DO(OO, yO, EO) {
      const kO = Object.entries(bO(OO) ? OO : {}),
        LO = kO.filter((OO => {
          let [, EO] = OO;
          return !yO(EO)
        }));
      if (LO.length > 0) {
        const OO = LO.map((OO => {
          let [yO] = OO;
          return yO
        }));
        console.warn(`Ignoring a custom game texture pack's ${EO} files that name another site: ${OO.join(", ")}`)
      }
      return Object.fromEntries(kO.filter((OO => {
        let [, EO] = OO;
        return yO(EO)
      })))
    }
  },
  55471: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => gO,
      e: () => RO,
      i: () => UO
    });
    var kO = EO(699),
      LO = EO(2799),
      zO = EO(5777),
      nO = EO(5790),
      dO = EO(38442),
      BO = EO(38433),
      HO = EO(55462),
      QO = EO(43138),
      hO = EO(43121),
      VO = EO(7505);
    const tO = {
      pack: null,
      gameSource: null
    };
    class gO {
      constructor(OO) {
        this.host = OO, this.ready = void 0, this.state = tO, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.zt = !1, (0, nO.o)(), this.ready = this.readStored()
      }
      readyWithin(OO) {
        return Promise.race([this.ready, new Promise((yO => {
          setTimeout(yO, OO)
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
        return (0, hO.e)(this.state, OO)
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
        const yO = bO(OO) ? null : OO;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(yO), this.change({
          pack: yO,
          gameSource: null
        }, !1);
        const EO = await this.storePlayerPack(yO);
        return EO && this.announce(), EO
      }
      async packForGame(OO, yO, EO) {
        let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== EO && void 0 !== EO ? EO : performance.now() + QO.b) - performance.now()));
        const zO = ++this.picks,
          nO = () => this.zt || this.picks !== zO || !LO(),
          dO = () => {
            this.zt || this.picks !== zO || LO() || this.usePlayerPack()
          },
          BO = (0, kO.k)(OO) ? (0, kO.r)(OO) : null;
        if (null === BO) return void this.usePlayerPack();
        let hO = null,
          tO = null;
        const gO = function(OO) {
          let yO;
          const EO = new Promise(((EO, kO) => {
            yO = setTimeout((() => {
              kO(new Error(`no answer in ${OO} ms`))
            }), OO)
          }));
          return EO.catch((() => {})), {
            passed: EO,
            clear: () => {
              clearTimeout(yO)
            }
          }
        }(2e4);
        try {
          const OO = await Promise.race([yO.packKey(BO), gO.passed]);
          if (null !== OO && this.onGamePack && this.state.gameSource === OO) return void dO();
          if (null !== OO && OO === this.skippedKey) return void(this.zt || this.picks !== zO || this.usePlayerPack());
          hO = null === OO ? null : await Promise.race([wO(BO, OO, yO), gO.passed])
        } catch (UO) {
          const OO = !this.zt && this.picks === zO && this.holdsOtherGamePack(BO);
          this.host.warn(`the texture pack of ${BO} didn't load: ${OO?"the player's own shows":"the pack in play stays"}`, UO), OO && this.usePlayerPack(), dO(), tO = {
            error: UO
          }
        } finally {
          gO.clear()
        }
        if (null !== tO) return void(nO() || this.isUsingCustomGameTexturePack(BO) || !await this.retryAfterFailure(BO, tO.error) || nO() || await this.packForGame(OO, yO, void 0, LO));
        if (nO()) return void dO();
        null !== hO && (0, HO.e)(hO.pack) && (this.host.warn(`the texture pack of ${BO} names files on other sites: the player's own shows`, null), hO = null);
        const bO = null !== hO && null !== this.playerPack && (0, VO.d)(hO.pack, this.playerPack),
          DO = null === hO || bO || await this.confirmed(hO.pack, BO) ? null : hO.key;
        nO() ? dO() : (null !== DO && (this.skippedKey = DO, hO = null), null === hO ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: hO.pack,
          gameSource: hO.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(OO) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(OO)
      }
      async confirmed(OO, yO) {
        const EO = this.confirmGamePack;
        if (null === EO) return !0;
        try {
          return await EO(OO, yO)
        } catch (kO) {
          return this.host.warn(`the texture pack prompt of ${yO} failed: the pack is skipped`, kO), !1
        }
      }
      async retryAfterFailure(OO, yO) {
        var EO;
        const kO = null === (EO = this.confirmGamePack) || void 0 === EO ? void 0 : EO.failed;
        if (void 0 === kO) return !1;
        try {
          return await kO(OO, yO)
        } catch (yO) {
          return this.host.warn(`the texture pack failure prompt of ${OO} failed: the pack is skipped`, yO), !1
        }
      }
      async readPlayerPack() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== OO && this.ownAnnouncements.delete(OO)) return;
        await this.ready;
        const yO = this.ownChanges;
        let EO;
        try {
          EO = await this.host.store.getItem(nO.e, !0)
        } catch (LO) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", LO)
        }
        if (this.zt || this.ownChanges !== yO) return;
        const kO = DO(EO);
        (0, VO.f)(kO, this.playerPack) || (this.ownChanges++, this.setOwn(kO), this.onGamePack || this.change({
          pack: kO,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.zt = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: OO,
          warn: yO
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, BO.i)(OO, !0, (OO => {
          yO("the custom game's texture pack wasn't removed from storage", OO)
        })).then((OO => {
          this.takeOneShot(OO)
        }), (OO => {
          yO("the custom game's texture pack didn't read: the player's own shows", OO)
        })), OO.getItem(nO.e, !0).then((OO => {
          this.takeStoredOwn(OO)
        }), (OO => {
          yO("the stored texture pack didn't read: the default pack shows", OO), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(OO) {
        var yO;
        null === OO || this.zt || this.changes > 0 || this.picks > 0 || ((0, HO.e)(OO.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: OO.pack,
          gameSource: null !== (yO = OO.source) && void 0 !== yO ? yO : ""
        }))
      }
      takeStoredOwn(OO) {
        if (this.playerPicked || this.zt) return;
        if (this.ownChanges++, this.setOwn(DO(OO)), this.onGamePack) return;
        const yO = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = yO : this.change(yO, !1)
      }
      async update() {
        const OO = this.playerPack,
          yO = null === OO || void 0 === OO ? void 0 : OO.metaData.id;
        if (!OO || !yO || !this.host.fetchLatest || yO === LO.b || yO === LO.n.CUSTOM) return;
        const EO = LO.q[yO];
        if (void 0 === EO || OO.metaData.version >= EO) return;
        let kO;
        try {
          kO = DO(await this.host.fetchLatest(yO))
        } catch (zO) {
          return void this.host.warn(`texture pack ${yO} didn't update to version ${EO}`, zO)
        }
        null === kO || this.zt || this.playerPack !== OO || (this.ownChanges++, this.setOwn(kO), this.onGamePack || this.change({
          pack: kO,
          gameSource: null
        }, !1), await this.storePlayerPack(kO) && this.announce())
      }
      announce() {
        const OO = (0, dO.e)();
        null !== OO && this.ownAnnouncements.add(OO)
      }
      setOwn(OO) {
        this.playerPack = OO;
        for (const EO of [...this.ownListeners]) try {
          EO()
        } catch (yO) {
          this.host.warn("a texture pack listener threw", yO)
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
          return null === OO ? (await this.host.store.removeItem(nO.e), !0) : await this.host.store.setItem(nO.e, OO)
        } catch (yO) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", yO), !1
        }
      }
      change(OO, yO) {
        if (!this.zt) {
          this.changes++, this.onGamePack = yO, this.state = OO;
          for (const OO of [...this.listeners.keys()]) this.deliver(OO)
        }
      }
      deliver(OO) {
        if (!this.zt && this.listeners.has(OO) && this.listeners.get(OO) !== this.state) {
          this.listeners.set(OO, this.state);
          try {
            OO(this.state)
          } catch (yO) {
            this.host.warn("a texture pack listener threw", yO)
          }
        }
      }
    }
    async function wO(OO, yO, EO) {
      const kO = (0, BO.e)(await EO.fetchPack(yO));
      if (null !== kO) return {
        pack: kO,
        key: yO
      };
      const LO = await EO.packKey(OO);
      if (null === LO) return null;
      const zO = (0, BO.e)(await EO.fetchPack(LO));
      if (null === zO) throw new Error(`no texture pack at ${LO}`);
      return {
        pack: zO,
        key: LO
      }
    }

    function bO(OO) {
      return null === OO || OO.metaData.id === LO.b
    }

    function DO(OO) {
      const yO = (0, BO.e)(OO);
      return bO(yO) ? null : yO
    }
    async function UO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO.c;
      if (null === OO.pack) return null;
      const {
        packAssets: kO
      } = await Promise.all([EO.e(287), EO.e(59)]).then((() => EO(65992)));
      return kO(OO, yO)
    }

    function RO(OO) {
      const yO = (0, nO.w)();
      return null === yO ? () => {} : (yO.onmessage = yO => {
        OO.readPlayerPack((0, dO.h)(yO.data))
      }, () => {
        yO.close()
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);