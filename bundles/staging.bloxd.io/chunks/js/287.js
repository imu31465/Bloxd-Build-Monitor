export const id = 287;
export const ids = [287];
export const modules = {
  43267: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      g: () => Ks
    });
    var Ts = fs(2156);
    let ws = !1;

    function Ds() {
      ws = !0
    }

    function Ks() {
      ws && (ws = !1, (0, Ts.c)())
    }
  },
  43123: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => ms,
      F: () => rs,
      G: () => qs,
      J: () => ts,
      K: () => bs,
      M: () => gs,
      P: () => Is,
      b: () => Ws,
      e: () => Vs,
      f: () => Ls,
      g: () => Xs,
      k: () => ds,
      m: () => Zs,
      o: () => is,
      r: () => us,
      u: () => xs,
      v: () => ps,
      z: () => os
    });
    var Ts = fs(1544),
      ws = fs(28),
      Ds = fs(1369),
      Ks = fs(3480),
      ls = fs(5950),
      Fs = fs(5913),
      vs = fs(4935);
    let Us, Hs = !1,
      as = !1,
      Bs = !1,
      Os = !1;
    const As = 1300,
      Ms = 3e3;
    let ys = 0,
      es = !1,
      ns = !1,
      Ns = 0;
    const cs = 2;
    let Gs = !1,
      Cs = !1;
    const ks = new Set,
      hs = new Set;

    function Zs() {
      return Hs
    }

    function Ls() {
      return ns
    }

    function ds() {
      return Cs
    }

    function ts() {
      return (0, Ds.q)() && !Cs
    }

    function rs(ss) {
      let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss !== Cs) {
        Cs = ss;
        for (const ss of [...hs]) ss(Cs);
        Qs && gs()
      }
    }

    function us(ss) {
      return hs.add(ss), () => {
        hs.delete(ss)
      }
    }

    function Is() {
      (0, ls.h)(Ks.A.Menu, (0, Ds.q)() ? 0 : Ks.A.Menu)
    }

    function ps() {
      ns = !1, Ns = 0, Is(), gs()
    }

    function xs(ss) {
      return ks.add(ss), () => {
        ks.delete(ss)
      }
    }

    function qs(ss) {
      as = !1, ss !== Hs && (Hs = ss, Os = !1, clearTimeout(Us), Bs = !Hs && Gs, Hs ? (es = !1, ns = !1, Ns = 0) : ts() && !Gs && (ns = !0), Gs = !1, Hs && !ts() && Ps(), Ss(), Bs && gs())
    }

    function ms(ss) {
      ss !== es && (es = ss, ss || gs())
    }

    function is() {
      as = !1, Os || !0 !== (0, vs.i)() || (Os = !0, clearTimeout(Us), Us = setTimeout(Es, As))
    }

    function Vs() {
      return (!as || performance.now() - ys > Ms) && (as = (0, Fs.G)().lockPointer(), ys = performance.now()), as
    }

    function Es() {
      zs() && Ys() && Vs()
    }

    function zs() {
      return ts() && !Hs && !es && !(0, Ts.i)()
    }

    function Ys() {
      return Bs && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, vs.b)()
    }

    function gs() {
      ts() ? zs() && !ns && Ys() && Vs() : Hs && !Gs && Ps()
    }

    function bs() {
      ns ? (0, vs.e)() ? Rs() : Ns = cs : gs()
    }

    function Ws() {
      Ns > 0 && 0 === --Ns && Rs()
    }

    function Xs() {
      Ns = 0
    }

    function Rs() {
      zs() && !0 === (0, vs.i)() && Vs()
    }

    function Ps() {
      Gs = !0, (0, Fs.G)().unlockPointer()
    }

    function os() {
      as = !1, Bs = !1, Os = !1, clearTimeout(Us), es = !1, ns = !1, Ns = 0, Gs = !1;
      const ss = Hs;
      Hs = !1, ss && Ss()
    }

    function Ss() {
      for (const ss of [...ks]) ss(Hs);
      ws.k.oU("pointerLockUpdate", Hs)
    }
  },
  43104: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => as,
      f: () => ls,
      j: () => Hs,
      k: () => vs,
      o: () => Ks,
      q: () => Us,
      s: () => Fs
    });
    let Ts = null,
      ws = null,
      Ds = null;

    function Ks(ss) {
      Ts = ss
    }

    function ls() {
      return Ts
    }

    function Fs(ss) {
      ws = ss
    }

    function vs() {
      return ws
    }

    function Us(ss) {
      Ds = ss
    }

    function Hs() {
      return Ds
    }

    function as() {
      var ss, Qs;
      return !0 === (null === (ss = ws) || void 0 === ss || null === (Qs = ss.currentViewer) || void 0 === Qs ? void 0 : Qs.inPlayback)
    }
  },
  43265: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      g: () => Ds,
      k: () => ls
    });
    var Ts = fs(42973),
      ws = fs(38266);

    function Ds(ss) {
      if (ss.queries.drawCensus() < Ts.Cb.BYTES) return null;
      const Qs = ss.memoryData(ss.scratch(), Ts.Cb.BYTES, 4, "the draw census");
      return null === Qs ? null : {
        terrainOpaque: Ts.Cb.terrainOpaque(Qs, 0),
        terrainTransparent: Ts.Cb.terrainTransparent(Qs, 0),
        terrainPack: Ts.Cb.terrainPack(Qs, 0),
        earthSky: Ts.Cb.earthSky(Qs, 0),
        skyMeshes: Ts.Cb.skyMeshes(Qs, 0),
        regular: Ts.Cb.regular(Qs, 0),
        thin: Ts.Cb.thin(Qs, 0),
        line: Ts.Cb.line(Qs, 0),
        text: Ts.Cb.text(Qs, 0),
        particles: Ts.Cb.particles(Qs, 0),
        terrainParts: Ts.Cb.terrainParts(Qs, 0),
        terrainCompiling: Ts.Cb.terrainCompiling(Qs, 0),
        ringCopiesMax: Ts.Cb.ringCopiesMax(Qs, 0),
        ringBusyWrites: Ts.Cb.ringBusyWrites(Qs, 0),
        glCalls: Ts.Cb.glCalls(Qs, 0),
        glDraws: Ts.Cb.glDraws(Qs, 0),
        glBufferBinds: Ts.Cb.glBufferBinds(Qs, 0),
        glRangeBinds: Ts.Cb.glRangeBinds(Qs, 0),
        glAttributes: Ts.Cb.glAttributes(Qs, 0),
        glUniforms: Ts.Cb.glUniforms(Qs, 0),
        glBufferWrites: Ts.Cb.glBufferWrites(Qs, 0),
        glBufferBytes: Ts.Cb.glBufferBytes(Qs, 0),
        glTextureUploads: Ts.Cb.glTextureUploads(Qs, 0),
        glTextureBytes: Ts.Cb.glTextureBytes(Qs, 0),
        glPrograms: Ts.Cb.glPrograms(Qs, 0),
        glTextureBinds: Ts.Cb.glTextureBinds(Qs, 0)
      }
    }

    function Ks(ss) {
      const {
        terrainOpaque: Qs,
        terrainTransparent: fs,
        earthSky: Ts,
        skyMeshes: ws,
        regular: Ds,
        thin: Ks,
        line: ls,
        text: Fs,
        particles: vs
      } = ss;
      return Qs + fs + Ts + ws + Ds + Ks + ls + Fs + vs
    }

    function ls() {
      const ss = (0, ws.i)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const Qs = Ds(ss);
        if (null === Qs) return [];
        const {
          terrainOpaque: fs,
          terrainTransparent: Ts,
          terrainPack: ws,
          earthSky: ls,
          skyMeshes: Fs,
          regular: vs,
          thin: Us,
          line: Hs,
          text: as,
          particles: Bs
        } = Qs;
        return [{
          label: "Drawn",
          value: `${Ks(Qs)}`
        }, {
          label: "Terrain",
          value: `${fs} opaque / ${Ts} transparent (${ws} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${vs} / ${Us}`
        }, {
          label: "Text / Lines",
          value: `${as} / ${Hs}`
        }, {
          label: "Sky / Particles",
          value: `${ls+Fs} / ${Bs}`
        }]
      }(ss.api) : []
    }
  },
  43249: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Os,
      i: () => as,
      k: () => Bs
    });
    var Ts = fs(2160),
      ws = fs(1377),
      Ds = fs(38266),
      Ks = fs(42997),
      ls = fs(43e3),
      Fs = fs(43023);
    const vs = new ws.d;
    let Us = !1;

    function Hs(ss) {
      const Qs = (0, Ds.i)();
      return null !== Qs && +ss === Qs.api.localId
    }

    function as() {
      Us || (Us = !0, (0, Fs.k)(Ks.l, (ss => {
        var Qs, fs;
        const Ts = (0, ls.e)(Ks.l, ss);
        if (!(0, ls.d)(Ts)) return;
        const ws = Ts;
        Hs(ws.ss) && Bs(ws.Qs, {
          icon: ws.ws,
          level: ws.Ks,
          displayName: null !== (Qs = ws.Ts) && void 0 !== Qs ? Qs : null,
          durationMs: null !== (fs = ws.Ds) && void 0 !== fs ? fs : null
        })
      })), (0, Fs.k)(Ks.R, (ss => {
        const Qs = (0, ls.e)(Ks.R, ss);
        if (!(0, ls.d)(Qs)) return;
        const fs = Qs;
        Hs(fs.ss) && Ts.b.remove(fs.Qs)
      })), (0, Fs.g)((() => {
        Ts.b.clear()
      })))
    }

    function Bs(ss, Qs) {
      Ts.b.update(ss, Qs), vs.forEach((Qs => {
        Qs(ss)
      }))
    }
    const Os = {
      localEffectUpdated: {
        watch: ss => vs.add(ss)
      }
    }
  },
  43252: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us
    });
    var Ts = fs(5932),
      ws = fs(5926),
      Ds = fs(43005),
      Ks = fs(43023);
    const ls = new Set(Ts.T),
      Fs = Ts.T.map((ss => (new TextEncoder).encode(ss))),
      vs = new Map;

    function Us(ss, Qs) {
      var fs;
      return null === (fs = vs.get(ss)) || void 0 === fs ? void 0 : fs[Qs]
    }(0, Ks.k)(Ts.oc.NewOtherEntitySettings, (ss => {
      ss.payloadKind === ws.pc.Msgpack && Fs.some((Qs => function(ss, Qs) {
        const fs = Qs[0];
        for (let Ts = ss.indexOf(fs); - 1 !== Ts && Ts + Qs.length <= ss.length; Ts = ss.indexOf(fs, Ts + 1)) {
          let fs = 1;
          for (; fs < Qs.length && ss[Ts + fs] === Qs[fs];) fs++;
          if (fs === Qs.length) return !0
        }
        return !1
      }(ss.payload, Qs))) && function(ss) {
        if (null === ss || "object" !== typeof ss || null === ss.settings || "object" !== typeof ss.settings) return;
        const Qs = String(ss.eId),
          fs = ss.settings;
        let Ts = vs.get(Qs);
        for (const ws in fs) {
          if (!ls.has(ws)) continue;
          const ss = fs[ws];
          null === ss || void 0 === ss ? Ts && delete Ts[ws] : (Ts ??= {}, Ts[ws] = ss)
        }
        Ts && vs.set(Qs, Ts)
      }((0, Ds.b)(ss.payload))
    })), (0, Ks.g)((() => {
      vs.clear()
    }))
  },
  43242: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Bs,
      f: () => vs,
      i: () => Hs
    });
    var Ts = fs(41081),
      ws = fs(2153),
      Ds = fs(1377),
      Ks = fs(42997),
      ls = fs(43e3),
      Fs = fs(43023);
    const vs = new Ts.e;
    let Us = {};

    function Hs(ss) {
      return Us[ss]
    }
    const as = new Ds.d;

    function Bs(ss) {
      return as.add(ss)
    }

    function Os(ss) {
      as.callEach(ss, "a roster listener")
    }(0, Fs.k)(Ks.Z, (ss => {
      const Qs = (0, ls.e)(Ks.Z, ss);
      if (void 0 === Qs) return;
      const fs = Qs.RT.some((ss => {
          let {
            PT: Qs,
            oT: fs
          } = ss;
          return null !== fs && vs.has(Qs) && vs.getName(Qs) !== fs
        })),
        {
          added: Ts,
          removed: Ds,
          settingChanges: Fs
        } = vs.apply(Qs),
        Us = new Set;
      for (const ws of Fs)
        for (const ss in ws.settings) Us.add(ss);
      const Hs = fs || Ts.length > 0 || Ds.length > 0;
      (Hs || Us.has("hideNameSeed")) && function() {
        const ss = new Map;
        for (const Qs of vs.ids()) {
          const fs = vs.getName(Qs),
            Ts = vs.getSetting(Qs, "hideNameSeed");
          void 0 !== fs && void 0 !== Ts && null !== Ts && ss.set(fs, Ts)
        }
        ws.d.replaceAll(ss)
      }(), Os({
        kind: "roster",
        members: Hs,
        settings: Us
      })
    })), (0, Fs.k)(Ks.O, (ss => {
      const Qs = (0, ls.e)(Ks.O, ss);
      if (void 0 !== Qs) {
        for (const {
            uQ: ss,
            IQ: fs,
            pQ: Ts
          }
          of Qs) Us[ss] = {
          ...Us[ss],
          [fs]: Ts
        };
        Os({
          kind: "cosmetics",
          updates: Qs
        })
      }
    })), (0, Fs.g)((() => {
      vs.clear(), Us = {}, ws.d.clear(), Os({
        kind: "reset"
      })
    })), (0, Fs.h)((() => {
      vs.clear(), Os({
        kind: "reset"
      })
    }))
  },
  43261: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ls,
      c: () => Ms,
      g: () => us,
      h: () => Is
    });
    var Ts = fs(1338),
      ws = fs(632),
      Ds = fs(101),
      Ks = fs(5932),
      ls = fs(42973),
      Fs = fs(42990),
      vs = fs(38266),
      Us = fs(43252),
      Hs = fs(43242),
      as = fs(43e3),
      Bs = fs(43023);

    function Os(ss) {
      let {
        deadEId: Qs,
        killerEId: fs,
        killerLifeformType: Ts,
        withItem: ws,
        killstreak: Ds
      } = ss;
      return {
        killer: Ns({
          eId: fs,
          lifeformType: Ts
        }),
        victim: Ns({
          eId: Qs
        }),
        withItem: ws,
        killstreak: Ds
      }
    }

    function As(ss) {
      let {
        killer: Qs,
        victim: fs,
        withItem: Ts
      } = ss;
      return {
        killer: Ns(Qs),
        victim: Ns(fs),
        withItem: Ts,
        killstreak: 0
      }
    }

    function Ms(ss) {
      ks && Zs((() => "killed" === ss.kind ? Os(ss.body) : As(ss.body)))
    }
    const ys = "#2727f1",
      es = "#912c2c";

    function ns(ss, Qs) {
      var fs;
      return Hs.f.has(ss) ? null === (fs = Hs.f.getSettings(ss)) || void 0 === fs ? void 0 : fs[Qs] : (0, Us.b)(ss, Qs)
    }

    function Ns(ss) {
      var Qs, fs, Ks, ls, Us;
      let {
        eId: as,
        name: Bs,
        colour: Os,
        lifeformType: As
      } = ss;
      if (void 0 === as || null === as || "" === as) {
        const ss = Bs || null;
        return {
          id: null,
          shownName: ss,
          lifeformType: null === ss && null !== As && void 0 !== As ? As : null,
          colour: Os || null,
          local: !1,
          realName: null
        }
      }
      const Ms = String(as),
        Ns = null === (Qs = (0, vs.i)()) || void 0 === Qs ? void 0 : Qs.api,
        cs = void 0 !== Ns && String(Ns.localId) === Ms,
        Gs = null !== (fs = Hs.f.getName(Ms)) && void 0 !== fs ? fs : null,
        Cs = null !== (Ks = ns(Ms, "hideNameSeed")) && void 0 !== Ks ? Ks : null;
      let ks = null === Gs ? null : (0, Ts.d)(Gs, !Ds.featureFlags.canSeeRealPlayerNames, Cs) || null,
        hs = null;
      if (null === ks && void 0 !== Ns) {
        const ss = Ns.getEntityType(Ms);
        "Player" !== ss && (ks = (0, Fs.j)(Ns, +Ms) || null), hs = ws.j.includes(ss) ? ss : null
      }
      return {
        id: Ms,
        shownName: ks,
        lifeformType: null === ks && null !== (ls = null !== (Us = hs) && void 0 !== Us ? Us : As) && void 0 !== ls ? ls : null,
        colour: Os || ns(Ms, "killfeedColour") || (cs ? ys : es),
        local: cs,
        realName: Gs
      }
    }
    const cs = 32;
    let Gs = [],
      Cs = null,
      ks = !1,
      hs = !1;

    function Zs(ss) {
      null === Cs ? (Gs.length === cs && Gs.shift(), Gs.push(ss)) : Cs(ss())
    }

    function Ls() {
      hs || (hs = !0, (0, Bs.k)(Ks.oc.PlayerKilled, (ss => {
        const Qs = (0, as.h)(ss);
        (0, as.d)(Qs) && Zs((() => Os(Qs)))
      })), (0, Bs.k)(Ks.oc.CustomKillfeed, (ss => {
        const Qs = (0, as.h)(ss);
        (0, as.d)(Qs) && (0, as.d)(Qs.killer) && (0, as.d)(Qs.victim) && Zs((() => As(Qs)))
      })), (0, Bs.g)((() => {
        Gs = []
      })))
    }
    const ds = Object.freeze([0, 0, 0]),
      ts = [0, 0, 0],
      rs = [0, 0, 0],
      us = {
        kill: {
          watch(ss) {
            if (ks = !0, 0 === Gs.length) return Cs = ss, () => {
              ks = !1, Cs = null
            };
            const Qs = setTimeout((() => {
              const Qs = Gs;
              Gs = [], Cs = ss;
              for (const Ts of Qs) try {
                ss(Ts())
              } catch (fs) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", fs)
              }
            }), 0);
            return () => {
              clearTimeout(Qs), ks = !1, Cs = null
            }
          }
        }
      },
      Is = {
        localPos() {
          const ss = (0, vs.i)();
          if (null === ss) return ds;
          const Qs = ss.api.apiView;
          for (let fs = 0; fs < 3; fs++) ts[fs] = ls.s.localPos(Qs, 0, fs);
          return ts
        },
        targetedBlockPos() {
          const ss = (0, vs.i)();
          if (null === ss || ls.s.targetBlockId(ss.api.apiView, 0) === ls.Tc) return null;
          for (let Qs = 0; Qs < 3; Qs++) rs[Qs] = ls.s.targetBlock(ss.api.apiView, 0, Qs);
          return rs
        }
      }
  },
  41081: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const Qs = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Ts of ss.RT) {
          let ss = this.members.get(Ts.PT);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(Ts.PT, ss), Qs.added.push(Ts.PT)), null !== Ts.oT && (ss.name = Ts.oT), null !== Ts.ST || Ts.Qw.length > 0) {
            const fs = null === Ts.ST ? {} : JSON.parse(Ts.ST);
            Object.assign(ss.settings, fs);
            for (const Qs of Ts.Qw) delete ss.settings[Qs], fs[Qs] = void 0;
            Qs.settingChanges.push({
              playerId: Ts.PT,
              settings: fs
            })
          }
        }
        for (const Ts of ss.fw) {
          const ss = this.members.get(Ts);
          var fs;
          if (ss) this.members.delete(Ts), Qs.removed.push({
            playerId: Ts,
            name: null !== (fs = ss.name) && void 0 !== fs ? fs : void 0
          })
        }
        return Qs
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var Qs, fs;
        return null !== (Qs = null === (fs = this.members.get(ss)) || void 0 === fs ? void 0 : fs.name) && void 0 !== Qs ? Qs : void 0
      }
      getSettings(ss) {
        var Qs;
        return null === (Qs = this.members.get(ss)) || void 0 === Qs ? void 0 : Qs.settings
      }
      getSetting(ss, Qs) {
        var fs;
        return null === (fs = this.members.get(ss)) || void 0 === fs ? void 0 : fs.settings[Qs]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);