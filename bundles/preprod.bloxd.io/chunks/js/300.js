export const id = 300;
export const ids = [300];
export const modules = {
  40374: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk
    });
    var Xk = Ck(6880);

    function Sk() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ek = new BroadcastChannel(Xk.j);
        ek.postMessage({
          stored: kk
        }), ek.close()
      } catch {
        return null
      }
      return kk
    }

    function Tk(kk) {
      const ek = "object" === typeof kk && null !== kk ? kk.stored : null;
      return "string" === typeof ek ? ek : null
    }
  },
  40371: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      i: () => Sk,
      j: () => Tk
    });
    var Xk = Ck(6880);
    async function Sk(kk, ek, Ck) {
      let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Tk = wk(await kk.getItem(Xk.f, ek));
      if (null === Tk || Sk()) return null;
      const ik = await kk.getItem(Xk.i, ek);
      return Sk() ? null : (await async function(kk) {
        await Promise.all([kk.removeItem(Xk.f), kk.removeItem(Xk.i)])
      }(kk).catch(Ck), {
        pack: Tk,
        source: "string" === typeof ik ? ik : null
      })
    }

    function Tk(kk) {
      return (0, Xk.s)() ? Promise.resolve(null) : Sk(kk, !1, (kk => {
        console.error("Error removing temporary texture pack: ", kk)
      }), Xk.s)
    }

    function wk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const ek = kk.metaData;
      return "object" !== typeof ek || null === ek || "string" !== typeof ek.id ? null : kk
    }
  },
  56197: (kk, ek, Ck) => {
    function Xk(kk) {
      return null === kk.gameSource ? "player" : "customGame"
    }
    Ck.d(ek, {
      e: () => Tk,
      f: () => Jk,
      g: () => Qk,
      k: () => Xk
    });
    const Sk = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Tk(kk) {
      return "" === kk || "string" === typeof kk && Sk.test(kk)
    }

    function wk(kk) {
      return "object" === typeof kk && null !== kk && ("earth" === kk.type || Object.entries(kk).every((kk => {
        let [ek, Ck] = kk;
        return "type" === ek || Tk(Ck)
      })))
    }
    const ik = /(?:src|image|image-set|cross-fade)\(/i,
      Gk = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Vk = /url\(/gi,
      Yk = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      dk = new Set([...Yk.map((kk => new URL(kk).origin)), "https://fonts.gstatic.com"]),
      uk = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Kk(kk) {
      var ek, Ck;
      if (kk.includes("\\") || ik.test(kk)) return !0;
      const Xk = [...kk.matchAll(Gk)];
      return Xk.length !== (null !== (ek = null === (Ck = kk.match(Vk)) || void 0 === Ck ? void 0 : Ck.length) && void 0 !== ek ? ek : 0) || !Xk.every((kk => {
        var ek, Ck, Xk;
        let {
          groups: Sk
        } = kk;
        return function(kk) {
          try {
            return Yk.every((ek => {
              const Ck = new URL(kk, ek);
              return "data:" === Ck.protocol || dk.has(Ck.origin) || uk.has(Ck.href)
            }))
          } catch {
            return !1
          }
        }(null !== (ek = null !== (Ck = null !== (Xk = null === Sk || void 0 === Sk ? void 0 : Sk.doubleQuoted) && void 0 !== Xk ? Xk : null === Sk || void 0 === Sk ? void 0 : Sk.singleQuoted) && void 0 !== Ck ? Ck : null === Sk || void 0 === Sk ? void 0 : Sk.unquoted) && void 0 !== ek ? ek : "")
      }))
    }

    function Qk(kk) {
      var ek, Ck, Xk, Sk, ik, Gk, Vk;
      const Yk = [...Object.values(null !== (ek = kk.textureOverrides) && void 0 !== ek ? ek : {}), ...Object.values(null !== (Ck = kk.modelOverrides) && void 0 !== Ck ? Ck : {})],
        dk = [...Object.values(null !== (Xk = null === (Sk = kk.customCss) || void 0 === Sk ? void 0 : Sk.fontFaces) && void 0 !== Xk ? Xk : {}), ...Object.values(null !== (ik = null === (Gk = kk.customCss) || void 0 === Gk ? void 0 : Gk.classStyles) && void 0 !== ik ? ik : {})].flatMap((kk => Object.values(null !== kk && void 0 !== kk ? kk : {})));
      return !Yk.every(Tk) || !Object.values(null !== (Vk = kk.skyBoxes) && void 0 !== Vk ? Vk : {}).every(wk) || dk.some((kk => "string" === typeof kk && Kk(kk)))
    }

    function Jk(kk, ek) {
      if (null === kk || "player" === ek || !Qk(kk)) return kk;
      const Ck = {
        ...kk
      };
      return kk.textureOverrides && (Ck.textureOverrides = xk(kk.textureOverrides, Tk, "texture")), kk.modelOverrides && (Ck.modelOverrides = xk(kk.modelOverrides, Tk, "model")), kk.skyBoxes && (Ck.skyBoxes = xk(kk.skyBoxes, wk, "sky")), kk.customCss && (Ck.customCss = function(kk) {
        const ek = kk => xk(kk, (kk => "string" === typeof kk && !Kk(kk)), "CSS"),
          {
            fontFaces: Ck,
            classStyles: Xk
          } = Pk(kk) ? kk : {},
          Sk = {};
        for (const [Tk, wk] of Object.entries(Pk(Xk) ? Xk : {})) Sk[Tk] = ek(wk);
        return {
          fontFaces: (Array.isArray(Ck) ? Ck : []).map(ek),
          classStyles: Sk
        }
      }(kk.customCss)), Ck
    }

    function Pk(kk) {
      return "object" === typeof kk && null !== kk && !Array.isArray(kk)
    }

    function xk(kk, ek, Ck) {
      const Xk = Object.entries(Pk(kk) ? kk : {}),
        Sk = Xk.filter((kk => {
          let [, Ck] = kk;
          return !ek(Ck)
        }));
      if (Sk.length > 0) {
        const kk = Sk.map((kk => {
          let [ek] = kk;
          return ek
        }));
        console.warn(`Ignoring a custom game texture pack's ${Ck} files that name another site: ${kk.join(", ")}`)
      }
      return Object.fromEntries(Xk.filter((kk => {
        let [, Ck] = kk;
        return ek(Ck)
      })))
    }
  },
  56206: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Qk,
      h: () => Ak,
      j: () => ck
    });
    var Xk = Ck(149),
      Sk = Ck(3209),
      Tk = Ck(6871),
      wk = Ck(6880),
      ik = Ck(40374),
      Gk = Ck(40371),
      Vk = Ck(56197),
      Yk = Ck(45052),
      dk = Ck(45031),
      uk = Ck(8881);
    const Kk = {
      pack: null,
      gameSource: null
    };
    class Qk {
      constructor(kk) {
        this.host = kk, this.ready = void 0, this.state = Kk, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.pK = !1, (0, wk.l)(), this.ready = this.readStored()
      }
      readyWithin(kk) {
        return Promise.race([this.ready, new Promise((ek => {
          setTimeout(ek, kk)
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
      onPlayerPackChange(kk) {
        return this.ownListeners.add(kk), () => {
          this.ownListeners.delete(kk)
        }
      }
      isUsingCustomGameTexturePack(kk) {
        return (0, dk.f)(this.state, kk)
      }
      setGamePackConfirm(kk) {
        this.confirmGamePack = kk
      }
      subscribe(kk) {
        return this.listeners.set(kk, null), this.ready.then((() => {
          this.deliver(kk)
        })), () => {
          this.listeners.delete(kk)
        }
      }
      async setPlayerPack(kk) {
        const ek = Pk(kk) ? null : kk;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(ek), this.change({
          pack: ek,
          gameSource: null
        }, !1);
        const Ck = await this.storePlayerPack(ek);
        return Ck && this.announce(), Ck
      }
      async packForGame(kk, ek, Ck) {
        let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Ck && void 0 !== Ck ? Ck : performance.now() + Yk.e) - performance.now()));
        const Tk = ++this.picks,
          wk = () => this.pK || this.picks !== Tk || !Sk(),
          ik = () => {
            this.pK || this.picks !== Tk || Sk() || this.usePlayerPack()
          },
          Gk = (0, Xk.k)(kk) ? (0, Xk.u)(kk) : null;
        if (null === Gk) return void this.usePlayerPack();
        let dk = null,
          Kk = null;
        const Qk = function(kk) {
          let ek;
          const Ck = new Promise(((Ck, Xk) => {
            ek = setTimeout((() => {
              Xk(new Error(`no answer in ${kk} ms`))
            }), kk)
          }));
          return Ck.catch((() => {})), {
            passed: Ck,
            clear: () => {
              clearTimeout(ek)
            }
          }
        }(2e4);
        try {
          const kk = await Promise.race([ek.packKey(Gk), Qk.passed]);
          if (null !== kk && this.onGamePack && this.state.gameSource === kk) return void ik();
          if (null !== kk && kk === this.skippedKey) return void(this.pK || this.picks !== Tk || this.usePlayerPack());
          dk = null === kk ? null : await Promise.race([Jk(Gk, kk, ek), Qk.passed])
        } catch (ck) {
          const kk = !this.pK && this.picks === Tk && this.holdsOtherGamePack(Gk);
          this.host.warn(`the texture pack of ${Gk} didn't load: ${kk?"the player's own shows":"the pack in play stays"}`, ck), kk && this.usePlayerPack(), ik(), Kk = {
            error: ck
          }
        } finally {
          Qk.clear()
        }
        if (null !== Kk) return void(wk() || this.isUsingCustomGameTexturePack(Gk) || !await this.retryAfterFailure(Gk, Kk.error) || wk() || await this.packForGame(kk, ek, void 0, Sk));
        if (wk()) return void ik();
        null !== dk && (0, Vk.g)(dk.pack) && (this.host.warn(`the texture pack of ${Gk} names files on other sites: the player's own shows`, null), dk = null);
        const Pk = null !== dk && null !== this.playerPack && (0, uk.c)(dk.pack, this.playerPack),
          xk = null === dk || Pk || await this.confirmed(dk.pack, Gk) ? null : dk.key;
        wk() ? ik() : (null !== xk && (this.skippedKey = xk, dk = null), null === dk ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: dk.pack,
          gameSource: dk.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(kk) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(kk)
      }
      async confirmed(kk, ek) {
        const Ck = this.confirmGamePack;
        if (null === Ck) return !0;
        try {
          return await Ck(kk, ek)
        } catch (Xk) {
          return this.host.warn(`the texture pack prompt of ${ek} failed: the pack is skipped`, Xk), !1
        }
      }
      async retryAfterFailure(kk, ek) {
        var Ck;
        const Xk = null === (Ck = this.confirmGamePack) || void 0 === Ck ? void 0 : Ck.failed;
        if (void 0 === Xk) return !1;
        try {
          return await Xk(kk, ek)
        } catch (ek) {
          return this.host.warn(`the texture pack failure prompt of ${kk} failed: the pack is skipped`, ek), !1
        }
      }
      async readPlayerPack() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== kk && this.ownAnnouncements.delete(kk)) return;
        await this.ready;
        const ek = this.ownChanges;
        let Ck;
        try {
          Ck = await this.host.store.getItem(wk.b, !0)
        } catch (Sk) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Sk)
        }
        if (this.pK || this.ownChanges !== ek) return;
        const Xk = xk(Ck);
        (0, uk.f)(Xk, this.playerPack) || (this.ownChanges++, this.setOwn(Xk), this.onGamePack || this.change({
          pack: Xk,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.pK = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: kk,
          warn: ek
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Gk.i)(kk, !0, (kk => {
          ek("the custom game's texture pack wasn't removed from storage", kk)
        })).then((kk => {
          this.takeOneShot(kk)
        }), (kk => {
          ek("the custom game's texture pack didn't read: the player's own shows", kk)
        })), kk.getItem(wk.b, !0).then((kk => {
          this.takeStoredOwn(kk)
        }), (kk => {
          ek("the stored texture pack didn't read: the default pack shows", kk), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(kk) {
        var ek;
        null === kk || this.pK || this.changes > 0 || this.picks > 0 || ((0, Vk.g)(kk.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: kk.pack,
          gameSource: null !== (ek = kk.source) && void 0 !== ek ? ek : ""
        }))
      }
      takeStoredOwn(kk) {
        if (this.playerPicked || this.pK) return;
        if (this.ownChanges++, this.setOwn(xk(kk)), this.onGamePack) return;
        const ek = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = ek : this.change(ek, !1)
      }
      async update() {
        const kk = this.playerPack,
          ek = null === kk || void 0 === kk ? void 0 : kk.metaData.id;
        if (!kk || !ek || !this.host.fetchLatest || ek === Sk.d || ek === Sk.s.CUSTOM) return;
        const Ck = Sk.w[ek];
        if (void 0 === Ck || kk.metaData.version >= Ck) return;
        let Xk;
        try {
          Xk = xk(await this.host.fetchLatest(ek))
        } catch (Tk) {
          return void this.host.warn(`texture pack ${ek} didn't update to version ${Ck}`, Tk)
        }
        null === Xk || this.pK || this.playerPack !== kk || (this.ownChanges++, this.setOwn(Xk), this.onGamePack || this.change({
          pack: Xk,
          gameSource: null
        }, !1), await this.storePlayerPack(Xk) && this.announce())
      }
      announce() {
        const kk = (0, ik.e)();
        null !== kk && this.ownAnnouncements.add(kk)
      }
      setOwn(kk) {
        this.playerPack = kk;
        for (const Ck of [...this.ownListeners]) try {
          Ck()
        } catch (ek) {
          this.host.warn("a texture pack listener threw", ek)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(kk) {
        try {
          return null === kk ? (await this.host.store.removeItem(wk.b), !0) : await this.host.store.setItem(wk.b, kk)
        } catch (ek) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", ek), !1
        }
      }
      change(kk, ek) {
        if (!this.pK) {
          this.changes++, this.onGamePack = ek, this.state = kk;
          for (const kk of [...this.listeners.keys()]) this.deliver(kk)
        }
      }
      deliver(kk) {
        if (!this.pK && this.listeners.has(kk) && this.listeners.get(kk) !== this.state) {
          this.listeners.set(kk, this.state);
          try {
            kk(this.state)
          } catch (ek) {
            this.host.warn("a texture pack listener threw", ek)
          }
        }
      }
    }
    async function Jk(kk, ek, Ck) {
      const Xk = (0, Gk.e)(await Ck.fetchPack(ek));
      if (null !== Xk) return {
        pack: Xk,
        key: ek
      };
      const Sk = await Ck.packKey(kk);
      if (null === Sk) return null;
      const Tk = (0, Gk.e)(await Ck.fetchPack(Sk));
      if (null === Tk) throw new Error(`no texture pack at ${Sk}`);
      return {
        pack: Tk,
        key: Sk
      }
    }

    function Pk(kk) {
      return null === kk || kk.metaData.id === Sk.d
    }

    function xk(kk) {
      const ek = (0, Gk.e)(kk);
      return Pk(ek) ? null : ek
    }
    async function ck(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk.c;
      if (null === kk.pack) return null;
      const {
        packAssets: Xk
      } = await Ck.e(63).then((() => Ck(67243)));
      return Xk(kk, ek)
    }

    function Ak(kk) {
      const ek = (0, wk.t)();
      return null === ek ? () => {} : (ek.onmessage = ek => {
        kk.readPlayerPack((0, ik.i)(ek.data))
      }, () => {
        ek.close()
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);