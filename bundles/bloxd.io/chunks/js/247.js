export const id = 247;
export const ids = [247];
export const modules = {
  36115: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      f: () => Kr
    });
    var pr = tr(4815);

    function sr() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const rr = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Lr = new BroadcastChannel(pr.n);
        Lr.postMessage({
          stored: rr
        }), Lr.close()
      } catch {
        return null
      }
      return rr
    }

    function Kr(rr) {
      const Lr = "object" === typeof rr && null !== rr ? rr.stored : null;
      return "string" === typeof Lr ? Lr : null
    }
  },
  36113: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      h: () => sr,
      i: () => Kr
    });
    var pr = tr(4815);
    async function sr(rr, Lr, tr) {
      let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Kr = Cr(await rr.getItem(pr.h, Lr));
      if (null === Kr || sr()) return null;
      const br = await rr.getItem(pr.j, Lr);
      return sr() ? null : (await async function(rr) {
        await Promise.all([rr.removeItem(pr.h), rr.removeItem(pr.j)])
      }(rr).catch(tr), {
        pack: Kr,
        source: "string" === typeof br ? br : null
      })
    }

    function Kr(rr) {
      return (0, pr.s)() ? Promise.resolve(null) : sr(rr, !1, (rr => {
        console.error("Error removing temporary texture pack: ", rr)
      }), pr.s)
    }

    function Cr(rr) {
      if ("object" !== typeof rr || null === rr) return null;
      const Lr = rr.metaData;
      return "object" !== typeof Lr || null === Lr || "string" !== typeof Lr.id ? null : rr
    }
  },
  55864: (rr, Lr, tr) => {
    function pr(rr) {
      return null === rr.gameSource ? "player" : "customGame"
    }
    tr.d(Lr, {
      d: () => Kr,
      f: () => ar,
      h: () => Br,
      l: () => pr
    });
    const sr = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Kr(rr) {
      return "" === rr || "string" === typeof rr && sr.test(rr)
    }

    function Cr(rr) {
      return "object" === typeof rr && null !== rr && ("earth" === rr.type || Object.entries(rr).every((rr => {
        let [Lr, tr] = rr;
        return "type" === Lr || Kr(tr)
      })))
    }
    const br = /(?:src|image|image-set|cross-fade)\(/i,
      kr = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Sr = /url\(/gi,
      Rr = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Nr = new Set([...Rr.map((rr => new URL(rr).origin)), "https://fonts.gstatic.com"]),
      yr = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function qr(rr) {
      var Lr, tr;
      if (rr.includes("\\") || br.test(rr)) return !0;
      const pr = [...rr.matchAll(kr)];
      return pr.length !== (null !== (Lr = null === (tr = rr.match(Sr)) || void 0 === tr ? void 0 : tr.length) && void 0 !== Lr ? Lr : 0) || !pr.every((rr => {
        var Lr, tr, pr;
        let {
          groups: sr
        } = rr;
        return function(rr) {
          try {
            return Rr.every((Lr => {
              const tr = new URL(rr, Lr);
              return "data:" === tr.protocol || Nr.has(tr.origin) || yr.has(tr.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Lr = null !== (tr = null !== (pr = null === sr || void 0 === sr ? void 0 : sr.doubleQuoted) && void 0 !== pr ? pr : null === sr || void 0 === sr ? void 0 : sr.singleQuoted) && void 0 !== tr ? tr : null === sr || void 0 === sr ? void 0 : sr.unquoted) && void 0 !== Lr ? Lr : "")
      }))
    }

    function Br(rr) {
      var Lr, tr, pr, sr, br, kr, Sr;
      const Rr = [...Object.values(null !== (Lr = rr.textureOverrides) && void 0 !== Lr ? Lr : {}), ...Object.values(null !== (tr = rr.modelOverrides) && void 0 !== tr ? tr : {})],
        Nr = [...Object.values(null !== (pr = null === (sr = rr.customCss) || void 0 === sr ? void 0 : sr.fontFaces) && void 0 !== pr ? pr : {}), ...Object.values(null !== (br = null === (kr = rr.customCss) || void 0 === kr ? void 0 : kr.classStyles) && void 0 !== br ? br : {})].flatMap((rr => Object.values(null !== rr && void 0 !== rr ? rr : {})));
      return !Rr.every(Kr) || !Object.values(null !== (Sr = rr.skyBoxes) && void 0 !== Sr ? Sr : {}).every(Cr) || Nr.some((rr => "string" === typeof rr && qr(rr)))
    }

    function ar(rr, Lr) {
      if (null === rr || "player" === Lr || !Br(rr)) return rr;
      const tr = {
        ...rr
      };
      return rr.textureOverrides && (tr.textureOverrides = Zr(rr.textureOverrides, Kr, "texture")), rr.modelOverrides && (tr.modelOverrides = Zr(rr.modelOverrides, Kr, "model")), rr.skyBoxes && (tr.skyBoxes = Zr(rr.skyBoxes, Cr, "sky")), rr.customCss && (tr.customCss = function(rr) {
        const Lr = rr => Zr(rr, (rr => "string" === typeof rr && !qr(rr)), "CSS"),
          {
            fontFaces: tr,
            classStyles: pr
          } = er(rr) ? rr : {},
          sr = {};
        for (const [Kr, Cr] of Object.entries(er(pr) ? pr : {})) sr[Kr] = Lr(Cr);
        return {
          fontFaces: (Array.isArray(tr) ? tr : []).map(Lr),
          classStyles: sr
        }
      }(rr.customCss)), tr
    }

    function er(rr) {
      return "object" === typeof rr && null !== rr && !Array.isArray(rr)
    }

    function Zr(rr, Lr, tr) {
      const pr = Object.entries(er(rr) ? rr : {}),
        sr = pr.filter((rr => {
          let [, tr] = rr;
          return !Lr(tr)
        }));
      if (sr.length > 0) {
        const rr = sr.map((rr => {
          let [Lr] = rr;
          return Lr
        }));
        console.warn(`Ignoring a custom game texture pack's ${tr} files that name another site: ${rr.join(", ")}`)
      }
      return Object.fromEntries(pr.filter((rr => {
        let [, tr] = rr;
        return Lr(tr)
      })))
    }
  },
  55867: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Br,
      f: () => wr,
      j: () => vr
    });
    var pr = tr(1190),
      sr = tr(2531),
      Kr = tr(4799),
      Cr = tr(4815),
      br = tr(36115),
      kr = tr(36113),
      Sr = tr(55864),
      Rr = tr(43595),
      Nr = tr(43579),
      yr = tr(6316);
    const qr = {
      pack: null,
      gameSource: null
    };
    class Br {
      constructor(rr) {
        this.host = rr, this.ready = void 0, this.state = qr, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.oB = !1, (0, Cr.p)(), this.ready = this.readStored()
      }
      readyWithin(rr) {
        return Promise.race([this.ready, new Promise((Lr => {
          setTimeout(Lr, rr)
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
      onPlayerPackChange(rr) {
        return this.ownListeners.add(rr), () => {
          this.ownListeners.delete(rr)
        }
      }
      isUsingCustomGameTexturePack(rr) {
        return (0, Nr.f)(this.state, rr)
      }
      setGamePackConfirm(rr) {
        this.confirmGamePack = rr
      }
      subscribe(rr) {
        return this.listeners.set(rr, null), this.ready.then((() => {
          this.deliver(rr)
        })), () => {
          this.listeners.delete(rr)
        }
      }
      async setPlayerPack(rr) {
        const Lr = er(rr) ? null : rr;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Lr), this.change({
          pack: Lr,
          gameSource: null
        }, !1);
        const tr = await this.storePlayerPack(Lr);
        return tr && this.announce(), tr
      }
      async packForGame(rr, Lr, tr) {
        let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== tr && void 0 !== tr ? tr : performance.now() + Rr.d) - performance.now()));
        const Kr = ++this.picks,
          Cr = () => this.oB || this.picks !== Kr || !sr(),
          br = () => {
            this.oB || this.picks !== Kr || sr() || this.usePlayerPack()
          },
          kr = (0, pr.g)(rr) ? (0, pr.m)(rr) : null;
        if (null === kr) return void this.usePlayerPack();
        let Nr = null,
          qr = null;
        const Br = function(rr) {
          let Lr;
          const tr = new Promise(((tr, pr) => {
            Lr = setTimeout((() => {
              pr(new Error(`no answer in ${rr} ms`))
            }), rr)
          }));
          return tr.catch((() => {})), {
            passed: tr,
            clear: () => {
              clearTimeout(Lr)
            }
          }
        }(2e4);
        try {
          const rr = await Promise.race([Lr.packKey(kr), Br.passed]);
          if (null !== rr && this.onGamePack && this.state.gameSource === rr) return void br();
          if (null !== rr && rr === this.skippedKey) return void(this.oB || this.picks !== Kr || this.usePlayerPack());
          Nr = null === rr ? null : await Promise.race([ar(kr, rr, Lr), Br.passed])
        } catch (vr) {
          const rr = !this.oB && this.picks === Kr && this.holdsOtherGamePack(kr);
          this.host.warn(`the texture pack of ${kr} didn't load: ${rr?"the player's own shows":"the pack in play stays"}`, vr), rr && this.usePlayerPack(), br(), qr = {
            error: vr
          }
        } finally {
          Br.clear()
        }
        if (null !== qr) return void(Cr() || this.isUsingCustomGameTexturePack(kr) || !await this.retryAfterFailure(kr, qr.error) || Cr() || await this.packForGame(rr, Lr, void 0, sr));
        if (Cr()) return void br();
        null !== Nr && (0, Sr.h)(Nr.pack) && (this.host.warn(`the texture pack of ${kr} names files on other sites: the player's own shows`, null), Nr = null);
        const er = null !== Nr && null !== this.playerPack && (0, yr.b)(Nr.pack, this.playerPack),
          Zr = null === Nr || er || await this.confirmed(Nr.pack, kr) ? null : Nr.key;
        Cr() ? br() : (null !== Zr && (this.skippedKey = Zr, Nr = null), null === Nr ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Nr.pack,
          gameSource: Nr.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(rr) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(rr)
      }
      async confirmed(rr, Lr) {
        const tr = this.confirmGamePack;
        if (null === tr) return !0;
        try {
          return await tr(rr, Lr)
        } catch (pr) {
          return this.host.warn(`the texture pack prompt of ${Lr} failed: the pack is skipped`, pr), !1
        }
      }
      async retryAfterFailure(rr, Lr) {
        var tr;
        const pr = null === (tr = this.confirmGamePack) || void 0 === tr ? void 0 : tr.failed;
        if (void 0 === pr) return !1;
        try {
          return await pr(rr, Lr)
        } catch (Lr) {
          return this.host.warn(`the texture pack failure prompt of ${rr} failed: the pack is skipped`, Lr), !1
        }
      }
      async readPlayerPack() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== rr && this.ownAnnouncements.delete(rr)) return;
        await this.ready;
        const Lr = this.ownChanges;
        let tr;
        try {
          tr = await this.host.store.getItem(Cr.d, !0)
        } catch (sr) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", sr)
        }
        if (this.oB || this.ownChanges !== Lr) return;
        const pr = Zr(tr);
        (0, yr.c)(pr, this.playerPack) || (this.ownChanges++, this.setOwn(pr), this.onGamePack || this.change({
          pack: pr,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.oB = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: rr,
          warn: Lr
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, kr.h)(rr, !0, (rr => {
          Lr("the custom game's texture pack wasn't removed from storage", rr)
        })).then((rr => {
          this.takeOneShot(rr)
        }), (rr => {
          Lr("the custom game's texture pack didn't read: the player's own shows", rr)
        })), rr.getItem(Cr.d, !0).then((rr => {
          this.takeStoredOwn(rr)
        }), (rr => {
          Lr("the stored texture pack didn't read: the default pack shows", rr), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(rr) {
        var Lr;
        null === rr || this.oB || this.changes > 0 || this.picks > 0 || ((0, Sr.h)(rr.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: rr.pack,
          gameSource: null !== (Lr = rr.source) && void 0 !== Lr ? Lr : ""
        }))
      }
      takeStoredOwn(rr) {
        if (this.playerPicked || this.oB) return;
        if (this.ownChanges++, this.setOwn(Zr(rr)), this.onGamePack) return;
        const Lr = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Lr : this.change(Lr, !1)
      }
      async update() {
        const rr = this.playerPack,
          Lr = null === rr || void 0 === rr ? void 0 : rr.metaData.id;
        if (!rr || !Lr || !this.host.fetchLatest || Lr === sr.e || Lr === sr.n.CUSTOM) return;
        const tr = sr.o[Lr];
        if (void 0 === tr || rr.metaData.version >= tr) return;
        let pr;
        try {
          pr = Zr(await this.host.fetchLatest(Lr))
        } catch (Kr) {
          return void this.host.warn(`texture pack ${Lr} didn't update to version ${tr}`, Kr)
        }
        null === pr || this.oB || this.playerPack !== rr || (this.ownChanges++, this.setOwn(pr), this.onGamePack || this.change({
          pack: pr,
          gameSource: null
        }, !1), await this.storePlayerPack(pr) && this.announce())
      }
      announce() {
        const rr = (0, br.d)();
        null !== rr && this.ownAnnouncements.add(rr)
      }
      setOwn(rr) {
        this.playerPack = rr;
        for (const tr of [...this.ownListeners]) try {
          tr()
        } catch (Lr) {
          this.host.warn("a texture pack listener threw", Lr)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(rr) {
        try {
          return null === rr ? (await this.host.store.removeItem(Cr.d), !0) : await this.host.store.setItem(Cr.d, rr)
        } catch (Lr) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Lr), !1
        }
      }
      change(rr, Lr) {
        if (!this.oB) {
          this.changes++, this.onGamePack = Lr, this.state = rr;
          for (const rr of [...this.listeners.keys()]) this.deliver(rr)
        }
      }
      deliver(rr) {
        if (!this.oB && this.listeners.has(rr) && this.listeners.get(rr) !== this.state) {
          this.listeners.set(rr, this.state);
          try {
            rr(this.state)
          } catch (Lr) {
            this.host.warn("a texture pack listener threw", Lr)
          }
        }
      }
    }
    async function ar(rr, Lr, tr) {
      const pr = (0, kr.e)(await tr.fetchPack(Lr));
      if (null !== pr) return {
        pack: pr,
        key: Lr
      };
      const sr = await tr.packKey(rr);
      if (null === sr) return null;
      const Kr = (0, kr.e)(await tr.fetchPack(sr));
      if (null === Kr) throw new Error(`no texture pack at ${sr}`);
      return {
        pack: Kr,
        key: sr
      }
    }

    function er(rr) {
      return null === rr || rr.metaData.id === sr.e
    }

    function Zr(rr) {
      const Lr = (0, kr.e)(rr);
      return er(Lr) ? null : Lr
    }
    async function vr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kr.d;
      if (null === rr.pack) return null;
      const {
        packAssets: pr
      } = await Promise.all([tr.e(249), tr.e(56)]).then((() => tr(65698)));
      return pr(rr, Lr)
    }

    function wr(rr) {
      const Lr = (0, Cr.w)();
      return null === Lr ? () => {} : (Lr.onmessage = Lr => {
        rr.readPlayerPack((0, br.f)(Lr.data))
      }, () => {
        Lr.close()
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);