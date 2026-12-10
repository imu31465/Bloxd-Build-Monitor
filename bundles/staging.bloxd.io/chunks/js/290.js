export const id = 290;
export const ids = [290];
export const modules = {
  42289: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      e: () => Zr
    });
    var mr = or(2336);
    let xr = !1;

    function Vr() {
      xr = !0
    }

    function Zr() {
      xr && (xr = !1, (0, mr.d)())
    }
  },
  40270: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => Zr,
      h: () => dr
    });
    let mr = !1;
    const xr = [];

    function Vr() {
      return mr
    }

    function Zr(rr) {
      if (mr === rr) return !1;
      mr = rr;
      for (const Wr of xr) Wr();
      return !0
    }

    function dr(rr) {
      xr.push(rr)
    }
  },
  42086: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => tr,
      D: () => Or,
      H: () => Gr,
      I: () => wr,
      M: () => Hr,
      N: () => qr,
      P: () => hr,
      e: () => ur,
      f: () => Ir,
      g: () => Ar,
      k: () => Tr,
      m: () => fr,
      n: () => Cr,
      p: () => er,
      t: () => kr,
      u: () => br,
      w: () => cr,
      y: () => yr
    });
    var mr = or(1667),
      xr = or(25),
      Vr = or(1432),
      Zr = or(3903),
      dr = or(7020),
      Rr = or(6985),
      gr = or(5767);
    let Xr, nr = !1,
      Sr = !1,
      Er = !1,
      Br = !1;
    const Nr = 1300,
      Ur = 3e3;
    let zr = 0,
      Dr = !1,
      pr = !1,
      Kr = 0;
    const Lr = 2;
    let lr = !1,
      Qr = !1;
    const Fr = new Set,
      ar = new Set;

    function Cr() {
      return nr
    }

    function Ar() {
      return pr
    }

    function fr() {
      return Qr
    }

    function wr() {
      return (0, Vr.x)() && !Qr
    }

    function Or(rr) {
      let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (rr !== Qr) {
        Qr = rr;
        for (const rr of [...ar]) rr(Qr);
        Wr && qr()
      }
    }

    function kr(rr) {
      return ar.add(rr), () => {
        ar.delete(rr)
      }
    }

    function hr() {
      (0, dr.h)(Zr.y.Menu, (0, Vr.x)() ? 0 : Zr.y.Menu)
    }

    function cr() {
      pr = !1, Kr = 0, hr(), qr()
    }

    function br(rr) {
      return Fr.add(rr), () => {
        Fr.delete(rr)
      }
    }

    function Gr(rr) {
      Sr = !1, rr !== nr && (nr = rr, Br = !1, clearTimeout(Xr), Er = !nr && lr, nr ? (Dr = !1, pr = !1, Kr = 0) : wr() && !lr && (pr = !0), lr = !1, nr && !wr() && sr(), ir(), Er && qr())
    }

    function tr(rr) {
      rr !== Dr && (Dr = rr, rr || qr())
    }

    function er() {
      Sr = !1, Br || !0 !== (0, gr.k)() || (Br = !0, clearTimeout(Xr), Xr = setTimeout(vr, Nr))
    }

    function Ir() {
      return (!Sr || performance.now() - zr > Ur) && (Sr = (0, Rr.N)().lockPointer(), zr = performance.now()), Sr
    }

    function vr() {
      Mr() && Jr() && Ir()
    }

    function Mr() {
      return wr() && !nr && !Dr && !(0, mr.k)()
    }

    function Jr() {
      return Er && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, gr.c)()
    }

    function qr() {
      wr() ? Mr() && !pr && Jr() && Ir() : nr && !lr && sr()
    }

    function Hr() {
      pr ? (0, gr.g)() ? Yr() : Kr = Lr : qr()
    }

    function ur() {
      Kr > 0 && 0 === --Kr && Yr()
    }

    function Tr() {
      Kr = 0
    }

    function Yr() {
      Mr() && !0 === (0, gr.k)() && Ir()
    }

    function sr() {
      lr = !0, (0, Rr.N)().unlockPointer()
    }

    function yr() {
      Sr = !1, Er = !1, Br = !1, clearTimeout(Xr), Dr = !1, pr = !1, Kr = 0, lr = !1;
      const rr = nr;
      nr = !1, rr && ir()
    }

    function ir() {
      for (const rr of [...Fr]) rr(nr);
      xr.l.Un("pointerLockUpdate", nr)
    }
  },
  40936: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr,
      e: () => dr,
      h: () => nr,
      i: () => gr,
      k: () => Zr,
      o: () => Xr,
      p: () => Rr
    });
    let mr = null,
      xr = null,
      Vr = null;

    function Zr(rr) {
      mr = rr
    }

    function dr() {
      return mr
    }

    function Rr(rr) {
      xr = rr
    }

    function gr() {
      return xr
    }

    function Xr(rr) {
      Vr = rr
    }

    function nr() {
      return Vr
    }

    function Sr() {
      var rr, Wr;
      return !0 === (null === (rr = xr) || void 0 === rr || null === (Wr = rr.currentViewer) || void 0 === Wr ? void 0 : Wr.inPlayback)
    }
  },
  42274: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      e: () => Vr,
      i: () => dr
    });
    var mr = or(41910),
      xr = or(39879);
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

    function Vr(rr) {
      if (rr.queries.drawCensus() < mr.Eb.BYTES) return null;
      const Wr = rr.memoryData(rr.scratch(), mr.Eb.BYTES, 4, "the draw census");
      return null === Wr ? null : {
        terrainOpaque: mr.Eb.terrainOpaque(Wr, 0),
        terrainTransparent: mr.Eb.terrainTransparent(Wr, 0),
        terrainPack: mr.Eb.terrainPack(Wr, 0),
        earthSky: mr.Eb.earthSky(Wr, 0),
        skyMeshes: mr.Eb.skyMeshes(Wr, 0),
        regular: mr.Eb.regular(Wr, 0),
        thin: mr.Eb.thin(Wr, 0),
        line: mr.Eb.line(Wr, 0),
        text: mr.Eb.text(Wr, 0),
        particles: mr.Eb.particles(Wr, 0),
        terrainParts: mr.Eb.terrainParts(Wr, 0),
        terrainCompiling: mr.Eb.terrainCompiling(Wr, 0),
        ringCopiesMax: mr.Eb.ringCopiesMax(Wr, 0),
        ringBusyWrites: mr.Eb.ringBusyWrites(Wr, 0),
        glCalls: mr.Eb.glCalls(Wr, 0),
        glDraws: mr.Eb.glDraws(Wr, 0),
        glBufferBinds: mr.Eb.glBufferBinds(Wr, 0),
        glRangeBinds: mr.Eb.glRangeBinds(Wr, 0),
        glAttributes: mr.Eb.glAttributes(Wr, 0),
        glUniforms: mr.Eb.glUniforms(Wr, 0),
        glBufferWrites: mr.Eb.glBufferWrites(Wr, 0),
        glBufferBytes: mr.Eb.glBufferBytes(Wr, 0),
        glTextureUploads: mr.Eb.glTextureUploads(Wr, 0),
        glTextureBytes: mr.Eb.glTextureBytes(Wr, 0),
        glPrograms: mr.Eb.glPrograms(Wr, 0),
        glTextureBinds: mr.Eb.glTextureBinds(Wr, 0)
      }
    }

    function Zr(rr) {
      const {
        terrainOpaque: Wr,
        terrainTransparent: or,
        earthSky: mr,
        skyMeshes: xr,
        regular: Vr,
        thin: Zr,
        line: dr,
        text: Rr,
        particles: gr
      } = rr;
      return Wr + or + mr + xr + Vr + Zr + dr + Rr + gr
    }

    function dr() {
      const rr = (0, xr.i)();
      return !0 === (null === rr || void 0 === rr ? void 0 : rr.isCoreRunning) ? function(rr) {
        const Wr = Vr(rr);
        if (null === Wr) return [];
        const {
          terrainOpaque: or,
          terrainTransparent: mr,
          terrainPack: xr,
          earthSky: dr,
          skyMeshes: Rr,
          regular: gr,
          thin: Xr,
          line: nr,
          text: Sr,
          particles: Er
        } = Wr;
        return [{
          label: "Drawn",
          value: `${Zr(Wr)}`
        }, {
          label: "Terrain",
          value: `${or} opaque / ${mr} transparent (${xr} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${gr} / ${Xr}`
        }, {
          label: "Text / Lines",
          value: `${Sr} / ${nr}`
        }, {
          label: "Sky / Particles",
          value: `${dr+Rr} / ${Er}`
        }]
      }(rr.api) : []
    }
  },
  42246: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Nr,
      g: () => Er,
      k: () => Br
    });
    var mr = or(2339),
      xr = or(11242),
      Vr = or(1435),
      Zr = or(39879),
      dr = or(41947),
      Rr = or(41956),
      gr = or(41967);
    const Xr = new Vr.e;
    let nr = !1;

    function Sr(rr) {
      const Wr = (0, Zr.i)();
      return null !== Wr && +rr === Wr.api.localId
    }

    function Er() {
      nr || (nr = !0, (0, gr.m)(dr.n, (rr => {
        var Wr, or;
        const mr = (0, Rr.d)(dr.n, rr);
        if (!(0, Rr.b)(mr)) return;
        const Vr = mr;
        (0, xr.d)(Vr.Ro, Sr) && Br(Vr.Xo, {
          icon: Vr.SV,
          level: Vr.BV,
          displayName: null !== (Wr = Vr.Eo) && void 0 !== Wr ? Wr : null,
          durationMs: null !== (or = Vr.EV) && void 0 !== or ? or : null
        })
      })), (0, gr.m)(dr.V, (rr => {
        const Wr = (0, Rr.d)(dr.V, rr);
        if (!(0, Rr.b)(Wr)) return;
        const or = Wr;
        (0, xr.d)(or.Ro, Sr) && mr.d.remove(or.Xo)
      })), (0, gr.f)((() => {
        mr.d.clear()
      })), (0, xr.k)((() => {
        mr.d.clear()
      })))
    }

    function Br(rr, Wr) {
      mr.d.update(rr, Wr), Xr.forEach((Wr => {
        Wr(rr)
      }))
    }
    const Nr = {
      localEffectUpdated: {
        watch: rr => Xr.add(rr)
      }
    }
  },
  42257: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr
    });
    var mr = or(7003),
      xr = or(6995),
      Vr = or(41960),
      Zr = or(41967);
    const dr = new Set(mr.L),
      Rr = mr.L.map((rr => (new TextEncoder).encode(rr))),
      gr = new Map;

    function Xr(rr, Wr) {
      var or;
      return null === (or = gr.get(rr)) || void 0 === or ? void 0 : or[Wr]
    }(0, Zr.m)(mr.tc.NewOtherEntitySettings, (rr => {
      rr.payloadKind === xr.Ac.Msgpack && Rr.some((Wr => function(rr, Wr) {
        const or = Wr[0];
        for (let mr = rr.indexOf(or); - 1 !== mr && mr + Wr.length <= rr.length; mr = rr.indexOf(or, mr + 1)) {
          let or = 1;
          for (; or < Wr.length && rr[mr + or] === Wr[or];) or++;
          if (or === Wr.length) return !0
        }
        return !1
      }(rr.payload, Wr))) && function(rr) {
        if (null === rr || "object" !== typeof rr || null === rr.settings || "object" !== typeof rr.settings) return;
        const Wr = String(rr.eId),
          or = rr.settings;
        let mr = gr.get(Wr);
        for (const xr in or) {
          if (!dr.has(xr)) continue;
          const rr = or[xr];
          null === rr || void 0 === rr ? mr && delete mr[xr] : (mr ??= {}, mr[xr] = rr)
        }
        mr && gr.set(Wr, mr)
      }((0, Vr.d)(rr.payload))
    })), (0, Zr.f)((() => {
      gr.clear()
    }))
  },
  42243: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Sr,
      h: () => Rr,
      i: () => Xr
    });
    var mr = or(2330),
      xr = or(1435),
      Vr = or(41947),
      Zr = or(41956),
      dr = or(41967);
    const Rr = new class {
      constructor() {
        this.members = new Map
      }
      apply(rr) {
        const Wr = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const mr of rr.sV) {
          let rr = this.members.get(mr.yV);
          if (rr || (rr = {
              name: null,
              settings: {}
            }, this.members.set(mr.yV, rr), Wr.added.push(mr.yV)), null !== mr.iV && (rr.name = mr.iV), null !== mr.PV || mr.jV.length > 0) {
            const or = null === mr.PV ? {} : JSON.parse(mr.PV);
            Object.assign(rr.settings, or);
            for (const Wr of mr.jV) delete rr.settings[Wr], or[Wr] = void 0;
            Wr.settingChanges.push({
              playerId: mr.yV,
              settings: or
            })
          }
        }
        for (const mr of rr.rZ) {
          const rr = this.members.get(mr);
          var or;
          if (rr) this.members.delete(mr), Wr.removed.push({
            playerId: mr,
            name: null !== (or = rr.name) && void 0 !== or ? or : void 0
          })
        }
        return Wr
      }
      has(rr) {
        return this.members.has(rr)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(rr) {
        var Wr, or;
        return null !== (Wr = null === (or = this.members.get(rr)) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : void 0
      }
      getSettings(rr) {
        var Wr;
        return null === (Wr = this.members.get(rr)) || void 0 === Wr ? void 0 : Wr.settings
      }
      getSetting(rr, Wr) {
        var or;
        return null === (or = this.members.get(rr)) || void 0 === or ? void 0 : or.settings[Wr]
      }
      clear() {
        this.members.clear()
      }
    };
    let gr = {};

    function Xr(rr) {
      return gr[rr]
    }
    const nr = new xr.e;

    function Sr(rr) {
      return nr.add(rr)
    }

    function Er(rr) {
      nr.callEach(rr, "a roster listener")
    }(0, dr.m)(Vr.gb, (rr => {
      const Wr = (0, Zr.d)(Vr.gb, rr);
      if (void 0 === Wr) return;
      const or = Wr.sV.some((rr => {
          let {
            yV: Wr,
            iV: or
          } = rr;
          return null !== or && Rr.has(Wr) && Rr.getName(Wr) !== or
        })),
        {
          added: xr,
          removed: dr,
          settingChanges: gr
        } = Rr.apply(Wr),
        Xr = new Set;
      for (const mr of gr)
        for (const rr in mr.settings) Xr.add(rr);
      const nr = or || xr.length > 0 || dr.length > 0;
      (nr || Xr.has("hideNameSeed")) && function() {
        const rr = new Map;
        for (const Wr of Rr.ids()) {
          const or = Rr.getName(Wr),
            mr = Rr.getSetting(Wr, "hideNameSeed");
          void 0 !== or && void 0 !== mr && null !== mr && rr.set(or, mr)
        }
        mr.c.replaceAll(rr)
      }(), Er({
        kind: "roster",
        members: nr,
        settings: Xr
      })
    })), (0, dr.m)(Vr.S, (rr => {
      const Wr = (0, Zr.d)(Vr.S, rr);
      if (void 0 !== Wr) {
        for (const {
            wV: rr,
            OV: or,
            kV: mr
          }
          of Wr) gr[rr] = {
          ...gr[rr],
          [or]: mr
        };
        Er({
          kind: "cosmetics",
          updates: Wr
        })
      }
    })), (0, dr.f)((() => {
      Rr.clear(), gr = {}, mr.c.clear(), Er({
        kind: "reset",
        resume: !1
      })
    })), (0, dr.i)((() => {
      Rr.clear(), Er({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42261: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ar,
      c: () => Ur,
      f: () => kr,
      h: () => hr
    });
    var mr = or(1398),
      xr = or(691),
      Vr = or(103),
      Zr = or(7003),
      dr = or(41910),
      Rr = or(41939),
      gr = or(39879),
      Xr = or(42257),
      nr = or(42243),
      Sr = or(41956),
      Er = or(41967);

    function Br(rr) {
      let {
        deadEId: Wr,
        killerEId: or,
        killerLifeformType: mr,
        withItem: xr,
        killstreak: Vr
      } = rr;
      return {
        killer: Kr({
          eId: or,
          lifeformType: mr
        }),
        victim: Kr({
          eId: Wr
        }),
        withItem: xr,
        killstreak: Vr
      }
    }

    function Nr(rr) {
      let {
        killer: Wr,
        victim: or,
        withItem: mr
      } = rr;
      return {
        killer: Kr(Wr),
        victim: Kr(or),
        withItem: mr,
        killstreak: 0
      }
    }

    function Ur(rr) {
      Fr && Cr((() => "killed" === rr.kind ? Br(rr.body) : Nr(rr.body)))
    }
    const zr = "#2727f1",
      Dr = "#912c2c";

    function pr(rr, Wr) {
      var or;
      return nr.h.has(rr) ? null === (or = nr.h.getSettings(rr)) || void 0 === or ? void 0 : or[Wr] : (0, Xr.c)(rr, Wr)
    }

    function Kr(rr) {
      var Wr, or, Zr, dr, Xr;
      let {
        eId: Sr,
        name: Er,
        colour: Br,
        lifeformType: Nr
      } = rr;
      if (void 0 === Sr || null === Sr || "" === Sr) {
        const rr = Er || null;
        return {
          id: null,
          shownName: rr,
          lifeformType: null === rr && null !== Nr && void 0 !== Nr ? Nr : null,
          colour: Br || null,
          local: !1,
          realName: null
        }
      }
      const Ur = String(Sr),
        Kr = null === (Wr = (0, gr.i)()) || void 0 === Wr ? void 0 : Wr.api,
        Lr = void 0 !== Kr && String(Kr.localId) === Ur,
        lr = null !== (or = nr.h.getName(Ur)) && void 0 !== or ? or : null,
        Qr = null !== (Zr = pr(Ur, "hideNameSeed")) && void 0 !== Zr ? Zr : null;
      let Fr = null === lr ? null : (0, mr.d)(lr, !Vr.featureFlags.canSeeRealPlayerNames, Qr) || null,
        ar = null;
      if (null === Fr && void 0 !== Kr) {
        const rr = Kr.getEntityType(Ur);
        "Player" !== rr && (Fr = (0, Rr.g)(Kr, +Ur) || null), ar = xr.e.includes(rr) ? rr : null
      }
      return {
        id: Ur,
        shownName: Fr,
        lifeformType: null === Fr && null !== (dr = null !== (Xr = ar) && void 0 !== Xr ? Xr : Nr) && void 0 !== dr ? dr : null,
        colour: Br || pr(Ur, "killfeedColour") || (Lr ? zr : Dr),
        local: Lr,
        realName: lr
      }
    }
    const Lr = 32;
    let lr = [],
      Qr = null,
      Fr = !1,
      ar = !1;

    function Cr(rr) {
      null === Qr ? (lr.length === Lr && lr.shift(), lr.push(rr)) : Qr(rr())
    }

    function Ar() {
      ar || (ar = !0, (0, Er.m)(Zr.tc.PlayerKilled, (rr => {
        const Wr = (0, Sr.h)(rr);
        (0, Sr.b)(Wr) && Cr((() => Br(Wr)))
      })), (0, Er.m)(Zr.tc.CustomKillfeed, (rr => {
        const Wr = (0, Sr.h)(rr);
        (0, Sr.b)(Wr) && (0, Sr.b)(Wr.killer) && (0, Sr.b)(Wr.victim) && Cr((() => Nr(Wr)))
      })), (0, Er.f)((() => {
        lr = []
      })))
    }
    const fr = Object.freeze([0, 0, 0]),
      wr = [0, 0, 0],
      Or = [0, 0, 0],
      kr = {
        kill: {
          watch(rr) {
            if (Fr = !0, 0 === lr.length) return Qr = rr, () => {
              Fr = !1, Qr = null
            };
            const Wr = setTimeout((() => {
              const Wr = lr;
              lr = [], Qr = rr;
              for (const mr of Wr) try {
                rr(mr())
              } catch (or) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", or)
              }
            }), 0);
            return () => {
              clearTimeout(Wr), Fr = !1, Qr = null
            }
          }
        }
      },
      hr = {
        localPos() {
          const rr = (0, gr.i)();
          if (null === rr) return fr;
          const Wr = rr.api.apiView;
          for (let or = 0; or < 3; or++) wr[or] = dr.q.localPos(Wr, 0, or);
          return wr
        },
        targetedBlockPos() {
          const rr = (0, gr.i)();
          if (null === rr || dr.q.targetBlockId(rr.api.apiView, 0) === dr.od) return null;
          for (let Wr = 0; Wr < 3; Wr++) Or[Wr] = dr.q.targetBlock(rr.api.apiView, 0, Wr);
          return Or
        }
      }
  },
  41939: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => gr,
      e: () => Rr,
      g: () => dr
    });
    var mr = or(1398),
      xr = or(41910);
    const Vr = new TextDecoder,
      Zr = new TextEncoder;

    function dr(rr, Wr) {
      const or = rr.queries.entityName(Wr);
      if (or === xr.Tc) return;
      const Zr = rr.memoryData(rr.scratch(), 4 + or, 4, "entity_name's answer");
      if (!Zr) return;
      const dr = Zr.getUint32(0, !0),
        Rr = Vr.decode(new Uint8Array(Zr.buffer, Zr.byteOffset + 4, or));
      return (0, mr.d)(Rr, !1, dr === xr._d ? null : dr)
    }

    function Rr(rr, Wr, or) {
      const mr = Zr.encode(or);
      if (mr.length > xr.Ib) return !1;
      const Vr = rr.memoryView(Uint8Array, rr.scratch(), mr.length, "has_effect's name");
      return !!Vr && (Vr.set(mr), 1 === rr.queries.hasEffect(Wr, mr.length))
    }

    function gr(rr, Wr, or, mr) {
      const Zr = rr.queries.blockData(Wr, or, mr);
      if (Zr === xr.Tc) return;
      const dr = rr.memoryView(Uint8Array, rr.scratch(), Zr, "block_data's answer");
      return dr ? JSON.parse(Vr.decode(dr)) : void 0
    }
  },
  41926: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Qr,
      C: () => wr,
      D: () => Kr,
      F: () => Lr,
      I: () => Ur,
      L: () => Cr,
      M: () => kr,
      O: () => Br,
      Q: () => Gr,
      R: () => Dr,
      V: () => zr,
      W: () => pr,
      _: () => lr,
      d: () => xr,
      e: () => cr,
      g: () => hr,
      h: () => Or,
      k: () => Er,
      n: () => Nr,
      q: () => fr,
      r: () => Fr,
      v: () => br,
      w: () => Ar,
      y: () => ar
    });
    var mr = or(3647);
    const xr = {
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

    function Vr(rr, Wr) {
      return !ArrayBuffer.isView(rr) || rr instanceof DataView ? Array.isArray(rr) ? rr.map((rr => Wr(rr))) : rr : Array.from(rr, (rr => Wr(rr)))
    }

    function Zr(rr) {
      if ("string" !== typeof rr) return rr;
      for (let Wr = 0; Wr < rr.length; Wr++) {
        const or = rr.charCodeAt(Wr);
        if (or >= 55296 && or <= 57343) return Rr.decode(dr.encode(rr))
      }
      return rr
    }
    const dr = new TextEncoder,
      Rr = new TextDecoder;

    function gr(rr) {
      return rr
    }
    let Xr;

    function nr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Zr(rr.policy), Zr(rr.eR)]
    }

    function Sr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Vr(rr.OW, gr), Vr(rr.tR, gr)]
    }

    function Er(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.LZ), Zr(Wr.lZ)];
      var Wr
    }

    function Br(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.id, Wr.En];
      var Wr
    }

    function Nr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.po, Zr(Wr.Ko), Wr.Qo, Zr(Wr.Co), Wr.Oo, Wr.ko, Wr.CX, Zr(Wr.AX), Zr(Wr.fX)];
      var Wr
    }

    function Ur(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.cX, gr), Wr.bX];
      var Wr
    }

    function zr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.PX, (rr => Zr(rr))), Zr(Wr.jX), Wr.rn];
      var Wr
    }

    function Dr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.Ug, gr), Zr(Wr.zg), Zr(Wr.Dg), Wr.pg];
      var Wr
    }

    function pr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.OV), Zr(Wr.kV)];
      var Wr
    }

    function Kr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.BX)];
      var Wr
    }

    function Lr(rr) {
      return Zr(rr)
    }

    function lr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.NX), Zr(Wr.UX), Zr(Wr.policy), Zr(Wr.eR), Vr(Wr.zX, (rr => Zr(rr)))];
      var Wr
    }

    function Qr(rr) {
      return nr(rr)
    }

    function Fr(rr) {
      return nr(rr)
    }

    function ar(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.aX)];
      var Wr
    }

    function Cr(rr) {
      return rr
    }

    function Ar(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.Bn), Zr(Wr.Nn)];
      var Wr
    }

    function fr(rr) {
      return Zr(rr)
    }

    function wr(rr) {
      return Sr(rr)
    }

    function Or(rr) {
      return Sr(rr)
    }

    function kr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.iX)];
      var Wr
    }

    function hr(rr) {
      return (Xr ??= (0, mr.i)().map((rr => rr.name)), Xr).map((Wr => {
        return "string" === typeof(or = rr[Wr]) ? Zr(or) : Vr(or, gr);
        var or
      }))
    }

    function cr(rr) {
      return Zr(rr)
    }

    function br(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.QX), Zr(Wr.FX)];
      var Wr
    }

    function Gr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.DX, Wr.pX, Wr.KX];
      var Wr
    }
  },
  41991: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      f: () => dr
    });
    var mr = or(423),
      xr = or(11931);
    const Vr = new Set(xr.m),
      Zr = new Map;

    function dr(rr, Wr) {
      let or = Zr.get(Wr);
      void 0 === or && (or = new Map, Zr.set(Wr, or));
      let xr = or.get(rr);
      return void 0 === xr && (xr = `${rr}${(0,mr.x)(Wr)}`, or.set(rr, xr)), xr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);