export const id = 296;
export const ids = [296];
export const modules = {
  42445: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      e: () => Bx
    });
    var Kx = Hx(2442);
    let rx = !1;

    function vx() {
      rx = !0
    }

    function Bx() {
      rx && (rx = !1, (0, Kx.b)())
    }
  },
  40465: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => Bx,
      g: () => ox
    });
    let Kx = !1;
    const rx = [];

    function vx() {
      return Kx
    }

    function Bx(xx) {
      if (Kx === xx) return !1;
      Kx = xx;
      for (const Ex of rx) Ex();
      return !0
    }

    function ox(xx) {
      rx.push(xx)
    }
  },
  42247: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => lx,
      C: () => Fx,
      E: () => Ix,
      H: () => Dx,
      L: () => mx,
      P: () => ex,
      R: () => qx,
      b: () => Lx,
      e: () => Ux,
      h: () => nx,
      i: () => Ox,
      m: () => wx,
      o: () => Qx,
      p: () => yx,
      r: () => Xx,
      u: () => Vx,
      v: () => gx,
      z: () => zx
    });
    var Kx = Hx(1722),
      rx = Hx(30),
      vx = Hx(1513),
      Bx = Hx(3998),
      ox = Hx(7166),
      fx = Hx(7143),
      cx = Hx(5906);
    let Tx, px = !1,
      hx = !1,
      Px = !1,
      Zx = !1;
    const jx = 1300,
      Yx = 3e3;
    let Sx = 0,
      dx = !1,
      Gx = !1,
      ux = 0;
    const ax = 2;
    let Rx = !1,
      tx = !1;
    const Ax = new Set,
      bx = new Set;

    function Qx() {
      return px
    }

    function nx() {
      return Gx
    }

    function wx() {
      return tx
    }

    function Dx() {
      return (0, vx.r)() && !tx
    }

    function Fx(xx) {
      let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (xx !== tx) {
        tx = xx;
        for (const xx of [...bx]) xx(tx);
        Ex && ex()
      }
    }

    function Xx(xx) {
      return bx.add(xx), () => {
        bx.delete(xx)
      }
    }

    function qx() {
      (0, ox.f)(Bx.B.Menu, (0, vx.r)() ? 0 : Bx.B.Menu)
    }

    function gx() {
      Gx = !1, ux = 0, qx(), ex()
    }

    function Vx(xx) {
      return Ax.add(xx), () => {
        Ax.delete(xx)
      }
    }

    function Ix(xx) {
      hx = !1, xx !== px && (px = xx, Zx = !1, clearTimeout(Tx), Px = !px && Rx, px ? (dx = !1, Gx = !1, ux = 0) : Dx() && !Rx && (Gx = !0), Rx = !1, px && !Dx() && ix(), Nx(), Px && ex())
    }

    function lx(xx) {
      xx !== dx && (dx = xx, xx || ex())
    }

    function yx() {
      hx = !1, Zx || !0 !== (0, cx.k)() || (Zx = !0, clearTimeout(Tx), Tx = setTimeout(kx, jx))
    }

    function Ux() {
      return (!hx || performance.now() - Sx > Yx) && (hx = (0, fx.P)().lockPointer(), Sx = performance.now()), hx
    }

    function kx() {
      Mx() && Jx() && Ux()
    }

    function Mx() {
      return Dx() && !px && !dx && !(0, Kx.k)()
    }

    function Jx() {
      return Px && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, cx.e)()
    }

    function ex() {
      Dx() ? Mx() && !Gx && Jx() && Ux() : px && !Rx && ix()
    }

    function mx() {
      Gx ? (0, cx.g)() ? Wx() : ux = ax : ex()
    }

    function Lx() {
      ux > 0 && 0 === --ux && Wx()
    }

    function Ox() {
      ux = 0
    }

    function Wx() {
      Mx() && !0 === (0, cx.k)() && Ux()
    }

    function ix() {
      Rx = !0, (0, fx.P)().unlockPointer()
    }

    function zx() {
      hx = !1, Px = !1, Zx = !1, clearTimeout(Tx), dx = !1, Gx = !1, ux = 0, Rx = !1;
      const xx = px;
      px = !1, xx && Nx()
    }

    function Nx() {
      for (const xx of [...Ax]) xx(px);
      rx.l.ap("pointerLockUpdate", px)
    }
  },
  41121: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx,
      f: () => ox,
      j: () => px,
      n: () => cx,
      p: () => Bx,
      t: () => Tx,
      u: () => fx
    });
    let Kx = null,
      rx = null,
      vx = null;

    function Bx(xx) {
      Kx = xx
    }

    function ox() {
      return Kx
    }

    function fx(xx) {
      rx = xx
    }

    function cx() {
      return rx
    }

    function Tx(xx) {
      vx = xx
    }

    function px() {
      return vx
    }

    function hx() {
      var xx, Ex;
      return !0 === (null === (xx = rx) || void 0 === xx || null === (Ex = xx.currentViewer) || void 0 === Ex ? void 0 : Ex.inPlayback)
    }
  },
  42435: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      f: () => vx,
      i: () => ox
    });
    var Kx = Hx(42067),
      rx = Hx(40091);
    new Set(Object.keys({
      glCalls: !0,
      glDraws: !0,
      glBufferBinds: !0,
      glRangeBinds: !0,
      glAttributes: !0,
      glUniforms: !0,
      glBufferWrites: !0,
      glBufferBytes: !0,
      glTextureUploads: !0,
      glTextureBytes: !0,
      glPrograms: !0,
      glTextureBinds: !0
    }));

    function vx(xx) {
      if (xx.queries.drawCensus() < Kx.xb.BYTES) return null;
      const Ex = xx.memoryData(xx.scratch(), Kx.xb.BYTES, 4, "the draw census");
      return null === Ex ? null : {
        terrainOpaque: Kx.xb.terrainOpaque(Ex, 0),
        terrainTransparent: Kx.xb.terrainTransparent(Ex, 0),
        terrainPack: Kx.xb.terrainPack(Ex, 0),
        earthSky: Kx.xb.earthSky(Ex, 0),
        skyMeshes: Kx.xb.skyMeshes(Ex, 0),
        regular: Kx.xb.regular(Ex, 0),
        thin: Kx.xb.thin(Ex, 0),
        line: Kx.xb.line(Ex, 0),
        text: Kx.xb.text(Ex, 0),
        particles: Kx.xb.particles(Ex, 0),
        terrainParts: Kx.xb.terrainParts(Ex, 0),
        terrainCompiling: Kx.xb.terrainCompiling(Ex, 0),
        ringCopiesMax: Kx.xb.ringCopiesMax(Ex, 0),
        ringBusyWrites: Kx.xb.ringBusyWrites(Ex, 0),
        glCalls: Kx.xb.glCalls(Ex, 0),
        glDraws: Kx.xb.glDraws(Ex, 0),
        glBufferBinds: Kx.xb.glBufferBinds(Ex, 0),
        glRangeBinds: Kx.xb.glRangeBinds(Ex, 0),
        glAttributes: Kx.xb.glAttributes(Ex, 0),
        glUniforms: Kx.xb.glUniforms(Ex, 0),
        glBufferWrites: Kx.xb.glBufferWrites(Ex, 0),
        glBufferBytes: Kx.xb.glBufferBytes(Ex, 0),
        glTextureUploads: Kx.xb.glTextureUploads(Ex, 0),
        glTextureBytes: Kx.xb.glTextureBytes(Ex, 0),
        glPrograms: Kx.xb.glPrograms(Ex, 0),
        glTextureBinds: Kx.xb.glTextureBinds(Ex, 0)
      }
    }

    function Bx(xx) {
      const {
        terrainOpaque: Ex,
        terrainTransparent: Hx,
        earthSky: Kx,
        skyMeshes: rx,
        regular: vx,
        thin: Bx,
        line: ox,
        text: fx,
        particles: cx
      } = xx;
      return Ex + Hx + Kx + rx + vx + Bx + ox + fx + cx
    }

    function ox() {
      const xx = (0, rx.i)();
      return !0 === (null === xx || void 0 === xx ? void 0 : xx.isCoreRunning) ? function(xx) {
        const Ex = vx(xx);
        if (null === Ex) return [];
        const {
          terrainOpaque: Hx,
          terrainTransparent: Kx,
          terrainPack: rx,
          earthSky: ox,
          skyMeshes: fx,
          regular: cx,
          thin: Tx,
          line: px,
          text: hx,
          particles: Px
        } = Ex;
        return [{
          label: "Drawn",
          value: `${Bx(Ex)}`
        }, {
          label: "Terrain",
          value: `${Hx} opaque / ${Kx} transparent (${rx} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${cx} / ${Tx}`
        }, {
          label: "Text / Lines",
          value: `${hx} / ${px}`
        }, {
          label: "Sky / Particles",
          value: `${ox+fx} / ${Px}`
        }]
      }(xx.api) : []
    }
  },
  42415: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => jx,
      g: () => Px,
      j: () => Zx
    });
    var Kx = Hx(2448),
      rx = Hx(11394),
      vx = Hx(1518),
      Bx = Hx(40091),
      ox = Hx(42100),
      fx = Hx(42103),
      cx = Hx(42115);
    const Tx = new vx.e;
    let px = !1;

    function hx(xx) {
      const Ex = (0, Bx.i)();
      return null !== Ex && +xx === Ex.api.localId
    }

    function Px() {
      px || (px = !0, (0, cx.g)(ox.m, (xx => {
        var Ex, Hx;
        const Kx = (0, fx.f)(ox.m, xx);
        if (!(0, fx.b)(Kx)) return;
        const vx = Kx;
        (0, rx.c)(vx.XE, hx) && Zx(vx.qE, {
          icon: vx.VE,
          level: vx.lE,
          displayName: null !== (Ex = vx.gE) && void 0 !== Ex ? Ex : null,
          durationMs: null !== (Hx = vx.IE) && void 0 !== Hx ? Hx : null
        })
      })), (0, cx.g)(ox.Q, (xx => {
        const Ex = (0, fx.f)(ox.Q, xx);
        if (!(0, fx.b)(Ex)) return;
        const Hx = Ex;
        (0, rx.c)(Hx.XE, hx) && Kx.c.remove(Hx.qE)
      })), (0, cx.d)((() => {
        Kx.c.clear()
      })), (0, rx.j)((() => {
        Kx.c.clear()
      })))
    }

    function Zx(xx, Ex) {
      Kx.c.update(xx, Ex), Tx.forEach((Ex => {
        Ex(xx)
      }))
    }
    const jx = {
      localEffectUpdated: {
        watch: xx => Tx.add(xx)
      }
    }
  },
  42423: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx
    });
    var Kx = Hx(7158),
      rx = Hx(7155),
      vx = Hx(42108),
      Bx = Hx(42115);
    const ox = new Set(Kx.N),
      fx = Kx.N.map((xx => (new TextEncoder).encode(xx))),
      cx = new Map;

    function Tx(xx, Ex) {
      var Hx;
      return null === (Hx = cx.get(xx)) || void 0 === Hx ? void 0 : Hx[Ex]
    }(0, Bx.g)(Kx.ic.NewOtherEntitySettings, (xx => {
      xx.payloadKind === rx.tc.Msgpack && fx.some((Ex => function(xx, Ex) {
        const Hx = Ex[0];
        for (let Kx = xx.indexOf(Hx); - 1 !== Kx && Kx + Ex.length <= xx.length; Kx = xx.indexOf(Hx, Kx + 1)) {
          let Hx = 1;
          for (; Hx < Ex.length && xx[Kx + Hx] === Ex[Hx];) Hx++;
          if (Hx === Ex.length) return !0
        }
        return !1
      }(xx.payload, Ex))) && function(xx) {
        if (null === xx || "object" !== typeof xx || null === xx.settings || "object" !== typeof xx.settings) return;
        const Ex = String(xx.eId),
          Hx = xx.settings;
        let Kx = cx.get(Ex);
        for (const rx in Hx) {
          if (!ox.has(rx)) continue;
          const xx = Hx[rx];
          null === xx || void 0 === xx ? Kx && delete Kx[rx] : (Kx ??= {}, Kx[rx] = xx)
        }
        Kx && cx.set(Ex, Kx)
      }((0, vx.b)(xx.payload))
    })), (0, Bx.d)((() => {
      cx.clear()
    }))
  },
  42407: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      f: () => fx,
      g: () => Tx
    });
    var Kx = Hx(2440),
      rx = Hx(1518),
      vx = Hx(42100),
      Bx = Hx(42103),
      ox = Hx(42115);
    const fx = new class {
      constructor() {
        this.members = new Map
      }
      apply(xx) {
        const Ex = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Kx of xx.HH) {
          let xx = this.members.get(Kx.KH);
          if (xx || (xx = {
              name: null,
              settings: {}
            }, this.members.set(Kx.KH, xx), Ex.added.push(Kx.KH)), null !== Kx.rH && (xx.name = Kx.rH), null !== Kx.vH || Kx.BH.length > 0) {
            const Hx = null === Kx.vH ? {} : JSON.parse(Kx.vH);
            Object.assign(xx.settings, Hx);
            for (const Ex of Kx.BH) delete xx.settings[Ex], Hx[Ex] = void 0;
            Ex.settingChanges.push({
              playerId: Kx.KH,
              settings: Hx
            })
          }
        }
        for (const Kx of xx.oH) {
          const xx = this.members.get(Kx);
          var Hx;
          if (xx) this.members.delete(Kx), Ex.removed.push({
            playerId: Kx,
            name: null !== (Hx = xx.name) && void 0 !== Hx ? Hx : void 0
          })
        }
        return Ex
      }
      has(xx) {
        return this.members.has(xx)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(xx) {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : void 0
      }
      getSettings(xx) {
        var Ex;
        return null === (Ex = this.members.get(xx)) || void 0 === Ex ? void 0 : Ex.settings
      }
      getSetting(xx, Ex) {
        var Hx;
        return null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.settings[Ex]
      }
      clear() {
        this.members.clear()
      }
    };
    let cx = {};

    function Tx(xx) {
      return cx[xx]
    }
    const px = new rx.e;

    function hx(xx) {
      return px.add(xx)
    }

    function Px(xx) {
      px.callEach(xx, "a roster listener")
    }(0, ox.g)(vx._, (xx => {
      const Ex = (0, Bx.f)(vx._, xx);
      if (void 0 === Ex) return;
      const Hx = Ex.HH.some((xx => {
          let {
            KH: Ex,
            rH: Hx
          } = xx;
          return null !== Hx && fx.has(Ex) && fx.getName(Ex) !== Hx
        })),
        {
          added: rx,
          removed: ox,
          settingChanges: cx
        } = fx.apply(Ex),
        Tx = new Set;
      for (const Kx of cx)
        for (const xx in Kx.settings) Tx.add(xx);
      const px = Hx || rx.length > 0 || ox.length > 0;
      (px || Tx.has("hideNameSeed")) && function() {
        const xx = new Map;
        for (const Ex of fx.ids()) {
          const Hx = fx.getName(Ex),
            Kx = fx.getSetting(Ex, "hideNameSeed");
          void 0 !== Hx && void 0 !== Kx && null !== Kx && xx.set(Hx, Kx)
        }
        Kx.c.replaceAll(xx)
      }(), Px({
        kind: "roster",
        members: px,
        settings: Tx
      })
    })), (0, ox.g)(vx.N, (xx => {
      const Ex = (0, Bx.f)(vx.N, xx);
      if (void 0 !== Ex) {
        for (const {
            QH: xx,
            nH: Hx,
            wH: Kx
          }
          of Ex) cx[xx] = {
          ...cx[xx],
          [Hx]: Kx
        };
        Px({
          kind: "cosmetics",
          updates: Ex
        })
      }
    })), (0, ox.d)((() => {
      fx.clear(), cx = {}, Kx.c.clear(), Px({
        kind: "reset",
        resume: !1
      })
    })), (0, ox.f)((() => {
      fx.clear(), Px({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42426: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => nx,
      h: () => Yx,
      i: () => Xx,
      l: () => qx
    });
    var Kx = Hx(1460),
      rx = Hx(730),
      vx = Hx(113),
      Bx = Hx(7158),
      ox = Hx(42067),
      fx = Hx(42092),
      cx = Hx(40091),
      Tx = Hx(42423),
      px = Hx(42407),
      hx = Hx(42103),
      Px = Hx(42115);

    function Zx(xx) {
      let {
        deadEId: Ex,
        killerEId: Hx,
        killerLifeformType: Kx,
        withItem: rx,
        killstreak: vx
      } = xx;
      return {
        killer: ux({
          eId: Hx,
          lifeformType: Kx
        }),
        victim: ux({
          eId: Ex
        }),
        withItem: rx,
        killstreak: vx
      }
    }

    function jx(xx) {
      let {
        killer: Ex,
        victim: Hx,
        withItem: Kx
      } = xx;
      return {
        killer: ux(Ex),
        victim: ux(Hx),
        withItem: Kx,
        killstreak: 0
      }
    }

    function Yx(xx) {
      Ax && Qx((() => "killed" === xx.kind ? Zx(xx.body) : jx(xx.body)))
    }
    const Sx = "#2727f1",
      dx = "#912c2c";

    function Gx(xx, Ex) {
      var Hx;
      return px.f.has(xx) ? null === (Hx = px.f.getSettings(xx)) || void 0 === Hx ? void 0 : Hx[Ex] : (0, Tx.d)(xx, Ex)
    }

    function ux(xx) {
      var Ex, Hx, Bx, ox, Tx;
      let {
        eId: hx,
        name: Px,
        colour: Zx,
        lifeformType: jx
      } = xx;
      if (void 0 === hx || null === hx || "" === hx) {
        const xx = Px || null;
        return {
          id: null,
          shownName: xx,
          lifeformType: null === xx && null !== jx && void 0 !== jx ? jx : null,
          colour: Zx || null,
          local: !1,
          realName: null
        }
      }
      const Yx = String(hx),
        ux = null === (Ex = (0, cx.i)()) || void 0 === Ex ? void 0 : Ex.api,
        ax = void 0 !== ux && String(ux.localId) === Yx,
        Rx = null !== (Hx = px.f.getName(Yx)) && void 0 !== Hx ? Hx : null,
        tx = null !== (Bx = Gx(Yx, "hideNameSeed")) && void 0 !== Bx ? Bx : null;
      let Ax = null === Rx ? null : (0, Kx.d)(Rx, !vx.featureFlags.canSeeRealPlayerNames, tx) || null,
        bx = null;
      if (null === Ax && void 0 !== ux) {
        const xx = ux.getEntityType(Yx);
        "Player" !== xx && (Ax = (0, fx.k)(ux, +Yx) || null), bx = rx.h.includes(xx) ? xx : null
      }
      return {
        id: Yx,
        shownName: Ax,
        lifeformType: null === Ax && null !== (ox = null !== (Tx = bx) && void 0 !== Tx ? Tx : jx) && void 0 !== ox ? ox : null,
        colour: Zx || Gx(Yx, "killfeedColour") || (ax ? Sx : dx),
        local: ax,
        realName: Rx
      }
    }
    const ax = 32;
    let Rx = [],
      tx = null,
      Ax = !1,
      bx = !1;

    function Qx(xx) {
      null === tx ? (Rx.length === ax && Rx.shift(), Rx.push(xx)) : tx(xx())
    }

    function nx() {
      bx || (bx = !0, (0, Px.g)(Bx.ic.PlayerKilled, (xx => {
        const Ex = (0, hx.h)(xx);
        (0, hx.b)(Ex) && Qx((() => Zx(Ex)))
      })), (0, Px.g)(Bx.ic.CustomKillfeed, (xx => {
        const Ex = (0, hx.h)(xx);
        (0, hx.b)(Ex) && (0, hx.b)(Ex.killer) && (0, hx.b)(Ex.victim) && Qx((() => jx(Ex)))
      })), (0, Px.d)((() => {
        Rx = []
      })))
    }
    const wx = Object.freeze([0, 0, 0]),
      Dx = [0, 0, 0],
      Fx = [0, 0, 0],
      Xx = {
        kill: {
          watch(xx) {
            if (Ax = !0, 0 === Rx.length) return tx = xx, () => {
              Ax = !1, tx = null
            };
            const Ex = setTimeout((() => {
              const Ex = Rx;
              Rx = [], tx = xx;
              for (const Kx of Ex) try {
                xx(Kx())
              } catch (Hx) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Hx)
              }
            }), 0);
            return () => {
              clearTimeout(Ex), Ax = !1, tx = null
            }
          }
        }
      },
      qx = {
        localPos() {
          const xx = (0, cx.i)();
          if (null === xx) return wx;
          const Ex = xx.api.apiView;
          for (let Hx = 0; Hx < 3; Hx++) Dx[Hx] = ox.y.localPos(Ex, 0, Hx);
          return Dx
        },
        targetedBlockPos() {
          const xx = (0, cx.i)();
          if (null === xx || ox.y.targetBlockId(xx.api.apiView, 0) === ox.Xc) return null;
          for (let Ex = 0; Ex < 3; Ex++) Fx[Ex] = ox.y.targetBlock(xx.api.apiView, 0, Ex);
          return Fx
        }
      }
  },
  42092: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx,
      g: () => fx,
      k: () => ox
    });
    var Kx = Hx(1460),
      rx = Hx(42067);
    const vx = new TextDecoder,
      Bx = new TextEncoder;

    function ox(xx, Ex) {
      const Hx = xx.queries.entityName(Ex);
      if (Hx === rx.Ec) return;
      const Bx = xx.memoryData(xx.scratch(), 4 + Hx, 4, "entity_name's answer");
      if (!Bx) return;
      const ox = Bx.getUint32(0, !0),
        fx = vx.decode(new Uint8Array(Bx.buffer, Bx.byteOffset + 4, Hx));
      return (0, Kx.d)(fx, !1, ox === rx.Hd ? null : ox)
    }

    function fx(xx, Ex, Hx) {
      const Kx = Bx.encode(Hx);
      if (Kx.length > rx.zb) return !1;
      const vx = xx.memoryView(Uint8Array, xx.scratch(), Kx.length, "has_effect's name");
      return !!vx && (vx.set(Kx), 1 === xx.queries.hasEffect(Ex, Kx.length))
    }

    function cx(xx, Ex, Hx, Kx) {
      const Bx = xx.queries.blockData(Ex, Hx, Kx);
      if (Bx === rx.Ec) return;
      const ox = xx.memoryView(Uint8Array, xx.scratch(), Bx, "block_data's answer");
      return ox ? JSON.parse(vx.decode(ox)) : void 0
    }
  },
  42079: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      $: () => Zx,
      B: () => Vx,
      D: () => nx,
      F: () => bx,
      G: () => tx,
      J: () => Dx,
      N: () => ux,
      P: () => ax,
      T: () => Yx,
      V: () => Qx,
      Z: () => Xx,
      cb: () => Ix,
      d: () => rx,
      eb: () => dx,
      h: () => gx,
      hb: () => Sx,
      k: () => qx,
      kb: () => Gx,
      lb: () => Rx,
      m: () => Fx,
      o: () => Px,
      s: () => jx,
      w: () => wx,
      z: () => Ax
    });
    var Kx = Hx(3688);
    const rx = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function vx(xx, Ex) {
      return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => Ex(xx))) : xx : Array.from(xx, (xx => Ex(xx)))
    }

    function Bx(xx) {
      if ("string" !== typeof xx) return xx;
      for (let Ex = 0; Ex < xx.length; Ex++) {
        const Hx = xx.charCodeAt(Ex);
        if (Hx >= 55296 && Hx <= 57343) return fx.decode(ox.encode(xx))
      }
      return xx
    }
    const ox = new TextEncoder,
      fx = new TextDecoder;

    function cx(xx) {
      return xx
    }
    let Tx;

    function px(xx) {
      return null === xx || "object" !== typeof xx ? xx : [Bx(xx.policy), Bx(xx.DB)]
    }

    function hx(xx) {
      return null === xx || "object" !== typeof xx ? xx : [vx(xx.pH, cx), vx(xx.hT, cx)]
    }

    function Px(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.TT), Bx(Ex.pT)];
      var Ex
    }

    function Zx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.id, Ex.Eo];
      var Ex
    }

    function jx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.KE, Bx(Ex.rE), Ex.vE, Bx(Ex.cE), Ex.PE, Ex.ZE, Ex.Jo, Bx(Ex.eo), Bx(Ex.mo)];
      var Ex
    }

    function Yx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.oT, cx), Ex.fT];
      var Ex
    }

    function Sx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.WB, (xx => Bx(xx))), Bx(Ex.iB), Ex.zB];
      var Ex
    }

    function dx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.zT, cx), Bx(Ex.NT), Bx(Ex.CT), Ex.sT];
      var Ex
    }

    function Gx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nH), Bx(Ex.wH)];
      var Ex
    }

    function ux(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.JB)];
      var Ex
    }

    function ax(xx) {
      return Bx(xx)
    }

    function Rx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nB), Bx(Ex.wB), Bx(Ex.policy), Bx(Ex.DB), vx(Ex.FB, (xx => Bx(xx)))];
      var Ex
    }

    function tx(xx) {
      return px(xx)
    }

    function Ax(xx) {
      return px(xx)
    }

    function bx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ao)];
      var Ex
    }

    function Qx(xx) {
      return xx
    }

    function nx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ko), Bx(Ex.Mo)];
      var Ex
    }

    function wx(xx) {
      return Bx(xx)
    }

    function Dx(xx) {
      return hx(xx)
    }

    function Fx(xx) {
      return hx(xx)
    }

    function Xx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.Fo)];
      var Ex
    }

    function qx(xx) {
      return (Tx ??= (0, Kx.h)().map((xx => xx.name)), Tx).map((Ex => {
        return "string" === typeof(Hx = xx[Ex]) ? Bx(Hx) : vx(Hx, cx);
        var Hx
      }))
    }

    function gx(xx) {
      return Bx(xx)
    }

    function Vx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.LB), Bx(Ex.OB)];
      var Ex
    }

    function Ix(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.PT, Ex.ZT, Ex.jT];
      var Ex
    }
  },
  42141: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      e: () => ox
    });
    var Kx = Hx(468),
      rx = Hx(12135);
    const vx = new Set(rx.r),
      Bx = new Map;

    function ox(xx, Ex) {
      let Hx = Bx.get(Ex);
      void 0 === Hx && (Hx = new Map, Bx.set(Ex, Hx));
      let rx = Hx.get(xx);
      return void 0 === rx && (rx = `${xx}${(0,Kx.u)(Ex)}`, Hx.set(xx, rx)), rx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);