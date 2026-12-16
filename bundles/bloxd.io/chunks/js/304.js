export const id = 304;
export const ids = [304];
export const modules = {
  39107: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      g: () => uw
    });
    var Fw = Uw(6167);

    function Dw() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ww = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Pw = new BroadcastChannel(Fw.l);
        Pw.postMessage({
          stored: ww
        }), Pw.close()
      } catch {
        return null
      }
      return ww
    }

    function uw(ww) {
      const Pw = "object" === typeof ww && null !== ww ? ww.stored : null;
      return "string" === typeof Pw ? Pw : null
    }
  },
  39102: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => Dw,
      h: () => uw
    });
    var Fw = Uw(6167);
    async function Dw(ww, Pw, Uw) {
      let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const uw = jw(await ww.getItem(Fw.h, Pw));
      if (null === uw || Dw()) return null;
      const pw = await ww.getItem(Fw.j, Pw);
      return Dw() ? null : (await async function(ww) {
        await Promise.all([ww.removeItem(Fw.h), ww.removeItem(Fw.j)])
      }(ww).catch(Uw), {
        pack: uw,
        source: "string" === typeof pw ? pw : null
      })
    }

    function uw(ww) {
      return (0, Fw.r)() ? Promise.resolve(null) : Dw(ww, !1, (ww => {
        console.error("Error removing temporary texture pack: ", ww)
      }), Fw.r)
    }

    function jw(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const Pw = ww.metaData;
      return "object" !== typeof Pw || null === Pw || "string" !== typeof Pw.id ? null : ww
    }
  },
  56436: (ww, Pw, Uw) => {
    function Fw(ww) {
      return null === ww.gameSource ? "player" : "customGame"
    }
    Uw.d(Pw, {
      e: () => uw,
      f: () => Ew,
      g: () => hw,
      k: () => Fw
    });
    const Dw = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function uw(ww) {
      return "" === ww || "string" === typeof ww && Dw.test(ww)
    }

    function jw(ww) {
      return "object" === typeof ww && null !== ww && ("earth" === ww.type || Object.entries(ww).every((ww => {
        let [Pw, Uw] = ww;
        return "type" === Pw || uw(Uw)
      })))
    }
    const pw = /(?:src|image|image-set|cross-fade)\(/i,
      ow = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Lw = /url\(/gi,
      Kw = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      tw = new Set([...Kw.map((ww => new URL(ww).origin)), "https://fonts.gstatic.com"]),
      ew = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Qw(ww) {
      var Pw, Uw;
      if (ww.includes("\\") || pw.test(ww)) return !0;
      const Fw = [...ww.matchAll(ow)];
      return Fw.length !== (null !== (Pw = null === (Uw = ww.match(Lw)) || void 0 === Uw ? void 0 : Uw.length) && void 0 !== Pw ? Pw : 0) || !Fw.every((ww => {
        var Pw, Uw, Fw;
        let {
          groups: Dw
        } = ww;
        return function(ww) {
          try {
            return Kw.every((Pw => {
              const Uw = new URL(ww, Pw);
              return "data:" === Uw.protocol || tw.has(Uw.origin) || ew.has(Uw.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Pw = null !== (Uw = null !== (Fw = null === Dw || void 0 === Dw ? void 0 : Dw.doubleQuoted) && void 0 !== Fw ? Fw : null === Dw || void 0 === Dw ? void 0 : Dw.singleQuoted) && void 0 !== Uw ? Uw : null === Dw || void 0 === Dw ? void 0 : Dw.unquoted) && void 0 !== Pw ? Pw : "")
      }))
    }

    function hw(ww) {
      var Pw, Uw, Fw, Dw, pw, ow, Lw;
      const Kw = [...Object.values(null !== (Pw = ww.textureOverrides) && void 0 !== Pw ? Pw : {}), ...Object.values(null !== (Uw = ww.modelOverrides) && void 0 !== Uw ? Uw : {})],
        tw = [...Object.values(null !== (Fw = null === (Dw = ww.customCss) || void 0 === Dw ? void 0 : Dw.fontFaces) && void 0 !== Fw ? Fw : {}), ...Object.values(null !== (pw = null === (ow = ww.customCss) || void 0 === ow ? void 0 : ow.classStyles) && void 0 !== pw ? pw : {})].flatMap((ww => Object.values(null !== ww && void 0 !== ww ? ww : {})));
      return !Kw.every(uw) || !Object.values(null !== (Lw = ww.skyBoxes) && void 0 !== Lw ? Lw : {}).every(jw) || tw.some((ww => "string" === typeof ww && Qw(ww)))
    }

    function Ew(ww, Pw) {
      if (null === ww || "player" === Pw || !hw(ww)) return ww;
      const Uw = {
        ...ww
      };
      return ww.textureOverrides && (Uw.textureOverrides = gw(ww.textureOverrides, uw, "texture")), ww.modelOverrides && (Uw.modelOverrides = gw(ww.modelOverrides, uw, "model")), ww.skyBoxes && (Uw.skyBoxes = gw(ww.skyBoxes, jw, "sky")), ww.customCss && (Uw.customCss = function(ww) {
        const Pw = ww => gw(ww, (ww => "string" === typeof ww && !Qw(ww)), "CSS"),
          {
            fontFaces: Uw,
            classStyles: Fw
          } = Zw(ww) ? ww : {},
          Dw = {};
        for (const [uw, jw] of Object.entries(Zw(Fw) ? Fw : {})) Dw[uw] = Pw(jw);
        return {
          fontFaces: (Array.isArray(Uw) ? Uw : []).map(Pw),
          classStyles: Dw
        }
      }(ww.customCss)), Uw
    }

    function Zw(ww) {
      return "object" === typeof ww && null !== ww && !Array.isArray(ww)
    }

    function gw(ww, Pw, Uw) {
      const Fw = Object.entries(Zw(ww) ? ww : {}),
        Dw = Fw.filter((ww => {
          let [, Uw] = ww;
          return !Pw(Uw)
        }));
      if (Dw.length > 0) {
        const ww = Dw.map((ww => {
          let [Pw] = ww;
          return Pw
        }));
        console.warn(`Ignoring a custom game texture pack's ${Uw} files that name another site: ${ww.join(", ")}`)
      }
      return Object.fromEntries(Fw.filter((ww => {
        let [, Uw] = ww;
        return Pw(Uw)
      })))
    }
  },
  56444: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => hw,
      f: () => nw,
      i: () => Ww
    });
    var Fw = Uw(810),
      Dw = Uw(3040),
      uw = Uw(6153),
      jw = Uw(6167),
      pw = Uw(39107),
      ow = Uw(39102),
      Lw = Uw(56436),
      Kw = Uw(43996),
      tw = Uw(43979),
      ew = Uw(8017);
    const Qw = {
      pack: null,
      gameSource: null
    };
    class hw {
      constructor(ww) {
        this.host = ww, this.ready = void 0, this.state = Qw, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.oQ = !1, (0, jw.m)(), this.ready = this.readStored()
      }
      readyWithin(ww) {
        return Promise.race([this.ready, new Promise((Pw => {
          setTimeout(Pw, ww)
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
      onPlayerPackChange(ww) {
        return this.ownListeners.add(ww), () => {
          this.ownListeners.delete(ww)
        }
      }
      isUsingCustomGameTexturePack(ww) {
        return (0, tw.f)(this.state, ww)
      }
      setGamePackConfirm(ww) {
        this.confirmGamePack = ww
      }
      subscribe(ww) {
        return this.listeners.set(ww, null), this.ready.then((() => {
          this.deliver(ww)
        })), () => {
          this.listeners.delete(ww)
        }
      }
      async setPlayerPack(ww) {
        const Pw = Zw(ww) ? null : ww;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Pw), this.change({
          pack: Pw,
          gameSource: null
        }, !1);
        const Uw = await this.storePlayerPack(Pw);
        return Uw && this.announce(), Uw
      }
      async packForGame(ww, Pw, Uw) {
        let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Uw && void 0 !== Uw ? Uw : performance.now() + Kw.c) - performance.now()));
        const uw = ++this.picks,
          jw = () => this.oQ || this.picks !== uw || !Dw(),
          pw = () => {
            this.oQ || this.picks !== uw || Dw() || this.usePlayerPack()
          },
          ow = (0, Fw.j)(ww) ? (0, Fw.s)(ww) : null;
        if (null === ow) return void this.usePlayerPack();
        let tw = null,
          Qw = null;
        const hw = function(ww) {
          let Pw;
          const Uw = new Promise(((Uw, Fw) => {
            Pw = setTimeout((() => {
              Fw(new Error(`no answer in ${ww} ms`))
            }), ww)
          }));
          return Uw.catch((() => {})), {
            passed: Uw,
            clear: () => {
              clearTimeout(Pw)
            }
          }
        }(2e4);
        try {
          const ww = await Promise.race([Pw.packKey(ow), hw.passed]);
          if (null !== ww && this.onGamePack && this.state.gameSource === ww) return void pw();
          if (null !== ww && ww === this.skippedKey) return void(this.oQ || this.picks !== uw || this.usePlayerPack());
          tw = null === ww ? null : await Promise.race([Ew(ow, ww, Pw), hw.passed])
        } catch (Ww) {
          const ww = !this.oQ && this.picks === uw && this.holdsOtherGamePack(ow);
          this.host.warn(`the texture pack of ${ow} didn't load: ${ww?"the player's own shows":"the pack in play stays"}`, Ww), ww && this.usePlayerPack(), pw(), Qw = {
            error: Ww
          }
        } finally {
          hw.clear()
        }
        if (null !== Qw) return void(jw() || this.isUsingCustomGameTexturePack(ow) || !await this.retryAfterFailure(ow, Qw.error) || jw() || await this.packForGame(ww, Pw, void 0, Dw));
        if (jw()) return void pw();
        null !== tw && (0, Lw.g)(tw.pack) && (this.host.warn(`the texture pack of ${ow} names files on other sites: the player's own shows`, null), tw = null);
        const Zw = null !== tw && null !== this.playerPack && (0, ew.c)(tw.pack, this.playerPack),
          gw = null === tw || Zw || await this.confirmed(tw.pack, ow) ? null : tw.key;
        jw() ? pw() : (null !== gw && (this.skippedKey = gw, tw = null), null === tw ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: tw.pack,
          gameSource: tw.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ww) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ww)
      }
      async confirmed(ww, Pw) {
        const Uw = this.confirmGamePack;
        if (null === Uw) return !0;
        try {
          return await Uw(ww, Pw)
        } catch (Fw) {
          return this.host.warn(`the texture pack prompt of ${Pw} failed: the pack is skipped`, Fw), !1
        }
      }
      async retryAfterFailure(ww, Pw) {
        var Uw;
        const Fw = null === (Uw = this.confirmGamePack) || void 0 === Uw ? void 0 : Uw.failed;
        if (void 0 === Fw) return !1;
        try {
          return await Fw(ww, Pw)
        } catch (Pw) {
          return this.host.warn(`the texture pack failure prompt of ${ww} failed: the pack is skipped`, Pw), !1
        }
      }
      async readPlayerPack() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ww && this.ownAnnouncements.delete(ww)) return;
        await this.ready;
        const Pw = this.ownChanges;
        let Uw;
        try {
          Uw = await this.host.store.getItem(jw.d, !0)
        } catch (Dw) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Dw)
        }
        if (this.oQ || this.ownChanges !== Pw) return;
        const Fw = gw(Uw);
        (0, ew.f)(Fw, this.playerPack) || (this.ownChanges++, this.setOwn(Fw), this.onGamePack || this.change({
          pack: Fw,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.oQ = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ww,
          warn: Pw
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, ow.f)(ww, !0, (ww => {
          Pw("the custom game's texture pack wasn't removed from storage", ww)
        })).then((ww => {
          this.takeOneShot(ww)
        }), (ww => {
          Pw("the custom game's texture pack didn't read: the player's own shows", ww)
        })), ww.getItem(jw.d, !0).then((ww => {
          this.takeStoredOwn(ww)
        }), (ww => {
          Pw("the stored texture pack didn't read: the default pack shows", ww), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ww) {
        var Pw;
        null === ww || this.oQ || this.changes > 0 || this.picks > 0 || ((0, Lw.g)(ww.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ww.pack,
          gameSource: null !== (Pw = ww.source) && void 0 !== Pw ? Pw : ""
        }))
      }
      takeStoredOwn(ww) {
        if (this.playerPicked || this.oQ) return;
        if (this.ownChanges++, this.setOwn(gw(ww)), this.onGamePack) return;
        const Pw = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Pw : this.change(Pw, !1)
      }
      async update() {
        const ww = this.playerPack,
          Pw = null === ww || void 0 === ww ? void 0 : ww.metaData.id;
        if (!ww || !Pw || !this.host.fetchLatest || Pw === Dw.c || Pw === Dw.o.CUSTOM) return;
        const Uw = Dw.q[Pw];
        if (void 0 === Uw || ww.metaData.version >= Uw) return;
        let Fw;
        try {
          Fw = gw(await this.host.fetchLatest(Pw))
        } catch (uw) {
          return void this.host.warn(`texture pack ${Pw} didn't update to version ${Uw}`, uw)
        }
        null === Fw || this.oQ || this.playerPack !== ww || (this.ownChanges++, this.setOwn(Fw), this.onGamePack || this.change({
          pack: Fw,
          gameSource: null
        }, !1), await this.storePlayerPack(Fw) && this.announce())
      }
      announce() {
        const ww = (0, pw.e)();
        null !== ww && this.ownAnnouncements.add(ww)
      }
      setOwn(ww) {
        this.playerPack = ww;
        for (const Uw of [...this.ownListeners]) try {
          Uw()
        } catch (Pw) {
          this.host.warn("a texture pack listener threw", Pw)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(ww) {
        try {
          return null === ww ? (await this.host.store.removeItem(jw.d), !0) : await this.host.store.setItem(jw.d, ww)
        } catch (Pw) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Pw), !1
        }
      }
      change(ww, Pw) {
        if (!this.oQ) {
          this.changes++, this.onGamePack = Pw, this.state = ww;
          for (const ww of [...this.listeners.keys()]) this.deliver(ww)
        }
      }
      deliver(ww) {
        if (!this.oQ && this.listeners.has(ww) && this.listeners.get(ww) !== this.state) {
          this.listeners.set(ww, this.state);
          try {
            ww(this.state)
          } catch (Pw) {
            this.host.warn("a texture pack listener threw", Pw)
          }
        }
      }
    }
    async function Ew(ww, Pw, Uw) {
      const Fw = (0, ow.e)(await Uw.fetchPack(Pw));
      if (null !== Fw) return {
        pack: Fw,
        key: Pw
      };
      const Dw = await Uw.packKey(ww);
      if (null === Dw) return null;
      const uw = (0, ow.e)(await Uw.fetchPack(Dw));
      if (null === uw) throw new Error(`no texture pack at ${Dw}`);
      return {
        pack: uw,
        key: Dw
      }
    }

    function Zw(ww) {
      return null === ww || ww.metaData.id === Dw.c
    }

    function gw(ww) {
      const Pw = (0, ow.e)(ww);
      return Zw(Pw) ? null : Pw
    }
    async function Ww(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uw.c;
      if (null === ww.pack) return null;
      const {
        packAssets: Fw
      } = await Uw.e(64).then((() => Uw(67106)));
      return Fw(ww, Pw)
    }

    function nw(ww) {
      const Pw = (0, jw.u)();
      return null === Pw ? () => {} : (Pw.onmessage = Pw => {
        ww.readPlayerPack((0, pw.g)(Pw.data))
      }, () => {
        Pw.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);