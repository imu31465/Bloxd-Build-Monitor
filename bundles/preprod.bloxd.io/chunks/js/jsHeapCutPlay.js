export const id = 55;
export const ids = [55, 355];
export const modules = {
  44212: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => PO,
      defaultPackChunkKib: () => ZO,
      sendJsHeapCutReport: () => KO,
      startJsHeapCutReport: () => wO
    });
    var TO = MO(854),
      SO = MO(1966),
      HO = MO(1981),
      IO = MO(1972),
      uO = MO(1709),
      kO = MO(1779),
      aO = MO(2978),
      QO = MO(5879),
      LO = MO(18),
      gO = MO(41160),
      zO = MO(44090),
      EO = MO(44206);
    const PO = 9e4;
    let xO, XO = !1;
    const pO = new Map;

    function wO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      XO || (XO = !0, (0, QO.e)() && ((0, uO.c)("resource", (OO => {
        CO(OO.name, OO.decodedBodySize)
      })), LO.k.subscribe("gameJoined", (() => {
        clearTimeout(xO)
      })), LO.k.subscribe("gamePlayable", (() => {
        clearTimeout(xO), xO = setTimeout(KO, PO)
      })), null !== OO && (xO = setTimeout(KO, Math.max(0, PO - (performance.now() - OO))))))
    }

    function CO(OO, DO) {
      const MO = OO.split("?")[0];
      var TO;
      MO.endsWith(".js") && void 0 !== DO && Number.isFinite(DO) && pO.set(MO, Math.max(null !== (TO = pO.get(MO)) && void 0 !== TO ? TO : 0, DO))
    }

    function ZO() {
      var OO;
      if (null === (0, aO.q)()) return 0;
      for (const TO of performance.getEntriesByType("resource")) CO(TO.name, TO.decodedBodySize);
      const DO = (null !== (OO = (0, aO.d)()) && void 0 !== OO ? OO : []).filter((OO => OO.endsWith(".js")));
      let MO = 0;
      for (const [TO, SO] of pO) {
        (DO.length > 0 ? DO.some((OO => TO.endsWith(OO))) : TO.includes("defaultTexturePack")) && (MO += SO)
      }
      return 0 === MO ? null : Math.round(MO / 1024)
    }

    function KO() {
      const OO = (0, zO.g)();
      if (null === OO || null === (0, kO.b)().websocketUrl) return;
      const DO = (0, SO.e)(),
        MO = (OO, MO) => {
          (0, HO.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: OO,
            durationMs: (0, IO.c)(MO, TO.ob),
            ...DO
          })
        },
        uO = ZO();
      null !== uO && MO("default_pack_chunk_kib", uO), MO("icon_pack_kib", (0, EO.iconPackKib)()), MO("footprint_estimate_mib", Math.round(OO / gO.d))
    }
  },
  38882: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      f: () => HO,
      h: () => IO
    });
    var TO = MO(38706);
    let SO = null;

    function HO(OO) {
      SO = null === OO ? null : {
        ...OO
      }
    }

    function IO(OO) {
      return null === SO ? OO : {
        horizontal: Math.min(OO.horizontal, SO.horizontal),
        vertical: Math.min(OO.vertical, SO.vertical)
      }
    }

    function uO(OO) {
      const [DO, MO] = (0, TO.e)(OO);
      return null === SO ? [DO, MO] : [Math.max(OO[0], Math.min(DO, SO.horizontal)), Math.max(OO[1], Math.min(MO, SO.vertical))]
    }
  },
  41160: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => SO,
      f: () => HO
    });
    const TO = 1024,
      SO = 1024 * TO;

    function HO(OO) {
      return (OO / SO).toFixed(1)
    }
  },
  43999: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      f: () => uO,
      g: () => QO,
      h: () => IO,
      i: () => kO,
      k: () => LO
    });
    var TO = MO(5733);
    let SO = null,
      HO = null;

    function IO(OO, DO) {
      return SO = OO, HO = null, kO(DO), () => {
        SO === OO && (SO = null, HO = null)
      }
    }

    function uO() {
      return null === HO ? null : {
        ...HO
      }
    }

    function kO(OO) {
      var DO;
      null !== (DO = SO) && void 0 !== DO && DO(OO) && (HO = {
        ...OO
      })
    }
    const aO = 1;

    function QO() {
      return function(OO, DO) {
        return null === OO ? DO : null === DO ? OO : Math.min(OO, DO)
      }("undefined" === typeof location ? null : function(OO) {
        const DO = new URLSearchParams(OO).get("renderDistanceMax");
        if (null === DO || !/^\d{1,2}$/.test(DO)) return null;
        const MO = Number(DO);
        return MO >= 1 && MO <= 64 ? MO : null
      }(location.search), (0, TO.m)() ? aO : null)
    }

    function LO(OO, DO) {
      return null === DO ? OO : {
        horizontal: Math.min(OO.horizontal, DO),
        vertical: OO.vertical
      }
    }

    function gO(OO, DO) {
      return null === DO ? OO : LO(null !== OO && void 0 !== OO ? OO : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, DO)
    }
  },
  41585: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      h: () => HO,
      i: () => IO
    });
    var TO = MO(41160);
    const SO = {
      horizontal: 2,
      vertical: 2
    };

    function HO(OO) {
      return OO()
    }

    function IO(OO, DO) {
      return null === DO ? OO : {
        horizontal: Math.min(OO.horizontal, DO.horizontal),
        vertical: Math.min(OO.vertical, DO.vertical)
      }
    }
    class uO {
      constructor(OO, DO, MO, TO) {
        let HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = OO, this.signals = DO, this.clock = MO, this.onCeiling = TO, this.log = HO, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = OO => this.pacing() || this.held ? new Promise(((DO, MO) => {
          this.queue.push((() => {
            let TO;
            try {
              TO = OO()
            } catch (SO) {
              TO = Promise.reject(SO)
            }
            return TO.then(DO, MO)
          })), this.pump()
        })) : OO(), this.ceiling = OO ? {
          ...SO
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const OO = this.reachableTarget();
        this.setCeiling(null !== OO && kO(SO, OO) ? null : {
          ...SO
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (OO ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(OO) {
        this.target = {
          ...OO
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
          generation: OO
        } = this;
        return DO => OO !== this.generation ? new Promise((() => {})) : this.pace(DO)
      }
      check() {
        if (null === this.joinedAt) return;
        const OO = this.clock.now(),
          DO = OO - this.joinedAt,
          MO = DO >= 36e4,
          TO = MO ? !this.gcHigh() : this.calm();
        DO >= 3e4 && this.signals.markBaseline(), OO - this.lastLogAt >= 3e4 && (this.lastLogAt = OO, this.logState(DO)), !this.loadsReleased && DO >= 18e4 && TO && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(DO/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: SO
        } = this, HO = this.reachableTarget(), IO = this.signals.sheds() > this.shedsAtJoin;
        if (IO && null !== SO && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(DO/1e3)} s after the join`)), null !== SO && null !== HO && !IO && TO && DO >= 9e4 && OO - this.lastStepAt >= 3e4) {
          var uO;
          const TO = function(OO, DO) {
            return OO.horizontal < DO.horizontal ? {
              horizontal: OO.horizontal + 1,
              vertical: OO.vertical
            } : OO.vertical < DO.vertical ? {
              horizontal: OO.horizontal,
              vertical: OO.vertical + 1
            } : null
          }(SO, HO);
          null === TO ? (this.lastStepAt = OO, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(DO/1e3)} s after the join`)) : (MO || (null !== (uO = this.signals.headroomBytes()) && void 0 !== uO ? uO : 1) > 0) && (this.lastStepAt = OO, this.rings++, this.setCeiling(kO(TO, HO) ? null : TO), this.log(`ring ${this.rings} up: render distance [${TO.horizontal}, ${TO.vertical}] of [${HO.horizontal}, ${HO.vertical}], ${Math.round(DO/1e3)} s after the join${MO?" (backstop)":""}`))
        }
        var aO;
        if (this.loadsReleased && (null === this.ceiling || IO)) return this.log(`done ${Math.round(DO/1e3)} s after the join: rings ${this.rings}`), null === (aO = this.stopCheck) || void 0 === aO || aO.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var OO;
        null === (OO = this.stopCheck) || void 0 === OO || OO.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(OO) {
        const DO = this.signals.gc(),
          MO = this.signals.headroomBytes(),
          SO = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(OO/1e3)} s: rings ${this.rings}, ceiling ${SO}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===DO?"-":DO.full30s}${!0===(null===DO||void 0===DO?void 0:DO.high)?" high":""}, headroom ` + (null === MO ? "-" : `${Math.round(MO/TO.d)} MiB`))
      }
      snapshot() {
        var OO, DO;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (OO = null === (DO = this.ceiling) || void 0 === DO ? void 0 : DO.horizontal) && void 0 !== OO ? OO : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const OO = this.signals.gc();
        return null === OO || OO.full30s <= 1 && !OO.high
      }
      gcHigh() {
        var OO;
        return !0 === (null === (OO = this.signals.gc()) || void 0 === OO ? void 0 : OO.high)
      }
      setCeiling(OO) {
        this.ceiling = OO, this.onCeiling(null === OO ? null : {
          ...OO
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var OO, DO, MO;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (OO = this.stopCheck) || void 0 === OO || OO.call(this), this.stopCheck = null, null !== this.ceiling && (DO = this.ceiling, MO = SO, DO.horizontal === MO.horizontal && DO.vertical === MO.vertical) || this.setCeiling({
          ...SO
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
        const OO = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!OO || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const OO = this.clock.now();
            if (this.pressureSince ??= OO, OO - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const OO = this.queue.shift();
          if (void 0 === OO) return;
          this.start(OO)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var OO;
        null === (OO = this.stopPump) || void 0 === OO || OO.call(this), this.stopPump = null
      }
      start(OO) {
        this.running++;
        const {
          generation: DO
        } = this;
        let MO = !1,
          TO = null;
        const SO = () => {
          var OO;
          MO || (MO = !0, null === (OO = TO) || void 0 === OO || OO(), DO === this.generation && (this.running--, this.pump()))
        };
        TO = this.clock.after(1e4, SO), OO().finally(SO)
      }
    }

    function kO(OO, DO) {
      return DO.horizontal <= OO.horizontal && DO.vertical <= OO.vertical
    }
  },
  44090: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => EO,
      g: () => gO,
      h: () => LO,
      k: () => zO
    });
    var TO = MO(5923),
      SO = MO(38882),
      HO = MO(5898),
      IO = MO(43999),
      uO = MO(41585);
    let kO = null,
      aO = null,
      QO = null;

    function LO(OO) {
      kO = OO, aO = null
    }

    function gO() {
      var OO, DO;
      return null !== (OO = null === (DO = kO) || void 0 === DO ? void 0 : DO.footprint()) && void 0 !== OO ? OO : null
    }

    function zO() {
      var OO;
      kO = null, aO = null, null === (OO = QO) || void 0 === OO || OO.sessionStopped()
    }

    function EO() {
      return QO ??= new uO.d((0, HO.n)(), {
        gc: () => {
          const OO = (0, TO.e)();
          return null === OO ? null : {
            full30s: OO.fullGcs30s(),
            high: null !== OO.highEpisode()
          }
        },
        resetBaseline: () => {
          aO = null
        },
        markBaseline: () => {
          aO ??= gO()
        },
        headroomBytes: () => {
          const OO = gO();
          return null === OO || null === aO ? null : aO + (0, HO.k)() - OO
        },
        sheds: () => {
          var OO, DO;
          return null !== (OO = null === (DO = kO) || void 0 === DO ? void 0 : DO.sheds()) && void 0 !== OO ? OO : 0
        },
        reachable: SO.h
      }, {
        now: () => performance.now(),
        after: (OO, DO) => {
          const MO = setTimeout(DO, OO);
          return () => {
            clearTimeout(MO)
          }
        }
      }, (() => {
        const OO = (0, IO.f)();
        null !== OO && (0, IO.i)(OO)
      }), (OO => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${OO}`)
      })), QO
    }
  },
  44206: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      iconPackKib: () => gO,
      loadIconPack: () => kO,
      packedBlockTexture: () => QO,
      packedItemSprite: () => LO
    });
    let TO = null,
      SO = null,
      HO = null;
    const IO = new Map,
      uO = new Set;

    function kO() {
      const OO = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return HO ??= (async () => {
        const DO = await fetch(`${MO.p}${OO}`, {
          priority: "low"
        });
        if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
        const HO = await DO.blob(),
          IO = new DataView(await HO.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          uO = JSON.parse(await HO.slice(4, 4 + IO).text());
        let kO = 4 + IO;
        const aO = OO => {
            const DO = new Map;
            for (const [MO, TO] of OO) DO.set(MO, {
              start: kO,
              end: kO + TO
            }), kO += TO;
            return DO
          },
          QO = aO(uO.blocks),
          LO = aO(uO.items);
        if (kO !== HO.size) throw new Error(`its header lists ${kO} bytes of its ${HO.size}`);
        return TO = HO, SO = {
          blocks: QO,
          items: LO
        }, !0
      })().catch((OO => (HO = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", OO), !1))), HO
    }

    function aO(OO, DO, MO) {
      if (null === MO) return null;
      const HO = `${OO}/${DO}`;
      if (null === TO || null === SO) return uO.add(HO), MO;
      const kO = IO.get(HO);
      if (void 0 !== kO) return kO;
      const aO = SO[OO].get(DO);
      if (void 0 === aO || uO.has(HO)) return MO;
      const QO = URL.createObjectURL(TO.slice(aO.start, aO.end, "image/png"));
      return IO.set(HO, QO), QO
    }

    function QO(OO, DO) {
      return aO("blocks", OO, DO)
    }

    function LO(OO, DO) {
      return aO("items", OO, DO)
    }

    function gO() {
      return null === TO ? 0 : Math.round(TO.size / 1024)
    }
  },
  38706: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(861);

    function SO(OO) {
      return [Math.max(TO.g.maxChunkHorizAddDistance, OO[0]), Math.max(TO.g.maxChunkVertAddDistance, OO[1])]
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);