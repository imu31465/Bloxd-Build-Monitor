export const id = 55;
export const ids = [55, 355];
export const modules = {
  44520: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => WU,
      defaultPackChunkKib: () => DU,
      sendJsHeapCutReport: () => RU,
      startJsHeapCutReport: () => tU
    });
    var nU = eU(926),
      FU = eU(2008),
      OU = eU(2014),
      pU = eU(2011),
      KU = eU(1752),
      TU = eU(1827),
      wU = eU(3094),
      qU = eU(6075),
      uU = eU(22),
      AU = eU(41587),
      lU = eU(44422),
      JU = eU(44514);
    const WU = 9e4;
    let aU, zU = !1;
    const fU = new Map;

    function tU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      zU || (zU = !0, (0, qU.i)() && ((0, KU.e)("resource", (UU => {
        HU(UU.name, UU.decodedBodySize)
      })), uU.m.subscribe("gameJoined", (() => {
        clearTimeout(aU)
      })), uU.m.subscribe("gamePlayable", (() => {
        clearTimeout(aU), aU = setTimeout(RU, WU)
      })), null !== UU && (aU = setTimeout(RU, Math.max(0, WU - (performance.now() - UU))))))
    }

    function HU(UU, jU) {
      const eU = UU.split("?")[0];
      var nU;
      eU.endsWith(".js") && void 0 !== jU && Number.isFinite(jU) && fU.set(eU, Math.max(null !== (nU = fU.get(eU)) && void 0 !== nU ? nU : 0, jU))
    }

    function DU() {
      var UU;
      if (null === (0, wU.p)()) return 0;
      for (const nU of performance.getEntriesByType("resource")) HU(nU.name, nU.decodedBodySize);
      const jU = (null !== (UU = (0, wU.b)()) && void 0 !== UU ? UU : []).filter((UU => UU.endsWith(".js")));
      let eU = 0;
      for (const [nU, FU] of fU) {
        (jU.length > 0 ? jU.some((UU => nU.endsWith(UU))) : nU.includes("defaultTexturePack")) && (eU += FU)
      }
      return 0 === eU ? null : Math.round(eU / 1024)
    }

    function RU() {
      const UU = (0, lU.d)();
      if (null === UU || null === (0, TU.d)().websocketUrl) return;
      const jU = (0, FU.e)(),
        eU = (UU, eU) => {
          (0, OU.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: UU,
            durationMs: (0, pU.b)(eU, nU.Y),
            ...jU
          })
        },
        KU = DU();
      null !== KU && eU("default_pack_chunk_kib", KU), eU("icon_pack_kib", (0, JU.iconPackKib)()), eU("footprint_estimate_mib", Math.round(UU / AU.g))
    }
  },
  39306: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      g: () => OU,
      k: () => pU
    });
    var nU = eU(39137);
    let FU = null;

    function OU(UU) {
      FU = null === UU ? null : {
        ...UU
      }
    }

    function pU(UU) {
      return null === FU ? UU : {
        horizontal: Math.min(UU.horizontal, FU.horizontal),
        vertical: Math.min(UU.vertical, FU.vertical)
      }
    }

    function KU(UU) {
      const [jU, eU] = (0, nU.e)(UU);
      return null === FU ? [jU, eU] : [Math.max(UU[0], Math.min(jU, FU.horizontal)), Math.max(UU[1], Math.min(eU, FU.vertical))]
    }
  },
  41587: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      g: () => FU,
      i: () => OU
    });
    const nU = 1024,
      FU = 1024 * nU;

    function OU(UU) {
      return (UU / FU).toFixed(1)
    }
  },
  44343: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU,
      g: () => KU,
      j: () => qU,
      l: () => pU,
      p: () => TU,
      q: () => uU
    });
    var nU = eU(5924);
    let FU = null,
      OU = null;

    function pU(UU, jU) {
      return FU = UU, OU = null, TU(jU), () => {
        FU === UU && (FU = null, OU = null)
      }
    }

    function KU() {
      return null === OU ? null : {
        ...OU
      }
    }

    function TU(UU) {
      var jU;
      null !== (jU = FU) && void 0 !== jU && jU(UU) && (OU = {
        ...UU
      })
    }
    const wU = 1;

    function qU() {
      return function(UU, jU) {
        return null === UU ? jU : null === jU ? UU : Math.min(UU, jU)
      }("undefined" === typeof location ? null : function(UU) {
        const jU = new URLSearchParams(UU).get("renderDistanceMax");
        if (null === jU || !/^\d{1,2}$/.test(jU)) return null;
        const eU = Number(jU);
        return eU >= 1 && eU <= 64 ? eU : null
      }(location.search), (0, nU.p)() ? wU : null)
    }

    function uU(UU, jU) {
      return null === jU ? UU : {
        horizontal: Math.min(UU.horizontal, jU),
        vertical: UU.vertical
      }
    }

    function AU(UU, jU) {
      return null === jU ? UU : uU(null !== UU && void 0 !== UU ? UU : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, jU)
    }
  },
  41996: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      d: () => OU,
      g: () => pU
    });
    var nU = eU(41587);
    const FU = {
      horizontal: 2,
      vertical: 2
    };

    function OU(UU) {
      return UU()
    }

    function pU(UU, jU) {
      return null === jU ? UU : {
        horizontal: Math.min(UU.horizontal, jU.horizontal),
        vertical: Math.min(UU.vertical, jU.vertical)
      }
    }
    class KU {
      constructor(UU, jU, eU, nU) {
        let OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = UU, this.signals = jU, this.clock = eU, this.onCeiling = nU, this.log = OU, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = UU => this.pacing() || this.held ? new Promise(((jU, eU) => {
          this.queue.push((() => {
            let nU;
            try {
              nU = UU()
            } catch (FU) {
              nU = Promise.reject(FU)
            }
            return nU.then(jU, eU)
          })), this.pump()
        })) : UU(), this.ceiling = UU ? {
          ...FU
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const UU = this.reachableTarget();
        this.setCeiling(null !== UU && TU(FU, UU) ? null : {
          ...FU
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (UU ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(UU) {
        this.target = {
          ...UU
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
          generation: UU
        } = this;
        return jU => UU !== this.generation ? new Promise((() => {})) : this.pace(jU)
      }
      check() {
        if (null === this.joinedAt) return;
        const UU = this.clock.now(),
          jU = UU - this.joinedAt,
          eU = jU >= 36e4,
          nU = eU ? !this.gcHigh() : this.calm();
        jU >= 3e4 && this.signals.markBaseline(), UU - this.lastLogAt >= 3e4 && (this.lastLogAt = UU, this.logState(jU)), !this.loadsReleased && jU >= 18e4 && nU && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(jU/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: FU
        } = this, OU = this.reachableTarget(), pU = this.signals.sheds() > this.shedsAtJoin;
        if (pU && null !== FU && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(jU/1e3)} s after the join`)), null !== FU && null !== OU && !pU && nU && jU >= 9e4 && UU - this.lastStepAt >= 3e4) {
          var KU;
          const nU = function(UU, jU) {
            return UU.horizontal < jU.horizontal ? {
              horizontal: UU.horizontal + 1,
              vertical: UU.vertical
            } : UU.vertical < jU.vertical ? {
              horizontal: UU.horizontal,
              vertical: UU.vertical + 1
            } : null
          }(FU, OU);
          null === nU ? (this.lastStepAt = UU, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(jU/1e3)} s after the join`)) : (eU || (null !== (KU = this.signals.headroomBytes()) && void 0 !== KU ? KU : 1) > 0) && (this.lastStepAt = UU, this.rings++, this.setCeiling(TU(nU, OU) ? null : nU), this.log(`ring ${this.rings} up: render distance [${nU.horizontal}, ${nU.vertical}] of [${OU.horizontal}, ${OU.vertical}], ${Math.round(jU/1e3)} s after the join${eU?" (backstop)":""}`))
        }
        var wU;
        if (this.loadsReleased && (null === this.ceiling || pU)) return this.log(`done ${Math.round(jU/1e3)} s after the join: rings ${this.rings}`), null === (wU = this.stopCheck) || void 0 === wU || wU.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var UU;
        null === (UU = this.stopCheck) || void 0 === UU || UU.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(UU) {
        const jU = this.signals.gc(),
          eU = this.signals.headroomBytes(),
          FU = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(UU/1e3)} s: rings ${this.rings}, ceiling ${FU}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===jU?"-":jU.full30s}${!0===(null===jU||void 0===jU?void 0:jU.high)?" high":""}, headroom ` + (null === eU ? "-" : `${Math.round(eU/nU.g)} MiB`))
      }
      snapshot() {
        var UU, jU;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (UU = null === (jU = this.ceiling) || void 0 === jU ? void 0 : jU.horizontal) && void 0 !== UU ? UU : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const UU = this.signals.gc();
        return null === UU || UU.full30s <= 1 && !UU.high
      }
      gcHigh() {
        var UU;
        return !0 === (null === (UU = this.signals.gc()) || void 0 === UU ? void 0 : UU.high)
      }
      setCeiling(UU) {
        this.ceiling = UU, this.onCeiling(null === UU ? null : {
          ...UU
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var UU, jU, eU;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (UU = this.stopCheck) || void 0 === UU || UU.call(this), this.stopCheck = null, null !== this.ceiling && (jU = this.ceiling, eU = FU, jU.horizontal === eU.horizontal && jU.vertical === eU.vertical) || this.setCeiling({
          ...FU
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
        const UU = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!UU || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const UU = this.clock.now();
            if (this.pressureSince ??= UU, UU - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const UU = this.queue.shift();
          if (void 0 === UU) return;
          this.start(UU)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var UU;
        null === (UU = this.stopPump) || void 0 === UU || UU.call(this), this.stopPump = null
      }
      start(UU) {
        this.running++;
        const {
          generation: jU
        } = this;
        let eU = !1,
          nU = null;
        const FU = () => {
          var UU;
          eU || (eU = !0, null === (UU = nU) || void 0 === UU || UU(), jU === this.generation && (this.running--, this.pump()))
        };
        nU = this.clock.after(1e4, FU), UU().finally(FU)
      }
    }

    function TU(UU, jU) {
      return jU.horizontal <= UU.horizontal && jU.vertical <= UU.vertical
    }
  },
  44422: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => JU,
      d: () => AU,
      h: () => uU,
      i: () => lU
    });
    var nU = eU(6121),
      FU = eU(39306),
      OU = eU(6098),
      pU = eU(44343),
      KU = eU(41996);
    let TU = null,
      wU = null,
      qU = null;

    function uU(UU) {
      TU = UU, wU = null
    }

    function AU() {
      var UU, jU;
      return null !== (UU = null === (jU = TU) || void 0 === jU ? void 0 : jU.footprint()) && void 0 !== UU ? UU : null
    }

    function lU() {
      var UU;
      TU = null, wU = null, null === (UU = qU) || void 0 === UU || UU.sessionStopped()
    }

    function JU() {
      return qU ??= new KU.c((0, OU.l)(), {
        gc: () => {
          const UU = (0, nU.c)();
          return null === UU ? null : {
            full30s: UU.fullGcs30s(),
            high: null !== UU.highEpisode()
          }
        },
        resetBaseline: () => {
          wU = null
        },
        markBaseline: () => {
          wU ??= AU()
        },
        headroomBytes: () => {
          const UU = AU();
          return null === UU || null === wU ? null : wU + (0, OU.i)() - UU
        },
        sheds: () => {
          var UU, jU;
          return null !== (UU = null === (jU = TU) || void 0 === jU ? void 0 : jU.sheds()) && void 0 !== UU ? UU : 0
        },
        reachable: FU.k
      }, {
        now: () => performance.now(),
        after: (UU, jU) => {
          const eU = setTimeout(jU, UU);
          return () => {
            clearTimeout(eU)
          }
        }
      }, (() => {
        const UU = (0, pU.g)();
        null !== UU && (0, pU.p)(UU)
      }), (UU => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${UU}`)
      })), qU
    }
  },
  44514: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      iconPackKib: () => AU,
      loadIconPack: () => TU,
      packedBlockTexture: () => qU,
      packedItemSprite: () => uU
    });
    let nU = null,
      FU = null,
      OU = null;
    const pU = new Map,
      KU = new Set;

    function TU() {
      const UU = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return OU ??= (async () => {
        const jU = await fetch(`${eU.p}${UU}`, {
          priority: "low"
        });
        if (!jU.ok) throw new Error(`HTTP ${jU.status}`);
        const OU = await jU.blob(),
          pU = new DataView(await OU.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          KU = JSON.parse(await OU.slice(4, 4 + pU).text());
        let TU = 4 + pU;
        const wU = UU => {
            const jU = new Map;
            for (const [eU, nU] of UU) jU.set(eU, {
              start: TU,
              end: TU + nU
            }), TU += nU;
            return jU
          },
          qU = wU(KU.blocks),
          uU = wU(KU.items);
        if (TU !== OU.size) throw new Error(`its header lists ${TU} bytes of its ${OU.size}`);
        return nU = OU, FU = {
          blocks: qU,
          items: uU
        }, !0
      })().catch((UU => (OU = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", UU), !1))), OU
    }

    function wU(UU, jU, eU) {
      if (null === eU) return null;
      const OU = `${UU}/${jU}`;
      if (null === nU || null === FU) return KU.add(OU), eU;
      const TU = pU.get(OU);
      if (void 0 !== TU) return TU;
      const wU = FU[UU].get(jU);
      if (void 0 === wU || KU.has(OU)) return eU;
      const qU = URL.createObjectURL(nU.slice(wU.start, wU.end, "image/png"));
      return pU.set(OU, qU), qU
    }

    function qU(UU, jU) {
      return wU("blocks", UU, jU)
    }

    function uU(UU, jU) {
      return wU("items", UU, jU)
    }

    function AU() {
      return null === nU ? 0 : Math.round(nU.size / 1024)
    }
  },
  39137: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = eU(938);

    function FU(UU) {
      return [Math.max(nU.g.maxChunkHorizAddDistance, UU[0]), Math.max(nU.g.maxChunkVertAddDistance, UU[1])]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);