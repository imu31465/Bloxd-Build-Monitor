export const id = 265;
export const ids = [265];
export const modules = {
  37609: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      e: () => Vr
    });
    var mr = or(5606);

    function xr() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const rr = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Wr = new BroadcastChannel(mr.j);
        Wr.postMessage({
          stored: rr
        }), Wr.close()
      } catch {
        return null
      }
      return rr
    }

    function Vr(rr) {
      const Wr = "object" === typeof rr && null !== rr ? rr.stored : null;
      return "string" === typeof Wr ? Wr : null
    }
  },
  37607: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      f: () => xr,
      g: () => Vr
    });
    var mr = or(5606);
    async function xr(rr, Wr, or) {
      let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Vr = Zr(await rr.getItem(mr.c, Wr));
      if (null === Vr || xr()) return null;
      const dr = await rr.getItem(mr.g, Wr);
      return xr() ? null : (await async function(rr) {
        await Promise.all([rr.removeItem(mr.c), rr.removeItem(mr.g)])
      }(rr).catch(or), {
        pack: Vr,
        source: "string" === typeof dr ? dr : null
      })
    }

    function Vr(rr) {
      return (0, mr.q)() ? Promise.resolve(null) : xr(rr, !1, (rr => {
        console.error("Error removing temporary texture pack: ", rr)
      }), mr.q)
    }

    function Zr(rr) {
      if ("object" !== typeof rr || null === rr) return null;
      const Wr = rr.metaData;
      return "object" !== typeof Wr || null === Wr || "string" !== typeof Wr.id ? null : rr
    }
  },
  54249: (rr, Wr, or) => {
    function mr(rr) {
      return null === rr.gameSource ? "player" : "customGame"
    }
    or.d(Wr, {
      d: () => Vr,
      h: () => Nr,
      k: () => Br,
      l: () => mr
    });
    const xr = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Vr(rr) {
      return "" === rr || "string" === typeof rr && xr.test(rr)
    }

    function Zr(rr) {
      return "object" === typeof rr && null !== rr && ("earth" === rr.type || Object.entries(rr).every((rr => {
        let [Wr, or] = rr;
        return "type" === Wr || Vr(or)
      })))
    }
    const dr = /(?:src|image|image-set|cross-fade)\(/i,
      Rr = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      gr = /url\(/gi,
      Xr = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      nr = new Set([...Xr.map((rr => new URL(rr).origin)), "https://fonts.gstatic.com"]),
      Sr = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Er(rr) {
      var Wr, or;
      if (rr.includes("\\") || dr.test(rr)) return !0;
      const mr = [...rr.matchAll(Rr)];
      return mr.length !== (null !== (Wr = null === (or = rr.match(gr)) || void 0 === or ? void 0 : or.length) && void 0 !== Wr ? Wr : 0) || !mr.every((rr => {
        var Wr, or, mr;
        let {
          groups: xr
        } = rr;
        return function(rr) {
          try {
            return Xr.every((Wr => {
              const or = new URL(rr, Wr);
              return "data:" === or.protocol || nr.has(or.origin) || Sr.has(or.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Wr = null !== (or = null !== (mr = null === xr || void 0 === xr ? void 0 : xr.doubleQuoted) && void 0 !== mr ? mr : null === xr || void 0 === xr ? void 0 : xr.singleQuoted) && void 0 !== or ? or : null === xr || void 0 === xr ? void 0 : xr.unquoted) && void 0 !== Wr ? Wr : "")
      }))
    }

    function Br(rr) {
      var Wr, or, mr, xr, dr, Rr, gr;
      const Xr = [...Object.values(null !== (Wr = rr.textureOverrides) && void 0 !== Wr ? Wr : {}), ...Object.values(null !== (or = rr.modelOverrides) && void 0 !== or ? or : {})],
        nr = [...Object.values(null !== (mr = null === (xr = rr.customCss) || void 0 === xr ? void 0 : xr.fontFaces) && void 0 !== mr ? mr : {}), ...Object.values(null !== (dr = null === (Rr = rr.customCss) || void 0 === Rr ? void 0 : Rr.classStyles) && void 0 !== dr ? dr : {})].flatMap((rr => Object.values(null !== rr && void 0 !== rr ? rr : {})));
      return !Xr.every(Vr) || !Object.values(null !== (gr = rr.skyBoxes) && void 0 !== gr ? gr : {}).every(Zr) || nr.some((rr => "string" === typeof rr && Er(rr)))
    }

    function Nr(rr, Wr) {
      if (null === rr || "player" === Wr || !Br(rr)) return rr;
      const or = {
        ...rr
      };
      return rr.textureOverrides && (or.textureOverrides = zr(rr.textureOverrides, Vr, "texture")), rr.modelOverrides && (or.modelOverrides = zr(rr.modelOverrides, Vr, "model")), rr.skyBoxes && (or.skyBoxes = zr(rr.skyBoxes, Zr, "sky")), rr.customCss && (or.customCss = function(rr) {
        const Wr = rr => zr(rr, (rr => "string" === typeof rr && !Er(rr)), "CSS"),
          {
            fontFaces: or,
            classStyles: mr
          } = Ur(rr) ? rr : {},
          xr = {};
        for (const [Vr, Zr] of Object.entries(Ur(mr) ? mr : {})) xr[Vr] = Wr(Zr);
        return {
          fontFaces: (Array.isArray(or) ? or : []).map(Wr),
          classStyles: xr
        }
      }(rr.customCss)), or
    }

    function Ur(rr) {
      return "object" === typeof rr && null !== rr && !Array.isArray(rr)
    }

    function zr(rr, Wr, or) {
      const mr = Object.entries(Ur(rr) ? rr : {}),
        xr = mr.filter((rr => {
          let [, or] = rr;
          return !Wr(or)
        }));
      if (xr.length > 0) {
        const rr = xr.map((rr => {
          let [Wr] = rr;
          return Wr
        }));
        console.warn(`Ignoring a custom game texture pack's ${or} files that name another site: ${rr.join(", ")}`)
      }
      return Object.fromEntries(mr.filter((rr => {
        let [, or] = rr;
        return Wr(or)
      })))
    }
  },
  54251: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Br,
      e: () => pr,
      f: () => Dr
    });
    var mr = or(707),
      xr = or(2670),
      Vr = or(5593),
      Zr = or(5606),
      dr = or(37609),
      Rr = or(37607),
      gr = or(54249),
      Xr = or(42208),
      nr = or(42200),
      Sr = or(7232);
    const Er = {
      pack: null,
      gameSource: null
    };
    class Br {
      constructor(rr) {
        this.host = rr, this.ready = void 0, this.state = Er, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.wE = !1, (0, Zr.n)(), this.ready = this.readStored()
      }
      readyWithin(rr) {
        return Promise.race([this.ready, new Promise((Wr => {
          setTimeout(Wr, rr)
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
        return (0, nr.c)(this.state, rr)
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
        const Wr = Ur(rr) ? null : rr;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Wr), this.change({
          pack: Wr,
          gameSource: null
        }, !1);
        const or = await this.storePlayerPack(Wr);
        return or && this.announce(), or
      }
      async packForGame(rr, Wr, or) {
        let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== or && void 0 !== or ? or : performance.now() + Xr.b) - performance.now()));
        const Vr = ++this.picks,
          Zr = () => this.wE || this.picks !== Vr || !xr(),
          dr = () => {
            this.wE || this.picks !== Vr || xr() || this.usePlayerPack()
          },
          Rr = (0, mr.l)(rr) ? (0, mr.n)(rr) : null;
        if (null === Rr) return void this.usePlayerPack();
        let nr = null,
          Er = null;
        const Br = function(rr) {
          let Wr;
          const or = new Promise(((or, mr) => {
            Wr = setTimeout((() => {
              mr(new Error(`no answer in ${rr} ms`))
            }), rr)
          }));
          return or.catch((() => {})), {
            passed: or,
            clear: () => {
              clearTimeout(Wr)
            }
          }
        }(2e4);
        try {
          const rr = await Promise.race([Wr.packKey(Rr), Br.passed]);
          if (null !== rr && this.onGamePack && this.state.gameSource === rr) return void dr();
          if (null !== rr && rr === this.skippedKey) return void(this.wE || this.picks !== Vr || this.usePlayerPack());
          nr = null === rr ? null : await Promise.race([Nr(Rr, rr, Wr), Br.passed])
        } catch (Dr) {
          const rr = !this.wE && this.picks === Vr && this.holdsOtherGamePack(Rr);
          this.host.warn(`the texture pack of ${Rr} didn't load: ${rr?"the player's own shows":"the pack in play stays"}`, Dr), rr && this.usePlayerPack(), dr(), Er = {
            error: Dr
          }
        } finally {
          Br.clear()
        }
        if (null !== Er) return void(Zr() || this.isUsingCustomGameTexturePack(Rr) || !await this.retryAfterFailure(Rr, Er.error) || Zr() || await this.packForGame(rr, Wr, void 0, xr));
        if (Zr()) return void dr();
        null !== nr && (0, gr.k)(nr.pack) && (this.host.warn(`the texture pack of ${Rr} names files on other sites: the player's own shows`, null), nr = null);
        const Ur = null !== nr && null !== this.playerPack && (0, Sr.b)(nr.pack, this.playerPack),
          zr = null === nr || Ur || await this.confirmed(nr.pack, Rr) ? null : nr.key;
        Zr() ? dr() : (null !== zr && (this.skippedKey = zr, nr = null), null === nr ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: nr.pack,
          gameSource: nr.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(rr) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(rr)
      }
      async confirmed(rr, Wr) {
        const or = this.confirmGamePack;
        if (null === or) return !0;
        try {
          return await or(rr, Wr)
        } catch (mr) {
          return this.host.warn(`the texture pack prompt of ${Wr} failed: the pack is skipped`, mr), !1
        }
      }
      async retryAfterFailure(rr, Wr) {
        var or;
        const mr = null === (or = this.confirmGamePack) || void 0 === or ? void 0 : or.failed;
        if (void 0 === mr) return !1;
        try {
          return await mr(rr, Wr)
        } catch (Wr) {
          return this.host.warn(`the texture pack failure prompt of ${rr} failed: the pack is skipped`, Wr), !1
        }
      }
      async readPlayerPack() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== rr && this.ownAnnouncements.delete(rr)) return;
        await this.ready;
        const Wr = this.ownChanges;
        let or;
        try {
          or = await this.host.store.getItem(Zr.b, !0)
        } catch (xr) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", xr)
        }
        if (this.wE || this.ownChanges !== Wr) return;
        const mr = zr(or);
        (0, Sr.c)(mr, this.playerPack) || (this.ownChanges++, this.setOwn(mr), this.onGamePack || this.change({
          pack: mr,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.wE = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: rr,
          warn: Wr
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Rr.f)(rr, !0, (rr => {
          Wr("the custom game's texture pack wasn't removed from storage", rr)
        })).then((rr => {
          this.takeOneShot(rr)
        }), (rr => {
          Wr("the custom game's texture pack didn't read: the player's own shows", rr)
        })), rr.getItem(Zr.b, !0).then((rr => {
          this.takeStoredOwn(rr)
        }), (rr => {
          Wr("the stored texture pack didn't read: the default pack shows", rr), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(rr) {
        var Wr;
        null === rr || this.wE || this.changes > 0 || this.picks > 0 || ((0, gr.k)(rr.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: rr.pack,
          gameSource: null !== (Wr = rr.source) && void 0 !== Wr ? Wr : ""
        }))
      }
      takeStoredOwn(rr) {
        if (this.playerPicked || this.wE) return;
        if (this.ownChanges++, this.setOwn(zr(rr)), this.onGamePack) return;
        const Wr = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Wr : this.change(Wr, !1)
      }
      async update() {
        const rr = this.playerPack,
          Wr = null === rr || void 0 === rr ? void 0 : rr.metaData.id;
        if (!rr || !Wr || !this.host.fetchLatest || Wr === xr.d || Wr === xr.p.CUSTOM) return;
        const or = xr.q[Wr];
        if (void 0 === or || rr.metaData.version >= or) return;
        let mr;
        try {
          mr = zr(await this.host.fetchLatest(Wr))
        } catch (Vr) {
          return void this.host.warn(`texture pack ${Wr} didn't update to version ${or}`, Vr)
        }
        null === mr || this.wE || this.playerPack !== rr || (this.ownChanges++, this.setOwn(mr), this.onGamePack || this.change({
          pack: mr,
          gameSource: null
        }, !1), await this.storePlayerPack(mr) && this.announce())
      }
      announce() {
        const rr = (0, dr.b)();
        null !== rr && this.ownAnnouncements.add(rr)
      }
      setOwn(rr) {
        this.playerPack = rr;
        for (const or of [...this.ownListeners]) try {
          or()
        } catch (Wr) {
          this.host.warn("a texture pack listener threw", Wr)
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
          return null === rr ? (await this.host.store.removeItem(Zr.b), !0) : await this.host.store.setItem(Zr.b, rr)
        } catch (Wr) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Wr), !1
        }
      }
      change(rr, Wr) {
        if (!this.wE) {
          this.changes++, this.onGamePack = Wr, this.state = rr;
          for (const rr of [...this.listeners.keys()]) this.deliver(rr)
        }
      }
      deliver(rr) {
        if (!this.wE && this.listeners.has(rr) && this.listeners.get(rr) !== this.state) {
          this.listeners.set(rr, this.state);
          try {
            rr(this.state)
          } catch (Wr) {
            this.host.warn("a texture pack listener threw", Wr)
          }
        }
      }
    }
    async function Nr(rr, Wr, or) {
      const mr = (0, Rr.d)(await or.fetchPack(Wr));
      if (null !== mr) return {
        pack: mr,
        key: Wr
      };
      const xr = await or.packKey(rr);
      if (null === xr) return null;
      const Vr = (0, Rr.d)(await or.fetchPack(xr));
      if (null === Vr) throw new Error(`no texture pack at ${xr}`);
      return {
        pack: Vr,
        key: xr
      }
    }

    function Ur(rr) {
      return null === rr || rr.metaData.id === xr.d
    }

    function zr(rr) {
      const Wr = (0, Rr.d)(rr);
      return Ur(Wr) ? null : Wr
    }
    async function Dr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.c;
      if (null === rr.pack) return null;
      const {
        packAssets: mr
      } = await Promise.all([or.e(267), or.e(59)]).then((() => or(64773)));
      return mr(rr, Wr)
    }

    function pr(rr) {
      const Wr = (0, Zr.t)();
      return null === Wr ? () => {} : (Wr.onmessage = Wr => {
        rr.readPlayerPack((0, dr.e)(Wr.data))
      }, () => {
        Wr.close()
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);