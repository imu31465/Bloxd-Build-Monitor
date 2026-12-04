export const id = 256;
export const ids = [256];
export const modules = {
  36670: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      e: () => AF
    });
    var KF = IF(5051);

    function sF() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const FF = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const cF = new BroadcastChannel(KF.i);
        cF.postMessage({
          stored: FF
        }), cF.close()
      } catch {
        return null
      }
      return FF
    }

    function AF(FF) {
      const cF = "object" === typeof FF && null !== FF ? FF.stored : null;
      return "string" === typeof cF ? cF : null
    }
  },
  36664: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      g: () => sF,
      k: () => AF
    });
    var KF = IF(5051);
    async function sF(FF, cF, IF) {
      let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const AF = uF(await FF.getItem(KF.f, cF));
      if (null === AF || sF()) return null;
      const iF = await FF.getItem(KF.g, cF);
      return sF() ? null : (await async function(FF) {
        await Promise.all([FF.removeItem(KF.f), FF.removeItem(KF.g)])
      }(FF).catch(IF), {
        pack: AF,
        source: "string" === typeof iF ? iF : null
      })
    }

    function AF(FF) {
      return (0, KF.p)() ? Promise.resolve(null) : sF(FF, !1, (FF => {
        console.error("Error removing temporary texture pack: ", FF)
      }), KF.p)
    }

    function uF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const cF = FF.metaData;
      return "object" !== typeof cF || null === cF || "string" !== typeof cF.id ? null : FF
    }
  },
  57449: (FF, cF, IF) => {
    function KF(FF) {
      return null === FF.gameSource ? "player" : "customGame"
    }
    IF.d(cF, {
      c: () => AF,
      e: () => zF,
      i: () => YF,
      k: () => KF
    });
    const sF = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function AF(FF) {
      return "" === FF || "string" === typeof FF && sF.test(FF)
    }

    function uF(FF) {
      return "object" === typeof FF && null !== FF && ("earth" === FF.type || Object.entries(FF).every((FF => {
        let [cF, IF] = FF;
        return "type" === cF || AF(IF)
      })))
    }
    const iF = /(?:src|image|image-set|cross-fade)\(/i,
      bF = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      oF = /url\(/gi,
      rF = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      GF = new Set([...rF.map((FF => new URL(FF).origin)), "https://fonts.gstatic.com"]),
      kF = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function QF(FF) {
      var cF, IF;
      if (FF.includes("\\") || iF.test(FF)) return !0;
      const KF = [...FF.matchAll(bF)];
      return KF.length !== (null !== (cF = null === (IF = FF.match(oF)) || void 0 === IF ? void 0 : IF.length) && void 0 !== cF ? cF : 0) || !KF.every((FF => {
        var cF, IF, KF;
        let {
          groups: sF
        } = FF;
        return function(FF) {
          try {
            return rF.every((cF => {
              const IF = new URL(FF, cF);
              return "data:" === IF.protocol || GF.has(IF.origin) || kF.has(IF.href)
            }))
          } catch {
            return !1
          }
        }(null !== (cF = null !== (IF = null !== (KF = null === sF || void 0 === sF ? void 0 : sF.doubleQuoted) && void 0 !== KF ? KF : null === sF || void 0 === sF ? void 0 : sF.singleQuoted) && void 0 !== IF ? IF : null === sF || void 0 === sF ? void 0 : sF.unquoted) && void 0 !== cF ? cF : "")
      }))
    }

    function YF(FF) {
      var cF, IF, KF, sF, iF, bF, oF;
      const rF = [...Object.values(null !== (cF = FF.textureOverrides) && void 0 !== cF ? cF : {}), ...Object.values(null !== (IF = FF.modelOverrides) && void 0 !== IF ? IF : {})],
        GF = [...Object.values(null !== (KF = null === (sF = FF.customCss) || void 0 === sF ? void 0 : sF.fontFaces) && void 0 !== KF ? KF : {}), ...Object.values(null !== (iF = null === (bF = FF.customCss) || void 0 === bF ? void 0 : bF.classStyles) && void 0 !== iF ? iF : {})].flatMap((FF => Object.values(null !== FF && void 0 !== FF ? FF : {})));
      return !rF.every(AF) || !Object.values(null !== (oF = FF.skyBoxes) && void 0 !== oF ? oF : {}).every(uF) || GF.some((FF => "string" === typeof FF && QF(FF)))
    }

    function zF(FF, cF) {
      if (null === FF || "player" === cF || !YF(FF)) return FF;
      const IF = {
        ...FF
      };
      return FF.textureOverrides && (IF.textureOverrides = JF(FF.textureOverrides, AF, "texture")), FF.modelOverrides && (IF.modelOverrides = JF(FF.modelOverrides, AF, "model")), FF.skyBoxes && (IF.skyBoxes = JF(FF.skyBoxes, uF, "sky")), FF.customCss && (IF.customCss = function(FF) {
        const cF = FF => JF(FF, (FF => "string" === typeof FF && !QF(FF)), "CSS"),
          {
            fontFaces: IF,
            classStyles: KF
          } = BF(FF) ? FF : {},
          sF = {};
        for (const [AF, uF] of Object.entries(BF(KF) ? KF : {})) sF[AF] = cF(uF);
        return {
          fontFaces: (Array.isArray(IF) ? IF : []).map(cF),
          classStyles: sF
        }
      }(FF.customCss)), IF
    }

    function BF(FF) {
      return "object" === typeof FF && null !== FF && !Array.isArray(FF)
    }

    function JF(FF, cF, IF) {
      const KF = Object.entries(BF(FF) ? FF : {}),
        sF = KF.filter((FF => {
          let [, IF] = FF;
          return !cF(IF)
        }));
      if (sF.length > 0) {
        const FF = sF.map((FF => {
          let [cF] = FF;
          return cF
        }));
        console.warn(`Ignoring a custom game texture pack's ${IF} files that name another site: ${FF.join(", ")}`)
      }
      return Object.fromEntries(KF.filter((FF => {
        let [, IF] = FF;
        return cF(IF)
      })))
    }
  },
  57458: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => YF,
      f: () => VF,
      g: () => SF
    });
    var KF = IF(759),
      sF = IF(2639),
      AF = IF(5045),
      uF = IF(5051),
      iF = IF(36670),
      bF = IF(36664),
      oF = IF(57449),
      rF = IF(44241),
      GF = IF(44227),
      kF = IF(6771);
    const QF = {
      pack: null,
      gameSource: null
    };
    class YF {
      constructor(FF) {
        this.host = FF, this.ready = void 0, this.state = QF, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.lY = !1, (0, uF.k)(), this.ready = this.readStored()
      }
      readyWithin(FF) {
        return Promise.race([this.ready, new Promise((cF => {
          setTimeout(cF, FF)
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
      onPlayerPackChange(FF) {
        return this.ownListeners.add(FF), () => {
          this.ownListeners.delete(FF)
        }
      }
      isUsingCustomGameTexturePack(FF) {
        return (0, GF.i)(this.state, FF)
      }
      setGamePackConfirm(FF) {
        this.confirmGamePack = FF
      }
      subscribe(FF) {
        return this.listeners.set(FF, null), this.ready.then((() => {
          this.deliver(FF)
        })), () => {
          this.listeners.delete(FF)
        }
      }
      async setPlayerPack(FF) {
        const cF = BF(FF) ? null : FF;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(cF), this.change({
          pack: cF,
          gameSource: null
        }, !1);
        const IF = await this.storePlayerPack(cF);
        return IF && this.announce(), IF
      }
      async packForGame(FF, cF, IF) {
        let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== IF && void 0 !== IF ? IF : performance.now() + rF.b) - performance.now()));
        const AF = ++this.picks,
          uF = () => this.lY || this.picks !== AF || !sF(),
          iF = () => {
            this.lY || this.picks !== AF || sF() || this.usePlayerPack()
          },
          bF = (0, KF.l)(FF) ? (0, KF.q)(FF) : null;
        if (null === bF) return void this.usePlayerPack();
        let GF = null,
          QF = null;
        const YF = function(FF) {
          let cF;
          const IF = new Promise(((IF, KF) => {
            cF = setTimeout((() => {
              KF(new Error(`no answer in ${FF} ms`))
            }), FF)
          }));
          return IF.catch((() => {})), {
            passed: IF,
            clear: () => {
              clearTimeout(cF)
            }
          }
        }(2e4);
        try {
          const FF = await Promise.race([cF.packKey(bF), YF.passed]);
          if (null !== FF && this.onGamePack && this.state.gameSource === FF) return void iF();
          if (null !== FF && FF === this.skippedKey) return void(this.lY || this.picks !== AF || this.usePlayerPack());
          GF = null === FF ? null : await Promise.race([zF(bF, FF, cF), YF.passed])
        } catch (SF) {
          const FF = !this.lY && this.picks === AF && this.holdsOtherGamePack(bF);
          this.host.warn(`the texture pack of ${bF} didn't load: ${FF?"the player's own shows":"the pack in play stays"}`, SF), FF && this.usePlayerPack(), iF(), QF = {
            error: SF
          }
        } finally {
          YF.clear()
        }
        if (null !== QF) return void(uF() || this.isUsingCustomGameTexturePack(bF) || !await this.retryAfterFailure(bF, QF.error) || uF() || await this.packForGame(FF, cF, void 0, sF));
        if (uF()) return void iF();
        null !== GF && (0, oF.i)(GF.pack) && (this.host.warn(`the texture pack of ${bF} names files on other sites: the player's own shows`, null), GF = null);
        const BF = null !== GF && null !== this.playerPack && (0, kF.d)(GF.pack, this.playerPack),
          JF = null === GF || BF || await this.confirmed(GF.pack, bF) ? null : GF.key;
        uF() ? iF() : (null !== JF && (this.skippedKey = JF, GF = null), null === GF ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: GF.pack,
          gameSource: GF.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(FF) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(FF)
      }
      async confirmed(FF, cF) {
        const IF = this.confirmGamePack;
        if (null === IF) return !0;
        try {
          return await IF(FF, cF)
        } catch (KF) {
          return this.host.warn(`the texture pack prompt of ${cF} failed: the pack is skipped`, KF), !1
        }
      }
      async retryAfterFailure(FF, cF) {
        var IF;
        const KF = null === (IF = this.confirmGamePack) || void 0 === IF ? void 0 : IF.failed;
        if (void 0 === KF) return !1;
        try {
          return await KF(FF, cF)
        } catch (cF) {
          return this.host.warn(`the texture pack failure prompt of ${FF} failed: the pack is skipped`, cF), !1
        }
      }
      async readPlayerPack() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== FF && this.ownAnnouncements.delete(FF)) return;
        await this.ready;
        const cF = this.ownChanges;
        let IF;
        try {
          IF = await this.host.store.getItem(uF.e, !0)
        } catch (sF) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", sF)
        }
        if (this.lY || this.ownChanges !== cF) return;
        const KF = JF(IF);
        (0, kF.h)(KF, this.playerPack) || (this.ownChanges++, this.setOwn(KF), this.onGamePack || this.change({
          pack: KF,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.lY = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: FF,
          warn: cF
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, bF.g)(FF, !0, (FF => {
          cF("the custom game's texture pack wasn't removed from storage", FF)
        })).then((FF => {
          this.takeOneShot(FF)
        }), (FF => {
          cF("the custom game's texture pack didn't read: the player's own shows", FF)
        })), FF.getItem(uF.e, !0).then((FF => {
          this.takeStoredOwn(FF)
        }), (FF => {
          cF("the stored texture pack didn't read: the default pack shows", FF), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(FF) {
        var cF;
        null === FF || this.lY || this.changes > 0 || this.picks > 0 || ((0, oF.i)(FF.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: FF.pack,
          gameSource: null !== (cF = FF.source) && void 0 !== cF ? cF : ""
        }))
      }
      takeStoredOwn(FF) {
        if (this.playerPicked || this.lY) return;
        if (this.ownChanges++, this.setOwn(JF(FF)), this.onGamePack) return;
        const cF = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = cF : this.change(cF, !1)
      }
      async update() {
        const FF = this.playerPack,
          cF = null === FF || void 0 === FF ? void 0 : FF.metaData.id;
        if (!FF || !cF || !this.host.fetchLatest || cF === sF.d || cF === sF.o.CUSTOM) return;
        const IF = sF.q[cF];
        if (void 0 === IF || FF.metaData.version >= IF) return;
        let KF;
        try {
          KF = JF(await this.host.fetchLatest(cF))
        } catch (AF) {
          return void this.host.warn(`texture pack ${cF} didn't update to version ${IF}`, AF)
        }
        null === KF || this.lY || this.playerPack !== FF || (this.ownChanges++, this.setOwn(KF), this.onGamePack || this.change({
          pack: KF,
          gameSource: null
        }, !1), await this.storePlayerPack(KF) && this.announce())
      }
      announce() {
        const FF = (0, iF.d)();
        null !== FF && this.ownAnnouncements.add(FF)
      }
      setOwn(FF) {
        this.playerPack = FF;
        for (const IF of [...this.ownListeners]) try {
          IF()
        } catch (cF) {
          this.host.warn("a texture pack listener threw", cF)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(FF) {
        try {
          return null === FF ? (await this.host.store.removeItem(uF.e), !0) : await this.host.store.setItem(uF.e, FF)
        } catch (cF) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", cF), !1
        }
      }
      change(FF, cF) {
        if (!this.lY) {
          this.changes++, this.onGamePack = cF, this.state = FF;
          for (const FF of [...this.listeners.keys()]) this.deliver(FF)
        }
      }
      deliver(FF) {
        if (!this.lY && this.listeners.has(FF) && this.listeners.get(FF) !== this.state) {
          this.listeners.set(FF, this.state);
          try {
            FF(this.state)
          } catch (cF) {
            this.host.warn("a texture pack listener threw", cF)
          }
        }
      }
    }
    async function zF(FF, cF, IF) {
      const KF = (0, bF.e)(await IF.fetchPack(cF));
      if (null !== KF) return {
        pack: KF,
        key: cF
      };
      const sF = await IF.packKey(FF);
      if (null === sF) return null;
      const AF = (0, bF.e)(await IF.fetchPack(sF));
      if (null === AF) throw new Error(`no texture pack at ${sF}`);
      return {
        pack: AF,
        key: sF
      }
    }

    function BF(FF) {
      return null === FF || FF.metaData.id === sF.d
    }

    function JF(FF) {
      const cF = (0, bF.e)(FF);
      return BF(cF) ? null : cF
    }
    async function SF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.e;
      if (null === FF.pack) return null;
      const {
        packAssets: KF
      } = await Promise.all([IF.e(258), IF.e(58)]).then((() => IF(67283)));
      return KF(FF, cF)
    }

    function VF(FF) {
      const cF = (0, uF.t)();
      return null === cF ? () => {} : (cF.onmessage = cF => {
        FF.readPlayerPack((0, iF.e)(cF.data))
      }, () => {
        cF.close()
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);