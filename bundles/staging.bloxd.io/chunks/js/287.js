export const id = 287;
export const ids = [287];
export const modules = {
  43627: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      f: () => cx
    });
    var rx = Ox(2322);
    let Kx = !1;

    function hx() {
      Kx = !0
    }

    function cx() {
      Kx && (Kx = !1, (0, rx.e)())
    }
  },
  43476: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => sx,
      F: () => Cx,
      H: () => ex,
      J: () => Mx,
      L: () => lx,
      M: () => bx,
      N: () => Vx,
      O: () => Lx,
      S: () => mx,
      b: () => wx,
      d: () => Ex,
      h: () => dx,
      l: () => Bx,
      n: () => Gx,
      o: () => ux,
      r: () => px,
      t: () => Qx,
      x: () => nx
    });
    var rx = Ox(1703),
      Kx = Ox(21),
      hx = Ox(1499),
      cx = Ox(3594),
      Jx = Ox(5983),
      tx = Ox(5939),
      Sx = Ox(4983);
    let Dx, ox = !1,
      ix = !1,
      Xx = !1,
      Ix = !1;
    const jx = 1300,
      Nx = 3e3;
    let Ax = 0,
      fx = !1,
      Tx = !1,
      ax = 0;
    const Px = 2;
    let zx = !1,
      Wx = !1;
    const Yx = new Set,
      Fx = new Set;

    function ux() {
      return ox
    }

    function dx() {
      return Tx
    }

    function Gx() {
      return Wx
    }

    function bx() {
      return (0, hx.z)() && !Wx
    }

    function Mx(xx) {
      let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (xx !== Wx) {
        Wx = xx;
        for (const xx of [...Fx]) xx(Wx);
        Hx && Lx()
      }
    }

    function Qx(xx) {
      return Fx.add(xx), () => {
        Fx.delete(xx)
      }
    }

    function mx() {
      (0, Jx.l)(cx.z.Menu, (0, hx.z)() ? 0 : cx.z.Menu)
    }

    function sx() {
      Tx = !1, ax = 0, mx(), Lx()
    }

    function nx(xx) {
      return Yx.add(xx), () => {
        Yx.delete(xx)
      }
    }

    function lx(xx) {
      ix = !1, xx !== ox && (ox = xx, Ix = !1, clearTimeout(Dx), Xx = !ox && zx, ox ? (fx = !1, Tx = !1, ax = 0) : bx() && !zx && (Tx = !0), zx = !1, ox && !bx() && gx(), kx(), Xx && Lx())
    }

    function ex(xx) {
      xx !== fx && (fx = xx, xx || Lx())
    }

    function px() {
      ix = !1, Ix || !0 !== (0, Sx.i)() || (Ix = !0, clearTimeout(Dx), Dx = setTimeout(Rx, jx))
    }

    function Ex() {
      return (!ix || performance.now() - Ax > Nx) && (ix = (0, tx.J)().lockPointer(), Ax = performance.now()), ix
    }

    function Rx() {
      Ux() && qx() && Ex()
    }

    function Ux() {
      return bx() && !ox && !fx && !(0, rx.j)()
    }

    function qx() {
      return Xx && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Sx.e)()
    }

    function Lx() {
      bx() ? Ux() && !Tx && qx() && Ex() : ox && !zx && gx()
    }

    function Vx() {
      Tx ? (0, Sx.g)() ? Zx() : ax = Px : Lx()
    }

    function wx() {
      ax > 0 && 0 === --ax && Zx()
    }

    function Bx() {
      ax = 0
    }

    function Zx() {
      Ux() && !0 === (0, Sx.i)() && Ex()
    }

    function gx() {
      zx = !0, (0, tx.J)().unlockPointer()
    }

    function Cx() {
      ix = !1, Xx = !1, Ix = !1, clearTimeout(Dx), fx = !1, Tx = !1, ax = 0, zx = !1;
      const xx = ox;
      ox = !1, xx && kx()
    }

    function kx() {
      for (const xx of [...Yx]) xx(ox);
      Kx.j.ao("pointerLockUpdate", ox)
    }
  },
  43453: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ix,
      f: () => Jx,
      g: () => ox,
      h: () => Sx,
      j: () => cx,
      k: () => Dx,
      o: () => tx
    });
    let rx = null,
      Kx = null,
      hx = null;

    function cx(xx) {
      rx = xx
    }

    function Jx() {
      return rx
    }

    function tx(xx) {
      Kx = xx
    }

    function Sx() {
      return Kx
    }

    function Dx(xx) {
      hx = xx
    }

    function ox() {
      return hx
    }

    function ix() {
      var xx, Hx;
      return !0 === (null === (xx = Kx) || void 0 === xx || null === (Hx = xx.currentViewer) || void 0 === Hx ? void 0 : Hx.inPlayback)
    }
  },
  43623: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      e: () => hx,
      f: () => Jx
    });
    var rx = Ox(43324),
      Kx = Ox(38598);

    function hx(xx) {
      if (xx.queries.drawCensus() < rx.Bb.BYTES) return null;
      const Hx = xx.memoryData(xx.scratch(), rx.Bb.BYTES, 4, "the draw census");
      return null === Hx ? null : {
        terrainOpaque: rx.Bb.terrainOpaque(Hx, 0),
        terrainTransparent: rx.Bb.terrainTransparent(Hx, 0),
        terrainPack: rx.Bb.terrainPack(Hx, 0),
        earthSky: rx.Bb.earthSky(Hx, 0),
        skyMeshes: rx.Bb.skyMeshes(Hx, 0),
        regular: rx.Bb.regular(Hx, 0),
        thin: rx.Bb.thin(Hx, 0),
        line: rx.Bb.line(Hx, 0),
        text: rx.Bb.text(Hx, 0),
        particles: rx.Bb.particles(Hx, 0),
        terrainParts: rx.Bb.terrainParts(Hx, 0),
        terrainCompiling: rx.Bb.terrainCompiling(Hx, 0),
        ringCopiesMax: rx.Bb.ringCopiesMax(Hx, 0),
        ringBusyWrites: rx.Bb.ringBusyWrites(Hx, 0),
        glCalls: rx.Bb.glCalls(Hx, 0),
        glDraws: rx.Bb.glDraws(Hx, 0),
        glBufferBinds: rx.Bb.glBufferBinds(Hx, 0),
        glRangeBinds: rx.Bb.glRangeBinds(Hx, 0),
        glAttributes: rx.Bb.glAttributes(Hx, 0),
        glUniforms: rx.Bb.glUniforms(Hx, 0),
        glBufferWrites: rx.Bb.glBufferWrites(Hx, 0),
        glBufferBytes: rx.Bb.glBufferBytes(Hx, 0),
        glTextureUploads: rx.Bb.glTextureUploads(Hx, 0),
        glTextureBytes: rx.Bb.glTextureBytes(Hx, 0),
        glPrograms: rx.Bb.glPrograms(Hx, 0),
        glTextureBinds: rx.Bb.glTextureBinds(Hx, 0)
      }
    }

    function cx(xx) {
      const {
        terrainOpaque: Hx,
        terrainTransparent: Ox,
        earthSky: rx,
        skyMeshes: Kx,
        regular: hx,
        thin: cx,
        line: Jx,
        text: tx,
        particles: Sx
      } = xx;
      return Hx + Ox + rx + Kx + hx + cx + Jx + tx + Sx
    }

    function Jx() {
      const xx = (0, Kx.g)();
      return !0 === (null === xx || void 0 === xx ? void 0 : xx.isCoreRunning) ? function(xx) {
        const Hx = hx(xx);
        if (null === Hx) return [];
        const {
          terrainOpaque: Ox,
          terrainTransparent: rx,
          terrainPack: Kx,
          earthSky: Jx,
          skyMeshes: tx,
          regular: Sx,
          thin: Dx,
          line: ox,
          text: ix,
          particles: Xx
        } = Hx;
        return [{
          label: "Drawn",
          value: `${cx(Hx)}`
        }, {
          label: "Terrain",
          value: `${Ox} opaque / ${rx} transparent (${Kx} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Sx} / ${Dx}`
        }, {
          label: "Text / Lines",
          value: `${ix} / ${ox}`
        }, {
          label: "Sky / Particles",
          value: `${Jx+tx} / ${Xx}`
        }]
      }(xx.api) : []
    }
  },
  43614: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Ix,
      h: () => ix,
      k: () => Xx
    });
    var rx = Ox(2326),
      Kx = Ox(1502),
      hx = Ox(38598),
      cx = Ox(43349),
      Jx = Ox(43355),
      tx = Ox(43367);
    const Sx = new Kx.e;
    let Dx = !1;

    function ox(xx) {
      const Hx = (0, hx.g)();
      return null !== Hx && +xx === Hx.api.localId
    }

    function ix() {
      Dx || (Dx = !0, (0, tx.j)(cx.m, (xx => {
        var Hx, Ox;
        const rx = (0, Jx.e)(cx.m, xx);
        if (!(0, Jx.b)(rx)) return;
        const Kx = rx;
        ox(Kx.xx) && Xx(Kx.Hx, {
          icon: Kx.Kx,
          level: Kx.Jx,
          displayName: null !== (Hx = Kx.Ox) && void 0 !== Hx ? Hx : null,
          durationMs: null !== (Ox = Kx.hx) && void 0 !== Ox ? Ox : null
        })
      })), (0, tx.j)(cx.N, (xx => {
        const Hx = (0, Jx.e)(cx.N, xx);
        if (!(0, Jx.b)(Hx)) return;
        const Ox = Hx;
        ox(Ox.xx) && rx.d.remove(Ox.Hx)
      })), (0, tx.d)((() => {
        rx.d.clear()
      })))
    }

    function Xx(xx, Hx) {
      rx.d.update(xx, Hx), Sx.forEach((Hx => {
        Hx(xx)
      }))
    }
    const Ix = {
      localEffectUpdated: {
        watch: xx => Sx.add(xx)
      }
    }
  },
  43617: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx
    });
    var rx = Ox(5964),
      Kx = Ox(5956),
      hx = Ox(43357),
      cx = Ox(43367);
    const Jx = new Set(rx.J),
      tx = rx.J.map((xx => (new TextEncoder).encode(xx))),
      Sx = new Map;

    function Dx(xx, Hx) {
      var Ox;
      return null === (Ox = Sx.get(xx)) || void 0 === Ox ? void 0 : Ox[Hx]
    }(0, cx.j)(rx.dc.NewOtherEntitySettings, (xx => {
      xx.payloadKind === Kx.ac.Msgpack && tx.some((Hx => function(xx, Hx) {
        const Ox = Hx[0];
        for (let rx = xx.indexOf(Ox); - 1 !== rx && rx + Hx.length <= xx.length; rx = xx.indexOf(Ox, rx + 1)) {
          let Ox = 1;
          for (; Ox < Hx.length && xx[rx + Ox] === Hx[Ox];) Ox++;
          if (Ox === Hx.length) return !0
        }
        return !1
      }(xx.payload, Hx))) && function(xx) {
        if (null === xx || "object" !== typeof xx || null === xx.settings || "object" !== typeof xx.settings) return;
        const Hx = String(xx.eId),
          Ox = xx.settings;
        let rx = Sx.get(Hx);
        for (const Kx in Ox) {
          if (!Jx.has(Kx)) continue;
          const xx = Ox[Kx];
          null === xx || void 0 === xx ? rx && delete rx[Kx] : (rx ??= {}, rx[Kx] = xx)
        }
        rx && Sx.set(Hx, rx)
      }((0, hx.b)(xx.payload))
    })), (0, cx.d)((() => {
      Sx.clear()
    }))
  },
  43610: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Xx,
      f: () => Sx,
      j: () => ox
    });
    var rx = Ox(41377),
      Kx = Ox(2320),
      hx = Ox(1502),
      cx = Ox(43349),
      Jx = Ox(43355),
      tx = Ox(43367);
    const Sx = new rx.d;
    let Dx = {};

    function ox(xx) {
      return Dx[xx]
    }
    const ix = new hx.e;

    function Xx(xx) {
      return ix.add(xx)
    }

    function Ix(xx) {
      ix.callEach(xx, "a roster listener")
    }(0, tx.j)(cx.ab, (xx => {
      const Hx = (0, Jx.e)(cx.ab, xx);
      if (void 0 === Hx) return;
      const Ox = Hx.Br.some((xx => {
          let {
            Zr: Hx,
            gr: Ox
          } = xx;
          return null !== Ox && Sx.has(Hx) && Sx.getName(Hx) !== Ox
        })),
        {
          added: rx,
          removed: hx,
          settingChanges: tx
        } = Sx.apply(Hx),
        Dx = new Set;
      for (const Kx of tx)
        for (const xx in Kx.settings) Dx.add(xx);
      const ox = Ox || rx.length > 0 || hx.length > 0;
      (ox || Dx.has("hideNameSeed")) && function() {
        const xx = new Map;
        for (const Hx of Sx.ids()) {
          const Ox = Sx.getName(Hx),
            rx = Sx.getSetting(Hx, "hideNameSeed");
          void 0 !== Ox && void 0 !== rx && null !== rx && xx.set(Ox, rx)
        }
        Kx.d.replaceAll(xx)
      }(), Ix({
        kind: "roster",
        members: ox,
        settings: Dx
      })
    })), (0, tx.j)(cx.M, (xx => {
      const Hx = (0, Jx.e)(cx.M, xx);
      if (void 0 !== Hx) {
        for (const {
            mH: xx,
            sH: Ox,
            nH: rx
          }
          of Hx) Dx[xx] = {
          ...Dx[xx],
          [Ox]: rx
        };
        Ix({
          kind: "cosmetics",
          updates: Hx
        })
      }
    })), (0, tx.d)((() => {
      Sx.clear(), Dx = {}, Kx.d.clear(), Ix({
        kind: "reset"
      })
    })), (0, tx.g)((() => {
      Sx.clear(), Ix({
        kind: "reset"
      })
    }))
  },
  43620: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => dx,
      f: () => Nx,
      i: () => Qx,
      m: () => mx
    });
    var rx = Ox(1452),
      Kx = Ox(722),
      hx = Ox(99),
      cx = Ox(5964),
      Jx = Ox(43324),
      tx = Ox(43340),
      Sx = Ox(38598),
      Dx = Ox(43617),
      ox = Ox(43610),
      ix = Ox(43355),
      Xx = Ox(43367);

    function Ix(xx) {
      let {
        deadEId: Hx,
        killerEId: Ox,
        killerLifeformType: rx,
        withItem: Kx,
        killstreak: hx
      } = xx;
      return {
        killer: ax({
          eId: Ox,
          lifeformType: rx
        }),
        victim: ax({
          eId: Hx
        }),
        withItem: Kx,
        killstreak: hx
      }
    }

    function jx(xx) {
      let {
        killer: Hx,
        victim: Ox,
        withItem: rx
      } = xx;
      return {
        killer: ax(Hx),
        victim: ax(Ox),
        withItem: rx,
        killstreak: 0
      }
    }

    function Nx(xx) {
      Yx && ux((() => "killed" === xx.kind ? Ix(xx.body) : jx(xx.body)))
    }
    const Ax = "#2727f1",
      fx = "#912c2c";

    function Tx(xx, Hx) {
      var Ox;
      return ox.f.has(xx) ? null === (Ox = ox.f.getSettings(xx)) || void 0 === Ox ? void 0 : Ox[Hx] : (0, Dx.e)(xx, Hx)
    }

    function ax(xx) {
      var Hx, Ox, cx, Jx, Dx;
      let {
        eId: ix,
        name: Xx,
        colour: Ix,
        lifeformType: jx
      } = xx;
      if (void 0 === ix || null === ix || "" === ix) {
        const xx = Xx || null;
        return {
          id: null,
          shownName: xx,
          lifeformType: null === xx && null !== jx && void 0 !== jx ? jx : null,
          colour: Ix || null,
          local: !1,
          realName: null
        }
      }
      const Nx = String(ix),
        ax = null === (Hx = (0, Sx.g)()) || void 0 === Hx ? void 0 : Hx.api,
        Px = void 0 !== ax && String(ax.localId) === Nx,
        zx = null !== (Ox = ox.f.getName(Nx)) && void 0 !== Ox ? Ox : null,
        Wx = null !== (cx = Tx(Nx, "hideNameSeed")) && void 0 !== cx ? cx : null;
      let Yx = null === zx ? null : (0, rx.e)(zx, !hx.featureFlags.canSeeRealPlayerNames, Wx) || null,
        Fx = null;
      if (null === Yx && void 0 !== ax) {
        const xx = ax.getEntityType(Nx);
        "Player" !== xx && (Yx = (0, tx.f)(ax, +Nx) || null), Fx = Kx.p.includes(xx) ? xx : null
      }
      return {
        id: Nx,
        shownName: Yx,
        lifeformType: null === Yx && null !== (Jx = null !== (Dx = Fx) && void 0 !== Dx ? Dx : jx) && void 0 !== Jx ? Jx : null,
        colour: Ix || Tx(Nx, "killfeedColour") || (Px ? Ax : fx),
        local: Px,
        realName: zx
      }
    }
    const Px = 32;
    let zx = [],
      Wx = null,
      Yx = !1,
      Fx = !1;

    function ux(xx) {
      null === Wx ? (zx.length === Px && zx.shift(), zx.push(xx)) : Wx(xx())
    }

    function dx() {
      Fx || (Fx = !0, (0, Xx.j)(cx.dc.PlayerKilled, (xx => {
        const Hx = (0, ix.g)(xx);
        (0, ix.b)(Hx) && ux((() => Ix(Hx)))
      })), (0, Xx.j)(cx.dc.CustomKillfeed, (xx => {
        const Hx = (0, ix.g)(xx);
        (0, ix.b)(Hx) && (0, ix.b)(Hx.killer) && (0, ix.b)(Hx.victim) && ux((() => jx(Hx)))
      })), (0, Xx.d)((() => {
        zx = []
      })))
    }
    const Gx = Object.freeze([0, 0, 0]),
      bx = [0, 0, 0],
      Mx = [0, 0, 0],
      Qx = {
        kill: {
          watch(xx) {
            if (Yx = !0, 0 === zx.length) return Wx = xx, () => {
              Yx = !1, Wx = null
            };
            const Hx = setTimeout((() => {
              const Hx = zx;
              zx = [], Wx = xx;
              for (const rx of Hx) try {
                xx(rx())
              } catch (Ox) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Ox)
              }
            }), 0);
            return () => {
              clearTimeout(Hx), Yx = !1, Wx = null
            }
          }
        }
      },
      mx = {
        localPos() {
          const xx = (0, Sx.g)();
          if (null === xx) return Gx;
          const Hx = xx.api.apiView;
          for (let Ox = 0; Ox < 3; Ox++) bx[Ox] = Jx.r.localPos(Hx, 0, Ox);
          return bx
        },
        targetedBlockPos() {
          const xx = (0, Sx.g)();
          if (null === xx || Jx.r.targetBlockId(xx.api.apiView, 0) === Jx.fd) return null;
          for (let Hx = 0; Hx < 3; Hx++) Mx[Hx] = Jx.r.targetBlock(xx.api.apiView, 0, Hx);
          return Mx
        }
      }
  },
  41377: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor() {
        this.members = new Map
      }
      apply(xx) {
        const Hx = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const rx of xx.Br) {
          let xx = this.members.get(rx.Zr);
          if (xx || (xx = {
              name: null,
              settings: {}
            }, this.members.set(rx.Zr, xx), Hx.added.push(rx.Zr)), null !== rx.gr && (xx.name = rx.gr), null !== rx.Cr || rx.kr.length > 0) {
            const Ox = null === rx.Cr ? {} : JSON.parse(rx.Cr);
            Object.assign(xx.settings, Ox);
            for (const Hx of rx.kr) delete xx.settings[Hx], Ox[Hx] = void 0;
            Hx.settingChanges.push({
              playerId: rx.Zr,
              settings: Ox
            })
          }
        }
        for (const rx of xx.yr) {
          const xx = this.members.get(rx);
          var Ox;
          if (xx) this.members.delete(rx), Hx.removed.push({
            playerId: rx,
            name: null !== (Ox = xx.name) && void 0 !== Ox ? Ox : void 0
          })
        }
        return Hx
      }
      has(xx) {
        return this.members.has(xx)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(xx) {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = this.members.get(xx)) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== Hx ? Hx : void 0
      }
      getSettings(xx) {
        var Hx;
        return null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.settings
      }
      getSetting(xx, Hx) {
        var Ox;
        return null === (Ox = this.members.get(xx)) || void 0 === Ox ? void 0 : Ox.settings[Hx]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);