export const id = 285;
export const ids = [285];
export const modules = {
  38619: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      f: () => zp
    });
    var Zp = gp(6018);

    function Tp() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const pp = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const op = new BroadcastChannel(Zp.l);
        op.postMessage({
          stored: pp
        }), op.close()
      } catch {
        return null
      }
      return pp
    }

    function zp(pp) {
      const op = "object" === typeof pp && null !== pp ? pp.stored : null;
      return "string" === typeof op ? op : null
    }
  },
  38616: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => Tp,
      e: () => zp
    });
    var Zp = gp(6018);
    async function Tp(pp, op, gp) {
      let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const zp = Op(await pp.getItem(Zp.d, op));
      if (null === zp || Tp()) return null;
      const Dp = await pp.getItem(Zp.h, op);
      return Tp() ? null : (await async function(pp) {
        await Promise.all([pp.removeItem(Zp.d), pp.removeItem(Zp.h)])
      }(pp).catch(gp), {
        pack: zp,
        source: "string" === typeof Dp ? Dp : null
      })
    }

    function zp(pp) {
      return (0, Zp.r)() ? Promise.resolve(null) : Tp(pp, !1, (pp => {
        console.error("Error removing temporary texture pack: ", pp)
      }), Zp.r)
    }

    function Op(pp) {
      if ("object" !== typeof pp || null === pp) return null;
      const op = pp.metaData;
      return "object" !== typeof op || null === op || "string" !== typeof op.id ? null : pp
    }
  },
  55597: (pp, op, gp) => {
    function Zp(pp) {
      return null === pp.gameSource ? "player" : "customGame"
    }
    gp.d(op, {
      d: () => zp,
      g: () => Cp,
      h: () => qp,
      k: () => Zp
    });
    const Tp = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function zp(pp) {
      return "" === pp || "string" === typeof pp && Tp.test(pp)
    }

    function Op(pp) {
      return "object" === typeof pp && null !== pp && ("earth" === pp.type || Object.entries(pp).every((pp => {
        let [op, gp] = pp;
        return "type" === op || zp(gp)
      })))
    }
    const Dp = /(?:src|image|image-set|cross-fade)\(/i,
      ap = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Bp = /url\(/gi,
      Ip = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      lp = new Set([...Ip.map((pp => new URL(pp).origin)), "https://fonts.gstatic.com"]),
      bp = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function jp(pp) {
      var op, gp;
      if (pp.includes("\\") || Dp.test(pp)) return !0;
      const Zp = [...pp.matchAll(ap)];
      return Zp.length !== (null !== (op = null === (gp = pp.match(Bp)) || void 0 === gp ? void 0 : gp.length) && void 0 !== op ? op : 0) || !Zp.every((pp => {
        var op, gp, Zp;
        let {
          groups: Tp
        } = pp;
        return function(pp) {
          try {
            return Ip.every((op => {
              const gp = new URL(pp, op);
              return "data:" === gp.protocol || lp.has(gp.origin) || bp.has(gp.href)
            }))
          } catch {
            return !1
          }
        }(null !== (op = null !== (gp = null !== (Zp = null === Tp || void 0 === Tp ? void 0 : Tp.doubleQuoted) && void 0 !== Zp ? Zp : null === Tp || void 0 === Tp ? void 0 : Tp.singleQuoted) && void 0 !== gp ? gp : null === Tp || void 0 === Tp ? void 0 : Tp.unquoted) && void 0 !== op ? op : "")
      }))
    }

    function qp(pp) {
      var op, gp, Zp, Tp, Dp, ap, Bp;
      const Ip = [...Object.values(null !== (op = pp.textureOverrides) && void 0 !== op ? op : {}), ...Object.values(null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {})],
        lp = [...Object.values(null !== (Zp = null === (Tp = pp.customCss) || void 0 === Tp ? void 0 : Tp.fontFaces) && void 0 !== Zp ? Zp : {}), ...Object.values(null !== (Dp = null === (ap = pp.customCss) || void 0 === ap ? void 0 : ap.classStyles) && void 0 !== Dp ? Dp : {})].flatMap((pp => Object.values(null !== pp && void 0 !== pp ? pp : {})));
      return !Ip.every(zp) || !Object.values(null !== (Bp = pp.skyBoxes) && void 0 !== Bp ? Bp : {}).every(Op) || lp.some((pp => "string" === typeof pp && jp(pp)))
    }

    function Cp(pp, op) {
      if (null === pp || "player" === op || !qp(pp)) return pp;
      const gp = {
        ...pp
      };
      return pp.textureOverrides && (gp.textureOverrides = Up(pp.textureOverrides, zp, "texture")), pp.modelOverrides && (gp.modelOverrides = Up(pp.modelOverrides, zp, "model")), pp.skyBoxes && (gp.skyBoxes = Up(pp.skyBoxes, Op, "sky")), pp.customCss && (gp.customCss = function(pp) {
        const op = pp => Up(pp, (pp => "string" === typeof pp && !jp(pp)), "CSS"),
          {
            fontFaces: gp,
            classStyles: Zp
          } = ip(pp) ? pp : {},
          Tp = {};
        for (const [zp, Op] of Object.entries(ip(Zp) ? Zp : {})) Tp[zp] = op(Op);
        return {
          fontFaces: (Array.isArray(gp) ? gp : []).map(op),
          classStyles: Tp
        }
      }(pp.customCss)), gp
    }

    function ip(pp) {
      return "object" === typeof pp && null !== pp && !Array.isArray(pp)
    }

    function Up(pp, op, gp) {
      const Zp = Object.entries(ip(pp) ? pp : {}),
        Tp = Zp.filter((pp => {
          let [, gp] = pp;
          return !op(gp)
        }));
      if (Tp.length > 0) {
        const pp = Tp.map((pp => {
          let [op] = pp;
          return op
        }));
        console.warn(`Ignoring a custom game texture pack's ${gp} files that name another site: ${pp.join(", ")}`)
      }
      return Object.fromEntries(Zp.filter((pp => {
        let [, gp] = pp;
        return op(gp)
      })))
    }
  },
  55603: (pp, op, gp) => {
    gp.d(op, {
      c: () => qp,
      e: () => dp,
      h: () => rp
    });
    var Zp = gp(792),
      Tp = gp(2994),
      zp = gp(6010),
      Op = gp(6018),
      Dp = gp(38619),
      ap = gp(38616),
      Bp = gp(55597),
      Ip = gp(43193),
      lp = gp(43186),
      bp = gp(7649);
    const jp = {
      pack: null,
      gameSource: null
    };
    class qp {
      constructor(pp) {
        this.host = pp, this.ready = void 0, this.state = jp, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Eb = !1, (0, Op.m)(), this.ready = this.readStored()
      }
      readyWithin(pp) {
        return Promise.race([this.ready, new Promise((op => {
          setTimeout(op, pp)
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
      onPlayerPackChange(pp) {
        return this.ownListeners.add(pp), () => {
          this.ownListeners.delete(pp)
        }
      }
      isUsingCustomGameTexturePack(pp) {
        return (0, lp.f)(this.state, pp)
      }
      setGamePackConfirm(pp) {
        this.confirmGamePack = pp
      }
      subscribe(pp) {
        return this.listeners.set(pp, null), this.ready.then((() => {
          this.deliver(pp)
        })), () => {
          this.listeners.delete(pp)
        }
      }
      async setPlayerPack(pp) {
        const op = ip(pp) ? null : pp;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(op), this.change({
          pack: op,
          gameSource: null
        }, !1);
        const gp = await this.storePlayerPack(op);
        return gp && this.announce(), gp
      }
      async packForGame(pp, op, gp) {
        let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== gp && void 0 !== gp ? gp : performance.now() + Ip.b) - performance.now()));
        const zp = ++this.picks,
          Op = () => this.Eb || this.picks !== zp || !Tp(),
          Dp = () => {
            this.Eb || this.picks !== zp || Tp() || this.usePlayerPack()
          },
          ap = (0, Zp.l)(pp) ? (0, Zp.t)(pp) : null;
        if (null === ap) return void this.usePlayerPack();
        let lp = null,
          jp = null;
        const qp = function(pp) {
          let op;
          const gp = new Promise(((gp, Zp) => {
            op = setTimeout((() => {
              Zp(new Error(`no answer in ${pp} ms`))
            }), pp)
          }));
          return gp.catch((() => {})), {
            passed: gp,
            clear: () => {
              clearTimeout(op)
            }
          }
        }(2e4);
        try {
          const pp = await Promise.race([op.packKey(ap), qp.passed]);
          if (null !== pp && this.onGamePack && this.state.gameSource === pp) return void Dp();
          if (null !== pp && pp === this.skippedKey) return void(this.Eb || this.picks !== zp || this.usePlayerPack());
          lp = null === pp ? null : await Promise.race([Cp(ap, pp, op), qp.passed])
        } catch (rp) {
          const pp = !this.Eb && this.picks === zp && this.holdsOtherGamePack(ap);
          this.host.warn(`the texture pack of ${ap} didn't load: ${pp?"the player's own shows":"the pack in play stays"}`, rp), pp && this.usePlayerPack(), Dp(), jp = {
            error: rp
          }
        } finally {
          qp.clear()
        }
        if (null !== jp) return void(Op() || this.isUsingCustomGameTexturePack(ap) || !await this.retryAfterFailure(ap, jp.error) || Op() || await this.packForGame(pp, op, void 0, Tp));
        if (Op()) return void Dp();
        null !== lp && (0, Bp.h)(lp.pack) && (this.host.warn(`the texture pack of ${ap} names files on other sites: the player's own shows`, null), lp = null);
        const ip = null !== lp && null !== this.playerPack && (0, bp.b)(lp.pack, this.playerPack),
          Up = null === lp || ip || await this.confirmed(lp.pack, ap) ? null : lp.key;
        Op() ? Dp() : (null !== Up && (this.skippedKey = Up, lp = null), null === lp ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: lp.pack,
          gameSource: lp.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(pp) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(pp)
      }
      async confirmed(pp, op) {
        const gp = this.confirmGamePack;
        if (null === gp) return !0;
        try {
          return await gp(pp, op)
        } catch (Zp) {
          return this.host.warn(`the texture pack prompt of ${op} failed: the pack is skipped`, Zp), !1
        }
      }
      async retryAfterFailure(pp, op) {
        var gp;
        const Zp = null === (gp = this.confirmGamePack) || void 0 === gp ? void 0 : gp.failed;
        if (void 0 === Zp) return !1;
        try {
          return await Zp(pp, op)
        } catch (op) {
          return this.host.warn(`the texture pack failure prompt of ${pp} failed: the pack is skipped`, op), !1
        }
      }
      async readPlayerPack() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== pp && this.ownAnnouncements.delete(pp)) return;
        await this.ready;
        const op = this.ownChanges;
        let gp;
        try {
          gp = await this.host.store.getItem(Op.c, !0)
        } catch (Tp) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Tp)
        }
        if (this.Eb || this.ownChanges !== op) return;
        const Zp = Up(gp);
        (0, bp.c)(Zp, this.playerPack) || (this.ownChanges++, this.setOwn(Zp), this.onGamePack || this.change({
          pack: Zp,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Eb = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: pp,
          warn: op
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, ap.d)(pp, !0, (pp => {
          op("the custom game's texture pack wasn't removed from storage", pp)
        })).then((pp => {
          this.takeOneShot(pp)
        }), (pp => {
          op("the custom game's texture pack didn't read: the player's own shows", pp)
        })), pp.getItem(Op.c, !0).then((pp => {
          this.takeStoredOwn(pp)
        }), (pp => {
          op("the stored texture pack didn't read: the default pack shows", pp), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(pp) {
        var op;
        null === pp || this.Eb || this.changes > 0 || this.picks > 0 || ((0, Bp.h)(pp.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: pp.pack,
          gameSource: null !== (op = pp.source) && void 0 !== op ? op : ""
        }))
      }
      takeStoredOwn(pp) {
        if (this.playerPicked || this.Eb) return;
        if (this.ownChanges++, this.setOwn(Up(pp)), this.onGamePack) return;
        const op = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = op : this.change(op, !1)
      }
      async update() {
        const pp = this.playerPack,
          op = null === pp || void 0 === pp ? void 0 : pp.metaData.id;
        if (!pp || !op || !this.host.fetchLatest || op === Tp.e || op === Tp.o.CUSTOM) return;
        const gp = Tp.q[op];
        if (void 0 === gp || pp.metaData.version >= gp) return;
        let Zp;
        try {
          Zp = Up(await this.host.fetchLatest(op))
        } catch (zp) {
          return void this.host.warn(`texture pack ${op} didn't update to version ${gp}`, zp)
        }
        null === Zp || this.Eb || this.playerPack !== pp || (this.ownChanges++, this.setOwn(Zp), this.onGamePack || this.change({
          pack: Zp,
          gameSource: null
        }, !1), await this.storePlayerPack(Zp) && this.announce())
      }
      announce() {
        const pp = (0, Dp.c)();
        null !== pp && this.ownAnnouncements.add(pp)
      }
      setOwn(pp) {
        this.playerPack = pp;
        for (const gp of [...this.ownListeners]) try {
          gp()
        } catch (op) {
          this.host.warn("a texture pack listener threw", op)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(pp) {
        try {
          return null === pp ? (await this.host.store.removeItem(Op.c), !0) : await this.host.store.setItem(Op.c, pp)
        } catch (op) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", op), !1
        }
      }
      change(pp, op) {
        if (!this.Eb) {
          this.changes++, this.onGamePack = op, this.state = pp;
          for (const pp of [...this.listeners.keys()]) this.deliver(pp)
        }
      }
      deliver(pp) {
        if (!this.Eb && this.listeners.has(pp) && this.listeners.get(pp) !== this.state) {
          this.listeners.set(pp, this.state);
          try {
            pp(this.state)
          } catch (op) {
            this.host.warn("a texture pack listener threw", op)
          }
        }
      }
    }
    async function Cp(pp, op, gp) {
      const Zp = (0, ap.b)(await gp.fetchPack(op));
      if (null !== Zp) return {
        pack: Zp,
        key: op
      };
      const Tp = await gp.packKey(pp);
      if (null === Tp) return null;
      const zp = (0, ap.b)(await gp.fetchPack(Tp));
      if (null === zp) throw new Error(`no texture pack at ${Tp}`);
      return {
        pack: zp,
        key: Tp
      }
    }

    function ip(pp) {
      return null === pp || pp.metaData.id === Tp.e
    }

    function Up(pp) {
      const op = (0, ap.b)(pp);
      return ip(op) ? null : op
    }
    async function rp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.b;
      if (null === pp.pack) return null;
      const {
        packAssets: Zp
      } = await Promise.all([gp.e(287), gp.e(59)]).then((() => gp(66146)));
      return Zp(pp, op)
    }

    function dp(pp) {
      const op = (0, Op.t)();
      return null === op ? () => {} : (op.onmessage = op => {
        pp.readPlayerPack((0, Dp.f)(op.data))
      }, () => {
        op.close()
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);