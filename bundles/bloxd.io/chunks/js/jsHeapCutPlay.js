export const id = 55;
export const ids = [55, 353];
export const modules = {
  44601: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => DI,
      defaultPackChunkKib: () => ZI,
      sendJsHeapCutReport: () => KI,
      startJsHeapCutReport: () => qI
    });
    var pI = iI(946),
      rI = iI(2051),
      mI = iI(2063),
      EI = iI(2054),
      gI = iI(1765),
      wI = iI(1829),
      MI = iI(3053),
      uI = iI(6030),
      xI = iI(19),
      kI = iI(41565),
      eI = iI(44487),
      PI = iI(44597);
    const DI = 9e4;
    let LI, XI = !1;
    const HI = new Map;

    function qI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      XI || (XI = !0, (0, uI.h)() && ((0, gI.d)("resource", (II => {
        hI(II.name, II.decodedBodySize)
      })), xI.p.subscribe("gameJoined", (() => {
        clearTimeout(LI)
      })), xI.p.subscribe("gamePlayable", (() => {
        clearTimeout(LI), LI = setTimeout(KI, DI)
      })), null !== II && (LI = setTimeout(KI, Math.max(0, DI - (performance.now() - II))))))
    }

    function hI(II, JI) {
      const iI = II.split("?")[0];
      var pI;
      iI.endsWith(".js") && void 0 !== JI && Number.isFinite(JI) && HI.set(iI, Math.max(null !== (pI = HI.get(iI)) && void 0 !== pI ? pI : 0, JI))
    }

    function ZI() {
      var II;
      if (null === (0, MI.p)()) return 0;
      for (const pI of performance.getEntriesByType("resource")) hI(pI.name, pI.decodedBodySize);
      const JI = (null !== (II = (0, MI.c)()) && void 0 !== II ? II : []).filter((II => II.endsWith(".js")));
      let iI = 0;
      for (const [pI, rI] of HI) {
        (JI.length > 0 ? JI.some((II => pI.endsWith(II))) : pI.includes("defaultTexturePack")) && (iI += rI)
      }
      return 0 === iI ? null : Math.round(iI / 1024)
    }

    function KI() {
      const II = (0, eI.c)();
      if (null === II || null === (0, wI.c)().websocketUrl) return;
      const JI = (0, rI.d)(),
        iI = (II, iI) => {
          (0, mI.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: II,
            durationMs: (0, EI.c)(iI, pI.kb),
            ...JI
          })
        },
        gI = ZI();
      null !== gI && iI("default_pack_chunk_kib", gI), iI("icon_pack_kib", (0, PI.iconPackKib)()), iI("footprint_estimate_mib", Math.round(II / kI.f))
    }
  },
  38902: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      i: () => mI,
      l: () => EI
    });
    var pI = iI(38592);
    let rI = null;

    function mI(II) {
      rI = null === II ? null : {
        ...II
      }
    }

    function EI(II) {
      return null === rI ? II : {
        horizontal: Math.min(II.horizontal, rI.horizontal),
        vertical: Math.min(II.vertical, rI.vertical)
      }
    }

    function gI(II) {
      const [JI, iI] = (0, pI.e)(II);
      return null === rI ? [JI, iI] : [Math.max(II[0], Math.min(JI, rI.horizontal)), Math.max(II[1], Math.min(iI, rI.vertical))]
    }
  },
  41565: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      f: () => rI,
      j: () => mI
    });
    const pI = 1024,
      rI = 1024 * pI;

    function mI(II) {
      return (II / rI).toFixed(1)
    }
  },
  44398: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI,
      e: () => gI,
      h: () => uI,
      l: () => EI,
      m: () => wI,
      p: () => xI
    });
    var pI = iI(5879);
    let rI = null,
      mI = null;

    function EI(II, JI) {
      return rI = II, mI = null, wI(JI), () => {
        rI === II && (rI = null, mI = null)
      }
    }

    function gI() {
      return null === mI ? null : {
        ...mI
      }
    }

    function wI(II) {
      var JI;
      null !== (JI = rI) && void 0 !== JI && JI(II) && (mI = {
        ...II
      })
    }
    const MI = 1;

    function uI() {
      return function(II, JI) {
        return null === II ? JI : null === JI ? II : Math.min(II, JI)
      }("undefined" === typeof location ? null : function(II) {
        const JI = new URLSearchParams(II).get("renderDistanceMax");
        if (null === JI || !/^\d{1,2}$/.test(JI)) return null;
        const iI = Number(JI);
        return iI >= 1 && iI <= 64 ? iI : null
      }(location.search), (0, pI.m)() ? MI : null)
    }

    function xI(II, JI) {
      return null === JI ? II : {
        horizontal: Math.min(II.horizontal, JI),
        vertical: II.vertical
      }
    }

    function kI(II, JI) {
      return null === JI ? II : xI(null !== II && void 0 !== II ? II : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, JI)
    }
  },
  41991: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      g: () => mI,
      h: () => EI
    });
    var pI = iI(41565);
    const rI = {
      horizontal: 2,
      vertical: 2
    };

    function mI(II) {
      return II()
    }

    function EI(II, JI) {
      return null === JI ? II : {
        horizontal: Math.min(II.horizontal, JI.horizontal),
        vertical: Math.min(II.vertical, JI.vertical)
      }
    }
    class gI {
      constructor(II, JI, iI, pI) {
        let mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = II, this.signals = JI, this.clock = iI, this.onCeiling = pI, this.log = mI, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = II => this.pacing() || this.held ? new Promise(((JI, iI) => {
          this.queue.push((() => {
            let pI;
            try {
              pI = II()
            } catch (rI) {
              pI = Promise.reject(rI)
            }
            return pI.then(JI, iI)
          })), this.pump()
        })) : II(), this.ceiling = II ? {
          ...rI
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const II = this.reachableTarget();
        this.setCeiling(null !== II && wI(rI, II) ? null : {
          ...rI
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (II ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(II) {
        this.target = {
          ...II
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
          generation: II
        } = this;
        return JI => II !== this.generation ? new Promise((() => {})) : this.pace(JI)
      }
      check() {
        if (null === this.joinedAt) return;
        const II = this.clock.now(),
          JI = II - this.joinedAt,
          iI = JI >= 36e4,
          pI = iI ? !this.gcHigh() : this.calm();
        JI >= 3e4 && this.signals.markBaseline(), II - this.lastLogAt >= 3e4 && (this.lastLogAt = II, this.logState(JI)), !this.loadsReleased && JI >= 18e4 && pI && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(JI/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: rI
        } = this, mI = this.reachableTarget(), EI = this.signals.sheds() > this.shedsAtJoin;
        if (EI && null !== rI && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(JI/1e3)} s after the join`)), null !== rI && null !== mI && !EI && pI && JI >= 9e4 && II - this.lastStepAt >= 3e4) {
          var gI;
          const pI = function(II, JI) {
            return II.horizontal < JI.horizontal ? {
              horizontal: II.horizontal + 1,
              vertical: II.vertical
            } : II.vertical < JI.vertical ? {
              horizontal: II.horizontal,
              vertical: II.vertical + 1
            } : null
          }(rI, mI);
          null === pI ? (this.lastStepAt = II, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(JI/1e3)} s after the join`)) : (iI || (null !== (gI = this.signals.headroomBytes()) && void 0 !== gI ? gI : 1) > 0) && (this.lastStepAt = II, this.rings++, this.setCeiling(wI(pI, mI) ? null : pI), this.log(`ring ${this.rings} up: render distance [${pI.horizontal}, ${pI.vertical}] of [${mI.horizontal}, ${mI.vertical}], ${Math.round(JI/1e3)} s after the join${iI?" (backstop)":""}`))
        }
        var MI;
        if (this.loadsReleased && (null === this.ceiling || EI)) return this.log(`done ${Math.round(JI/1e3)} s after the join: rings ${this.rings}`), null === (MI = this.stopCheck) || void 0 === MI || MI.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var II;
        null === (II = this.stopCheck) || void 0 === II || II.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(II) {
        const JI = this.signals.gc(),
          iI = this.signals.headroomBytes(),
          rI = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(II/1e3)} s: rings ${this.rings}, ceiling ${rI}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===JI?"-":JI.full30s}${!0===(null===JI||void 0===JI?void 0:JI.high)?" high":""}, headroom ` + (null === iI ? "-" : `${Math.round(iI/pI.f)} MiB`))
      }
      snapshot() {
        var II, JI;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (II = null === (JI = this.ceiling) || void 0 === JI ? void 0 : JI.horizontal) && void 0 !== II ? II : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const II = this.signals.gc();
        return null === II || II.full30s <= 1 && !II.high
      }
      gcHigh() {
        var II;
        return !0 === (null === (II = this.signals.gc()) || void 0 === II ? void 0 : II.high)
      }
      setCeiling(II) {
        this.ceiling = II, this.onCeiling(null === II ? null : {
          ...II
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var II, JI, iI;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (II = this.stopCheck) || void 0 === II || II.call(this), this.stopCheck = null, null !== this.ceiling && (JI = this.ceiling, iI = rI, JI.horizontal === iI.horizontal && JI.vertical === iI.vertical) || this.setCeiling({
          ...rI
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
        const II = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!II || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const II = this.clock.now();
            if (this.pressureSince ??= II, II - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const II = this.queue.shift();
          if (void 0 === II) return;
          this.start(II)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var II;
        null === (II = this.stopPump) || void 0 === II || II.call(this), this.stopPump = null
      }
      start(II) {
        this.running++;
        const {
          generation: JI
        } = this;
        let iI = !1,
          pI = null;
        const rI = () => {
          var II;
          iI || (iI = !0, null === (II = pI) || void 0 === II || II(), JI === this.generation && (this.running--, this.pump()))
        };
        pI = this.clock.after(1e4, rI), II().finally(rI)
      }
    }

    function wI(II, JI) {
      return JI.horizontal <= II.horizontal && JI.vertical <= II.vertical
    }
  },
  44487: (II, JI, iI) => {
    iI.d(JI, {
      b: () => PI,
      c: () => kI,
      d: () => xI,
      h: () => eI
    });
    var pI = iI(6083),
      rI = iI(38902),
      mI = iI(6054),
      EI = iI(44398),
      gI = iI(41991);
    let wI = null,
      MI = null,
      uI = null;

    function xI(II) {
      wI = II, MI = null
    }

    function kI() {
      var II, JI;
      return null !== (II = null === (JI = wI) || void 0 === JI ? void 0 : JI.footprint()) && void 0 !== II ? II : null
    }

    function eI() {
      var II;
      wI = null, MI = null, null === (II = uI) || void 0 === II || II.sessionStopped()
    }

    function PI() {
      return uI ??= new gI.e((0, mI.j)(), {
        gc: () => {
          const II = (0, pI.b)();
          return null === II ? null : {
            full30s: II.fullGcs30s(),
            high: null !== II.highEpisode()
          }
        },
        resetBaseline: () => {
          MI = null
        },
        markBaseline: () => {
          MI ??= kI()
        },
        headroomBytes: () => {
          const II = kI();
          return null === II || null === MI ? null : MI + (0, mI.g)() - II
        },
        sheds: () => {
          var II, JI;
          return null !== (II = null === (JI = wI) || void 0 === JI ? void 0 : JI.sheds()) && void 0 !== II ? II : 0
        },
        reachable: rI.l
      }, {
        now: () => performance.now(),
        after: (II, JI) => {
          const iI = setTimeout(JI, II);
          return () => {
            clearTimeout(iI)
          }
        }
      }, (() => {
        const II = (0, EI.e)();
        null !== II && (0, EI.m)(II)
      }), (II => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${II}`)
      })), uI
    }
  },
  44597: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      iconPackKib: () => kI,
      loadIconPack: () => wI,
      packedBlockTexture: () => uI,
      packedItemSprite: () => xI
    });
    let pI = null,
      rI = null,
      mI = null;
    const EI = new Map,
      gI = new Set;

    function wI() {
      const II = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return mI ??= (async () => {
        const JI = await fetch(`${iI.p}${II}`, {
          priority: "low"
        });
        if (!JI.ok) throw new Error(`HTTP ${JI.status}`);
        const mI = await JI.blob(),
          EI = new DataView(await mI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          gI = JSON.parse(await mI.slice(4, 4 + EI).text());
        let wI = 4 + EI;
        const MI = II => {
            const JI = new Map;
            for (const [iI, pI] of II) JI.set(iI, {
              start: wI,
              end: wI + pI
            }), wI += pI;
            return JI
          },
          uI = MI(gI.blocks),
          xI = MI(gI.items);
        if (wI !== mI.size) throw new Error(`its header lists ${wI} bytes of its ${mI.size}`);
        return pI = mI, rI = {
          blocks: uI,
          items: xI
        }, !0
      })().catch((II => (mI = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", II), !1))), mI
    }

    function MI(II, JI, iI) {
      if (null === iI) return null;
      const mI = `${II}/${JI}`;
      if (null === pI || null === rI) return gI.add(mI), iI;
      const wI = EI.get(mI);
      if (void 0 !== wI) return wI;
      const MI = rI[II].get(JI);
      if (void 0 === MI || gI.has(mI)) return iI;
      const uI = URL.createObjectURL(pI.slice(MI.start, MI.end, "image/png"));
      return EI.set(mI, uI), uI
    }

    function uI(II, JI) {
      return MI("blocks", II, JI)
    }

    function xI(II, JI) {
      return MI("items", II, JI)
    }

    function kI() {
      return null === pI ? 0 : Math.round(pI.size / 1024)
    }
  },
  38592: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    var pI = iI(955);

    function rI(II) {
      return [Math.max(pI.g.maxChunkHorizAddDistance, II[0]), Math.max(pI.g.maxChunkVertAddDistance, II[1])]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);