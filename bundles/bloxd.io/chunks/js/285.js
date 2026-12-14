export const id = 285;
export const ids = [285];
export const modules = {
  38751: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => vY
    });
    var lY = bY(5895);

    function HY() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const YY = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const QY = new BroadcastChannel(lY.i);
        QY.postMessage({
          stored: YY
        }), QY.close()
      } catch {
        return null
      }
      return YY
    }

    function vY(YY) {
      const QY = "object" === typeof YY && null !== YY ? YY.stored : null;
      return "string" === typeof QY ? QY : null
    }
  },
  38746: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => HY,
      i: () => vY
    });
    var lY = bY(5895);
    async function HY(YY, QY, bY) {
      let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const vY = qY(await YY.getItem(lY.e, QY));
      if (null === vY || HY()) return null;
      const BY = await YY.getItem(lY.f, QY);
      return HY() ? null : (await async function(YY) {
        await Promise.all([YY.removeItem(lY.e), YY.removeItem(lY.f)])
      }(YY).catch(bY), {
        pack: vY,
        source: "string" === typeof BY ? BY : null
      })
    }

    function vY(YY) {
      return (0, lY.n)() ? Promise.resolve(null) : HY(YY, !1, (YY => {
        console.error("Error removing temporary texture pack: ", YY)
      }), lY.n)
    }

    function qY(YY) {
      if ("object" !== typeof YY || null === YY) return null;
      const QY = YY.metaData;
      return "object" !== typeof QY || null === QY || "string" !== typeof QY.id ? null : YY
    }
  },
  55797: (YY, QY, bY) => {
    function lY(YY) {
      return null === YY.gameSource ? "player" : "customGame"
    }
    bY.d(QY, {
      d: () => vY,
      h: () => FY,
      l: () => oY,
      m: () => lY
    });
    const HY = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function vY(YY) {
      return "" === YY || "string" === typeof YY && HY.test(YY)
    }

    function qY(YY) {
      return "object" === typeof YY && null !== YY && ("earth" === YY.type || Object.entries(YY).every((YY => {
        let [QY, bY] = YY;
        return "type" === QY || vY(bY)
      })))
    }
    const BY = /(?:src|image|image-set|cross-fade)\(/i,
      VY = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      yY = /url\(/gi,
      pY = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      ZY = new Set([...pY.map((YY => new URL(YY).origin)), "https://fonts.gstatic.com"]),
      fY = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function CY(YY) {
      var QY, bY;
      if (YY.includes("\\") || BY.test(YY)) return !0;
      const lY = [...YY.matchAll(VY)];
      return lY.length !== (null !== (QY = null === (bY = YY.match(yY)) || void 0 === bY ? void 0 : bY.length) && void 0 !== QY ? QY : 0) || !lY.every((YY => {
        var QY, bY, lY;
        let {
          groups: HY
        } = YY;
        return function(YY) {
          try {
            return pY.every((QY => {
              const bY = new URL(YY, QY);
              return "data:" === bY.protocol || ZY.has(bY.origin) || fY.has(bY.href)
            }))
          } catch {
            return !1
          }
        }(null !== (QY = null !== (bY = null !== (lY = null === HY || void 0 === HY ? void 0 : HY.doubleQuoted) && void 0 !== lY ? lY : null === HY || void 0 === HY ? void 0 : HY.singleQuoted) && void 0 !== bY ? bY : null === HY || void 0 === HY ? void 0 : HY.unquoted) && void 0 !== QY ? QY : "")
      }))
    }

    function oY(YY) {
      var QY, bY, lY, HY, BY, VY, yY;
      const pY = [...Object.values(null !== (QY = YY.textureOverrides) && void 0 !== QY ? QY : {}), ...Object.values(null !== (bY = YY.modelOverrides) && void 0 !== bY ? bY : {})],
        ZY = [...Object.values(null !== (lY = null === (HY = YY.customCss) || void 0 === HY ? void 0 : HY.fontFaces) && void 0 !== lY ? lY : {}), ...Object.values(null !== (BY = null === (VY = YY.customCss) || void 0 === VY ? void 0 : VY.classStyles) && void 0 !== BY ? BY : {})].flatMap((YY => Object.values(null !== YY && void 0 !== YY ? YY : {})));
      return !pY.every(vY) || !Object.values(null !== (yY = YY.skyBoxes) && void 0 !== yY ? yY : {}).every(qY) || ZY.some((YY => "string" === typeof YY && CY(YY)))
    }

    function FY(YY, QY) {
      if (null === YY || "player" === QY || !oY(YY)) return YY;
      const bY = {
        ...YY
      };
      return YY.textureOverrides && (bY.textureOverrides = KY(YY.textureOverrides, vY, "texture")), YY.modelOverrides && (bY.modelOverrides = KY(YY.modelOverrides, vY, "model")), YY.skyBoxes && (bY.skyBoxes = KY(YY.skyBoxes, qY, "sky")), YY.customCss && (bY.customCss = function(YY) {
        const QY = YY => KY(YY, (YY => "string" === typeof YY && !CY(YY)), "CSS"),
          {
            fontFaces: bY,
            classStyles: lY
          } = xY(YY) ? YY : {},
          HY = {};
        for (const [vY, qY] of Object.entries(xY(lY) ? lY : {})) HY[vY] = QY(qY);
        return {
          fontFaces: (Array.isArray(bY) ? bY : []).map(QY),
          classStyles: HY
        }
      }(YY.customCss)), bY
    }

    function xY(YY) {
      return "object" === typeof YY && null !== YY && !Array.isArray(YY)
    }

    function KY(YY, QY, bY) {
      const lY = Object.entries(xY(YY) ? YY : {}),
        HY = lY.filter((YY => {
          let [, bY] = YY;
          return !QY(bY)
        }));
      if (HY.length > 0) {
        const YY = HY.map((YY => {
          let [QY] = YY;
          return QY
        }));
        console.warn(`Ignoring a custom game texture pack's ${bY} files that name another site: ${YY.join(", ")}`)
      }
      return Object.fromEntries(lY.filter((YY => {
        let [, bY] = YY;
        return QY(bY)
      })))
    }
  },
  55800: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => oY,
      h: () => DY,
      k: () => eY
    });
    var lY = bY(753),
      HY = bY(2900),
      vY = bY(5887),
      qY = bY(5895),
      BY = bY(38751),
      VY = bY(38746),
      yY = bY(55797),
      pY = bY(43447),
      ZY = bY(43435),
      fY = bY(7679);
    const CY = {
      pack: null,
      gameSource: null
    };
    class oY {
      constructor(YY) {
        this.host = YY, this.ready = void 0, this.state = CY, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Sf = !1, (0, qY.k)(), this.ready = this.readStored()
      }
      readyWithin(YY) {
        return Promise.race([this.ready, new Promise((QY => {
          setTimeout(QY, YY)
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
      onPlayerPackChange(YY) {
        return this.ownListeners.add(YY), () => {
          this.ownListeners.delete(YY)
        }
      }
      isUsingCustomGameTexturePack(YY) {
        return (0, ZY.d)(this.state, YY)
      }
      setGamePackConfirm(YY) {
        this.confirmGamePack = YY
      }
      subscribe(YY) {
        return this.listeners.set(YY, null), this.ready.then((() => {
          this.deliver(YY)
        })), () => {
          this.listeners.delete(YY)
        }
      }
      async setPlayerPack(YY) {
        const QY = xY(YY) ? null : YY;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(QY), this.change({
          pack: QY,
          gameSource: null
        }, !1);
        const bY = await this.storePlayerPack(QY);
        return bY && this.announce(), bY
      }
      async packForGame(YY, QY, bY) {
        let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== bY && void 0 !== bY ? bY : performance.now() + pY.b) - performance.now()));
        const vY = ++this.picks,
          qY = () => this.Sf || this.picks !== vY || !HY(),
          BY = () => {
            this.Sf || this.picks !== vY || HY() || this.usePlayerPack()
          },
          VY = (0, lY.m)(YY) ? (0, lY.x)(YY) : null;
        if (null === VY) return void this.usePlayerPack();
        let ZY = null,
          CY = null;
        const oY = function(YY) {
          let QY;
          const bY = new Promise(((bY, lY) => {
            QY = setTimeout((() => {
              lY(new Error(`no answer in ${YY} ms`))
            }), YY)
          }));
          return bY.catch((() => {})), {
            passed: bY,
            clear: () => {
              clearTimeout(QY)
            }
          }
        }(2e4);
        try {
          const YY = await Promise.race([QY.packKey(VY), oY.passed]);
          if (null !== YY && this.onGamePack && this.state.gameSource === YY) return void BY();
          if (null !== YY && YY === this.skippedKey) return void(this.Sf || this.picks !== vY || this.usePlayerPack());
          ZY = null === YY ? null : await Promise.race([FY(VY, YY, QY), oY.passed])
        } catch (eY) {
          const YY = !this.Sf && this.picks === vY && this.holdsOtherGamePack(VY);
          this.host.warn(`the texture pack of ${VY} didn't load: ${YY?"the player's own shows":"the pack in play stays"}`, eY), YY && this.usePlayerPack(), BY(), CY = {
            error: eY
          }
        } finally {
          oY.clear()
        }
        if (null !== CY) return void(qY() || this.isUsingCustomGameTexturePack(VY) || !await this.retryAfterFailure(VY, CY.error) || qY() || await this.packForGame(YY, QY, void 0, HY));
        if (qY()) return void BY();
        null !== ZY && (0, yY.l)(ZY.pack) && (this.host.warn(`the texture pack of ${VY} names files on other sites: the player's own shows`, null), ZY = null);
        const xY = null !== ZY && null !== this.playerPack && (0, fY.d)(ZY.pack, this.playerPack),
          KY = null === ZY || xY || await this.confirmed(ZY.pack, VY) ? null : ZY.key;
        qY() ? BY() : (null !== KY && (this.skippedKey = KY, ZY = null), null === ZY ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: ZY.pack,
          gameSource: ZY.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(YY) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(YY)
      }
      async confirmed(YY, QY) {
        const bY = this.confirmGamePack;
        if (null === bY) return !0;
        try {
          return await bY(YY, QY)
        } catch (lY) {
          return this.host.warn(`the texture pack prompt of ${QY} failed: the pack is skipped`, lY), !1
        }
      }
      async retryAfterFailure(YY, QY) {
        var bY;
        const lY = null === (bY = this.confirmGamePack) || void 0 === bY ? void 0 : bY.failed;
        if (void 0 === lY) return !1;
        try {
          return await lY(YY, QY)
        } catch (QY) {
          return this.host.warn(`the texture pack failure prompt of ${YY} failed: the pack is skipped`, QY), !1
        }
      }
      async readPlayerPack() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== YY && this.ownAnnouncements.delete(YY)) return;
        await this.ready;
        const QY = this.ownChanges;
        let bY;
        try {
          bY = await this.host.store.getItem(qY.d, !0)
        } catch (HY) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", HY)
        }
        if (this.Sf || this.ownChanges !== QY) return;
        const lY = KY(bY);
        (0, fY.h)(lY, this.playerPack) || (this.ownChanges++, this.setOwn(lY), this.onGamePack || this.change({
          pack: lY,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Sf = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: YY,
          warn: QY
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, VY.f)(YY, !0, (YY => {
          QY("the custom game's texture pack wasn't removed from storage", YY)
        })).then((YY => {
          this.takeOneShot(YY)
        }), (YY => {
          QY("the custom game's texture pack didn't read: the player's own shows", YY)
        })), YY.getItem(qY.d, !0).then((YY => {
          this.takeStoredOwn(YY)
        }), (YY => {
          QY("the stored texture pack didn't read: the default pack shows", YY), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(YY) {
        var QY;
        null === YY || this.Sf || this.changes > 0 || this.picks > 0 || ((0, yY.l)(YY.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: YY.pack,
          gameSource: null !== (QY = YY.source) && void 0 !== QY ? QY : ""
        }))
      }
      takeStoredOwn(YY) {
        if (this.playerPicked || this.Sf) return;
        if (this.ownChanges++, this.setOwn(KY(YY)), this.onGamePack) return;
        const QY = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = QY : this.change(QY, !1)
      }
      async update() {
        const YY = this.playerPack,
          QY = null === YY || void 0 === YY ? void 0 : YY.metaData.id;
        if (!YY || !QY || !this.host.fetchLatest || QY === HY.c || QY === HY.n.CUSTOM) return;
        const bY = HY.o[QY];
        if (void 0 === bY || YY.metaData.version >= bY) return;
        let lY;
        try {
          lY = KY(await this.host.fetchLatest(QY))
        } catch (vY) {
          return void this.host.warn(`texture pack ${QY} didn't update to version ${bY}`, vY)
        }
        null === lY || this.Sf || this.playerPack !== YY || (this.ownChanges++, this.setOwn(lY), this.onGamePack || this.change({
          pack: lY,
          gameSource: null
        }, !1), await this.storePlayerPack(lY) && this.announce())
      }
      announce() {
        const YY = (0, BY.c)();
        null !== YY && this.ownAnnouncements.add(YY)
      }
      setOwn(YY) {
        this.playerPack = YY;
        for (const bY of [...this.ownListeners]) try {
          bY()
        } catch (QY) {
          this.host.warn("a texture pack listener threw", QY)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(YY) {
        try {
          return null === YY ? (await this.host.store.removeItem(qY.d), !0) : await this.host.store.setItem(qY.d, YY)
        } catch (QY) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", QY), !1
        }
      }
      change(YY, QY) {
        if (!this.Sf) {
          this.changes++, this.onGamePack = QY, this.state = YY;
          for (const YY of [...this.listeners.keys()]) this.deliver(YY)
        }
      }
      deliver(YY) {
        if (!this.Sf && this.listeners.has(YY) && this.listeners.get(YY) !== this.state) {
          this.listeners.set(YY, this.state);
          try {
            YY(this.state)
          } catch (QY) {
            this.host.warn("a texture pack listener threw", QY)
          }
        }
      }
    }
    async function FY(YY, QY, bY) {
      const lY = (0, VY.d)(await bY.fetchPack(QY));
      if (null !== lY) return {
        pack: lY,
        key: QY
      };
      const HY = await bY.packKey(YY);
      if (null === HY) return null;
      const vY = (0, VY.d)(await bY.fetchPack(HY));
      if (null === vY) throw new Error(`no texture pack at ${HY}`);
      return {
        pack: vY,
        key: HY
      }
    }

    function xY(YY) {
      return null === YY || YY.metaData.id === HY.c
    }

    function KY(YY) {
      const QY = (0, VY.d)(YY);
      return xY(QY) ? null : QY
    }
    async function eY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vY.e;
      if (null === YY.pack) return null;
      const {
        packAssets: lY
      } = await Promise.all([bY.e(287), bY.e(59)]).then((() => bY(66453)));
      return lY(YY, QY)
    }

    function DY(YY) {
      const QY = (0, qY.q)();
      return null === QY ? () => {} : (QY.onmessage = QY => {
        YY.readPlayerPack((0, BY.e)(QY.data))
      }, () => {
        QY.close()
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);