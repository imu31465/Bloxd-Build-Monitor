export const id = 133;
export const ids = [133];
export const modules = {
  7899: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ae,
      h: () => pe
    });
    var Me = Ne(7907),
      qe = Ne(449);
    const ye = 120,
      Ye = 260,
      te = 1.15,
      le = 1.2,
      se = 2,
      Qe = 1.08,
      xe = .8,
      Re = .95,
      Le = 8,
      me = "[\"')\\]\u300d\u300f\uff09]*",
      he = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${me}$`),
      ue = new RegExp(`[?\uff1f]${me}$`),
      He = new RegExp(`[!\uff01]${me}$`),
      Xe = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      de = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Ve = new RegExp(`[${de}]`),
      Fe = new RegExp(`[${de}]|[^${de}]+`, "g"),
      Se = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Ze(ee) {
      let Pe = 2166136261;
      for (let Ne = 0; Ne < ee.length; Ne++) Pe ^= ee.charCodeAt(Ne), Pe = Math.imul(Pe, 16777619);
      return (Pe >>> 0) / 4294967295 * 2 - 1
    }

    function je(ee) {
      var Pe;
      if (Ve.test(ee)) return 1;
      const Ne = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Me = Ne.replace(/[^0-9]/g, "");
      if (Me.length > 0 && !/\p{L}/u.test(Ne)) return Math.min(Me.length, 4);
      const qe = null !== (Pe = Ne.match(Se)) && void 0 !== Pe ? Pe : [];
      if (0 === qe.length) {
        var ye, Ye;
        const ee = null !== (ye = null === (Ye = Ne.match(/\p{L}/gu)) || void 0 === Ye ? void 0 : Ye.length) && void 0 !== ye ? ye : 0;
        return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), Le)
      }
      const te = Ne.replace(/[^\p{L}]/gu, ""),
        le = qe.length > 1 && "e" === qe.at(-1) && te.endsWith("e") && !te.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ee.replace(/[^\p{L}]/gu, ""));
      return Math.min(qe.length - (le ? 1 : 0), Le)
    }

    function Ke(ee) {
      return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function ze(ee) {
      const Pe = ee.replace(/[^\p{L}]/gu, "");
      return Pe.length >= 2 && Pe === Pe.toUpperCase() && Pe !== Pe.toLowerCase()
    }

    function We(ee, Pe) {
      var Ne;
      const Le = Pe && (0, Me.n)(Pe),
        me = null !== (Ne = null === Le || void 0 === Le ? void 0 : Le.syllableMs) && void 0 !== Ne ? Ne : Me.d,
        de = function(ee) {
          const Pe = [];
          for (const Me of (0, qe.dc)(ee))
            if ("string" === typeof Me)
              for (const ee of Me.split(/(\s+)/)) {
                if ("" === ee) continue;
                if (/^\s+$/.test(ee)) {
                  Pe.push({
                    kind: "space",
                    text: ee
                  });
                  continue
                }
                if (!Ve.test(ee)) {
                  Pe.push({
                    kind: "word",
                    text: ee,
                    delayMs: 0
                  });
                  continue
                }
                let Me = !0;
                for (const qe of null !== (Ne = ee.match(Fe)) && void 0 !== Ne ? Ne : []) {
                  var Ne;
                  const ee = Pe.at(-1);
                  Me || "word" !== (null === ee || void 0 === ee ? void 0 : ee.kind) || Ve.test(qe) || /[\p{L}\p{N}]/u.test(qe) ? (Me || Pe.push({
                    kind: "space",
                    text: "\u200b"
                  }), Pe.push({
                    kind: "word",
                    text: qe,
                    delayMs: 0
                  }), Me = !1) : ee.text += qe
                }
              } else Pe.push({
                kind: "icon",
                text: Me.icon,
                delayMs: 0
              });
          return Pe
        }(ee),
        Se = [];
      let We = [];
      for (const Me of de) "space" !== Me.kind && (We.push(Me), he.test(Me.text) && (Se.push(We), We = []));
      Se.push(We);
      const ke = [];
      let De = 0;
      for (const Me of Se) {
        var Je, ve;
        const ee = null !== (Je = null === (ve = Me.at(-1)) || void 0 === ve ? void 0 : ve.text) && void 0 !== Je ? Je : "",
          Pe = ue.test(ee),
          Ne = He.test(ee),
          qe = Me.map((ee => "word" === ee.kind ? je(ee.text) : 1)),
          de = qe.findLastIndex((ee => ee > 0));
        for (const [ue, He] of Me.entries()) {
          const ee = "word" === He.kind,
            Me = qe[ue];
          He.delayMs = De;
          for (let qe = 0; Le && qe < Me; qe++) {
            const {
              intonation: ye
            } = Le;
            let Ye = de > 0 ? -ye.declineSemitones * (ue / de) : 0;
            Ye += Ze(`${Ke(He.text)}|${qe}`) * ye.variationSemitones;
            const he = Math.min(1, ye.variationSemitones);
            let Xe = Le.glideSemitones,
              Ve = 1;
            Ne && (Ye += ye.exclaimLiftSemitones, Ve *= te), Pe && ue === de && (Ye += ye.questionRiseSemitones * (Me > 1 ? .5 + .5 * qe / (Me - 1) : 1), qe === Me - 1 && (Xe = Math.abs(Xe) + ye.questionRiseSemitones / 2)), ee && ze(He.text) && (Ye += se * he, Ve *= le), Me > 1 && 0 === qe && (Ye += xe * he, Ve *= Qe), ke.push({
              atMs: De + qe * me,
              semitones: Ye,
              glideSemitones: Xe,
              durationMs: qe < Me - 1 ? Math.min(Le.durationMs, me * Re) : Le.durationMs,
              level: Ve
            })
          }
          De += Me * me + (he.test(He.text) ? Ye : Xe.test(He.text) ? ye : 0)
        }
      }
      return {
        pieces: de.map((ee => "space" === ee.kind ? ee : "icon" === ee.kind ? {
          kind: "icon",
          icon: ee.text,
          delayMs: ee.delayMs
        } : {
          kind: "word",
          text: ee.text,
          delayMs: ee.delayMs
        })),
        blips: ke
      }
    }
    var ke = Ne(1535),
      De = Ne(1590),
      Je = Ne(2645);

    function ve(ee) {
      if ("string" === typeof ee) return ee;
      const Pe = De.h.get().getCurrentLanguageCode();
      return (0, ke.u)(Pe, ee.translationKey, (0, ke.t)(ee.params, Je.d.shown))
    }

    function pe(ee) {
      const Pe = void 0 === ee.voice ? null : (0, Me.q)(ee.voice),
        Ne = Pe && (0, Me.n)(Pe);
      return {
        plan: We(ve(ee.line), Ne),
        synth: Ne
      }
    }

    function Ae(ee) {
      const Pe = [];
      let Ne = [];
      for (const [qe, ye] of ee.entries()) {
        var Me;
        "space" === ye.kind && (" " !== ye.text || "icon" !== (null === (Me = ee[qe + 1]) || void 0 === Me ? void 0 : Me.kind)) ? (Ne.length > 0 && Pe.push(Ne), Pe.push([ye]), Ne = []) : Ne.push(ye)
      }
      return Ne.length > 0 && Pe.push(Ne), Pe
    }
  },
  65848: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => sP
    });
    var Me = Ne(961),
      qe = Ne(99),
      ye = Ne(3955),
      Ye = Ne(45225),
      te = Ne(65841),
      le = Ne(46234);
    class se {
      constructor() {
        this.bounds = new Int32Array(6 * le.k), this.next = new Float64Array(4 * le.k), this.sent = new Float64Array(4 * le.k), this.wG = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      bx(ee, Pe, Ne, Me, qe) {
        this.midX = ee + Me / 2, this.midY = Pe + qe / 2, this.midZ = Ne + Me / 2;
        const ye = this.bounds;
        for (let Ye = 0; Ye < ye.length; Ye += 6) ye[Ye] = ye[Ye + 1] = ye[Ye + 2] = 2147483647, ye[Ye + 3] = ye[Ye + 4] = ye[Ye + 5] = -2147483648
      }
      add(ee, Pe, Ne, Me) {
        const qe = (ee >= this.midX ? 1 : 0) | (Ne >= this.midY ? 2 : 0) | (Me >= this.midZ ? 4 : 0),
          ye = this.bounds,
          Ye = 6 * qe;
        ye[Ye] = Math.min(ye[Ye], ee), ye[Ye + 1] = Math.min(ye[Ye + 1], Pe), ye[Ye + 2] = Math.min(ye[Ye + 2], Me), ye[Ye + 3] = Math.max(ye[Ye + 3], ee), ye[Ye + 4] = Math.max(ye[Ye + 4], Ne), ye[Ye + 5] = Math.max(ye[Ye + 5], Me)
      }
      finish(ee) {
        const Pe = this.bounds,
          Ne = this.next;
        Ne.fill(0);
        let Me = 0;
        for (let qe = 0; qe < Pe.length; qe += 6) {
          if (Pe[qe] > Pe[qe + 3]) continue;
          const ee = Pe[qe + 3] + 1 - Pe[qe],
            ye = Pe[qe + 4] + 1 - Pe[qe + 1],
            Ye = Pe[qe + 5] + 1 - Pe[qe + 2],
            te = 4 * Me;
          Ne[te] = Pe[qe] + ee / 2, Ne[te + 1] = Pe[qe + 1] + ye / 2, Ne[te + 2] = Pe[qe + 2] + Ye / 2, Ne[te + 3] = Math.sqrt(ee * ee + ye * ye + Ye * Ye) / 2 + 8, Me++
        }
        this.send(ee, Me)
      }
      clear(ee) {
        this.next.fill(0), this.send(ee, 0)
      }
      send(ee, Pe) {
        const {
          next: Ne,
          sent: Me
        } = this;
        let qe = Pe === this.wG;
        for (let ye = 0; qe && ye < Ne.length; ye++) qe = Ne[ye] === Me[ye];
        qe || (Me.set(Ne), this.wG = Pe, ee.setLavaLights(Me, Pe))
      }
    }
    var Qe = Ne(9736),
      xe = Ne(45249);
    const Re = 16,
      Le = Math.sqrt(16 / 24),
      me = .05,
      he = {
        colours: [
          [255, 130, 35],
          [255, 95, 20]
        ],
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: ye.i.Add,
        soft: !1,
        hold: .95
      },
      ue = {
        ...he,
        life: [Le, Le],
        lift: -24,
        hold: .7
      };

    function He(ee) {
      return Math.sqrt(2 * (ee / 4 - me) / 24)
    }

    function Xe(ee) {
      const Pe = Qe.e[ee];
      return 0 !== ee && !Pe.model && !Pe.dR && !Pe.transTex
    }
    const de = {
        ...he,
        colours: [
          [255, 110, 30],
          [200, 60, 15]
        ],
        size: [.09, .12],
        life: [.8, 1.4],
        hold: .4
      },
      Ve = [0, 0, 0];
    var Fe = function(ee) {
      return ee[ee.Free = 0] = "Free", ee[ee.Hanging = 1] = "Hanging", ee[ee.Falling = 2] = "Falling", ee
    }(Fe || {});

    function Se() {
      return {
        xs: new Int32Array(Re),
        ys: new Int32Array(Re),
        zs: new Int32Array(Re),
        ceilings: new Uint16Array(Re)
      }
    }
    class Ze {
      constructor(ee, Pe) {
        this.lava = ee, this.fluidColumn = Pe, this.hang = new te.f(he, 4, Ve), this.land = new te.f(de, 4, Ve), this.falls = Array.from({
          length: 33
        }, ((ee, Pe) => new te.f(function(ee) {
          if (0 === ee) return ue;
          const Pe = He(ee) + .05;
          return {
            ...ue,
            life: [Pe, Pe],
            hold: .9
          }
        }(Pe), 4, Ve))), this.live = Se(), this.count = 0, this.next = Se(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: Fe.Free,
          timer: 0,
          at: [0, 0, 0],
          drop: 0,
          speck: !1
        }))), this.active = 0, this.at = [0, 0, 0]
      }
      get spotCount() {
        return this.count
      }
      beginSweep() {
        this.seen = 0
      }
      consider(ee, Pe, Ne, Me) {
        let qe = Ne;
        for (; qe > Ne - 2 + 1 && this.lava[ee.getBlockId(Pe, qe - 1, Me)];) qe--;
        const ye = qe - 1,
          Ye = ee.getBlockId(Pe, ye, Me);
        if (!(0, xe.f)(Ye) || !this.dripsUnder(ee, Pe, ye, Me)) return;
        this.seen++;
        const te = this.seen <= Re ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (te < Re) {
          const ee = this.next;
          ee.xs[te] = Pe, ee.ys[te] = ye, ee.zs[te] = Me, ee.ceilings[te] = Ye
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, Re);
        const ee = this.next;
        this.next = this.live, this.live = ee
      }
      update(ee, Pe, Ne) {
        this.active > 0 && this.step(ee, Pe, Ne), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * Pe, 1), this.budget >= 1 && this.active < 4 && this.start(ee, Ne) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const ee of this.drips) ee.phase = Fe.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const ee of this.falls) ee.dispose()
      }
      dripsUnder(ee, Pe, Ne, Me) {
        return 0 === ee.getBlockId(Pe, Ne - 1, Me) && ee.isBlockInLoadedChunk(Pe, Ne - 1, Me)
      }
      start(ee, Pe) {
        const Ne = Math.floor(Math.random() * this.count),
          Me = this.live,
          qe = Me.xs[Ne],
          ye = Me.ys[Ne],
          te = Me.zs[Ne];
        if (ee.getBlockId(qe, ye, te) !== Me.ceilings[Ne] || !this.lava[ee.getBlockId(qe, ye + 1, te)] || !this.dripsUnder(ee, qe, ye, te)) return !1;
        const le = this.drips.find((ee => ee.phase === Fe.Free)),
          se = le.at;
        if (se[0] = qe + .5 + .35 * (2 * Math.random() - 1), se[1] = ye - me, se[2] = te + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(ee, se, Pe)) return !1;
        le.phase = Fe.Hanging, le.timer = 2, le.drop = 0, le.speck = !1;
        let Re = 0;
        for (let Le = ye - 2; Le > ye - 1 - 8; Le--) {
          const Pe = ee.getBlockId(qe, Le, te);
          if (0 !== Pe) {
            if (Qe.e[Pe].dR) {
              const Ne = !Xe(Re) && Pe < this.fluidColumn.length && ee.drawsLoweredFluidTops() ? this.fluidColumn[Pe] & Ye.c : 0;
              le.drop = Math.ceil((16 * (ye - Le - 1) + Ne) / 4);
              break
            }
            if (ee.isSolidToPlayerBlockId(Pe)) {
              le.speck = (0, xe.f)(Pe), le.drop = 4 * (ye - Le - (le.speck ? 1 : 0));
              break
            }
            Re = Pe
          } else Re = Pe
        }
        return this.active++, !0
      }
      step(ee, Pe, Ne) {
        for (const Me of this.drips) {
          if (Me.phase === Fe.Free) continue;
          if (Me.timer -= Pe, Me.timer > 0) continue;
          if (Me.phase === Fe.Hanging) {
            this.falls[Me.drop].emit(ee, Me.at, Ne) && (Me.phase = Fe.Falling, Me.timer = Me.drop ? He(Me.drop) + .05 : Le);
            continue
          }
          const qe = this.at;
          qe[0] = Me.at[0], qe[1] = Me.at[1] + me - Me.drop / 4 + .03, qe[2] = Me.at[2], Me.speck && !this.land.emit(ee, qe, Ne) || (Me.phase = Fe.Free, this.active--)
        }
      }
    }
    class je {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = ee, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(ee, Pe, Ne) {
        if (ee === this.in) return !1;
        if (this.in = ee, ee) {
          const ee = Ne - this.outSinceMs;
          return this.fresh = Number.isNaN(ee) || ee >= 1e3 - this.marginMs, this.inSinceMs = Ne, !1
        }
        const Me = Ne - this.inSinceMs;
        this.outSinceMs = Ne;
        const qe = this.marginMs;
        return Pe && Me >= 250 - qe && (this.fresh || Me >= 1500 - qe)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class Ke {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(ee, Pe, Ne) {
        return ee ? (this.outSinceMs = -1 / 0, this.redip && Ne - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Ne), Ne - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = Ne), Ne - this.outSinceMs >= (Pe ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = Ne), !1))
      }
      lift(ee) {
        this.reset(), this.redip = !0, this.dryFromMs = ee
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class ze {
      constructor(ee, Pe) {
        this.localPlayerId = ee, this.lava = Pe, this.hold = new Ke, this.surface = new je(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(ee, Pe) {
        const Ne = this.inLava(ee);
        if (this.surface.update(Ne, !0, Pe) && this.hold.isIn) return this.hold.lift(Pe), ee.setLavaMuffle(!1), !0;
        const Me = !Ne && this.hold.isIn && ee.isAlive(this.localPlayerId) && this.bodyInLava(ee);
        return !!this.hold.update(Ne, Me, Pe) && (ee.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(ee) {
        this.hold.isIn && ee.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(ee) {
        const Pe = ee.getCameraPosition(),
          Ne = Math.floor(Pe[0]),
          Me = Math.floor(Pe[1]),
          qe = Math.floor(Pe[2]);
        return !!(Number.isFinite(Ne) && Number.isFinite(Me) && Number.isFinite(qe)) && (0 !== this.lava[ee.getBlockId(Ne, Me, qe)] && ee.isAlive(this.localPlayerId))
      }
      bodyInLava(ee) {
        const Pe = ee.getPositionView(this.localPlayerId);
        if (!Pe) return !1;
        const Ne = Math.floor(Pe[0]),
          Me = Math.floor(Pe[1]),
          qe = Math.floor(Pe[2]);
        return 0 !== this.lava[ee.getBlockId(Ne, Me, qe)] || 0 !== this.lava[ee.getBlockId(Ne, Me + 1, qe)]
      }
    }
    var We = Ne(923),
      ke = Ne(13351),
      De = Ne(29);
    const Je = [.5, .75],
      ve = [.9, 1.1],
      pe = We.d.jL * We.d.playerEyeToHeightRatio;
    class Ae {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ue;
        this.localPlayerId = ee, this.ambientLoops = Pe, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Ze: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var ee, Pe;
          null === (ee = this.loops[0]) || void 0 === ee || ee.setRelativeVolume(this.levels[0]), null === (Pe = this.loops[1]) || void 0 === Pe || Pe.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(ee, Pe, Ne) {
        Te(this.ear, ee[0], ee[1] + pe, ee[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Pe, .001)), this.upStretch = Math.max(1, 9 / Math.max(Ne + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(ee, Pe, Ne, Me) {
        if (!this.loopsOn) return;
        const qe = this.earSq(ee + .5, Pe + 1, Ne + .5);
        qe < this.nearestSq && (this.nearestSq = qe, Te(this.nearest, ee + .5, Pe + 1, Ne + .5), Te(this.nearestCell, ee, Pe, Ne), this.nearestId = Me)
      }
      endSweep(ee, Pe, Ne, Me) {
        const qe = this.nearestSq < 81;
        this.loopsOn && (qe || Me) ? (qe || (Te(this.nearest, this.ear[0], this.ear[1] - pe, this.ear[2]), this.nearestId = -1), this.loops[1] && we(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < we(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), Ee(this.secondCell, this.firstCell), this.secondId = this.firstId, Ee(this.second, this.placed[1])), this.place(ee, 0, this.nearest, Me ? .6 : 0), Ee(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ee, Pe, Ne) ? this.place(ee, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(ee, Pe) {
        var Ne;
        if (we(Pe[0], Pe[1], Pe[2], this.ear) > 36) return;
        const Me = (0, ke.e)("lavaPop");
        Me && (Ee(this.popAt, Pe), null === (Ne = ee.playSound(this.localPlayerId, Me, oe(Je), oe(ve), this.popSettings)) || void 0 === Ne || Ne.setPannerAttr(ne))
      }
      loopAt(ee) {
        return this.loops[ee] ? this.placed[ee] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (De.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (De.l.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(ee, Pe, Ne) {
        let {
          xs: Me,
          ys: qe,
          zs: ye,
          blockIds: Ye
        } = Pe, te = -1, le = 81;
        for (let he = 0; he < Ne; he++) {
          const ee = Me[he] + .5,
            Pe = qe[he] + 1,
            Ne = ye[he] + .5;
          if (we(ee, Pe, Ne, this.nearest) < 25) continue;
          const Ye = this.earSq(ee, Pe, Ne);
          Ye < le && (le = Ye, te = he)
        }
        const [se, Qe, xe] = this.secondCell, [Re, Le, me] = this.second;
        return !!(this.loops[1] && ee.getBlockId(se, Qe, xe) === this.secondId && 0 === ee.getBlockId(se, Qe + 1, xe) && we(Re, Le, me, this.nearest) >= 25 && Math.sqrt(this.earSq(Re, Le, me)) < Math.min(9, Math.sqrt(le) + 2)) || !(te < 0) && (Te(this.secondCell, Me[te], qe[te], ye[te]), this.secondId = Ye[te], Te(this.second, Me[te] + .5, qe[te] + 1, ye[te] + .5), !0)
      }
      place(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const qe = Math.sqrt(this.earSq(Ne[0], Ne[1], Ne[2])),
          ye = Math.max(0, Math.min(1, (9 - qe) / 5)),
          Ye = Math.sqrt(we(Ne[0], Ne[1] + pe, Ne[2], this.ear)),
          te = Math.max(Me, .6 * ye * Math.min(1, 4 / Ye));
        Ee(this.placed[Pe], Ne);
        const le = this.loops[Pe];
        le ? Math.abs(te - this.levels[Pe]) > .002 && (this.levels[Pe] = te, le.setRelativeVolume(te)) : (this.levels[Pe] = te, this.loops[Pe] = ee.playSound(this.localPlayerId, "lavaNear", te, 1, void 0, !0), this.volumeWatch ??= De.l.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= De.l.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(ee, Pe, Ne) {
        const Me = Pe - this.ear[1];
        return (ee - this.ear[0]) ** 2 + (Me * (Me > 0 ? this.upStretch : this.downStretch)) ** 2 + (Ne - this.ear[2]) ** 2
      }
      stopLoop(ee) {
        var Pe;
        null === (Pe = this.loops[ee]) || void 0 === Pe || Pe.stop(), this.loops[ee] = null
      }
    }
    const ne = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Ue() {
      return !0
    }

    function we(ee, Pe, Ne, Me) {
      return (ee - Me[0]) ** 2 + (Pe - Me[1]) ** 2 + (Ne - Me[2]) ** 2
    }

    function Ee(ee, Pe) {
      ee[0] = Pe[0], ee[1] = Pe[1], ee[2] = Pe[2]
    }

    function Te(ee, Pe, Ne, Me) {
      ee[0] = Pe, ee[1] = Ne, ee[2] = Me
    }

    function oe(ee) {
      let [Pe, Ne] = ee;
      return Pe + Math.random() * (Ne - Pe)
    }
    const ge = 17,
      Ge = Math.ceil(4.25),
      re = 64,
      Be = 6 - .3 * Math.SQRT2,
      Ce = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: ye.i.Add,
        soft: !1
      },
      fe = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: ye.i.Add,
        soft: !1
      },
      Ie = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: [.35, .5],
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: ye.i.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      ie = {
        ...Ie,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Oe = [.45, 0, .45],
      ce = [.04, 0, .04],
      ae = [.08, 0, .08],
      be = [.35, 0, .35];

    function eP(ee, Pe) {
      return Math.ceil((Pe * ee.life[1] + 1) * ee.count)
    }
    const PP = eP(Ce, 4),
      NP = eP(fe, .5),
      MP = eP(Ie, .5),
      qP = eP(ie, .6);

    function yP(ee, Pe, Ne, Me, qe, ye, Ye) {
      ee.xs[Pe] = Ne, ee.ys[Pe] = Me, ee.zs[Pe] = qe, ee.blockIds[Pe] = ye, ee.surfaceYs[Pe] = Ye
    }

    function YP() {
      return {
        xs: new Int32Array(re),
        ys: new Int32Array(re),
        zs: new Int32Array(re),
        blockIds: new Uint16Array(re),
        surfaceYs: new Float32Array(re)
      }
    }
    class tP {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ee, this.sounds = Pe, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Ye.m)(), this.embers = new te.f(Ce, PP, Oe), this.pops = new te.f(fe, NP, ce), this.popSmoke = new te.f(Ie, MP, ae), this.smoke = new te.f(ie, qP, be), this.drips = new Ze(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = YP(), this.count = 0, this.next = YP(), this.seen = 0, this.nearLive = YP(), this.nearCount = 0, this.nearNext = YP(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Ge * ge), this.heights = new Int32Array(Ge * ge), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new se;
        for (const Ne of (0, Ye.d)("lava")) this.lava[Ne] = 1;
        this.eye = Pe ? new ze(ee, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(ee, Pe) {
        this.frame++;
        const Ne = ee.particlesEnabled();
        if (!Ne && !this.sounds) return void this.reset(ee);
        const Me = this.eye;
        Me && (this.lavaNear || Me.busy) && Me.update(ee, performance.now()) && (this.lastSweepMs = -1 / 0);
        const qe = Ne && this.drawsParticles;
        if (this.dripping && !qe && this.drips.reset(), this.dripping = qe, this.band < 4) this.sweepBand(ee);
        else {
          const Pe = performance.now();
          if (Pe - this.lastSweepMs >= 500) {
            const Ne = ee.getPositionView(this.localPlayerId);
            if (!Ne) return void this.reset(ee);
            this.lastSweepMs = Pe, this.startSweep(Ne), this.sweepBand(ee)
          }
        }
        const ye = Math.min(Pe, 250) / 1e3;
        this.emit(ee, ye, Ne), qe && this.drips.update(ee, ye, this.frame)
      }
      dispose(ee) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(ee)
      }
      reset(ee) {
        var Pe, Ne;
        this.lights.clear(ee), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (Pe = this.eye) || void 0 === Pe || Pe.reset(ee), null === (Ne = this.sounds) || void 0 === Ne || Ne.stop()
      }
      startSweep(ee) {
        var Pe;
        this.x0 = Math.floor(ee[0]) - 8, this.y0 = Math.floor(ee[1]) - 5, this.z0 = Math.floor(ee[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = ee[0], this.ear[1] = ee[1] + pe, this.ear[2] = ee[2], this.feetY = ee[1], this.band = 0, this.lights.bx(this.x0, this.y0, this.z0, ge, 9), this.drips.beginSweep(), null === (Pe = this.sounds) || void 0 === Pe || Pe.beginSweep(ee, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(ee) {
        const {
          ids: Pe,
          heights: Ne,
          next: Me,
          nearNext: qe,
          ear: ye,
          x0: te,
          y0: le
        } = this, se = this.z0 + this.band * Ge, Qe = Math.min(se + Ge, this.z0 + ge), xe = (Qe - se) * ge;
        ee.readColumnTops(te, se, te + ge, Qe, le, le + 9, this.lava, Pe, Ne);
        const Re = ee.drawsLoweredFluidTops();
        for (let He = 0; He < xe; He++) {
          var Le;
          const Qe = Pe[He];
          if (0 === Qe) continue;
          this.lavaSeen = !0;
          const xe = te + He % ge,
            me = Ne[He],
            he = se + Math.floor(He / ge);
          if (this.lights.add(xe, le, me, he), this.dripping && this.drips.consider(ee, xe, me, he), !ee.isBlockInLoadedChunk(xe, me + 1, he) || 0 !== ee.getBlockId(xe, me + 1, he)) continue;
          null === (Le = this.sounds) || void 0 === Le || Le.offer(xe, me, he, Qe), this.seen++;
          const ue = this.seen <= re ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Xe = me + 1 - (Re ? (this.fluidColumn[Qe] & Ye.c) / 16 : 0);
          ue < re && yP(Me, ue, xe, me, he, Qe, Xe);
          const de = xe + .5 - ye[0],
            Ve = he + .5 - ye[2],
            Fe = Math.max(Math.abs(Xe - ye[1]), Math.abs(Xe - this.feetY));
          if (de * de + Fe * Fe + Ve * Ve <= Be * Be) {
            this.nearSeen++;
            const ee = this.nearSeen <= re ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ee < re && yP(qe, ee, xe, me, he, Qe, Xe)
          }
        }
        var me, he, ue;
        (this.band++, 4 === this.band) && (this.lights.finish(ee), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, re), this.next = this.live, this.live = Me, this.nearCount = Math.min(this.nearSeen, re), this.nearNext = this.nearLive, this.nearLive = qe, this.drips.endSweep(), null === (me = this.sounds) || void 0 === me || me.endSweep(ee, Me, this.count, null !== (he = null === (ue = this.eye) || void 0 === ue ? void 0 : ue.isInside) && void 0 !== he && he))
      }
      emit(ee, Pe, Ne) {
        const Me = this.count;
        if (0 === Me) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var qe;
        (this.emberBudget = lP(this.emberBudget, Me, 3, 4, Pe), this.popBudget = lP(this.popBudget, this.nearCount, 14, .5, Pe), this.smokeBudget = lP(this.smokeBudget, Me, 6, .6, Pe), Ne && this.emberBudget >= 1 && this.pickCell(ee, this.live, Me, 0) && this.embers.emit(ee, this.centre, this.frame) && this.emberBudget--, Ne && this.smokeBudget >= 1 && this.pickCell(ee, this.live, Me, 0) && this.smoke.emit(ee, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ee, this.nearLive, this.nearCount, .3) && (!Ne || this.pops.emit(ee, this.centre, this.frame))) && (Ne && this.popSmoke.emit(ee, this.centre, this.frame), null === (qe = this.sounds) || void 0 === qe || qe.pop(ee, this.centre), this.popBudget--)
      }
      pickCell(ee, Pe, Ne, Me) {
        const qe = Math.floor(Math.random() * Ne),
          ye = Pe.xs[qe],
          Ye = Pe.ys[qe],
          te = Pe.zs[qe];
        if (ee.getBlockId(ye, Ye, te) !== Pe.blockIds[qe] || 0 !== ee.getBlockId(ye, Ye + 1, te)) return !1;
        const le = this.centre;
        return le[0] = ye + .5 + Me * (2 * Math.random() - 1), le[1] = Pe.surfaceYs[qe], le[2] = te + .5 + Me * (2 * Math.random() - 1), !0
      }
    }

    function lP(ee, Pe, Ne, Me, qe) {
      return Math.min(ee + Math.min(Pe / Ne, Me) * qe, 2)
    }

    function sP(ee, Pe) {
      let Ne;
      const ye = new tP(ee, new Ae(ee, Pe));
      return {
        onCreate(ee) {
          Ne = ee,
            function() {
              return "undefined" !== typeof window && (ee = (0, qe.isMobile)(), Pe = (0, Me.d)(), ee && null !== Pe && QP.has(Pe));
              var ee, Pe
            }() && ye.drawNoParticles()
        },
        onAfterRender(ee) {
          ye.onAfterRender(Ne, ee)
        },
        onClose() {
          ye.dispose(Ne)
        }
      }
    }
    const QP = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  65841: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      f: () => ye
    });
    const Me = 1 / .6,
      qe = {
        kind: "smokePuff"
      };
    class ye {
      constructor(ee, Pe, Ne) {
        this.style = ee, this.capacity = Pe, this.half = Ne, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ee, Pe, Ne) {
        var Me;
        let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ne === this.lastFrame) return !1;
        if (this.lastFrame = Ne, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ye = null !== (Me = this.particles) && void 0 !== Me ? Me : this.make(ee, Pe, Ne);
        return ye && (ye.moveTo(Pe, this.half), ye.emit(qe)), !0
      }
      make(ee, Pe, Ne) {
        if (Ne - this.failedFrame < this.retryFrames && Ne >= this.failedFrame) return null;
        const ye = ee.createParticles(function(ee, Pe) {
          var Ne;
          const [
            [ye, Ye, te],
            [le, se, Qe]
          ] = ee.colours, [xe, Re] = "number" === typeof ee.alpha ? [ee.alpha, ee.alpha] : ee.alpha, Le = {
            minColor: [ye, Ye, te, xe],
            maxColor: [le, se, Qe, Re]
          }, me = [{
            timeFraction: 0,
            ...Le
          }];
          return ee.hold && me.push({
            timeFraction: ee.hold,
            ...Le
          }), me.push({
            timeFraction: 1,
            minColor: [ye, Ye, te, 0],
            maxColor: [le, se, Qe, 0]
          }), {
            texture: null !== (Ne = ee.texture) && void 0 !== Ne ? Ne : ee.soft ? qe : "square_particle",
            capacity: Pe,
            minLifeTime: ee.life[0] / Me,
            maxLifeTime: ee.life[1] / Me,
            minEmitPower: ee.power[0] * Me,
            maxEmitPower: ee.power[1] * Me,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * Me * Me, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: me,
            blendMode: ee.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pe,
          half: this.half
        });
        return ye.isLive() ? (this.retryFrames = 0, this.particles = ye, ye) : (ye.dispose(), this.failedFrame = Ne, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  7907: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      f: () => Me,
      j: () => ye,
      n: () => le,
      q: () => Ye
    });
    const Me = ["sine", "triangle", "square", "sawtooth"],
      qe = 55,
      ye = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function Ye(ee) {
      return "string" !== typeof ee ? ee : Object.hasOwn(ye, ee) ? ye[ee] : null
    }

    function te(ee, Pe, Ne) {
      return Math.min(Ne, Math.max(Pe, ee))
    }

    function le(ee) {
      const Pe = te(ee.durationMs, 10, 500),
        Ne = te(ee.attackMs, 0, Pe),
        {
          intonation: qe
        } = ee;
      return {
        waveform: Me.includes(ee.waveform) ? ee.waveform : "sine",
        pitchHz: te(ee.pitchHz, 20, 4e3),
        glideSemitones: te(ee.glideSemitones, -24, 24),
        durationMs: Pe,
        attackMs: Ne,
        releaseMs: te(ee.releaseMs, 0, Pe - Ne),
        lowpassHz: null === ee.lowpassHz ? null : te(ee.lowpassHz, 20, 2e4),
        volume: te(ee.volume, 0, 2),
        intonation: {
          variationSemitones: te(qe.variationSemitones, 0, 6),
          declineSemitones: te(qe.declineSemitones, 0, 12),
          questionRiseSemitones: te(qe.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: te(qe.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: te(ee.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);