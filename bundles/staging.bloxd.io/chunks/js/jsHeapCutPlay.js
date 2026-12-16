export const id = 55;
export const ids = [55, 353];
export const modules = {
  44092: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => Ew,
      defaultPackChunkKib: () => aw,
      sendJsHeapCutReport: () => Aw,
      startJsHeapCutReport: () => nw
    });
    var Fw = Uw(943),
      Dw = Uw(1980),
      uw = Uw(1993),
      jw = Uw(1987),
      pw = Uw(1713),
      ow = Uw(1784),
      Lw = Uw(3022),
      Kw = Uw(5926),
      tw = Uw(25),
      ew = Uw(41112),
      Qw = Uw(43983),
      hw = Uw(44086);
    const Ew = 9e4;
    let Zw, gw = !1;
    const Ww = new Map;

    function nw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      gw || (gw = !0, (0, Kw.e)() && ((0, pw.d)("resource", (ww => {
        sw(ww.name, ww.decodedBodySize)
      })), tw.l.subscribe("gameJoined", (() => {
        clearTimeout(Zw)
      })), tw.l.subscribe("gamePlayable", (() => {
        clearTimeout(Zw), Zw = setTimeout(Aw, Ew)
      })), null !== ww && (Zw = setTimeout(Aw, Math.max(0, Ew - (performance.now() - ww))))))
    }

    function sw(ww, Pw) {
      const Uw = ww.split("?")[0];
      var Fw;
      Uw.endsWith(".js") && void 0 !== Pw && Number.isFinite(Pw) && Ww.set(Uw, Math.max(null !== (Fw = Ww.get(Uw)) && void 0 !== Fw ? Fw : 0, Pw))
    }

    function aw() {
      var ww;
      if (null === (0, Lw.r)()) return 0;
      for (const Fw of performance.getEntriesByType("resource")) sw(Fw.name, Fw.decodedBodySize);
      const Pw = (null !== (ww = (0, Lw.e)()) && void 0 !== ww ? ww : []).filter((ww => ww.endsWith(".js")));
      let Uw = 0;
      for (const [Fw, Dw] of Ww) {
        (Pw.length > 0 ? Pw.some((ww => Fw.endsWith(ww))) : Fw.includes("defaultTexturePack")) && (Uw += Dw)
      }
      return 0 === Uw ? null : Math.round(Uw / 1024)
    }

    function Aw() {
      const ww = (0, Qw.i)();
      if (null === ww || null === (0, ow.e)().websocketUrl) return;
      const Pw = (0, Dw.e)(),
        Uw = (ww, Uw) => {
          (0, uw.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: ww,
            durationMs: (0, jw.e)(Uw, Fw.db),
            ...Pw
          })
        },
        pw = aw();
      null !== pw && Uw("default_pack_chunk_kib", pw), Uw("icon_pack_kib", (0, hw.iconPackKib)()), Uw("footprint_estimate_mib", Math.round(ww / ew.f))
    }
  },
  38527: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      e: () => uw,
      g: () => jw
    });
    var Fw = Uw(38255);
    let Dw = null;

    function uw(ww) {
      Dw = null === ww ? null : {
        ...ww
      }
    }

    function jw(ww) {
      return null === Dw ? ww : {
        horizontal: Math.min(ww.horizontal, Dw.horizontal),
        vertical: Math.min(ww.vertical, Dw.vertical)
      }
    }

    function pw(ww) {
      const [Pw, Uw] = (0, Fw.c)(ww);
      return null === Dw ? [Pw, Uw] : [Math.max(ww[0], Math.min(Pw, Dw.horizontal)), Math.max(ww[1], Math.min(Uw, Dw.vertical))]
    }
  },
  41112: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      f: () => Dw,
      g: () => uw
    });
    const Fw = 1024,
      Dw = 1024 * Fw;

    function uw(ww) {
      return (ww / Dw).toFixed(1)
    }
  },
  43885: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ew,
      d: () => pw,
      e: () => Kw,
      h: () => jw,
      j: () => ow,
      n: () => tw
    });
    var Fw = Uw(5790);
    let Dw = null,
      uw = null;

    function jw(ww, Pw) {
      return Dw = ww, uw = null, ow(Pw), () => {
        Dw === ww && (Dw = null, uw = null)
      }
    }

    function pw() {
      return null === uw ? null : {
        ...uw
      }
    }

    function ow(ww) {
      var Pw;
      null !== (Pw = Dw) && void 0 !== Pw && Pw(ww) && (uw = {
        ...ww
      })
    }
    const Lw = 1;

    function Kw() {
      return function(ww, Pw) {
        return null === ww ? Pw : null === Pw ? ww : Math.min(ww, Pw)
      }("undefined" === typeof location ? null : function(ww) {
        const Pw = new URLSearchParams(ww).get("renderDistanceMax");
        if (null === Pw || !/^\d{1,2}$/.test(Pw)) return null;
        const Uw = Number(Pw);
        return Uw >= 1 && Uw <= 64 ? Uw : null
      }(location.search), (0, Fw.i)() ? Lw : null)
    }

    function tw(ww, Pw) {
      return null === Pw ? ww : {
        horizontal: Math.min(ww.horizontal, Pw),
        vertical: ww.vertical
      }
    }

    function ew(ww, Pw) {
      return null === Pw ? ww : tw(null !== ww && void 0 !== ww ? ww : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Pw)
    }
  },
  41525: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      f: () => uw,
      h: () => jw
    });
    var Fw = Uw(41112);
    const Dw = {
      horizontal: 2,
      vertical: 2
    };

    function uw(ww) {
      return ww()
    }

    function jw(ww, Pw) {
      return null === Pw ? ww : {
        horizontal: Math.min(ww.horizontal, Pw.horizontal),
        vertical: Math.min(ww.vertical, Pw.vertical)
      }
    }
    class pw {
      constructor(ww, Pw, Uw, Fw) {
        let uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ww, this.signals = Pw, this.clock = Uw, this.onCeiling = Fw, this.log = uw, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ww => this.pacing() || this.held ? new Promise(((Pw, Uw) => {
          this.queue.push((() => {
            let Fw;
            try {
              Fw = ww()
            } catch (Dw) {
              Fw = Promise.reject(Dw)
            }
            return Fw.then(Pw, Uw)
          })), this.pump()
        })) : ww(), this.ceiling = ww ? {
          ...Dw
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ww = this.reachableTarget();
        this.setCeiling(null !== ww && ow(Dw, ww) ? null : {
          ...Dw
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ww ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ww) {
        this.target = {
          ...ww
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
          generation: ww
        } = this;
        return Pw => ww !== this.generation ? new Promise((() => {})) : this.pace(Pw)
      }
      check() {
        if (null === this.joinedAt) return;
        const ww = this.clock.now(),
          Pw = ww - this.joinedAt,
          Uw = Pw >= 36e4,
          Fw = Uw ? !this.gcHigh() : this.calm();
        Pw >= 3e4 && this.signals.markBaseline(), ww - this.lastLogAt >= 3e4 && (this.lastLogAt = ww, this.logState(Pw)), !this.loadsReleased && Pw >= 18e4 && Fw && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Pw/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Dw
        } = this, uw = this.reachableTarget(), jw = this.signals.sheds() > this.shedsAtJoin;
        if (jw && null !== Dw && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(Pw/1e3)} s after the join`)), null !== Dw && null !== uw && !jw && Fw && Pw >= 9e4 && ww - this.lastStepAt >= 3e4) {
          var pw;
          const Fw = function(ww, Pw) {
            return ww.horizontal < Pw.horizontal ? {
              horizontal: ww.horizontal + 1,
              vertical: ww.vertical
            } : ww.vertical < Pw.vertical ? {
              horizontal: ww.horizontal,
              vertical: ww.vertical + 1
            } : null
          }(Dw, uw);
          null === Fw ? (this.lastStepAt = ww, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(Pw/1e3)} s after the join`)) : (Uw || (null !== (pw = this.signals.headroomBytes()) && void 0 !== pw ? pw : 1) > 0) && (this.lastStepAt = ww, this.rings++, this.setCeiling(ow(Fw, uw) ? null : Fw), this.log(`ring ${this.rings} up: render distance [${Fw.horizontal}, ${Fw.vertical}] of [${uw.horizontal}, ${uw.vertical}], ${Math.round(Pw/1e3)} s after the join${Uw?" (backstop)":""}`))
        }
        var Lw;
        if (this.loadsReleased && (null === this.ceiling || jw)) return this.log(`done ${Math.round(Pw/1e3)} s after the join: rings ${this.rings}`), null === (Lw = this.stopCheck) || void 0 === Lw || Lw.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ww;
        null === (ww = this.stopCheck) || void 0 === ww || ww.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ww) {
        const Pw = this.signals.gc(),
          Uw = this.signals.headroomBytes(),
          Dw = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ww/1e3)} s: rings ${this.rings}, ceiling ${Dw}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Pw?"-":Pw.full30s}${!0===(null===Pw||void 0===Pw?void 0:Pw.high)?" high":""}, headroom ` + (null === Uw ? "-" : `${Math.round(Uw/Fw.f)} MiB`))
      }
      snapshot() {
        var ww, Pw;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ww = null === (Pw = this.ceiling) || void 0 === Pw ? void 0 : Pw.horizontal) && void 0 !== ww ? ww : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ww = this.signals.gc();
        return null === ww || ww.full30s <= 1 && !ww.high
      }
      gcHigh() {
        var ww;
        return !0 === (null === (ww = this.signals.gc()) || void 0 === ww ? void 0 : ww.high)
      }
      setCeiling(ww) {
        this.ceiling = ww, this.onCeiling(null === ww ? null : {
          ...ww
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ww, Pw, Uw;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ww = this.stopCheck) || void 0 === ww || ww.call(this), this.stopCheck = null, null !== this.ceiling && (Pw = this.ceiling, Uw = Dw, Pw.horizontal === Uw.horizontal && Pw.vertical === Uw.vertical) || this.setCeiling({
          ...Dw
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
        const ww = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ww || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ww = this.clock.now();
            if (this.pressureSince ??= ww, ww - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ww = this.queue.shift();
          if (void 0 === ww) return;
          this.start(ww)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ww;
        null === (ww = this.stopPump) || void 0 === ww || ww.call(this), this.stopPump = null
      }
      start(ww) {
        this.running++;
        const {
          generation: Pw
        } = this;
        let Uw = !1,
          Fw = null;
        const Dw = () => {
          var ww;
          Uw || (Uw = !0, null === (ww = Fw) || void 0 === ww || ww(), Pw === this.generation && (this.running--, this.pump()))
        };
        Fw = this.clock.after(1e4, Dw), ww().finally(Dw)
      }
    }

    function ow(ww, Pw) {
      return Pw.horizontal <= ww.horizontal && Pw.vertical <= ww.vertical
    }
  },
  43983: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => hw,
      i: () => ew,
      j: () => tw,
      k: () => Qw
    });
    var Fw = Uw(5962),
      Dw = Uw(38527),
      uw = Uw(5945),
      jw = Uw(43885),
      pw = Uw(41525);
    let ow = null,
      Lw = null,
      Kw = null;

    function tw(ww) {
      ow = ww, Lw = null
    }

    function ew() {
      var ww, Pw;
      return null !== (ww = null === (Pw = ow) || void 0 === Pw ? void 0 : Pw.footprint()) && void 0 !== ww ? ww : null
    }

    function Qw() {
      var ww;
      ow = null, Lw = null, null === (ww = Kw) || void 0 === ww || ww.sessionStopped()
    }

    function hw() {
      return Kw ??= new pw.c((0, uw.h)(), {
        gc: () => {
          const ww = (0, Fw.b)();
          return null === ww ? null : {
            full30s: ww.fullGcs30s(),
            high: null !== ww.highEpisode()
          }
        },
        resetBaseline: () => {
          Lw = null
        },
        markBaseline: () => {
          Lw ??= ew()
        },
        headroomBytes: () => {
          const ww = ew();
          return null === ww || null === Lw ? null : Lw + (0, uw.g)() - ww
        },
        sheds: () => {
          var ww, Pw;
          return null !== (ww = null === (Pw = ow) || void 0 === Pw ? void 0 : Pw.sheds()) && void 0 !== ww ? ww : 0
        },
        reachable: Dw.g
      }, {
        now: () => performance.now(),
        after: (ww, Pw) => {
          const Uw = setTimeout(Pw, ww);
          return () => {
            clearTimeout(Uw)
          }
        }
      }, (() => {
        const ww = (0, jw.d)();
        null !== ww && (0, jw.j)(ww)
      }), (ww => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ww}`)
      })), Kw
    }
  },
  44086: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      iconPackKib: () => ew,
      loadIconPack: () => ow,
      packedBlockTexture: () => Kw,
      packedItemSprite: () => tw
    });
    let Fw = null,
      Dw = null,
      uw = null;
    const jw = new Map,
      pw = new Set;

    function ow() {
      const ww = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return uw ??= (async () => {
        const Pw = await fetch(`${Uw.p}${ww}`, {
          priority: "low"
        });
        if (!Pw.ok) throw new Error(`HTTP ${Pw.status}`);
        const uw = await Pw.blob(),
          jw = new DataView(await uw.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          pw = JSON.parse(await uw.slice(4, 4 + jw).text());
        let ow = 4 + jw;
        const Lw = ww => {
            const Pw = new Map;
            for (const [Uw, Fw] of ww) Pw.set(Uw, {
              start: ow,
              end: ow + Fw
            }), ow += Fw;
            return Pw
          },
          Kw = Lw(pw.blocks),
          tw = Lw(pw.items);
        if (ow !== uw.size) throw new Error(`its header lists ${ow} bytes of its ${uw.size}`);
        return Fw = uw, Dw = {
          blocks: Kw,
          items: tw
        }, !0
      })().catch((ww => (uw = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ww), !1))), uw
    }

    function Lw(ww, Pw, Uw) {
      if (null === Uw) return null;
      const uw = `${ww}/${Pw}`;
      if (null === Fw || null === Dw) return pw.add(uw), Uw;
      const ow = jw.get(uw);
      if (void 0 !== ow) return ow;
      const Lw = Dw[ww].get(Pw);
      if (void 0 === Lw || pw.has(uw)) return Uw;
      const Kw = URL.createObjectURL(Fw.slice(Lw.start, Lw.end, "image/png"));
      return jw.set(uw, Kw), Kw
    }

    function Kw(ww, Pw) {
      return Lw("blocks", ww, Pw)
    }

    function tw(ww, Pw) {
      return Lw("items", ww, Pw)
    }

    function ew() {
      return null === Fw ? 0 : Math.round(Fw.size / 1024)
    }
  },
  38255: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(958);

    function Dw(ww) {
      return [Math.max(Fw.h.maxChunkHorizAddDistance, ww[0]), Math.max(Fw.h.maxChunkVertAddDistance, ww[1])]
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);