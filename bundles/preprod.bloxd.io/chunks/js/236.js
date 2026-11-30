export const id = 236;
export const ids = [236];
export const modules = {
  35984: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      d: () => PC
    });
    var oC = lC(4711);

    function aC() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const CC = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const DC = new BroadcastChannel(oC.n);
        DC.postMessage({
          stored: CC
        }), DC.close()
      } catch {
        return null
      }
      return CC
    }

    function PC(CC) {
      const DC = "object" === typeof CC && null !== CC ? CC.stored : null;
      return "string" === typeof DC ? DC : null
    }
  },
  35977: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      f: () => aC,
      g: () => PC
    });
    var oC = lC(4711);
    async function aC(CC, DC, lC) {
      let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const PC = AC(await CC.getItem(oC.g, DC));
      if (null === PC || aC()) return null;
      const KC = await CC.getItem(oC.j, DC);
      return aC() ? null : (await async function(CC) {
        await Promise.all([CC.removeItem(oC.g), CC.removeItem(oC.j)])
      }(CC).catch(lC), {
        pack: PC,
        source: "string" === typeof KC ? KC : null
      })
    }

    function PC(CC) {
      return (0, oC.u)() ? Promise.resolve(null) : aC(CC, !1, (CC => {
        console.error("Error removing temporary texture pack: ", CC)
      }), oC.u)
    }

    function AC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const DC = CC.metaData;
      return "object" !== typeof DC || null === DC || "string" !== typeof DC.id ? null : CC
    }
  },
  55457: (CC, DC, lC) => {
    function oC(CC) {
      return null === CC.gameSource ? "player" : "customGame"
    }
    lC.d(DC, {
      e: () => PC,
      h: () => rC,
      i: () => QC,
      k: () => oC
    });
    const aC = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function PC(CC) {
      return "" === CC || "string" === typeof CC && aC.test(CC)
    }

    function AC(CC) {
      return "object" === typeof CC && null !== CC && ("earth" === CC.type || Object.entries(CC).every((CC => {
        let [DC, lC] = CC;
        return "type" === DC || PC(lC)
      })))
    }
    const KC = /(?:src|image|image-set|cross-fade)\(/i,
      LC = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      vC = /url\(/gi,
      bC = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      cC = new Set([...bC.map((CC => new URL(CC).origin)), "https://fonts.gstatic.com"]),
      hC = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function kC(CC) {
      var DC, lC;
      if (CC.includes("\\") || KC.test(CC)) return !0;
      const oC = [...CC.matchAll(LC)];
      return oC.length !== (null !== (DC = null === (lC = CC.match(vC)) || void 0 === lC ? void 0 : lC.length) && void 0 !== DC ? DC : 0) || !oC.every((CC => {
        var DC, lC, oC;
        let {
          groups: aC
        } = CC;
        return function(CC) {
          try {
            return bC.every((DC => {
              const lC = new URL(CC, DC);
              return "data:" === lC.protocol || cC.has(lC.origin) || hC.has(lC.href)
            }))
          } catch {
            return !1
          }
        }(null !== (DC = null !== (lC = null !== (oC = null === aC || void 0 === aC ? void 0 : aC.doubleQuoted) && void 0 !== oC ? oC : null === aC || void 0 === aC ? void 0 : aC.singleQuoted) && void 0 !== lC ? lC : null === aC || void 0 === aC ? void 0 : aC.unquoted) && void 0 !== DC ? DC : "")
      }))
    }

    function QC(CC) {
      var DC, lC, oC, aC, KC, LC, vC;
      const bC = [...Object.values(null !== (DC = CC.textureOverrides) && void 0 !== DC ? DC : {}), ...Object.values(null !== (lC = CC.modelOverrides) && void 0 !== lC ? lC : {})],
        cC = [...Object.values(null !== (oC = null === (aC = CC.customCss) || void 0 === aC ? void 0 : aC.fontFaces) && void 0 !== oC ? oC : {}), ...Object.values(null !== (KC = null === (LC = CC.customCss) || void 0 === LC ? void 0 : LC.classStyles) && void 0 !== KC ? KC : {})].flatMap((CC => Object.values(null !== CC && void 0 !== CC ? CC : {})));
      return !bC.every(PC) || !Object.values(null !== (vC = CC.skyBoxes) && void 0 !== vC ? vC : {}).every(AC) || cC.some((CC => "string" === typeof CC && kC(CC)))
    }

    function rC(CC, DC) {
      if (null === CC || "player" === DC || !QC(CC)) return CC;
      const lC = {
        ...CC
      };
      return CC.textureOverrides && (lC.textureOverrides = iC(CC.textureOverrides, PC, "texture")), CC.modelOverrides && (lC.modelOverrides = iC(CC.modelOverrides, PC, "model")), CC.skyBoxes && (lC.skyBoxes = iC(CC.skyBoxes, AC, "sky")), CC.customCss && (lC.customCss = function(CC) {
        const DC = CC => iC(CC, (CC => "string" === typeof CC && !kC(CC)), "CSS"),
          {
            fontFaces: lC,
            classStyles: oC
          } = yC(CC) ? CC : {},
          aC = {};
        for (const [PC, AC] of Object.entries(yC(oC) ? oC : {})) aC[PC] = DC(AC);
        return {
          fontFaces: (Array.isArray(lC) ? lC : []).map(DC),
          classStyles: aC
        }
      }(CC.customCss)), lC
    }

    function yC(CC) {
      return "object" === typeof CC && null !== CC && !Array.isArray(CC)
    }

    function iC(CC, DC, lC) {
      const oC = Object.entries(yC(CC) ? CC : {}),
        aC = oC.filter((CC => {
          let [, lC] = CC;
          return !DC(lC)
        }));
      if (aC.length > 0) {
        const CC = aC.map((CC => {
          let [DC] = CC;
          return DC
        }));
        console.warn(`Ignoring a custom game texture pack's ${lC} files that name another site: ${CC.join(", ")}`)
      }
      return Object.fromEntries(oC.filter((CC => {
        let [, lC] = CC;
        return DC(lC)
      })))
    }
  },
  55462: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => QC,
      i: () => RC,
      m: () => XC
    });
    var oC = lC(1180),
      aC = lC(2479),
      PC = lC(4696),
      AC = lC(4711),
      KC = lC(35984),
      LC = lC(35977),
      vC = lC(55457),
      bC = lC(43335),
      cC = lC(43319),
      hC = lC(6228);
    const kC = {
      pack: null,
      gameSource: null
    };
    class QC {
      constructor(CC) {
        this.host = CC, this.ready = void 0, this.state = kC, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.uQ = !1, (0, AC.o)(), this.ready = this.readStored()
      }
      readyWithin(CC) {
        return Promise.race([this.ready, new Promise((DC => {
          setTimeout(DC, CC)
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
      onPlayerPackChange(CC) {
        return this.ownListeners.add(CC), () => {
          this.ownListeners.delete(CC)
        }
      }
      isUsingCustomGameTexturePack(CC) {
        return (0, cC.c)(this.state, CC)
      }
      setGamePackConfirm(CC) {
        this.confirmGamePack = CC
      }
      subscribe(CC) {
        return this.listeners.set(CC, null), this.ready.then((() => {
          this.deliver(CC)
        })), () => {
          this.listeners.delete(CC)
        }
      }
      async setPlayerPack(CC) {
        const DC = yC(CC) ? null : CC;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(DC), this.change({
          pack: DC,
          gameSource: null
        }, !1);
        const lC = await this.storePlayerPack(DC);
        return lC && this.announce(), lC
      }
      async packForGame(CC, DC, lC) {
        let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== lC && void 0 !== lC ? lC : performance.now() + bC.b) - performance.now()));
        const PC = ++this.picks,
          AC = () => this.uQ || this.picks !== PC || !aC(),
          KC = () => {
            this.uQ || this.picks !== PC || aC() || this.usePlayerPack()
          },
          LC = (0, oC.l)(CC) ? (0, oC.n)(CC) : null;
        if (null === LC) return void this.usePlayerPack();
        let cC;
        const hC = function(CC) {
          let DC;
          const lC = new Promise(((lC, oC) => {
            DC = setTimeout((() => {
              oC(new Error(`no answer in ${CC} ms`))
            }), CC)
          }));
          return lC.catch((() => {})), {
            passed: lC,
            clear: () => {
              clearTimeout(DC)
            }
          }
        }(2e4);
        try {
          const CC = await Promise.race([DC.packKey(LC), hC.passed]);
          if (null !== CC && this.onGamePack && this.state.gameSource === CC) return void KC();
          if (null !== CC && CC === this.skippedKey) return void(this.uQ || this.picks !== PC || this.usePlayerPack());
          cC = null === CC ? null : await Promise.race([rC(LC, CC, DC), hC.passed])
        } catch (QC) {
          const CC = !this.uQ && this.picks === PC && this.holdsOtherGamePack(LC);
          return this.host.warn(`the texture pack of ${LC} didn't load: ${CC?"the player's own shows":"the pack in play stays"}`, QC), CC && this.usePlayerPack(), void KC()
        } finally {
          hC.clear()
        }
        if (AC()) return void KC();
        null !== cC && (0, vC.i)(cC.pack) && (this.host.warn(`the texture pack of ${LC} names files on other sites: the player's own shows`, null), cC = null);
        const kC = null === cC || await this.confirmed(cC.pack, LC) ? null : cC.key;
        AC() ? KC() : (null !== kC && (this.skippedKey = kC, cC = null), null === cC ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: cC.pack,
          gameSource: cC.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(CC) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(CC)
      }
      async confirmed(CC, DC) {
        const lC = this.confirmGamePack;
        if (null === lC) return !0;
        try {
          return await lC(CC, DC)
        } catch (oC) {
          return this.host.warn(`the texture pack prompt of ${DC} failed: the pack is skipped`, oC), !1
        }
      }
      async readPlayerPack() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== CC && this.ownAnnouncements.delete(CC)) return;
        await this.ready;
        const DC = this.ownChanges;
        let lC;
        try {
          lC = await this.host.store.getItem(AC.c, !0)
        } catch (aC) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", aC)
        }
        if (this.uQ || this.ownChanges !== DC) return;
        const oC = iC(lC);
        (0, hC.e)(oC, this.playerPack) || (this.ownChanges++, this.setOwn(oC), this.onGamePack || this.change({
          pack: oC,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.uQ = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: CC,
          warn: DC
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, LC.f)(CC, !0, (CC => {
          DC("the custom game's texture pack wasn't removed from storage", CC)
        })).then((CC => {
          this.takeOneShot(CC)
        }), (CC => {
          DC("the custom game's texture pack didn't read: the player's own shows", CC)
        })), CC.getItem(AC.c, !0).then((CC => {
          this.takeStoredOwn(CC)
        }), (CC => {
          DC("the stored texture pack didn't read: the default pack shows", CC), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(CC) {
        var DC;
        null === CC || this.uQ || this.changes > 0 || this.picks > 0 || ((0, vC.i)(CC.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: CC.pack,
          gameSource: null !== (DC = CC.source) && void 0 !== DC ? DC : ""
        }))
      }
      takeStoredOwn(CC) {
        if (this.playerPicked || this.uQ) return;
        if (this.ownChanges++, this.setOwn(iC(CC)), this.onGamePack) return;
        const DC = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = DC : this.change(DC, !1)
      }
      async update() {
        const CC = this.playerPack,
          DC = null === CC || void 0 === CC ? void 0 : CC.metaData.id;
        if (!CC || !DC || !this.host.fetchLatest || DC === aC.b || DC === aC.p.CUSTOM) return;
        const lC = aC.t[DC];
        if (void 0 === lC || CC.metaData.version >= lC) return;
        let oC;
        try {
          oC = iC(await this.host.fetchLatest(DC))
        } catch (PC) {
          return void this.host.warn(`texture pack ${DC} didn't update to version ${lC}`, PC)
        }
        null === oC || this.uQ || this.playerPack !== CC || (this.ownChanges++, this.setOwn(oC), this.onGamePack || this.change({
          pack: oC,
          gameSource: null
        }, !1), await this.storePlayerPack(oC) && this.announce())
      }
      announce() {
        const CC = (0, KC.c)();
        null !== CC && this.ownAnnouncements.add(CC)
      }
      setOwn(CC) {
        this.playerPack = CC;
        for (const lC of [...this.ownListeners]) try {
          lC()
        } catch (DC) {
          this.host.warn("a texture pack listener threw", DC)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(CC) {
        try {
          return null === CC ? (await this.host.store.removeItem(AC.c), !0) : await this.host.store.setItem(AC.c, CC)
        } catch (DC) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", DC), !1
        }
      }
      change(CC, DC) {
        if (!this.uQ) {
          this.changes++, this.onGamePack = DC, this.state = CC;
          for (const CC of [...this.listeners.keys()]) this.deliver(CC)
        }
      }
      deliver(CC) {
        if (!this.uQ && this.listeners.has(CC) && this.listeners.get(CC) !== this.state) {
          this.listeners.set(CC, this.state);
          try {
            CC(this.state)
          } catch (DC) {
            this.host.warn("a texture pack listener threw", DC)
          }
        }
      }
    }
    async function rC(CC, DC, lC) {
      const oC = (0, LC.c)(await lC.fetchPack(DC));
      if (null !== oC) return {
        pack: oC,
        key: DC
      };
      const aC = await lC.packKey(CC);
      if (null === aC) return null;
      const PC = (0, LC.c)(await lC.fetchPack(aC));
      if (null === PC) throw new Error(`no texture pack at ${aC}`);
      return {
        pack: PC,
        key: aC
      }
    }

    function yC(CC) {
      return null === CC || CC.metaData.id === aC.b
    }

    function iC(CC) {
      const DC = (0, LC.c)(CC);
      return yC(DC) ? null : DC
    }
    async function XC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PC.b;
      if (null === CC.pack) return null;
      const {
        packAssets: oC
      } = await Promise.all([lC.e(238), lC.e(54)]).then((() => lC(65261)));
      return oC(CC, DC)
    }

    function RC(CC) {
      const DC = (0, AC.x)();
      return null === DC ? () => {} : (DC.onmessage = DC => {
        CC.readPlayerPack((0, KC.d)(DC.data))
      }, () => {
        DC.close()
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);