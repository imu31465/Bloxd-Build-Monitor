export const id = 54;
export const ids = [54, 351];
export const modules = {
  45107: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => Jk,
      defaultPackChunkKib: () => Uk,
      sendJsHeapCutReport: () => Rk,
      startJsHeapCutReport: () => Ak
    });
    var Xk = Ck(891),
      Sk = Ck(2050),
      Tk = Ck(2056),
      wk = Ck(2053),
      ik = Ck(1727),
      Gk = Ck(1808),
      Vk = Ck(3193),
      Yk = Ck(6550),
      dk = Ck(26),
      uk = Ck(42255),
      Kk = Ck(45035),
      Qk = Ck(45105);
    const Jk = 9e4;
    let Pk, xk = !1;
    const ck = new Map;

    function Ak() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      xk || (xk = !0, (0, Yk.g)() && ((0, ik.d)("resource", (kk => {
        yk(kk.name, kk.decodedBodySize)
      })), dk.k.subscribe("gameJoined", (() => {
        clearTimeout(Pk)
      })), dk.k.subscribe("gamePlayable", (() => {
        clearTimeout(Pk), Pk = setTimeout(Rk, Jk)
      })), null !== kk && (Pk = setTimeout(Rk, Math.max(0, Jk - (performance.now() - kk))))))
    }

    function yk(kk, ek) {
      const Ck = kk.split("?")[0];
      var Xk;
      Ck.endsWith(".js") && void 0 !== ek && Number.isFinite(ek) && ck.set(Ck, Math.max(null !== (Xk = ck.get(Ck)) && void 0 !== Xk ? Xk : 0, ek))
    }

    function Uk() {
      var kk;
      if (null === (0, Vk.r)()) return 0;
      for (const Xk of performance.getEntriesByType("resource")) yk(Xk.name, Xk.decodedBodySize);
      const ek = (null !== (kk = (0, Vk.c)()) && void 0 !== kk ? kk : []).filter((kk => kk.endsWith(".js")));
      let Ck = 0;
      for (const [Xk, Sk] of ck) {
        (ek.length > 0 ? ek.some((kk => Xk.endsWith(kk))) : Xk.includes("defaultTexturePack")) && (Ck += Sk)
      }
      return 0 === Ck ? null : Math.round(Ck / 1024)
    }

    function Rk() {
      const kk = (0, Kk.d)();
      if (null === kk || null === (0, Gk.c)().websocketUrl) return;
      const ek = (0, Sk.b)(),
        Ck = (kk, Ck) => {
          (0, Tk.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: kk,
            durationMs: (0, wk.d)(Ck, Xk.xb),
            ...ek
          })
        },
        ik = Uk();
      null !== ik && Ck("default_pack_chunk_kib", ik), Ck("icon_pack_kib", (0, Qk.iconPackKib)()), Ck("footprint_estimate_mib", Math.round(kk / uk.g))
    }
  },
  40034: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      g: () => Tk,
      h: () => wk
    });
    var Xk = Ck(39878);
    let Sk = null;

    function Tk(kk) {
      Sk = null === kk ? null : {
        ...kk
      }
    }

    function wk(kk) {
      return null === Sk ? kk : {
        horizontal: Math.min(kk.horizontal, Sk.horizontal),
        vertical: Math.min(kk.vertical, Sk.vertical)
      }
    }

    function ik(kk) {
      const [ek, Ck] = (0, Xk.e)(kk);
      return null === Sk ? [ek, Ck] : [Math.max(kk[0], Math.min(ek, Sk.horizontal)), Math.max(kk[1], Math.min(Ck, Sk.vertical))]
    }
  },
  42255: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Sk,
      j: () => Tk
    });
    const Xk = 1024,
      Sk = 1024 * Xk;

    function Tk(kk) {
      return (kk / Sk).toFixed(1)
    }
  },
  44899: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => uk,
      g: () => ik,
      j: () => Yk,
      l: () => wk,
      o: () => Gk,
      r: () => dk
    });
    var Xk = Ck(6506);
    let Sk = null,
      Tk = null;

    function wk(kk, ek) {
      return Sk = kk, Tk = null, Gk(ek), () => {
        Sk === kk && (Sk = null, Tk = null)
      }
    }

    function ik() {
      return null === Tk ? null : {
        ...Tk
      }
    }

    function Gk(kk) {
      var ek;
      null !== (ek = Sk) && void 0 !== ek && ek(kk) && (Tk = {
        ...kk
      })
    }
    const Vk = 1;

    function Yk() {
      return function(kk, ek) {
        return null === kk ? ek : null === ek ? kk : Math.min(kk, ek)
      }("undefined" === typeof location ? null : function(kk) {
        const ek = new URLSearchParams(kk).get("renderDistanceMax");
        if (null === ek || !/^\d{1,2}$/.test(ek)) return null;
        const Ck = Number(ek);
        return Ck >= 1 && Ck <= 64 ? Ck : null
      }(location.search), (0, Xk.h)() ? Vk : null)
    }

    function dk(kk, ek) {
      return null === ek ? kk : {
        horizontal: Math.min(kk.horizontal, ek),
        vertical: kk.vertical
      }
    }

    function uk(kk, ek) {
      return null === ek ? kk : dk(null !== kk && void 0 !== kk ? kk : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, ek)
    }
  },
  42661: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Tk,
      k: () => wk
    });
    var Xk = Ck(42255);
    const Sk = {
      horizontal: 2,
      vertical: 2
    };

    function Tk(kk) {
      return kk()
    }

    function wk(kk, ek) {
      return null === ek ? kk : {
        horizontal: Math.min(kk.horizontal, ek.horizontal),
        vertical: Math.min(kk.vertical, ek.vertical)
      }
    }
    class ik {
      constructor(kk, ek, Ck, Xk) {
        let Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = kk, this.signals = ek, this.clock = Ck, this.onCeiling = Xk, this.log = Tk, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = kk => this.pacing() || this.held ? new Promise(((ek, Ck) => {
          this.queue.push((() => {
            let Xk;
            try {
              Xk = kk()
            } catch (Sk) {
              Xk = Promise.reject(Sk)
            }
            return Xk.then(ek, Ck)
          })), this.pump()
        })) : kk(), this.ceiling = kk ? {
          ...Sk
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const kk = this.reachableTarget();
        this.setCeiling(null !== kk && Gk(Sk, kk) ? null : {
          ...Sk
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
        return ek => kk !== this.generation ? new Promise((() => {})) : this.pace(ek)
      }
      check() {
        if (null === this.joinedAt) return;
        const kk = this.clock.now(),
          ek = kk - this.joinedAt,
          Ck = ek >= 36e4,
          Xk = Ck ? !this.gcHigh() : this.calm();
        ek >= 3e4 && this.signals.markBaseline(), kk - this.lastLogAt >= 3e4 && (this.lastLogAt = kk, this.logState(ek)), !this.loadsReleased && ek >= 18e4 && Xk && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(ek/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Sk
        } = this, Tk = this.reachableTarget(), wk = this.signals.sheds() > this.shedsAtJoin;
        if (wk && null !== Sk && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(ek/1e3)} s after the join`)), null !== Sk && null !== Tk && !wk && Xk && ek >= 9e4 && kk - this.lastStepAt >= 3e4) {
          var ik;
          const Xk = function(kk, ek) {
            return kk.horizontal < ek.horizontal ? {
              horizontal: kk.horizontal + 1,
              vertical: kk.vertical
            } : kk.vertical < ek.vertical ? {
              horizontal: kk.horizontal,
              vertical: kk.vertical + 1
            } : null
          }(Sk, Tk);
          null === Xk ? (this.lastStepAt = kk, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(ek/1e3)} s after the join`)) : (Ck || (null !== (ik = this.signals.headroomBytes()) && void 0 !== ik ? ik : 1) > 0) && (this.lastStepAt = kk, this.rings++, this.setCeiling(Gk(Xk, Tk) ? null : Xk), this.log(`ring ${this.rings} up: render distance [${Xk.horizontal}, ${Xk.vertical}] of [${Tk.horizontal}, ${Tk.vertical}], ${Math.round(ek/1e3)} s after the join${Ck?" (backstop)":""}`))
        }
        var Vk;
        if (this.loadsReleased && (null === this.ceiling || wk)) return this.log(`done ${Math.round(ek/1e3)} s after the join: rings ${this.rings}`), null === (Vk = this.stopCheck) || void 0 === Vk || Vk.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var kk;
        null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(kk) {
        const ek = this.signals.gc(),
          Ck = this.signals.headroomBytes(),
          Sk = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(kk/1e3)} s: rings ${this.rings}, ceiling ${Sk}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===ek?"-":ek.full30s}${!0===(null===ek||void 0===ek?void 0:ek.high)?" high":""}, headroom ` + (null === Ck ? "-" : `${Math.round(Ck/Xk.g)} MiB`))
      }
      snapshot() {
        var kk, ek;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (kk = null === (ek = this.ceiling) || void 0 === ek ? void 0 : ek.horizontal) && void 0 !== kk ? kk : -1,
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
        var kk, ek, Ck;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = null, null !== this.ceiling && (ek = this.ceiling, Ck = Sk, ek.horizontal === Ck.horizontal && ek.vertical === Ck.vertical) || this.setCeiling({
          ...Sk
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
          generation: ek
        } = this;
        let Ck = !1,
          Xk = null;
        const Sk = () => {
          var kk;
          Ck || (Ck = !0, null === (kk = Xk) || void 0 === kk || kk(), ek === this.generation && (this.running--, this.pump()))
        };
        Xk = this.clock.after(1e4, Sk), kk().finally(Sk)
      }
    }

    function Gk(kk, ek) {
      return ek.horizontal <= kk.horizontal && ek.vertical <= kk.vertical
    }
  },
  45035: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Qk,
      d: () => uk,
      h: () => dk,
      l: () => Kk
    });
    var Xk = Ck(6600),
      Sk = Ck(40034),
      Tk = Ck(6584),
      wk = Ck(44899),
      ik = Ck(42661);
    let Gk = null,
      Vk = null,
      Yk = null;

    function dk(kk) {
      Gk = kk, Vk = null
    }

    function uk() {
      var kk, ek;
      return null !== (kk = null === (ek = Gk) || void 0 === ek ? void 0 : ek.footprint()) && void 0 !== kk ? kk : null
    }

    function Kk() {
      var kk;
      Gk = null, Vk = null, null === (kk = Yk) || void 0 === kk || kk.sessionStopped()
    }

    function Qk() {
      return Yk ??= new ik.d((0, Tk.f)(), {
        gc: () => {
          const kk = (0, Xk.b)();
          return null === kk ? null : {
            full30s: kk.fullGcs30s(),
            high: null !== kk.highEpisode()
          }
        },
        resetBaseline: () => {
          Vk = null
        },
        markBaseline: () => {
          Vk ??= uk()
        },
        headroomBytes: () => {
          const kk = uk();
          return null === kk || null === Vk ? null : Vk + (0, Tk.e)() - kk
        },
        sheds: () => {
          var kk, ek;
          return null !== (kk = null === (ek = Gk) || void 0 === ek ? void 0 : ek.sheds()) && void 0 !== kk ? kk : 0
        },
        reachable: Sk.h
      }, {
        now: () => performance.now(),
        after: (kk, ek) => {
          const Ck = setTimeout(ek, kk);
          return () => {
            clearTimeout(Ck)
          }
        }
      }, (() => {
        const kk = (0, wk.g)();
        null !== kk && (0, wk.o)(kk)
      }), (kk => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${kk}`)
      })), Yk
    }
  },
  45105: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      iconPackKib: () => uk,
      loadIconPack: () => Gk,
      packedBlockTexture: () => Yk,
      packedItemSprite: () => dk
    });
    let Xk = null,
      Sk = null,
      Tk = null;
    const wk = new Map,
      ik = new Set;

    function Gk() {
      const kk = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Tk ??= (async () => {
        const ek = await fetch(`${Ck.p}${kk}`, {
          priority: "low"
        });
        if (!ek.ok) throw new Error(`HTTP ${ek.status}`);
        const Tk = await ek.blob(),
          wk = new DataView(await Tk.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          ik = JSON.parse(await Tk.slice(4, 4 + wk).text());
        let Gk = 4 + wk;
        const Vk = kk => {
            const ek = new Map;
            for (const [Ck, Xk] of kk) ek.set(Ck, {
              start: Gk,
              end: Gk + Xk
            }), Gk += Xk;
            return ek
          },
          Yk = Vk(ik.blocks),
          dk = Vk(ik.items);
        if (Gk !== Tk.size) throw new Error(`its header lists ${Gk} bytes of its ${Tk.size}`);
        return Xk = Tk, Sk = {
          blocks: Yk,
          items: dk
        }, !0
      })().catch((kk => (Tk = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", kk), !1))), Tk
    }

    function Vk(kk, ek, Ck) {
      if (null === Ck) return null;
      const Tk = `${kk}/${ek}`;
      if (null === Xk || null === Sk) return ik.add(Tk), Ck;
      const Gk = wk.get(Tk);
      if (void 0 !== Gk) return Gk;
      const Vk = Sk[kk].get(ek);
      if (void 0 === Vk || ik.has(Tk)) return Ck;
      const Yk = URL.createObjectURL(Xk.slice(Vk.start, Vk.end, "image/png"));
      return wk.set(Tk, Yk), Yk
    }

    function Yk(kk, ek) {
      return Vk("blocks", kk, ek)
    }

    function dk(kk, ek) {
      return Vk("items", kk, ek)
    }

    function uk() {
      return null === Xk ? 0 : Math.round(Xk.size / 1024)
    }
  },
  39878: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(900);

    function Sk(kk) {
      return [Math.max(Xk.k.maxChunkHorizAddDistance, kk[0]), Math.max(Xk.k.maxChunkVertAddDistance, kk[1])]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);