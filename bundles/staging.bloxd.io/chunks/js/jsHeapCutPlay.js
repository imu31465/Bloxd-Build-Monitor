export const id = 55;
export const ids = [55, 357];
export const modules = {
  44106: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => he,
      defaultPackChunkKib: () => Fe,
      sendJsHeapCutReport: () => Se,
      startJsHeapCutReport: () => de
    });
    var Me = Ne(916),
      qe = Ne(1995),
      ye = Ne(2e3),
      Ye = Ne(1998),
      te = Ne(1747),
      le = Ne(1818),
      se = Ne(3053),
      Qe = Ne(6005),
      xe = Ne(29),
      Re = Ne(41098),
      Le = Ne(44008),
      me = Ne(44098);
    const he = 9e4;
    let ue, He = !1;
    const Xe = new Map;

    function de() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      He || (He = !0, (0, Qe.l)() && ((0, te.d)("resource", (ee => {
        Ve(ee.name, ee.decodedBodySize)
      })), xe.l.subscribe("gameJoined", (() => {
        clearTimeout(ue)
      })), xe.l.subscribe("gamePlayable", (() => {
        clearTimeout(ue), ue = setTimeout(Se, he)
      })), null !== ee && (ue = setTimeout(Se, Math.max(0, he - (performance.now() - ee))))))
    }

    function Ve(ee, Pe) {
      const Ne = ee.split("?")[0];
      var Me;
      Ne.endsWith(".js") && void 0 !== Pe && Number.isFinite(Pe) && Xe.set(Ne, Math.max(null !== (Me = Xe.get(Ne)) && void 0 !== Me ? Me : 0, Pe))
    }

    function Fe() {
      var ee;
      if (null === (0, se.l)()) return 0;
      for (const Me of performance.getEntriesByType("resource")) Ve(Me.name, Me.decodedBodySize);
      const Pe = (null !== (ee = (0, se.c)()) && void 0 !== ee ? ee : []).filter((ee => ee.endsWith(".js")));
      let Ne = 0;
      for (const [Me, qe] of Xe) {
        (Pe.length > 0 ? Pe.some((ee => Me.endsWith(ee))) : Me.includes("defaultTexturePack")) && (Ne += qe)
      }
      return 0 === Ne ? null : Math.round(Ne / 1024)
    }

    function Se() {
      const ee = (0, Le.g)();
      if (null === ee || null === (0, le.e)().websocketUrl) return;
      const Pe = (0, qe.e)(),
        Ne = (ee, Ne) => {
          (0, ye.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: ee,
            durationMs: (0, Ye.b)(Ne, Me.nb),
            ...Pe
          })
        },
        te = Fe();
      null !== te && Ne("default_pack_chunk_kib", te), Ne("icon_pack_kib", (0, me.iconPackKib)()), Ne("footprint_estimate_mib", Math.round(ee / Re.d))
    }
  },
  38832: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      f: () => ye,
      g: () => Ye
    });
    var Me = Ne(38650);
    let qe = null;

    function ye(ee) {
      qe = null === ee ? null : {
        ...ee
      }
    }

    function Ye(ee) {
      return null === qe ? ee : {
        horizontal: Math.min(ee.horizontal, qe.horizontal),
        vertical: Math.min(ee.vertical, qe.vertical)
      }
    }

    function te(ee) {
      const [Pe, Ne] = (0, Me.c)(ee);
      return null === qe ? [Pe, Ne] : [Math.max(ee[0], Math.min(Pe, qe.horizontal)), Math.max(ee[1], Math.min(Ne, qe.vertical))]
    }
  },
  41098: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      d: () => qe,
      f: () => ye
    });
    const Me = 1024,
      qe = 1024 * Me;

    function ye(ee) {
      return (ee / qe).toFixed(1)
    }
  },
  43924: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re,
      f: () => te,
      h: () => Qe,
      i: () => Ye,
      j: () => le,
      k: () => xe
    });
    var Me = Ne(5858);
    let qe = null,
      ye = null;

    function Ye(ee, Pe) {
      return qe = ee, ye = null, le(Pe), () => {
        qe === ee && (qe = null, ye = null)
      }
    }

    function te() {
      return null === ye ? null : {
        ...ye
      }
    }

    function le(ee) {
      var Pe;
      null !== (Pe = qe) && void 0 !== Pe && Pe(ee) && (ye = {
        ...ee
      })
    }
    const se = 1;

    function Qe() {
      return function(ee, Pe) {
        return null === ee ? Pe : null === Pe ? ee : Math.min(ee, Pe)
      }("undefined" === typeof location ? null : function(ee) {
        const Pe = new URLSearchParams(ee).get("renderDistanceMax");
        if (null === Pe || !/^\d{1,2}$/.test(Pe)) return null;
        const Ne = Number(Pe);
        return Ne >= 1 && Ne <= 64 ? Ne : null
      }(location.search), (0, Me.k)() ? se : null)
    }

    function xe(ee, Pe) {
      return null === Pe ? ee : {
        horizontal: Math.min(ee.horizontal, Pe),
        vertical: ee.vertical
      }
    }

    function Re(ee, Pe) {
      return null === Pe ? ee : xe(null !== ee && void 0 !== ee ? ee : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Pe)
    }
  },
  41545: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      f: () => ye,
      g: () => Ye
    });
    var Me = Ne(41098);
    const qe = {
      horizontal: 2,
      vertical: 2
    };

    function ye(ee) {
      return ee()
    }

    function Ye(ee, Pe) {
      return null === Pe ? ee : {
        horizontal: Math.min(ee.horizontal, Pe.horizontal),
        vertical: Math.min(ee.vertical, Pe.vertical)
      }
    }
    class te {
      constructor(ee, Pe, Ne, Me) {
        let ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ee, this.signals = Pe, this.clock = Ne, this.onCeiling = Me, this.log = ye, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ee => this.pacing() || this.held ? new Promise(((Pe, Ne) => {
          this.queue.push((() => {
            let Me;
            try {
              Me = ee()
            } catch (qe) {
              Me = Promise.reject(qe)
            }
            return Me.then(Pe, Ne)
          })), this.pump()
        })) : ee(), this.ceiling = ee ? {
          ...qe
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ee = this.reachableTarget();
        this.setCeiling(null !== ee && le(qe, ee) ? null : {
          ...qe
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ee ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ee) {
        this.target = {
          ...ee
        }
      }
      distanceCeiling() {
        return null === this.ceiling ? null : {
          ...this.ceiling
        }
      }
      pacing() {
        return null !== this.joinedAt && this.viewed && !this.loadsReleased
      }
      get waiting() {
        return this.queue.length
      }
      sessionStopped() {
        this.queue.length > 0 && this.log(`${this.queue.length} waiting loads dropped: the session stopped`), this.queue.length = 0, this.held = !1, this.generation++, this.running = 0, this.draining = !1, this.pressureSince = null, this.cancelPump(), null !== this.joinedAt && this.endPacing()
      }
      sessionPace() {
        const {
          generation: ee
        } = this;
        return Pe => ee !== this.generation ? new Promise((() => {})) : this.pace(Pe)
      }
      check() {
        if (null === this.joinedAt) return;
        const ee = this.clock.now(),
          Pe = ee - this.joinedAt,
          Ne = Pe >= 36e4,
          Me = Ne ? !this.gcHigh() : this.calm();
        Pe >= 3e4 && this.signals.markBaseline(), ee - this.lastLogAt >= 3e4 && (this.lastLogAt = ee, this.logState(Pe)), !this.loadsReleased && Pe >= 18e4 && Me && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Pe/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: qe
        } = this, ye = this.reachableTarget(), Ye = this.signals.sheds() > this.shedsAtJoin;
        if (Ye && null !== qe && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(Pe/1e3)} s after the join`)), null !== qe && null !== ye && !Ye && Me && Pe >= 9e4 && ee - this.lastStepAt >= 3e4) {
          var te;
          const Me = function(ee, Pe) {
            return ee.horizontal < Pe.horizontal ? {
              horizontal: ee.horizontal + 1,
              vertical: ee.vertical
            } : ee.vertical < Pe.vertical ? {
              horizontal: ee.horizontal,
              vertical: ee.vertical + 1
            } : null
          }(qe, ye);
          null === Me ? (this.lastStepAt = ee, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(Pe/1e3)} s after the join`)) : (Ne || (null !== (te = this.signals.headroomBytes()) && void 0 !== te ? te : 1) > 0) && (this.lastStepAt = ee, this.rings++, this.setCeiling(le(Me, ye) ? null : Me), this.log(`ring ${this.rings} up: render distance [${Me.horizontal}, ${Me.vertical}] of [${ye.horizontal}, ${ye.vertical}], ${Math.round(Pe/1e3)} s after the join${Ne?" (backstop)":""}`))
        }
        var se;
        if (this.loadsReleased && (null === this.ceiling || Ye)) return this.log(`done ${Math.round(Pe/1e3)} s after the join: rings ${this.rings}`), null === (se = this.stopCheck) || void 0 === se || se.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ee;
        null === (ee = this.stopCheck) || void 0 === ee || ee.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ee) {
        const Pe = this.signals.gc(),
          Ne = this.signals.headroomBytes(),
          qe = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ee/1e3)} s: rings ${this.rings}, ceiling ${qe}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Pe?"-":Pe.full30s}${!0===(null===Pe||void 0===Pe?void 0:Pe.high)?" high":""}, headroom ` + (null === Ne ? "-" : `${Math.round(Ne/Me.d)} MiB`))
      }
      snapshot() {
        var ee, Pe;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ee = null === (Pe = this.ceiling) || void 0 === Pe ? void 0 : Pe.horizontal) && void 0 !== ee ? ee : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ee = this.signals.gc();
        return null === ee || ee.full30s <= 1 && !ee.high
      }
      gcHigh() {
        var ee;
        return !0 === (null === (ee = this.signals.gc()) || void 0 === ee ? void 0 : ee.high)
      }
      setCeiling(ee) {
        this.ceiling = ee, this.onCeiling(null === ee ? null : {
          ...ee
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ee, Pe, Ne;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ee = this.stopCheck) || void 0 === ee || ee.call(this), this.stopCheck = null, null !== this.ceiling && (Pe = this.ceiling, Ne = qe, Pe.horizontal === Ne.horizontal && Pe.vertical === Ne.vertical) || this.setCeiling({
          ...qe
        })
      }
      drainBacklog() {
        this.held = !1, this.draining = this.queue.length > 0, this.pump()
      }
      reachableTarget() {
        return null === this.target ? null : this.signals.reachable(this.target)
      }
      pump() {
        if (this.cancelPump(), this.held) return;
        const ee = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ee || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ee = this.clock.now();
            if (this.pressureSince ??= ee, ee - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ee = this.queue.shift();
          if (void 0 === ee) return;
          this.start(ee)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ee;
        null === (ee = this.stopPump) || void 0 === ee || ee.call(this), this.stopPump = null
      }
      start(ee) {
        this.running++;
        const {
          generation: Pe
        } = this;
        let Ne = !1,
          Me = null;
        const qe = () => {
          var ee;
          Ne || (Ne = !0, null === (ee = Me) || void 0 === ee || ee(), Pe === this.generation && (this.running--, this.pump()))
        };
        Me = this.clock.after(1e4, qe), ee().finally(qe)
      }
    }

    function le(ee, Pe) {
      return Pe.horizontal <= ee.horizontal && Pe.vertical <= ee.vertical
    }
  },
  44008: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => me,
      g: () => Re,
      i: () => xe,
      j: () => Le
    });
    var Me = Ne(6037),
      qe = Ne(38832),
      ye = Ne(6016),
      Ye = Ne(43924),
      te = Ne(41545);
    let le = null,
      se = null,
      Qe = null;

    function xe(ee) {
      le = ee, se = null
    }

    function Re() {
      var ee, Pe;
      return null !== (ee = null === (Pe = le) || void 0 === Pe ? void 0 : Pe.footprint()) && void 0 !== ee ? ee : null
    }

    function Le() {
      var ee;
      le = null, se = null, null === (ee = Qe) || void 0 === ee || ee.sessionStopped()
    }

    function me() {
      return Qe ??= new te.e((0, ye.o)(), {
        gc: () => {
          const ee = (0, Me.d)();
          return null === ee ? null : {
            full30s: ee.fullGcs30s(),
            high: null !== ee.highEpisode()
          }
        },
        resetBaseline: () => {
          se = null
        },
        markBaseline: () => {
          se ??= Re()
        },
        headroomBytes: () => {
          const ee = Re();
          return null === ee || null === se ? null : se + (0, ye.l)() - ee
        },
        sheds: () => {
          var ee, Pe;
          return null !== (ee = null === (Pe = le) || void 0 === Pe ? void 0 : Pe.sheds()) && void 0 !== ee ? ee : 0
        },
        reachable: qe.g
      }, {
        now: () => performance.now(),
        after: (ee, Pe) => {
          const Ne = setTimeout(Pe, ee);
          return () => {
            clearTimeout(Ne)
          }
        }
      }, (() => {
        const ee = (0, Ye.f)();
        null !== ee && (0, Ye.j)(ee)
      }), (ee => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ee}`)
      })), Qe
    }
  },
  44098: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      iconPackKib: () => Re,
      loadIconPack: () => le,
      packedBlockTexture: () => Qe,
      packedItemSprite: () => xe
    });
    let Me = null,
      qe = null,
      ye = null;
    const Ye = new Map,
      te = new Set;

    function le() {
      const ee = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return ye ??= (async () => {
        const Pe = await fetch(`${Ne.p}${ee}`, {
          priority: "low"
        });
        if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
        const ye = await Pe.blob(),
          Ye = new DataView(await ye.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          te = JSON.parse(await ye.slice(4, 4 + Ye).text());
        let le = 4 + Ye;
        const se = ee => {
            const Pe = new Map;
            for (const [Ne, Me] of ee) Pe.set(Ne, {
              start: le,
              end: le + Me
            }), le += Me;
            return Pe
          },
          Qe = se(te.blocks),
          xe = se(te.items);
        if (le !== ye.size) throw new Error(`its header lists ${le} bytes of its ${ye.size}`);
        return Me = ye, qe = {
          blocks: Qe,
          items: xe
        }, !0
      })().catch((ee => (ye = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ee), !1))), ye
    }

    function se(ee, Pe, Ne) {
      if (null === Ne) return null;
      const ye = `${ee}/${Pe}`;
      if (null === Me || null === qe) return te.add(ye), Ne;
      const le = Ye.get(ye);
      if (void 0 !== le) return le;
      const se = qe[ee].get(Pe);
      if (void 0 === se || te.has(ye)) return Ne;
      const Qe = URL.createObjectURL(Me.slice(se.start, se.end, "image/png"));
      return Ye.set(ye, Qe), Qe
    }

    function Qe(ee, Pe) {
      return se("blocks", ee, Pe)
    }

    function xe(ee, Pe) {
      return se("items", ee, Pe)
    }

    function Re() {
      return null === Me ? 0 : Math.round(Me.size / 1024)
    }
  },
  38650: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(923);

    function qe(ee) {
      return [Math.max(Me.d.maxChunkHorizAddDistance, ee[0]), Math.max(Me.d.maxChunkVertAddDistance, ee[1])]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);