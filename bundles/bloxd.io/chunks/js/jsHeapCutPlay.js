export const id = 53;
export const ids = [53, 347];
export const modules = {
  44219: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => hD,
      defaultPackChunkKib: () => fD,
      sendJsHeapCutReport: () => nD,
      startJsHeapCutReport: () => LD
    });
    var kD = FD(861),
      sD = FD(1908),
      UD = FD(1921),
      xD = FD(1915),
      dD = FD(1654),
      uD = FD(1725),
      pD = FD(3034),
      zD = FD(5770),
      jD = FD(22),
      tD = FD(41153),
      eD = FD(44106),
      yD = FD(44217);
    const hD = 9e4;
    let rD, GD = !1;
    const BD = new Map;

    function LD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      GD || (GD = !0, (0, zD.l)() && ((0, dD.e)("resource", (DD => {
        SD(DD.name, DD.decodedBodySize)
      })), jD.h.subscribe("gameJoined", (() => {
        clearTimeout(rD)
      })), jD.h.subscribe("gamePlayable", (() => {
        clearTimeout(rD), rD = setTimeout(nD, hD)
      })), null !== DD && (rD = setTimeout(nD, Math.max(0, hD - (performance.now() - DD))))))
    }

    function SD(DD, JD) {
      const FD = DD.split("?")[0];
      var kD;
      FD.endsWith(".js") && void 0 !== JD && Number.isFinite(JD) && BD.set(FD, Math.max(null !== (kD = BD.get(FD)) && void 0 !== kD ? kD : 0, JD))
    }

    function fD() {
      var DD;
      if (null === (0, pD.q)()) return 0;
      for (const kD of performance.getEntriesByType("resource")) SD(kD.name, kD.decodedBodySize);
      const JD = (null !== (DD = (0, pD.d)()) && void 0 !== DD ? DD : []).filter((DD => DD.endsWith(".js")));
      let FD = 0;
      for (const [kD, sD] of BD) {
        (JD.length > 0 ? JD.some((DD => kD.endsWith(DD))) : kD.includes("defaultTexturePack")) && (FD += sD)
      }
      return 0 === FD ? null : Math.round(FD / 1024)
    }

    function nD() {
      const DD = (0, eD.f)();
      if (null === DD || null === (0, uD.d)().websocketUrl) return;
      const JD = (0, sD.b)(),
        FD = (DD, FD) => {
          (0, UD.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: DD,
            durationMs: (0, xD.d)(FD, kD.cb),
            ...JD
          })
        },
        dD = fD();
      null !== dD && FD("default_pack_chunk_kib", dD), FD("icon_pack_kib", (0, yD.iconPackKib)()), FD("footprint_estimate_mib", Math.round(DD / tD.f))
    }
  },
  38573: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      g: () => UD,
      h: () => xD
    });
    var kD = FD(38239);
    let sD = null;

    function UD(DD) {
      sD = null === DD ? null : {
        ...DD
      }
    }

    function xD(DD) {
      return null === sD ? DD : {
        horizontal: Math.min(DD.horizontal, sD.horizontal),
        vertical: Math.min(DD.vertical, sD.vertical)
      }
    }

    function dD(DD) {
      const [JD, FD] = (0, kD.b)(DD);
      return null === sD ? [JD, FD] : [Math.max(DD[0], Math.min(JD, sD.horizontal)), Math.max(DD[1], Math.min(FD, sD.vertical))]
    }
  },
  41153: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      f: () => sD,
      i: () => UD
    });
    const kD = 1024,
      sD = 1024 * kD;

    function UD(DD) {
      return (DD / sD).toFixed(1)
    }
  },
  44028: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => tD,
      h: () => dD,
      j: () => zD,
      l: () => xD,
      p: () => uD,
      r: () => jD
    });
    var kD = FD(5625);
    let sD = null,
      UD = null;

    function xD(DD, JD) {
      return sD = DD, UD = null, uD(JD), () => {
        sD === DD && (sD = null, UD = null)
      }
    }

    function dD() {
      return null === UD ? null : {
        ...UD
      }
    }

    function uD(DD) {
      var JD;
      null !== (JD = sD) && void 0 !== JD && JD(DD) && (UD = {
        ...DD
      })
    }
    const pD = 1;

    function zD() {
      return function(DD, JD) {
        return null === DD ? JD : null === JD ? DD : Math.min(DD, JD)
      }("undefined" === typeof location ? null : function(DD) {
        const JD = new URLSearchParams(DD).get("renderDistanceMax");
        if (null === JD || !/^\d{1,2}$/.test(JD)) return null;
        const FD = Number(JD);
        return FD >= 1 && FD <= 64 ? FD : null
      }(location.search), (0, kD.o)() ? pD : null)
    }

    function jD(DD, JD) {
      return null === JD ? DD : {
        horizontal: Math.min(DD.horizontal, JD),
        vertical: DD.vertical
      }
    }

    function tD(DD, JD) {
      return null === JD ? DD : jD(null !== DD && void 0 !== DD ? DD : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, JD)
    }
  },
  41587: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => UD,
      i: () => xD
    });
    var kD = FD(41153);
    const sD = {
      horizontal: 2,
      vertical: 2
    };

    function UD(DD) {
      return DD()
    }

    function xD(DD, JD) {
      return null === JD ? DD : {
        horizontal: Math.min(DD.horizontal, JD.horizontal),
        vertical: Math.min(DD.vertical, JD.vertical)
      }
    }
    class dD {
      constructor(DD, JD, FD, kD) {
        let UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = DD, this.signals = JD, this.clock = FD, this.onCeiling = kD, this.log = UD, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = DD => this.pacing() || this.held ? new Promise(((JD, FD) => {
          this.queue.push((() => {
            let kD;
            try {
              kD = DD()
            } catch (sD) {
              kD = Promise.reject(sD)
            }
            return kD.then(JD, FD)
          })), this.pump()
        })) : DD(), this.ceiling = DD ? {
          ...sD
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const DD = this.reachableTarget();
        this.setCeiling(null !== DD && uD(sD, DD) ? null : {
          ...sD
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (DD ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(DD) {
        this.target = {
          ...DD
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
          generation: DD
        } = this;
        return JD => DD !== this.generation ? new Promise((() => {})) : this.pace(JD)
      }
      check() {
        if (null === this.joinedAt) return;
        const DD = this.clock.now(),
          JD = DD - this.joinedAt,
          FD = JD >= 36e4,
          kD = FD ? !this.gcHigh() : this.calm();
        JD >= 3e4 && this.signals.markBaseline(), DD - this.lastLogAt >= 3e4 && (this.lastLogAt = DD, this.logState(JD)), !this.loadsReleased && JD >= 18e4 && kD && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(JD/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: sD
        } = this, UD = this.reachableTarget(), xD = this.signals.sheds() > this.shedsAtJoin;
        if (xD && null !== sD && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(JD/1e3)} s after the join`)), null !== sD && null !== UD && !xD && kD && JD >= 9e4 && DD - this.lastStepAt >= 3e4) {
          var dD;
          const kD = function(DD, JD) {
            return DD.horizontal < JD.horizontal ? {
              horizontal: DD.horizontal + 1,
              vertical: DD.vertical
            } : DD.vertical < JD.vertical ? {
              horizontal: DD.horizontal,
              vertical: DD.vertical + 1
            } : null
          }(sD, UD);
          null === kD ? (this.lastStepAt = DD, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(JD/1e3)} s after the join`)) : (FD || (null !== (dD = this.signals.headroomBytes()) && void 0 !== dD ? dD : 1) > 0) && (this.lastStepAt = DD, this.rings++, this.setCeiling(uD(kD, UD) ? null : kD), this.log(`ring ${this.rings} up: render distance [${kD.horizontal}, ${kD.vertical}] of [${UD.horizontal}, ${UD.vertical}], ${Math.round(JD/1e3)} s after the join${FD?" (backstop)":""}`))
        }
        var pD;
        if (this.loadsReleased && (null === this.ceiling || xD)) return this.log(`done ${Math.round(JD/1e3)} s after the join: rings ${this.rings}`), null === (pD = this.stopCheck) || void 0 === pD || pD.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var DD;
        null === (DD = this.stopCheck) || void 0 === DD || DD.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(DD) {
        const JD = this.signals.gc(),
          FD = this.signals.headroomBytes(),
          sD = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(DD/1e3)} s: rings ${this.rings}, ceiling ${sD}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===JD?"-":JD.full30s}${!0===(null===JD||void 0===JD?void 0:JD.high)?" high":""}, headroom ` + (null === FD ? "-" : `${Math.round(FD/kD.f)} MiB`))
      }
      snapshot() {
        var DD, JD;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (DD = null === (JD = this.ceiling) || void 0 === JD ? void 0 : JD.horizontal) && void 0 !== DD ? DD : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const DD = this.signals.gc();
        return null === DD || DD.full30s <= 1 && !DD.high
      }
      gcHigh() {
        var DD;
        return !0 === (null === (DD = this.signals.gc()) || void 0 === DD ? void 0 : DD.high)
      }
      setCeiling(DD) {
        this.ceiling = DD, this.onCeiling(null === DD ? null : {
          ...DD
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var DD, JD, FD;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (DD = this.stopCheck) || void 0 === DD || DD.call(this), this.stopCheck = null, null !== this.ceiling && (JD = this.ceiling, FD = sD, JD.horizontal === FD.horizontal && JD.vertical === FD.vertical) || this.setCeiling({
          ...sD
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
        const DD = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!DD || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const DD = this.clock.now();
            if (this.pressureSince ??= DD, DD - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const DD = this.queue.shift();
          if (void 0 === DD) return;
          this.start(DD)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var DD;
        null === (DD = this.stopPump) || void 0 === DD || DD.call(this), this.stopPump = null
      }
      start(DD) {
        this.running++;
        const {
          generation: JD
        } = this;
        let FD = !1,
          kD = null;
        const sD = () => {
          var DD;
          FD || (FD = !0, null === (DD = kD) || void 0 === DD || DD(), JD === this.generation && (this.running--, this.pump()))
        };
        kD = this.clock.after(1e4, sD), DD().finally(sD)
      }
    }

    function uD(DD, JD) {
      return JD.horizontal <= DD.horizontal && JD.vertical <= DD.vertical
    }
  },
  44106: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => yD,
      f: () => tD,
      i: () => jD,
      j: () => eD
    });
    var kD = FD(5815),
      sD = FD(38573),
      UD = FD(5789),
      xD = FD(44028),
      dD = FD(41587);
    let uD = null,
      pD = null,
      zD = null;

    function jD(DD) {
      uD = DD, pD = null
    }

    function tD() {
      var DD, JD;
      return null !== (DD = null === (JD = uD) || void 0 === JD ? void 0 : JD.footprint()) && void 0 !== DD ? DD : null
    }

    function eD() {
      var DD;
      uD = null, pD = null, null === (DD = zD) || void 0 === DD || DD.sessionStopped()
    }

    function yD() {
      return zD ??= new dD.d((0, UD.k)(), {
        gc: () => {
          const DD = (0, kD.c)();
          return null === DD ? null : {
            full30s: DD.fullGcs30s(),
            high: null !== DD.highEpisode()
          }
        },
        resetBaseline: () => {
          pD = null
        },
        markBaseline: () => {
          pD ??= tD()
        },
        headroomBytes: () => {
          const DD = tD();
          return null === DD || null === pD ? null : pD + (0, UD.g)() - DD
        },
        sheds: () => {
          var DD, JD;
          return null !== (DD = null === (JD = uD) || void 0 === JD ? void 0 : JD.sheds()) && void 0 !== DD ? DD : 0
        },
        reachable: sD.h
      }, {
        now: () => performance.now(),
        after: (DD, JD) => {
          const FD = setTimeout(JD, DD);
          return () => {
            clearTimeout(FD)
          }
        }
      }, (() => {
        const DD = (0, xD.h)();
        null !== DD && (0, xD.p)(DD)
      }), (DD => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${DD}`)
      })), zD
    }
  },
  44217: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      iconPackKib: () => tD,
      loadIconPack: () => uD,
      packedBlockTexture: () => zD,
      packedItemSprite: () => jD
    });
    let kD = null,
      sD = null,
      UD = null;
    const xD = new Map,
      dD = new Set;

    function uD() {
      const DD = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return UD ??= (async () => {
        const JD = await fetch(`${FD.p}${DD}`, {
          priority: "low"
        });
        if (!JD.ok) throw new Error(`HTTP ${JD.status}`);
        const UD = await JD.blob(),
          xD = new DataView(await UD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          dD = JSON.parse(await UD.slice(4, 4 + xD).text());
        let uD = 4 + xD;
        const pD = DD => {
            const JD = new Map;
            for (const [FD, kD] of DD) JD.set(FD, {
              start: uD,
              end: uD + kD
            }), uD += kD;
            return JD
          },
          zD = pD(dD.blocks),
          jD = pD(dD.items);
        if (uD !== UD.size) throw new Error(`its header lists ${uD} bytes of its ${UD.size}`);
        return kD = UD, sD = {
          blocks: zD,
          items: jD
        }, !0
      })().catch((DD => (UD = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", DD), !1))), UD
    }

    function pD(DD, JD, FD) {
      if (null === FD) return null;
      const UD = `${DD}/${JD}`;
      if (null === kD || null === sD) return dD.add(UD), FD;
      const uD = xD.get(UD);
      if (void 0 !== uD) return uD;
      const pD = sD[DD].get(JD);
      if (void 0 === pD || dD.has(UD)) return FD;
      const zD = URL.createObjectURL(kD.slice(pD.start, pD.end, "image/png"));
      return xD.set(UD, zD), zD
    }

    function zD(DD, JD) {
      return pD("blocks", DD, JD)
    }

    function jD(DD, JD) {
      return pD("items", DD, JD)
    }

    function tD() {
      return null === kD ? 0 : Math.round(kD.size / 1024)
    }
  },
  38239: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(870);

    function sD(DD) {
      return [Math.max(kD.g.maxChunkHorizAddDistance, DD[0]), Math.max(kD.g.maxChunkVertAddDistance, DD[1])]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);