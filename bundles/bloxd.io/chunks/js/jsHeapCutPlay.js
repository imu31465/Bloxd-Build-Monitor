export const id = 55;
export const ids = [55, 357];
export const modules = {
  44298: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => Lk,
      defaultPackChunkKib: () => lk,
      sendJsHeapCutReport: () => Sk,
      startJsHeapCutReport: () => Ik
    });
    var rk = jk(920),
      Yk = jk(1998),
      Qk = jk(2009),
      wk = jk(2005),
      Tk = jk(1739),
      ck = jk(1802),
      yk = jk(3031),
      Uk = jk(5975),
      Ak = jk(29),
      Ck = jk(41349),
      Ek = jk(44177),
      Gk = jk(44292);
    const Lk = 9e4;
    let Dk, bk = !1;
    const Bk = new Map;

    function Ik() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      bk || (bk = !0, (0, Uk.g)() && ((0, Tk.d)("resource", (kk => {
        dk(kk.name, kk.decodedBodySize)
      })), Ak.l.subscribe("gameJoined", (() => {
        clearTimeout(Dk)
      })), Ak.l.subscribe("gamePlayable", (() => {
        clearTimeout(Dk), Dk = setTimeout(Sk, Lk)
      })), null !== kk && (Dk = setTimeout(Sk, Math.max(0, Lk - (performance.now() - kk))))))
    }

    function dk(kk, Rk) {
      const jk = kk.split("?")[0];
      var rk;
      jk.endsWith(".js") && void 0 !== Rk && Number.isFinite(Rk) && Bk.set(jk, Math.max(null !== (rk = Bk.get(jk)) && void 0 !== rk ? rk : 0, Rk))
    }

    function lk() {
      var kk;
      if (null === (0, yk.p)()) return 0;
      for (const rk of performance.getEntriesByType("resource")) dk(rk.name, rk.decodedBodySize);
      const Rk = (null !== (kk = (0, yk.c)()) && void 0 !== kk ? kk : []).filter((kk => kk.endsWith(".js")));
      let jk = 0;
      for (const [rk, Yk] of Bk) {
        (Rk.length > 0 ? Rk.some((kk => rk.endsWith(kk))) : rk.includes("defaultTexturePack")) && (jk += Yk)
      }
      return 0 === jk ? null : Math.round(jk / 1024)
    }

    function Sk() {
      const kk = (0, Ek.h)();
      if (null === kk || null === (0, ck.e)().websocketUrl) return;
      const Rk = (0, Yk.b)(),
        jk = (kk, jk) => {
          (0, Qk.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: kk,
            durationMs: (0, wk.d)(jk, rk.hb),
            ...Rk
          })
        },
        Tk = lk();
      null !== Tk && jk("default_pack_chunk_kib", Tk), jk("icon_pack_kib", (0, Gk.iconPackKib)()), jk("footprint_estimate_mib", Math.round(kk / Ck.d))
    }
  },
  39026: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => Qk,
      g: () => wk
    });
    var rk = jk(38874);
    let Yk = null;

    function Qk(kk) {
      Yk = null === kk ? null : {
        ...kk
      }
    }

    function wk(kk) {
      return null === Yk ? kk : {
        horizontal: Math.min(kk.horizontal, Yk.horizontal),
        vertical: Math.min(kk.vertical, Yk.vertical)
      }
    }

    function Tk(kk) {
      const [Rk, jk] = (0, rk.d)(kk);
      return null === Yk ? [Rk, jk] : [Math.max(kk[0], Math.min(Rk, Yk.horizontal)), Math.max(kk[1], Math.min(jk, Yk.vertical))]
    }
  },
  41349: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      d: () => Yk,
      f: () => Qk
    });
    const rk = 1024,
      Yk = 1024 * rk;

    function Qk(kk) {
      return (kk / Yk).toFixed(1)
    }
  },
  44088: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck,
      g: () => Tk,
      h: () => Uk,
      k: () => wk,
      o: () => ck,
      q: () => Ak
    });
    var rk = jk(5832);
    let Yk = null,
      Qk = null;

    function wk(kk, Rk) {
      return Yk = kk, Qk = null, ck(Rk), () => {
        Yk === kk && (Yk = null, Qk = null)
      }
    }

    function Tk() {
      return null === Qk ? null : {
        ...Qk
      }
    }

    function ck(kk) {
      var Rk;
      null !== (Rk = Yk) && void 0 !== Rk && Rk(kk) && (Qk = {
        ...kk
      })
    }
    const yk = 1;

    function Uk() {
      return function(kk, Rk) {
        return null === kk ? Rk : null === Rk ? kk : Math.min(kk, Rk)
      }("undefined" === typeof location ? null : function(kk) {
        const Rk = new URLSearchParams(kk).get("renderDistanceMax");
        if (null === Rk || !/^\d{1,2}$/.test(Rk)) return null;
        const jk = Number(Rk);
        return jk >= 1 && jk <= 64 ? jk : null
      }(location.search), (0, rk.n)() ? yk : null)
    }

    function Ak(kk, Rk) {
      return null === Rk ? kk : {
        horizontal: Math.min(kk.horizontal, Rk),
        vertical: kk.vertical
      }
    }

    function Ck(kk, Rk) {
      return null === Rk ? kk : Ak(null !== kk && void 0 !== kk ? kk : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Rk)
    }
  },
  41768: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      i: () => Qk,
      j: () => wk
    });
    var rk = jk(41349);
    const Yk = {
      horizontal: 2,
      vertical: 2
    };

    function Qk(kk) {
      return kk()
    }

    function wk(kk, Rk) {
      return null === Rk ? kk : {
        horizontal: Math.min(kk.horizontal, Rk.horizontal),
        vertical: Math.min(kk.vertical, Rk.vertical)
      }
    }
    class Tk {
      constructor(kk, Rk, jk, rk) {
        let Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = kk, this.signals = Rk, this.clock = jk, this.onCeiling = rk, this.log = Qk, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = kk => this.pacing() || this.held ? new Promise(((Rk, jk) => {
          this.queue.push((() => {
            let rk;
            try {
              rk = kk()
            } catch (Yk) {
              rk = Promise.reject(Yk)
            }
            return rk.then(Rk, jk)
          })), this.pump()
        })) : kk(), this.ceiling = kk ? {
          ...Yk
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const kk = this.reachableTarget();
        this.setCeiling(null !== kk && ck(Yk, kk) ? null : {
          ...Yk
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (kk ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(kk) {
        this.target = {
          ...kk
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
          generation: kk
        } = this;
        return Rk => kk !== this.generation ? new Promise((() => {})) : this.pace(Rk)
      }
      check() {
        if (null === this.joinedAt) return;
        const kk = this.clock.now(),
          Rk = kk - this.joinedAt,
          jk = Rk >= 36e4,
          rk = jk ? !this.gcHigh() : this.calm();
        Rk >= 3e4 && this.signals.markBaseline(), kk - this.lastLogAt >= 3e4 && (this.lastLogAt = kk, this.logState(Rk)), !this.loadsReleased && Rk >= 18e4 && rk && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Rk/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Yk
        } = this, Qk = this.reachableTarget(), wk = this.signals.sheds() > this.shedsAtJoin;
        if (wk && null !== Yk && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(Rk/1e3)} s after the join`)), null !== Yk && null !== Qk && !wk && rk && Rk >= 9e4 && kk - this.lastStepAt >= 3e4) {
          var Tk;
          const rk = function(kk, Rk) {
            return kk.horizontal < Rk.horizontal ? {
              horizontal: kk.horizontal + 1,
              vertical: kk.vertical
            } : kk.vertical < Rk.vertical ? {
              horizontal: kk.horizontal,
              vertical: kk.vertical + 1
            } : null
          }(Yk, Qk);
          null === rk ? (this.lastStepAt = kk, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(Rk/1e3)} s after the join`)) : (jk || (null !== (Tk = this.signals.headroomBytes()) && void 0 !== Tk ? Tk : 1) > 0) && (this.lastStepAt = kk, this.rings++, this.setCeiling(ck(rk, Qk) ? null : rk), this.log(`ring ${this.rings} up: render distance [${rk.horizontal}, ${rk.vertical}] of [${Qk.horizontal}, ${Qk.vertical}], ${Math.round(Rk/1e3)} s after the join${jk?" (backstop)":""}`))
        }
        var yk;
        if (this.loadsReleased && (null === this.ceiling || wk)) return this.log(`done ${Math.round(Rk/1e3)} s after the join: rings ${this.rings}`), null === (yk = this.stopCheck) || void 0 === yk || yk.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var kk;
        null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(kk) {
        const Rk = this.signals.gc(),
          jk = this.signals.headroomBytes(),
          Yk = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(kk/1e3)} s: rings ${this.rings}, ceiling ${Yk}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Rk?"-":Rk.full30s}${!0===(null===Rk||void 0===Rk?void 0:Rk.high)?" high":""}, headroom ` + (null === jk ? "-" : `${Math.round(jk/rk.d)} MiB`))
      }
      snapshot() {
        var kk, Rk;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (kk = null === (Rk = this.ceiling) || void 0 === Rk ? void 0 : Rk.horizontal) && void 0 !== kk ? kk : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const kk = this.signals.gc();
        return null === kk || kk.full30s <= 1 && !kk.high
      }
      gcHigh() {
        var kk;
        return !0 === (null === (kk = this.signals.gc()) || void 0 === kk ? void 0 : kk.high)
      }
      setCeiling(kk) {
        this.ceiling = kk, this.onCeiling(null === kk ? null : {
          ...kk
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var kk, Rk, jk;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = null, null !== this.ceiling && (Rk = this.ceiling, jk = Yk, Rk.horizontal === jk.horizontal && Rk.vertical === jk.vertical) || this.setCeiling({
          ...Yk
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
        const kk = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!kk || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const kk = this.clock.now();
            if (this.pressureSince ??= kk, kk - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const kk = this.queue.shift();
          if (void 0 === kk) return;
          this.start(kk)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var kk;
        null === (kk = this.stopPump) || void 0 === kk || kk.call(this), this.stopPump = null
      }
      start(kk) {
        this.running++;
        const {
          generation: Rk
        } = this;
        let jk = !1,
          rk = null;
        const Yk = () => {
          var kk;
          jk || (jk = !0, null === (kk = rk) || void 0 === kk || kk(), Rk === this.generation && (this.running--, this.pump()))
        };
        rk = this.clock.after(1e4, Yk), kk().finally(Yk)
      }
    }

    function ck(kk, Rk) {
      return Rk.horizontal <= kk.horizontal && Rk.vertical <= kk.vertical
    }
  },
  44177: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Gk,
      h: () => Ck,
      k: () => Ak,
      l: () => Ek
    });
    var rk = jk(6014),
      Yk = jk(39026),
      Qk = jk(5991),
      wk = jk(44088),
      Tk = jk(41768);
    let ck = null,
      yk = null,
      Uk = null;

    function Ak(kk) {
      ck = kk, yk = null
    }

    function Ck() {
      var kk, Rk;
      return null !== (kk = null === (Rk = ck) || void 0 === Rk ? void 0 : Rk.footprint()) && void 0 !== kk ? kk : null
    }

    function Ek() {
      var kk;
      ck = null, yk = null, null === (kk = Uk) || void 0 === kk || kk.sessionStopped()
    }

    function Gk() {
      return Uk ??= new Tk.e((0, Qk.k)(), {
        gc: () => {
          const kk = (0, rk.b)();
          return null === kk ? null : {
            full30s: kk.fullGcs30s(),
            high: null !== kk.highEpisode()
          }
        },
        resetBaseline: () => {
          yk = null
        },
        markBaseline: () => {
          yk ??= Ck()
        },
        headroomBytes: () => {
          const kk = Ck();
          return null === kk || null === yk ? null : yk + (0, Qk.i)() - kk
        },
        sheds: () => {
          var kk, Rk;
          return null !== (kk = null === (Rk = ck) || void 0 === Rk ? void 0 : Rk.sheds()) && void 0 !== kk ? kk : 0
        },
        reachable: Yk.g
      }, {
        now: () => performance.now(),
        after: (kk, Rk) => {
          const jk = setTimeout(Rk, kk);
          return () => {
            clearTimeout(jk)
          }
        }
      }, (() => {
        const kk = (0, wk.g)();
        null !== kk && (0, wk.o)(kk)
      }), (kk => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${kk}`)
      })), Uk
    }
  },
  44292: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      iconPackKib: () => Ck,
      loadIconPack: () => ck,
      packedBlockTexture: () => Uk,
      packedItemSprite: () => Ak
    });
    let rk = null,
      Yk = null,
      Qk = null;
    const wk = new Map,
      Tk = new Set;

    function ck() {
      const kk = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return Qk ??= (async () => {
        const Rk = await fetch(`${jk.p}${kk}`, {
          priority: "low"
        });
        if (!Rk.ok) throw new Error(`HTTP ${Rk.status}`);
        const Qk = await Rk.blob(),
          wk = new DataView(await Qk.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Tk = JSON.parse(await Qk.slice(4, 4 + wk).text());
        let ck = 4 + wk;
        const yk = kk => {
            const Rk = new Map;
            for (const [jk, rk] of kk) Rk.set(jk, {
              start: ck,
              end: ck + rk
            }), ck += rk;
            return Rk
          },
          Uk = yk(Tk.blocks),
          Ak = yk(Tk.items);
        if (ck !== Qk.size) throw new Error(`its header lists ${ck} bytes of its ${Qk.size}`);
        return rk = Qk, Yk = {
          blocks: Uk,
          items: Ak
        }, !0
      })().catch((kk => (Qk = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", kk), !1))), Qk
    }

    function yk(kk, Rk, jk) {
      if (null === jk) return null;
      const Qk = `${kk}/${Rk}`;
      if (null === rk || null === Yk) return Tk.add(Qk), jk;
      const ck = wk.get(Qk);
      if (void 0 !== ck) return ck;
      const yk = Yk[kk].get(Rk);
      if (void 0 === yk || Tk.has(Qk)) return jk;
      const Uk = URL.createObjectURL(rk.slice(yk.start, yk.end, "image/png"));
      return wk.set(Qk, Uk), Uk
    }

    function Uk(kk, Rk) {
      return yk("blocks", kk, Rk)
    }

    function Ak(kk, Rk) {
      return yk("items", kk, Rk)
    }

    function Ck() {
      return null === rk ? 0 : Math.round(rk.size / 1024)
    }
  },
  38874: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(933);

    function Yk(kk) {
      return [Math.max(rk.e.maxChunkHorizAddDistance, kk[0]), Math.max(rk.e.maxChunkVertAddDistance, kk[1])]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);