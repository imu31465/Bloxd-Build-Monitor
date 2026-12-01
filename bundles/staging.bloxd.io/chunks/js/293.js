export const id = 293;
export const ids = [293];
export const modules = {
  43643: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      i: () => Cr
    });
    var pr = tr(2252);
    let sr = !1;

    function Kr() {
      sr = !0
    }

    function Cr() {
      sr && (sr = !1, (0, pr.e)())
    }
  },
  43493: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => Tr,
      D: () => Dr,
      F: () => Qr,
      G: () => Wr,
      J: () => Fr,
      M: () => Jr,
      P: () => Yr,
      T: () => Xr,
      W: () => Ir,
      Y: () => nr,
      d: () => Mr,
      f: () => or,
      j: () => Hr,
      l: () => hr,
      m: () => Er,
      q: () => ur,
      u: () => Pr,
      x: () => ir
    });
    var pr = tr(1622),
      sr = tr(33),
      Kr = tr(1429),
      Cr = tr(3609),
      br = tr(6096),
      kr = tr(6067),
      Sr = tr(5012);
    let Rr, Nr = !1,
      yr = !1,
      qr = !1,
      Br = !1;
    const ar = 1300,
      er = 3e3;
    let Zr = 0,
      vr = !1,
      wr = !1,
      xr = 0;
    const jr = 2;
    let gr = !1,
      cr = !1;
    const lr = new Set,
      fr = new Set;

    function ur() {
      return Nr
    }

    function Hr() {
      return wr
    }

    function Er() {
      return cr
    }

    function Yr() {
      return (0, Kr.y)() && !cr
    }

    function Fr(rr) {
      let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (rr !== cr) {
        cr = rr;
        for (const rr of [...fr]) rr(cr);
        Lr && Ir()
      }
    }

    function ir(rr) {
      return fr.add(rr), () => {
        fr.delete(rr)
      }
    }

    function nr() {
      (0, br.i)(Cr.v.Menu, (0, Kr.y)() ? 0 : Cr.v.Menu)
    }

    function Dr() {
      wr = !1, xr = 0, nr(), Ir()
    }

    function Tr(rr) {
      return lr.add(rr), () => {
        lr.delete(rr)
      }
    }

    function Jr(rr) {
      yr = !1, rr !== Nr && (Nr = rr, Br = !1, clearTimeout(Rr), qr = !Nr && gr, Nr ? (vr = !1, wr = !1, xr = 0) : Yr() && !gr && (wr = !0), gr = !1, Nr && !Yr() && Gr(), Vr(), qr && Ir())
    }

    function Wr(rr) {
      rr !== vr && (vr = rr, rr || Ir())
    }

    function Pr() {
      yr = !1, Br || !0 !== (0, Sr.h)() || (Br = !0, clearTimeout(Rr), Rr = setTimeout(Or, ar))
    }

    function or() {
      return (!yr || performance.now() - Zr > er) && (yr = (0, kr.H)().lockPointer(), Zr = performance.now()), yr
    }

    function Or() {
      Ar() && dr() && or()
    }

    function Ar() {
      return Yr() && !Nr && !vr && !(0, pr.j)()
    }

    function dr() {
      return qr && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Sr.b)()
    }

    function Ir() {
      Yr() ? Ar() && !wr && dr() && or() : Nr && !gr && Gr()
    }

    function Xr() {
      wr ? (0, Sr.d)() ? mr() : xr = jr : Ir()
    }

    function Mr() {
      xr > 0 && 0 === --xr && mr()
    }

    function hr() {
      xr = 0
    }

    function mr() {
      Ar() && !0 === (0, Sr.h)() && or()
    }

    function Gr() {
      gr = !0, (0, kr.H)().unlockPointer()
    }

    function Qr() {
      yr = !1, qr = !1, Br = !1, clearTimeout(Rr), vr = !1, wr = !1, xr = 0, gr = !1;
      const rr = Nr;
      Nr = !1, rr && Vr()
    }

    function Vr() {
      for (const rr of [...lr]) rr(Nr);
      sr.l.qN("pointerLockUpdate", Nr)
    }
  },
  43476: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      c: () => br,
      f: () => Nr,
      h: () => Sr,
      i: () => Cr,
      j: () => Rr,
      k: () => kr
    });
    let pr = null,
      sr = null,
      Kr = null;

    function Cr(rr) {
      pr = rr
    }

    function br() {
      return pr
    }

    function kr(rr) {
      sr = rr
    }

    function Sr() {
      return sr
    }

    function Rr(rr) {
      Kr = rr
    }

    function Nr() {
      return Kr
    }

    function yr() {
      var rr, Lr;
      return !0 === (null === (rr = sr) || void 0 === rr || null === (Lr = rr.currentViewer) || void 0 === Lr ? void 0 : Lr.inPlayback)
    }
  },
  43640: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      e: () => Kr,
      i: () => br
    });
    var pr = tr(43357),
      sr = tr(38416);

    function Kr(rr) {
      if (rr.queries.drawCensus() < pr.Bb.BYTES) return null;
      const Lr = rr.memoryData(rr.scratch(), pr.Bb.BYTES, 4, "the draw census");
      return null === Lr ? null : {
        terrainOpaque: pr.Bb.terrainOpaque(Lr, 0),
        terrainTransparent: pr.Bb.terrainTransparent(Lr, 0),
        terrainPack: pr.Bb.terrainPack(Lr, 0),
        earthSky: pr.Bb.earthSky(Lr, 0),
        skyMeshes: pr.Bb.skyMeshes(Lr, 0),
        regular: pr.Bb.regular(Lr, 0),
        thin: pr.Bb.thin(Lr, 0),
        line: pr.Bb.line(Lr, 0),
        text: pr.Bb.text(Lr, 0),
        particles: pr.Bb.particles(Lr, 0),
        terrainParts: pr.Bb.terrainParts(Lr, 0),
        terrainCompiling: pr.Bb.terrainCompiling(Lr, 0),
        ringCopiesMax: pr.Bb.ringCopiesMax(Lr, 0),
        ringBusyWrites: pr.Bb.ringBusyWrites(Lr, 0),
        glCalls: pr.Bb.glCalls(Lr, 0),
        glDraws: pr.Bb.glDraws(Lr, 0),
        glBufferBinds: pr.Bb.glBufferBinds(Lr, 0),
        glRangeBinds: pr.Bb.glRangeBinds(Lr, 0),
        glAttributes: pr.Bb.glAttributes(Lr, 0),
        glUniforms: pr.Bb.glUniforms(Lr, 0),
        glBufferWrites: pr.Bb.glBufferWrites(Lr, 0),
        glBufferBytes: pr.Bb.glBufferBytes(Lr, 0),
        glTextureUploads: pr.Bb.glTextureUploads(Lr, 0),
        glTextureBytes: pr.Bb.glTextureBytes(Lr, 0),
        glPrograms: pr.Bb.glPrograms(Lr, 0),
        glTextureBinds: pr.Bb.glTextureBinds(Lr, 0)
      }
    }

    function Cr(rr) {
      const {
        terrainOpaque: Lr,
        terrainTransparent: tr,
        earthSky: pr,
        skyMeshes: sr,
        regular: Kr,
        thin: Cr,
        line: br,
        text: kr,
        particles: Sr
      } = rr;
      return Lr + tr + pr + sr + Kr + Cr + br + kr + Sr
    }

    function br() {
      const rr = (0, sr.g)();
      return !0 === (null === rr || void 0 === rr ? void 0 : rr.isCoreRunning) ? function(rr) {
        const Lr = Kr(rr);
        if (null === Lr) return [];
        const {
          terrainOpaque: tr,
          terrainTransparent: pr,
          terrainPack: sr,
          earthSky: br,
          skyMeshes: kr,
          regular: Sr,
          thin: Rr,
          line: Nr,
          text: yr,
          particles: qr
        } = Lr;
        return [{
          label: "Drawn",
          value: `${Cr(Lr)}`
        }, {
          label: "Terrain",
          value: `${tr} opaque / ${pr} transparent (${sr} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Sr} / ${Rr}`
        }, {
          label: "Text / Lines",
          value: `${yr} / ${Nr}`
        }, {
          label: "Sky / Particles",
          value: `${br+kr} / ${qr}`
        }]
      }(rr.api) : []
    }
  },
  43627: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Br,
      f: () => yr,
      j: () => qr
    });
    var pr = tr(2255),
      sr = tr(1434),
      Kr = tr(38416),
      Cr = tr(43378),
      br = tr(43381),
      kr = tr(43399);
    const Sr = new sr.d;
    let Rr = !1;

    function Nr(rr) {
      const Lr = (0, Kr.g)();
      return null !== Lr && +rr === Lr.api.localId
    }

    function yr() {
      Rr || (Rr = !0, (0, kr.m)(Cr.p, (rr => {
        var Lr, tr;
        const pr = (0, br.f)(Cr.p, rr);
        if (!(0, br.d)(pr)) return;
        const sr = pr;
        Nr(sr.Rr) && qr(sr.Nr, {
          icon: sr.qr,
          level: sr.ar,
          displayName: null !== (Lr = sr.yr) && void 0 !== Lr ? Lr : null,
          durationMs: null !== (tr = sr.Br) && void 0 !== tr ? tr : null
        })
      })), (0, kr.m)(Cr.M, (rr => {
        const Lr = (0, br.f)(Cr.M, rr);
        if (!(0, br.d)(Lr)) return;
        const tr = Lr;
        Nr(tr.Rr) && pr.e.remove(tr.Nr)
      })), (0, kr.h)((() => {
        pr.e.clear()
      })))
    }

    function qr(rr, Lr) {
      pr.e.update(rr, Lr), Sr.forEach((Lr => {
        Lr(rr)
      }))
    }
    const Br = {
      localEffectUpdated: {
        watch: rr => Sr.add(rr)
      }
    }
  },
  43629: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr
    });
    var pr = tr(6082),
      sr = tr(6077),
      Kr = tr(43388),
      Cr = tr(43399);
    const br = new Set(pr.P),
      kr = pr.P.map((rr => (new TextEncoder).encode(rr))),
      Sr = new Map;

    function Rr(rr, Lr) {
      var tr;
      return null === (tr = Sr.get(rr)) || void 0 === tr ? void 0 : tr[Lr]
    }(0, Cr.m)(pr.ic.NewOtherEntitySettings, (rr => {
      rr.payloadKind === sr.zc.Msgpack && kr.some((Lr => function(rr, Lr) {
        const tr = Lr[0];
        for (let pr = rr.indexOf(tr); - 1 !== pr && pr + Lr.length <= rr.length; pr = rr.indexOf(tr, pr + 1)) {
          let tr = 1;
          for (; tr < Lr.length && rr[pr + tr] === Lr[tr];) tr++;
          if (tr === Lr.length) return !0
        }
        return !1
      }(rr.payload, Lr))) && function(rr) {
        if (null === rr || "object" !== typeof rr || null === rr.settings || "object" !== typeof rr.settings) return;
        const Lr = String(rr.eId),
          tr = rr.settings;
        let pr = Sr.get(Lr);
        for (const sr in tr) {
          if (!br.has(sr)) continue;
          const rr = tr[sr];
          null === rr || void 0 === rr ? pr && delete pr[sr] : (pr ??= {}, pr[sr] = rr)
        }
        pr && Sr.set(Lr, pr)
      }((0, Kr.b)(rr.payload))
    })), (0, Cr.h)((() => {
      Sr.clear()
    }))
  },
  43620: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => qr,
      g: () => Sr,
      k: () => Nr
    });
    var pr = tr(41356),
      sr = tr(2246),
      Kr = tr(1434),
      Cr = tr(43378),
      br = tr(43381),
      kr = tr(43399);
    const Sr = new pr.b;
    let Rr = {};

    function Nr(rr) {
      return Rr[rr]
    }
    const yr = new Kr.d;

    function qr(rr) {
      return yr.add(rr)
    }

    function Br(rr) {
      yr.callEach(rr, "a roster listener")
    }(0, kr.m)(Cr.W, (rr => {
      const Lr = (0, br.f)(Cr.W, rr);
      if (void 0 === Lr) return;
      const tr = Lr.vr.some((rr => {
          let {
            wr: Lr,
            jr: tr
          } = rr;
          return null !== tr && Sr.has(Lr) && Sr.getName(Lr) !== tr
        })),
        {
          added: pr,
          removed: Kr,
          settingChanges: kr
        } = Sr.apply(Lr),
        Rr = new Set;
      for (const sr of kr)
        for (const rr in sr.settings) Rr.add(rr);
      const Nr = tr || pr.length > 0 || Kr.length > 0;
      (Nr || Rr.has("hideNameSeed")) && function() {
        const rr = new Map;
        for (const Lr of Sr.ids()) {
          const tr = Sr.getName(Lr),
            pr = Sr.getSetting(Lr, "hideNameSeed");
          void 0 !== tr && void 0 !== pr && null !== pr && rr.set(tr, pr)
        }
        sr.e.replaceAll(rr)
      }(), Br({
        kind: "roster",
        members: Nr,
        settings: Rr
      })
    })), (0, kr.m)(Cr.K, (rr => {
      const Lr = (0, br.f)(Cr.K, rr);
      if (void 0 !== Lr) {
        for (const {
            IK: rr,
            XK: tr,
            MK: pr
          }
          of Lr) Rr[rr] = {
          ...Rr[rr],
          [tr]: pr
        };
        Br({
          kind: "cosmetics",
          updates: Lr
        })
      }
    })), (0, kr.h)((() => {
      Sr.clear(), Rr = {}, sr.e.clear(), Br({
        kind: "reset"
      })
    })), (0, kr.l)((() => {
      Sr.clear(), Br({
        kind: "reset"
      })
    }))
  },
  43635: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Hr,
      f: () => er,
      g: () => ir,
      j: () => nr
    });
    var pr = tr(1407),
      sr = tr(663),
      Kr = tr(107),
      Cr = tr(6082),
      br = tr(43357),
      kr = tr(43374),
      Sr = tr(38416),
      Rr = tr(43629),
      Nr = tr(43620),
      yr = tr(43381),
      qr = tr(43399);

    function Br(rr) {
      let {
        deadEId: Lr,
        killerEId: tr,
        killerLifeformType: pr,
        withItem: sr,
        killstreak: Kr
      } = rr;
      return {
        killer: xr({
          eId: tr,
          lifeformType: pr
        }),
        victim: xr({
          eId: Lr
        }),
        withItem: sr,
        killstreak: Kr
      }
    }

    function ar(rr) {
      let {
        killer: Lr,
        victim: tr,
        withItem: pr
      } = rr;
      return {
        killer: xr(Lr),
        victim: xr(tr),
        withItem: pr,
        killstreak: 0
      }
    }

    function er(rr) {
      lr && ur((() => "killed" === rr.kind ? Br(rr.body) : ar(rr.body)))
    }
    const Zr = "#2727f1",
      vr = "#912c2c";

    function wr(rr, Lr) {
      var tr;
      return Nr.g.has(rr) ? null === (tr = Nr.g.getSettings(rr)) || void 0 === tr ? void 0 : tr[Lr] : (0, Rr.c)(rr, Lr)
    }

    function xr(rr) {
      var Lr, tr, Cr, br, Rr;
      let {
        eId: yr,
        name: qr,
        colour: Br,
        lifeformType: ar
      } = rr;
      if (void 0 === yr || null === yr || "" === yr) {
        const rr = qr || null;
        return {
          id: null,
          shownName: rr,
          lifeformType: null === rr && null !== ar && void 0 !== ar ? ar : null,
          colour: Br || null,
          local: !1,
          realName: null
        }
      }
      const er = String(yr),
        xr = null === (Lr = (0, Sr.g)()) || void 0 === Lr ? void 0 : Lr.api,
        jr = void 0 !== xr && String(xr.localId) === er,
        gr = null !== (tr = Nr.g.getName(er)) && void 0 !== tr ? tr : null,
        cr = null !== (Cr = wr(er, "hideNameSeed")) && void 0 !== Cr ? Cr : null;
      let lr = null === gr ? null : (0, pr.c)(gr, !Kr.featureFlags.canSeeRealPlayerNames, cr) || null,
        fr = null;
      if (null === lr && void 0 !== xr) {
        const rr = xr.getEntityType(er);
        "Player" !== rr && (lr = (0, kr.g)(xr, +er) || null), fr = sr.n.includes(rr) ? rr : null
      }
      return {
        id: er,
        shownName: lr,
        lifeformType: null === lr && null !== (br = null !== (Rr = fr) && void 0 !== Rr ? Rr : ar) && void 0 !== br ? br : null,
        colour: Br || wr(er, "killfeedColour") || (jr ? Zr : vr),
        local: jr,
        realName: gr
      }
    }
    const jr = 32;
    let gr = [],
      cr = null,
      lr = !1,
      fr = !1;

    function ur(rr) {
      null === cr ? (gr.length === jr && gr.shift(), gr.push(rr)) : cr(rr())
    }

    function Hr() {
      fr || (fr = !0, (0, qr.m)(Cr.ic.PlayerKilled, (rr => {
        const Lr = (0, yr.i)(rr);
        (0, yr.d)(Lr) && ur((() => Br(Lr)))
      })), (0, qr.m)(Cr.ic.CustomKillfeed, (rr => {
        const Lr = (0, yr.i)(rr);
        (0, yr.d)(Lr) && (0, yr.d)(Lr.killer) && (0, yr.d)(Lr.victim) && ur((() => ar(Lr)))
      })), (0, qr.h)((() => {
        gr = []
      })))
    }
    const Er = Object.freeze([0, 0, 0]),
      Yr = [0, 0, 0],
      Fr = [0, 0, 0],
      ir = {
        kill: {
          watch(rr) {
            if (lr = !0, 0 === gr.length) return cr = rr, () => {
              lr = !1, cr = null
            };
            const Lr = setTimeout((() => {
              const Lr = gr;
              gr = [], cr = rr;
              for (const pr of Lr) try {
                rr(pr())
              } catch (tr) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", tr)
              }
            }), 0);
            return () => {
              clearTimeout(Lr), lr = !1, cr = null
            }
          }
        }
      },
      nr = {
        localPos() {
          const rr = (0, Sr.g)();
          if (null === rr) return Er;
          const Lr = rr.api.apiView;
          for (let tr = 0; tr < 3; tr++) Yr[tr] = br.r.localPos(Lr, 0, tr);
          return Yr
        },
        targetedBlockPos() {
          const rr = (0, Sr.g)();
          if (null === rr || br.r.targetBlockId(rr.api.apiView, 0) === br.cd) return null;
          for (let Lr = 0; Lr < 3; Lr++) Fr[Lr] = br.r.targetBlock(rr.api.apiView, 0, Lr);
          return Fr
        }
      }
  },
  41356: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor() {
        this.members = new Map
      }
      apply(rr) {
        const Lr = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const pr of rr.vr) {
          let rr = this.members.get(pr.wr);
          if (rr || (rr = {
              name: null,
              settings: {}
            }, this.members.set(pr.wr, rr), Lr.added.push(pr.wr)), null !== pr.jr && (rr.name = pr.jr), null !== pr.gr || pr.cr.length > 0) {
            const tr = null === pr.gr ? {} : JSON.parse(pr.gr);
            Object.assign(rr.settings, tr);
            for (const Lr of pr.cr) delete rr.settings[Lr], tr[Lr] = void 0;
            Lr.settingChanges.push({
              playerId: pr.wr,
              settings: tr
            })
          }
        }
        for (const pr of rr.lr) {
          const rr = this.members.get(pr);
          var tr;
          if (rr) this.members.delete(pr), Lr.removed.push({
            playerId: pr,
            name: null !== (tr = rr.name) && void 0 !== tr ? tr : void 0
          })
        }
        return Lr
      }
      has(rr) {
        return this.members.has(rr)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(rr) {
        var Lr, tr;
        return null !== (Lr = null === (tr = this.members.get(rr)) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : void 0
      }
      getSettings(rr) {
        var Lr;
        return null === (Lr = this.members.get(rr)) || void 0 === Lr ? void 0 : Lr.settings
      }
      getSetting(rr, Lr) {
        var tr;
        return null === (tr = this.members.get(rr)) || void 0 === tr ? void 0 : tr.settings[Lr]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);