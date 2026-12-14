export const id = 311;
export const ids = [311];
export const modules = {
  43269: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      g: () => Op
    });
    var Zp = gp(2623);
    let Tp = !1;

    function zp() {
      Tp = !0
    }

    function Op() {
      Tp && (Tp = !1, (0, Zp.d)())
    }
  },
  41261: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      h: () => Op,
      l: () => Dp
    });
    let Zp = !1;
    const Tp = [];

    function zp() {
      return Zp
    }

    function Op(pp) {
      if (Zp === pp) return !1;
      Zp = pp;
      for (const op of Tp) op();
      return !0
    }

    function Dp(pp) {
      Tp.push(pp)
    }
  },
  43068: (pp, op, gp) => {
    gp.d(op, {
      A: () => cp,
      C: () => kp,
      D: () => Wp,
      G: () => Lp,
      H: () => Qp,
      K: () => xp,
      L: () => np,
      c: () => Ep,
      f: () => wp,
      i: () => sp,
      m: () => hp,
      p: () => Jp,
      q: () => yp,
      s: () => Gp,
      t: () => Mp,
      u: () => mp,
      v: () => Xp,
      w: () => fp
    });
    var Zp = gp(1894),
      Tp = gp(20),
      zp = gp(1662),
      Op = gp(4213),
      Dp = gp(7443),
      ap = gp(7407),
      Bp = gp(6202);
    let Ip, lp = !1,
      bp = !1,
      jp = !1,
      qp = !1;
    const Cp = 1300,
      ip = 3e3;
    let Up = 0,
      rp = !1,
      dp = !1,
      Vp = 0;
    const vp = 2;
    let Sp = !1,
      Rp = !1;
    const Fp = new Set,
      Ap = new Set;

    function yp() {
      return lp
    }

    function sp() {
      return dp
    }

    function Jp() {
      return Rp
    }

    function Lp() {
      return (0, zp.B)() && !Rp
    }

    function kp(pp) {
      let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (pp !== Rp) {
        Rp = pp;
        for (const pp of [...Ap]) pp(Rp);
        op && xp()
      }
    }

    function Mp(pp) {
      return Ap.add(pp), () => {
        Ap.delete(pp)
      }
    }

    function np() {
      (0, Dp.k)(Op.q.Menu, (0, zp.B)() ? 0 : Op.q.Menu)
    }

    function Xp() {
      dp = !1, Vp = 0, np(), xp()
    }

    function mp(pp) {
      return Fp.add(pp), () => {
        Fp.delete(pp)
      }
    }

    function Wp(pp) {
      bp = !1, pp !== lp && (lp = pp, qp = !1, clearTimeout(Ip), jp = !lp && Sp, lp ? (rp = !1, dp = !1, Vp = 0) : Lp() && !Sp && (dp = !0), Sp = !1, lp && !Lp() && ep(), Kp(), jp && xp())
    }

    function cp(pp) {
      pp !== rp && (rp = pp, pp || xp())
    }

    function Gp() {
      bp = !1, qp || !0 !== (0, Bp.k)() || (qp = !0, clearTimeout(Ip), Ip = setTimeout(Pp, Cp))
    }

    function wp() {
      return (!bp || performance.now() - Up > ip) && (bp = (0, ap.L)().lockPointer(), Up = performance.now()), bp
    }

    function Pp() {
      Hp() && Yp() && wp()
    }

    function Hp() {
      return Lp() && !lp && !rp && !(0, Zp.j)()
    }

    function Yp() {
      return jp && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Bp.d)()
    }

    function xp() {
      Lp() ? Hp() && !dp && Yp() && wp() : lp && !Sp && ep()
    }

    function Qp() {
      dp ? (0, Bp.h)() ? tp() : Vp = vp : xp()
    }

    function Ep() {
      Vp > 0 && 0 === --Vp && tp()
    }

    function hp() {
      Vp = 0
    }

    function tp() {
      Hp() && !0 === (0, Bp.k)() && wp()
    }

    function ep() {
      Sp = !0, (0, ap.L)().unlockPointer()
    }

    function fp() {
      bp = !1, jp = !1, qp = !1, clearTimeout(Ip), rp = !1, dp = !1, Vp = 0, Sp = !1;
      const pp = lp;
      lp = !1, pp && Kp()
    }

    function Kp() {
      for (const pp of [...Fp]) pp(lp);
      Tp.e.Zl("pointerLockUpdate", lp)
    }
  },
  41886: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      d: () => Dp,
      e: () => lp,
      h: () => Bp,
      j: () => Op,
      k: () => Ip,
      o: () => ap
    });
    let Zp = null,
      Tp = null,
      zp = null;

    function Op(pp) {
      Zp = pp
    }

    function Dp() {
      return Zp
    }

    function ap(pp) {
      Tp = pp
    }

    function Bp() {
      return Tp
    }

    function Ip(pp) {
      zp = pp
    }

    function lp() {
      return zp
    }

    function bp() {
      var pp, op;
      return !0 === (null === (pp = Tp) || void 0 === pp || null === (op = pp.currentViewer) || void 0 === op ? void 0 : op.inPlayback)
    }
  },
  43258: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      g: () => zp,
      i: () => Dp
    });
    var Zp = gp(42882),
      Tp = gp(40925);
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

    function zp(pp) {
      if (pp.queries.drawCensus() < Zp.xb.BYTES) return null;
      const op = pp.memoryData(pp.scratch(), Zp.xb.BYTES, 4, "the draw census");
      return null === op ? null : {
        terrainOpaque: Zp.xb.terrainOpaque(op, 0),
        terrainTransparent: Zp.xb.terrainTransparent(op, 0),
        terrainPack: Zp.xb.terrainPack(op, 0),
        earthSky: Zp.xb.earthSky(op, 0),
        skyMeshes: Zp.xb.skyMeshes(op, 0),
        regular: Zp.xb.regular(op, 0),
        thin: Zp.xb.thin(op, 0),
        line: Zp.xb.line(op, 0),
        text: Zp.xb.text(op, 0),
        particles: Zp.xb.particles(op, 0),
        terrainParts: Zp.xb.terrainParts(op, 0),
        terrainCompiling: Zp.xb.terrainCompiling(op, 0),
        ringCopiesMax: Zp.xb.ringCopiesMax(op, 0),
        ringBusyWrites: Zp.xb.ringBusyWrites(op, 0),
        glCalls: Zp.xb.glCalls(op, 0),
        glDraws: Zp.xb.glDraws(op, 0),
        glBufferBinds: Zp.xb.glBufferBinds(op, 0),
        glRangeBinds: Zp.xb.glRangeBinds(op, 0),
        glAttributes: Zp.xb.glAttributes(op, 0),
        glUniforms: Zp.xb.glUniforms(op, 0),
        glBufferWrites: Zp.xb.glBufferWrites(op, 0),
        glBufferBytes: Zp.xb.glBufferBytes(op, 0),
        glTextureUploads: Zp.xb.glTextureUploads(op, 0),
        glTextureBytes: Zp.xb.glTextureBytes(op, 0),
        glPrograms: Zp.xb.glPrograms(op, 0),
        glTextureBinds: Zp.xb.glTextureBinds(op, 0)
      }
    }

    function Op(pp) {
      const {
        terrainOpaque: op,
        terrainTransparent: gp,
        earthSky: Zp,
        skyMeshes: Tp,
        regular: zp,
        thin: Op,
        line: Dp,
        text: ap,
        particles: Bp
      } = pp;
      return op + gp + Zp + Tp + zp + Op + Dp + ap + Bp
    }

    function Dp() {
      const pp = (0, Tp.h)();
      return !0 === (null === pp || void 0 === pp ? void 0 : pp.isCoreRunning) ? function(pp) {
        const op = zp(pp);
        if (null === op) return [];
        const {
          terrainOpaque: gp,
          terrainTransparent: Zp,
          terrainPack: Tp,
          earthSky: Dp,
          skyMeshes: ap,
          regular: Bp,
          thin: Ip,
          line: lp,
          text: bp,
          particles: jp
        } = op;
        return [{
          label: "Drawn",
          value: `${Op(op)}`
        }, {
          label: "Terrain",
          value: `${gp} opaque / ${Zp} transparent (${Tp} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Bp} / ${Ip}`
        }, {
          label: "Text / Lines",
          value: `${bp} / ${lp}`
        }, {
          label: "Sky / Particles",
          value: `${Dp+ap} / ${jp}`
        }]
      }(pp.api) : []
    }
  },
  43225: (pp, op, gp) => {
    gp.d(op, {
      d: () => Cp,
      e: () => jp,
      g: () => qp
    });
    var Zp = gp(2627),
      Tp = gp(11669),
      zp = gp(1670),
      Op = gp(40925),
      Dp = gp(42912),
      ap = gp(42921),
      Bp = gp(42936);
    const Ip = new zp.b;
    let lp = !1;

    function bp(pp) {
      const op = (0, Op.h)();
      return null !== op && +pp === op.api.localId
    }

    function jp() {
      lp || (lp = !0, (0, Bp.l)(Dp.o, (pp => {
        var op, gp;
        const Zp = (0, ap.f)(Dp.o, pp);
        if (!(0, ap.e)(Zp)) return;
        const zp = Zp;
        (0, Tp.d)(zp.Iz, bp) && qp(zp.lz, {
          icon: zp.Xz,
          level: zp.Wz,
          displayName: null !== (op = zp.bz) && void 0 !== op ? op : null,
          durationMs: null !== (gp = zp.mz) && void 0 !== gp ? gp : null
        })
      })), (0, Bp.l)(Dp.M, (pp => {
        const op = (0, ap.f)(Dp.M, pp);
        if (!(0, ap.e)(op)) return;
        const gp = op;
        (0, Tp.d)(gp.Iz, bp) && Zp.d.remove(gp.lz)
      })), (0, Bp.f)((() => {
        Zp.d.clear()
      })), (0, Tp.j)((() => {
        Zp.d.clear()
      })))
    }

    function qp(pp, op) {
      Zp.d.update(pp, op), Ip.forEach((op => {
        op(pp)
      }))
    }
    const Cp = {
      localEffectUpdated: {
        watch: pp => Ip.add(pp)
      }
    }
  },
  43236: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip
    });
    var Zp = gp(7419),
      Tp = gp(7417),
      zp = gp(42929),
      Op = gp(42936);
    const Dp = new Set(Zp.Q),
      ap = Zp.Q.map((pp => (new TextEncoder).encode(pp))),
      Bp = new Map;

    function Ip(pp, op) {
      var gp;
      return null === (gp = Bp.get(pp)) || void 0 === gp ? void 0 : gp[op]
    }(0, Op.l)(Zp.yc.NewOtherEntitySettings, (pp => {
      pp.payloadKind === Tp.Cc.Msgpack && ap.some((op => function(pp, op) {
        const gp = op[0];
        for (let Zp = pp.indexOf(gp); - 1 !== Zp && Zp + op.length <= pp.length; Zp = pp.indexOf(gp, Zp + 1)) {
          let gp = 1;
          for (; gp < op.length && pp[Zp + gp] === op[gp];) gp++;
          if (gp === op.length) return !0
        }
        return !1
      }(pp.payload, op))) && function(pp) {
        if (null === pp || "object" !== typeof pp || null === pp.settings || "object" !== typeof pp.settings) return;
        const op = String(pp.eId),
          gp = pp.settings;
        let Zp = Bp.get(op);
        for (const Tp in gp) {
          if (!Dp.has(Tp)) continue;
          const pp = gp[Tp];
          null === pp || void 0 === pp ? Zp && delete Zp[Tp] : (Zp ??= {}, Zp[Tp] = pp)
        }
        Zp && Bp.set(op, Zp)
      }((0, zp.e)(pp.payload))
    })), (0, Op.f)((() => {
      Bp.clear()
    }))
  },
  43219: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp,
      h: () => ap,
      k: () => Ip
    });
    var Zp = gp(2616),
      Tp = gp(1670),
      zp = gp(42912),
      Op = gp(42921),
      Dp = gp(42936);
    const ap = new class {
      constructor() {
        this.members = new Map
      }
      apply(pp) {
        const op = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Zp of pp.Vp) {
          let pp = this.members.get(Zp.vp);
          if (pp || (pp = {
              name: null,
              settings: {}
            }, this.members.set(Zp.vp, pp), op.added.push(Zp.vp)), null !== Zp.Sp && (pp.name = Zp.Sp), null !== Zp.Rp || Zp.Fp.length > 0) {
            const gp = null === Zp.Rp ? {} : JSON.parse(Zp.Rp);
            Object.assign(pp.settings, gp);
            for (const op of Zp.Fp) delete pp.settings[op], gp[op] = void 0;
            op.settingChanges.push({
              playerId: Zp.vp,
              settings: gp
            })
          }
        }
        for (const Zp of pp.Ap) {
          const pp = this.members.get(Zp);
          var gp;
          if (pp) this.members.delete(Zp), op.removed.push({
            playerId: Zp,
            name: null !== (gp = pp.name) && void 0 !== gp ? gp : void 0
          })
        }
        return op
      }
      has(pp) {
        return this.members.has(pp)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(pp) {
        var op, gp;
        return null !== (op = null === (gp = this.members.get(pp)) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : void 0
      }
      getSettings(pp) {
        var op;
        return null === (op = this.members.get(pp)) || void 0 === op ? void 0 : op.settings
      }
      getSetting(pp, op) {
        var gp;
        return null === (gp = this.members.get(pp)) || void 0 === gp ? void 0 : gp.settings[op]
      }
      clear() {
        this.members.clear()
      }
    };
    let Bp = {};

    function Ip(pp) {
      return Bp[pp]
    }
    const lp = new Tp.b;

    function bp(pp) {
      return lp.add(pp)
    }

    function jp(pp) {
      lp.callEach(pp, "a roster listener")
    }(0, Dp.l)(zp.V, (pp => {
      const op = (0, Op.f)(zp.V, pp);
      if (void 0 === op) return;
      const gp = op.Vp.some((pp => {
          let {
            vp: op,
            Sp: gp
          } = pp;
          return null !== gp && ap.has(op) && ap.getName(op) !== gp
        })),
        {
          added: Tp,
          removed: Dp,
          settingChanges: Bp
        } = ap.apply(op),
        Ip = new Set;
      for (const Zp of Bp)
        for (const pp in Zp.settings) Ip.add(pp);
      const lp = gp || Tp.length > 0 || Dp.length > 0;
      (lp || Ip.has("hideNameSeed")) && function() {
        const pp = new Map;
        for (const op of ap.ids()) {
          const gp = ap.getName(op),
            Zp = ap.getSetting(op, "hideNameSeed");
          void 0 !== gp && void 0 !== Zp && null !== Zp && pp.set(gp, Zp)
        }
        Zp.b.replaceAll(pp)
      }(), jp({
        kind: "roster",
        members: lp,
        settings: Ip
      })
    })), (0, Dp.l)(zp.L, (pp => {
      const op = (0, Op.f)(zp.L, pp);
      if (void 0 !== op) {
        for (const {
            lZ: pp,
            bZ: gp,
            jZ: Zp
          }
          of op) Bp[pp] = {
          ...Bp[pp],
          [gp]: Zp
        };
        jp({
          kind: "cosmetics",
          updates: op
        })
      }
    })), (0, Dp.f)((() => {
      ap.clear(), Bp = {}, Zp.b.clear(), jp({
        kind: "reset",
        resume: !1
      })
    })), (0, Dp.h)((() => {
      ap.clear(), jp({
        kind: "reset",
        resume: !0
      })
    }))
  },
  43245: (pp, op, gp) => {
    gp.d(op, {
      d: () => sp,
      e: () => ip,
      g: () => Mp,
      k: () => np
    });
    var Zp = gp(1597),
      Tp = gp(767),
      zp = gp(106),
      Op = gp(7419),
      Dp = gp(42882),
      ap = gp(42906),
      Bp = gp(40925),
      Ip = gp(43236),
      lp = gp(43219),
      bp = gp(42921),
      jp = gp(42936);

    function qp(pp) {
      let {
        deadEId: op,
        killerEId: gp,
        killerLifeformType: Zp,
        withItem: Tp,
        killstreak: zp
      } = pp;
      return {
        killer: Vp({
          eId: gp,
          lifeformType: Zp
        }),
        victim: Vp({
          eId: op
        }),
        withItem: Tp,
        killstreak: zp
      }
    }

    function Cp(pp) {
      let {
        killer: op,
        victim: gp,
        withItem: Zp
      } = pp;
      return {
        killer: Vp(op),
        victim: Vp(gp),
        withItem: Zp,
        killstreak: 0
      }
    }

    function ip(pp) {
      Fp && yp((() => "killed" === pp.kind ? qp(pp.body) : Cp(pp.body)))
    }
    const Up = "#2727f1",
      rp = "#912c2c";

    function dp(pp, op) {
      var gp;
      return lp.h.has(pp) ? null === (gp = lp.h.getSettings(pp)) || void 0 === gp ? void 0 : gp[op] : (0, Ip.b)(pp, op)
    }

    function Vp(pp) {
      var op, gp, Op, Dp, Ip;
      let {
        eId: bp,
        name: jp,
        colour: qp,
        lifeformType: Cp
      } = pp;
      if (void 0 === bp || null === bp || "" === bp) {
        const pp = jp || null;
        return {
          id: null,
          shownName: pp,
          lifeformType: null === pp && null !== Cp && void 0 !== Cp ? Cp : null,
          colour: qp || null,
          local: !1,
          realName: null
        }
      }
      const ip = String(bp),
        Vp = null === (op = (0, Bp.h)()) || void 0 === op ? void 0 : op.api,
        vp = void 0 !== Vp && String(Vp.localId) === ip,
        Sp = null !== (gp = lp.h.getName(ip)) && void 0 !== gp ? gp : null,
        Rp = null !== (Op = dp(ip, "hideNameSeed")) && void 0 !== Op ? Op : null;
      let Fp = null === Sp ? null : (0, Zp.d)(Sp, !zp.featureFlags.canSeeRealPlayerNames, Rp) || null,
        Ap = null;
      if (null === Fp && void 0 !== Vp) {
        const pp = Vp.getEntityType(ip);
        "Player" !== pp && (Fp = (0, ap.f)(Vp, +ip) || null), Ap = Tp.i.includes(pp) ? pp : null
      }
      return {
        id: ip,
        shownName: Fp,
        lifeformType: null === Fp && null !== (Dp = null !== (Ip = Ap) && void 0 !== Ip ? Ip : Cp) && void 0 !== Dp ? Dp : null,
        colour: qp || dp(ip, "killfeedColour") || (vp ? Up : rp),
        local: vp,
        realName: Sp
      }
    }
    const vp = 32;
    let Sp = [],
      Rp = null,
      Fp = !1,
      Ap = !1;

    function yp(pp) {
      null === Rp ? (Sp.length === vp && Sp.shift(), Sp.push(pp)) : Rp(pp())
    }

    function sp() {
      Ap || (Ap = !0, (0, jp.l)(Op.yc.PlayerKilled, (pp => {
        const op = (0, bp.i)(pp);
        (0, bp.e)(op) && yp((() => qp(op)))
      })), (0, jp.l)(Op.yc.CustomKillfeed, (pp => {
        const op = (0, bp.i)(pp);
        (0, bp.e)(op) && (0, bp.e)(op.killer) && (0, bp.e)(op.victim) && yp((() => Cp(op)))
      })), (0, jp.f)((() => {
        Sp = []
      })))
    }
    const Jp = Object.freeze([0, 0, 0]),
      Lp = [0, 0, 0],
      kp = [0, 0, 0],
      Mp = {
        kill: {
          watch(pp) {
            if (Fp = !0, 0 === Sp.length) return Rp = pp, () => {
              Fp = !1, Rp = null
            };
            const op = setTimeout((() => {
              const op = Sp;
              Sp = [], Rp = pp;
              for (const Zp of op) try {
                pp(Zp())
              } catch (gp) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", gp)
              }
            }), 0);
            return () => {
              clearTimeout(op), Fp = !1, Rp = null
            }
          }
        }
      },
      np = {
        localPos() {
          const pp = (0, Bp.h)();
          if (null === pp) return Jp;
          const op = pp.api.apiView;
          for (let gp = 0; gp < 3; gp++) Lp[gp] = Dp.u.localPos(op, 0, gp);
          return Lp
        },
        targetedBlockPos() {
          const pp = (0, Bp.h)();
          if (null === pp || Dp.u.targetBlockId(pp.api.apiView, 0) === Dp.Tc) return null;
          for (let op = 0; op < 3; op++) kp[op] = Dp.u.targetBlock(pp.api.apiView, 0, op);
          return kp
        }
      }
  },
  42906: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      e: () => ap,
      f: () => Dp
    });
    var Zp = gp(1597),
      Tp = gp(42882);
    const zp = new TextDecoder,
      Op = new TextEncoder;

    function Dp(pp, op) {
      const gp = pp.queries.entityName(op);
      if (gp === Tp.Ec) return;
      const Op = pp.memoryData(pp.scratch(), 4 + gp, 4, "entity_name's answer");
      if (!Op) return;
      const Dp = Op.getUint32(0, !0),
        ap = zp.decode(new Uint8Array(Op.buffer, Op.byteOffset + 4, gp));
      return (0, Zp.d)(ap, !1, Dp === Tp.Id ? null : Dp)
    }

    function ap(pp, op, gp) {
      const Zp = Op.encode(gp);
      if (Zp.length > Tp.yb) return !1;
      const zp = pp.memoryView(Uint8Array, pp.scratch(), Zp.length, "has_effect's name");
      return !!zp && (zp.set(Zp), 1 === pp.queries.hasEffect(op, Zp.length))
    }

    function Bp(pp, op, gp, Zp) {
      const Op = pp.queries.blockData(op, gp, Zp);
      if (Op === Tp.Ec) return;
      const Dp = pp.memoryView(Uint8Array, pp.scratch(), Op, "block_data's answer");
      return Dp ? JSON.parse(zp.decode(Dp)) : void 0
    }
  },
  42892: (pp, op, gp) => {
    gp.d(op, {
      $: () => rp,
      B: () => Rp,
      E: () => Lp,
      G: () => Vp,
      K: () => vp,
      M: () => ip,
      O: () => yp,
      R: () => Mp,
      U: () => qp,
      X: () => Wp,
      ab: () => Up,
      c: () => Tp,
      db: () => dp,
      e: () => Xp,
      f: () => np,
      hb: () => Sp,
      i: () => kp,
      l: () => jp,
      n: () => Cp,
      p: () => Jp,
      r: () => Fp,
      s: () => mp,
      w: () => sp,
      y: () => Ap
    });
    var Zp = gp(3905);
    const Tp = {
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

    function zp(pp, op) {
      return !ArrayBuffer.isView(pp) || pp instanceof DataView ? Array.isArray(pp) ? pp.map((pp => op(pp))) : pp : Array.from(pp, (pp => op(pp)))
    }

    function Op(pp) {
      if ("string" !== typeof pp) return pp;
      for (let op = 0; op < pp.length; op++) {
        const gp = pp.charCodeAt(op);
        if (gp >= 55296 && gp <= 57343) return ap.decode(Dp.encode(pp))
      }
      return pp
    }
    const Dp = new TextEncoder,
      ap = new TextDecoder;

    function Bp(pp) {
      return pp
    }
    let Ip;

    function lp(pp) {
      return null === pp || "object" !== typeof pp ? pp : [Op(pp.policy), Op(pp.fD)]
    }

    function bp(pp) {
      return null === pp || "object" !== typeof pp ? pp : [zp(pp.Fg, Bp), zp(pp.Ga, Bp)]
    }

    function jp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.dD), Op(op.VD)];
      var op
    }

    function qp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [op.id, op.ta];
      var op
    }

    function Cp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [op.dz, Op(op.Vz), op.vz, Op(op.Fz), op.Jz, op.Lz, op.IO, Op(op.lO), Op(op.bO)];
      var op
    }

    function ip(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [zp(op.vO, Bp), op.SO];
      var op
    }

    function Up(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [zp(op.oB, (pp => Op(pp))), Op(op.gB), op.ZB];
      var op
    }

    function rp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [zp(op.kD, Bp), Op(op.MD), Op(op.nD), op.XD];
      var op
    }

    function dp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.bZ), Op(op.jZ)];
      var op
    }

    function Vp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.vD)];
      var op
    }

    function vp(pp) {
      return Op(pp)
    }

    function Sp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.tD), Op(op.eD), Op(op.policy), Op(op.fD), zp(op.KD, (pp => Op(pp)))];
      var op
    }

    function Rp(pp) {
      return lp(pp)
    }

    function Fp(pp) {
      return lp(pp)
    }

    function Ap(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.zD)];
      var op
    }

    function yp(pp) {
      return pp
    }

    function sp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.RO), Op(op.FO)];
      var op
    }

    function Jp(pp) {
      return Op(pp)
    }

    function Lp(pp) {
      return bp(pp)
    }

    function kp(pp) {
      return bp(pp)
    }

    function Mp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.OD)];
      var op
    }

    function np(pp) {
      return (Ip ??= (0, Zp.d)().map((pp => pp.name)), Ip).map((op => {
        return "string" === typeof(gp = pp[op]) ? Op(gp) : zp(gp, Bp);
        var gp
      }))
    }

    function Xp(pp) {
      return Op(pp)
    }

    function mp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.Ea), Op(op.ha)];
      var op
    }

    function Wp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [op.oa, op.ga, op.Ta];
      var op
    }
  },
  42964: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      e: () => Dp
    });
    var Zp = gp(441),
      Tp = gp(12454);
    const zp = new Set(Tp.o),
      Op = new Map;

    function Dp(pp, op) {
      let gp = Op.get(op);
      void 0 === gp && (gp = new Map, Op.set(op, gp));
      let Tp = gp.get(pp);
      return void 0 === Tp && (Tp = `${pp}${(0,Zp.z)(op)}`, gp.set(pp, Tp)), Tp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);