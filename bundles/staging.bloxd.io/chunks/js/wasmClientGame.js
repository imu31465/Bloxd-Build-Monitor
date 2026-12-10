export const id = 79;
export const ids = [79];
export const modules = {
  40532: (ff, tf, If) => {
    function bf(ff, tf, If, bf) {
      return !(If && !ff.aimable) && (!tf || ff.gun && "head" !== bf)
    }

    function ef(ff) {
      return Math.max(.1 * ff, 1)
    }

    function Lf(ff, tf) {
      return !ff && tf
    }
    If.d(tf, {
      c: () => Lf,
      f: () => ef,
      i: () => bf
    })
  },
  40535: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => nf
    });
    let bf = null;
    const ef = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Lf = {
        crosshairAccuracy: ff => {
          const tf = ef.crosshairAccuracy.at(-1);
          tf ? tf.hook(ff) : bf = ff
        },
        turnDamageIndicators: ff => {
          var tf;
          null === (tf = ef.turnDamageIndicators.at(-1)) || void 0 === tf || tf.hook(ff)
        },
        turnSoundCues: ff => {
          var tf;
          null === (tf = ef.turnSoundCues.at(-1)) || void 0 === tf || tf.hook(ff)
        }
      };

    function nf(ff, tf) {
      const If = {
          hook: tf
        },
        nf = ef[ff];
      if (nf.push(If), "crosshairAccuracy" === ff && null !== bf) {
        const ff = bf;
        bf = null, Lf.crosshairAccuracy(ff)
      }
      return () => {
        const ff = nf.indexOf(If); - 1 !== ff && nf.splice(ff, 1)
      }
    }

    function Ef() {
      return Lf
    }
  },
  52839: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      f: () => ef
    });
    const bf = new Map;

    function ef(ff, tf) {
      bf.set(ff, tf)
    }

    function Lf(ff) {
      return ff ? bf.get(ff) : void 0
    }
  },
  37323: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf,
      h: () => ef
    });
    var bf = If(22);

    function ef(ff, tf) {
      return ff && !tf
    }

    function Lf() {
      return ef(bf.c.get("isTouchScreen"), bf.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40084: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      e: () => Ef,
      h: () => df,
      l: () => af,
      n: () => Jf
    });
    var bf = If(736),
      ef = If(2164),
      Lf = If(6964);
    class nf {
      constructor(ff, tf) {
        this.width = ff, this.capacity = tf, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ff * tf)
      }
      push(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const If = this.data,
          bf = this.next * this.width;
        for (let ef = 0; ef < this.width; ef++) If[bf + ef] = ff[tf + ef];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const If = [],
          bf = (this.next - this.size + this.capacity) % this.capacity;
        for (let ef = 0; ef < this.size; ef++) {
          const Lf = (bf + ef) % this.capacity * this.width;
          this.data[Lf + ff] >= tf && If.push(Array.from(this.data.subarray(Lf, Lf + this.width)))
        }
        return If
      }
      lines() {
        return this.rows().map((ff => ff.join(",")))
      }
    }
    const Ef = 16,
      af = {
        idle: 0,
        ls: 1,
        hff: 2,
        vff: 3,
        cz: 4
      },
      df = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      sf = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      Df = 12e3,
      zf = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      uf = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Xf = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      of = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Cf = ["nowMs", "change", "count"];

    function wf(ff) {
      return "js" === ff ? sf.jsClient : sf.wasmClient
    }
    class Uf {
      constructor() {
        this.steps = new nf(Ef, Df), this.events = new nf(uf.length, Df), this.frames = new nf(Xf.length, Df), this.cameraSets = new nf(Lf.g, 256), this.changes = new nf(Cf.length, 256)
      }
    }
    const Jf = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(uf.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ff, tf) {
        this.startedClient = ff, this.startedAtMs = performance.now(), null !== this.rings ? this.change(wf(ff)) : tf && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(sf.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Uf, null !== this.startedClient && this.changeAt(this.startedAtMs, wf(this.startedClient), 1))
      }
      step(ff, tf) {
        var If;
        ff[tf + 6] !== af.cz && (null === (If = this.rings) || void 0 === If || If.steps.push(ff, tf))
      }
      cameraSet(ff, tf) {
        var If;
        null === (If = this.rings) || void 0 === If || If.cameraSets.push(ff, tf)
      }
      mouseMove(ff, tf) {
        const If = this.rings;
        if (null === If) return;
        const bf = this.sample;
        bf[0] = ff.timeStamp, bf[1] = performance.now(), bf[2] = ff.movementX, bf[3] = ff.movementY, bf[4] = tf ? 1 : 0, If.events.push(bf)
      }
      frame(ff, tf, If, bf) {
        const ef = this.rings;
        if (null === ef || bf === df.none) return;
        const Lf = this.sample;
        Lf[0] = performance.now(), Lf[1] = ff, Lf[2] = tf, Lf[3] = If, Lf[4] = bf, ef.frames.push(Lf)
      }
      change(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ff, tf)
      }
      changeAt(ff, tf, If) {
        const bf = this.rings;
        if (null === bf) return;
        const ef = this.sample;
        ef[0] = ff, ef[1] = tf, ef[2] = If, bf.changes.push(ef)
      }
      dumpText() {
        var ff, tf;
        const If = this.rings;
        return [`look records (${this.startedClient}): ${zf.join(",")}`, ...null !== (ff = null === If || void 0 === If ? void 0 : If.steps.lines()) && void 0 !== ff ? ff : [], `mousemove events: ${uf.join(",")}`, ...null !== (tf = null === If || void 0 === If ? void 0 : If.events.lines()) && void 0 !== tf ? tf : []].join("\n")
      }
      toJson(ff, tf) {
        var If;
        const ef = ff - 6e4,
          Lf = this.rings,
          nf = function(ff, tf) {
            var If;
            let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Lf = null !== (If = null === ff || void 0 === ff ? void 0 : ff.rows(bf, ef)) && void 0 !== If ? If : [];
            return {
              columns: tf,
              fromMs: 0 === Lf.length ? null : Lf[0][bf],
              rows: Lf
            }
          };
        return {
          version: bf.e,
          client: null !== (If = this.startedClient) && void 0 !== If ? If : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ff,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          nz: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...tf,
          outcomes: af,
          frameKinds: df,
          changes: sf,
          lookSteps: nf(null === Lf || void 0 === Lf ? void 0 : Lf.steps, zf),
          mouseMoves: nf(null === Lf || void 0 === Lf ? void 0 : Lf.events, uf, 1),
          frames: nf(null === Lf || void 0 === Lf ? void 0 : Lf.frames, Xf),
          cameraSets: nf(null === Lf || void 0 === Lf ? void 0 : Lf.cameraSets, of),
          pageChanges: nf(null === Lf || void 0 === Lf ? void 0 : Lf.changes, Cf)
        }
      }
      save(ff) {
        const tf = JSON.stringify(this.toJson(performance.now(), ff));
        (0, ef.c)(new Blob([tf], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  44196: (ff, tf, If) => {
    function bf(ff) {
      switch (ff.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    If.d(tf, {
      d: () => ef,
      g: () => Lf,
      j: () => bf
    });
    const ef = 4,
      Lf = 3
  },
  11550: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf
    });
    var bf = If(22),
      ef = If(1144),
      Lf = If(99);

    function nf() {
      const ff = bf.c.get("clientEscMenuOptions");
      return bf.c.get("isTouchScreen") || (0, Lf.isMobile)() ? (0, ef.m)(ff) : ff.mouseSensitivity
    }
  },
  52834: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      f: () => ef
    });
    const bf = ["recording", "freecam", "keyframe"];

    function ef() {
      const ff = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ff[1]) << 32n | BigInt(ff[0])
    }
  },
  37300: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      f: () => af
    });
    var bf = If(22);
    const ef = 24,
      Lf = "farNametags",
      nf = 1e5;

    function Ef() {
      var ff;
      return null === (ff = bf.c.get("showDistantNametags")) || void 0 === ff || ff
    }

    function af() {
      var ff;
      return null !== (ff = function() {
        const ff = new URLSearchParams(window.location.search).get(Lf),
          tf = null === ff || "" === ff ? NaN : Number(ff);
        return Number.isFinite(tf) && tf >= 0 ? Math.min(tf, nf) : null
      }()) && void 0 !== ff ? ff : Ef() ? 0 : ef
    }
  },
  44191: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      blockIdOf: () => Vs,
      clearWasmCameraScreen: () => On,
      creativeItemIds: () => XL.creativeItemIds,
      decodeMapSettings: () => ys,
      drainTextRerasters: () => bc.b,
      enchantmentPerksOf: () => XL.enchantmentPerksOf,
      endGameHost: () => qs,
      followCursorAim: () => Ps,
      followMenuPrefs: () => KE,
      loadAudio: () => Zs,
      loadClientGame: () => Gs,
      loadTextIcons: () => bc.e,
      rasterText: () => Ic.c,
      readBoardToEdit: () => Ss,
      readDrawCensus: () => ms.g,
      setTextHost: () => bc.l,
      setTextLocalPlayer: () => bc.n,
      showInCreativeInvenOf: () => XL.showInCreativeInvenOf,
      startGameHost: () => Ws,
      startShellAnalytics: () => ss,
      startSkyFeed: () => Bc,
      textChanged: () => bc.r,
      warmText: () => Ic.h,
      wasmCameraScreen: () => Tn,
      watchTouchWalkKeys: () => Ys
    });
    If(40302);
    var bf = If(22),
      ef = If(40617),
      Lf = If(452);
    const nf = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Ef = If(28),
      af = If(5703),
      df = If(40613),
      sf = If(1480),
      Df = If(726),
      zf = If(43151),
      uf = If(6959),
      Xf = If(39865),
      of = If(41866);
    const Cf = of.Ub / 4,
      wf = of.t.PlaySound,
      Uf = of.t.SoundReset,
      Jf = uf.ab.ReplayFailed,
      rf = uf.ab.RecorderEvent;
    class Tf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ff, this.memory = tf, this.audio = If, this.serverIds = new Int32Array(256).fill(of.sd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(of.y.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new of.cb(ff, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.x_(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ff, tf) {
        const If = this.eventView();
        return new Uint8Array(If.buffer, If.byteOffset + ff, tf)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return of.y.localId(this.apiView, 0)
      }
      localDeaths() {
        return of.y.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ff = this.apiView,
          tf = of.y.entRenderPtr(ff, 0),
          If = of.y.entVisPtr(ff, 0),
          bf = of.y.entCapacity(ff, 0);
        if (tf !== this.renderPtr || If !== this.visPtr || bf !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = tf, this.visPtr = If, this.capacity = bf, this.renderBuffer = this.buffer;
          const ff = this.memoryView(Float32Array, tf, bf * Cf, "the render array"),
            ef = this.memoryView(Uint8Array, If, bf, "the visibility array");
          this.renderCapacity = ff && ef ? bf : 0, this.render = ff && ef ? ff : new Float32Array(0), this.vis = ff && ef ? ef : new Uint8Array(0)
        }
      }
      memoryView(ff, tf, If, bf) {
        try {
          return (0, Xf.o)(ff, this.memory().buffer, tf, If, bf)
        } catch (ef) {
          return this.keepCorruption(ef), null
        }
      }
      memoryData(ff, tf, If, bf) {
        try {
          return (0, Xf.f)(this.memory().buffer, ff, tf, If, bf)
        } catch (ef) {
          return this.keepCorruption(ef), null
        }
      }
      scratchData(ff, tf) {
        const If = this.scratch(),
          bf = this.scratchView;
        return (null === bf || void 0 === bf ? void 0 : bf.buffer) === this.memory().buffer && bf.byteOffset === If && bf.byteLength >= ff ? bf : (this.scratchView = this.memoryData(If, ff, 8, tf), this.scratchView)
      }
      reportCorruption(ff) {
        this.keepCorruption(new Xf.d(ff))
      }
      keepCorruption(ff) {
        if (!(ff instanceof Xf.d)) throw ff;
        this.corruption ??= ff
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ff, tf, If) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: bf,
          len: ef
        } = ff;
        this.eventsPtr = bf, this.eventsLen = ef, this.eventsBuffer = null;
        const Lf = this.eventView();
        for (let df = 0; df < ef;) {
          const ff = Lf.getUint32(df, !0),
            If = 65535 & ff,
            bf = ff >>> 16,
            ef = df + uf.$;
          if (If === of.t.EntitySpawned) {
            var nf;
            if (bf !== of._b.BYTES) throw Bf(If, df, bf);
            const ff = of._b.serverId(Lf, ef);
            this.spawned(ff, of._b.index(Lf, ef), of._b.kind(Lf, ef)), null === (nf = tf.entityAdded) || void 0 === nf || nf.call(tf, ff)
          } else if ((If === of.t.ChunkSlot || If === of.t.EntityInfoChanged) && !(0, of.Ke)(If, Lf, ef, bf, tf)) throw Bf(If, df, bf);
          df = ef + (0, uf.le)(bf)
        }
        try {
          var Ef;
          null === (Ef = tf.afterPrescan) || void 0 === Ef || Ef.call(tf), this.throwCorruption(), !If() && this.dispatch(ff, tf, If) && (this.throwCorruption(), this.applyListener(), tf.afterWalk(ff.kind)), this.throwCorruption()
        } catch (af) {
          throw af instanceof Xf.d && (this.corruption ??= af), af
        } finally {
          If() || null !== this.corruption || this.applyDespawns(ef, tf)
        }
      }
      applyDespawns(ff, tf) {
        const If = this.eventView();
        for (let ef = 0; ef < ff;) {
          const ff = If.getUint32(ef, !0),
            Lf = ef + uf.$;
          if ((65535 & ff) === of.t.EntityDespawned && ff >>> 16 === of._b.BYTES) {
            const ff = of._b.serverId(If, Lf);
            var bf;
            if (this.despawned(ff, of._b.index(If, Lf))) null === (bf = tf.entityRemoved) || void 0 === bf || bf.call(tf, ff)
          }
          ef = Lf + (0, uf.le)(ff >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ff, tf, If) {
        const {
          len: bf,
          net: ef,
          netOffsets: Lf
        } = ff;
        let nf = this.eventView(),
          Ef = 0;
        for (let kf = 0; kf < bf;) {
          const ff = nf.getUint32(kf, !0),
            bf = 65535 & ff,
            Kf = ff >>> 16,
            Qf = kf + uf.$;
          let Yf = !1;
          if (Ef < ef.length && Lf[Ef] === kf) tf.netEvent(ef[Ef]), Ef++, Yf = !0;
          else if (bf === uf.ab.LocalPlayerBound) {
            var af;
            if (Kf !== uf.Gb) throw Bf(bf, kf, Kf);
            null === (af = tf.localPlayerBound) || void 0 === af || af.call(tf, nf.getInt32(Qf, !0)), Yf = !0
          } else if (bf === uf.ab.LocalHurt) {
            var df;
            if (Kf !== uf.Fb) throw Bf(bf, kf, Kf);
            null === (df = tf.localHurt) || void 0 === df || df.call(tf, nf.getInt32(Qf, !0), nf.getFloat32(Qf + 4, !0), nf.getUint32(Qf + 8, !0)), Yf = !0
          } else if (bf === uf.ab.AttackHit) {
            var sf;
            if (Kf !== uf.d) throw Bf(bf, kf, Kf);
            const ff = nf.getFloat32(Qf, !0),
              If = nf.getFloat32(Qf + 4, !0),
              ef = nf.getFloat32(Qf + 8, !0),
              Lf = nf.getUint32(Qf + 12, !0);
            null === (sf = tf.attackHit) || void 0 === sf || sf.call(tf, ff, If, ef, 0 !== (Lf & uf.k.Crit), 0 !== (Lf & uf.k.HitSelf))
          } else if (bf === uf.ab.PhysicsType) {
            var Df;
            if (Kf !== uf.ec) throw Bf(bf, kf, Kf);
            null === (Df = tf.physicsType) || void 0 === Df || Df.call(tf, nf.getUint32(Qf, !0), nf.getInt32(Qf + 4, !0)), Yf = !0
          } else if (bf === uf.ab.VehicleEffect) {
            var zf;
            const ff = lf(nf, Qf, Kf);
            if (null === ff) throw Bf(bf, kf, Kf);
            null === (zf = tf.vehicleEffect) || void 0 === zf || zf.call(tf, ff.op, ff.name, ff.icon, ff.level, ff.durationMs), Yf = !0
          } else if (bf === uf.ab.ZoomChanged) {
            var Xf;
            if (Kf !== uf.Sd) throw Bf(bf, kf, Kf);
            null === (Xf = tf.zoomChanged) || void 0 === Xf || Xf.call(tf, nf.getFloat32(Qf, !0), nf.getUint8(Qf + 4)), Yf = !0
          } else if (bf === uf.ab.ZoomDisabled) {
            var Cf;
            if (0 !== Kf) throw Bf(bf, kf, Kf);
            null === (Cf = tf.zoomDisabled) || void 0 === Cf || Cf.call(tf), Yf = !0
          } else if (bf === uf.ab.BhopDisabled) {
            var Tf;
            if (0 !== Kf) throw Bf(bf, kf, Kf);
            null === (Tf = tf.bhopDisabled) || void 0 === Tf || Tf.call(tf), Yf = !0
          } else if (bf === uf.ab.GameCamera) {
            var Of;
            null === (Of = tf.gameCamera) || void 0 === Of || Of.call(tf, new Uint8Array(nf.buffer, nf.byteOffset + Qf, Kf).slice()), Yf = !0
          } else if (bf === of.t.ChunkSlot || bf === of.t.EntityInfoChanged);
          else if (bf >= wf && bf <= Uf) {
            if (this.audio && !this.audio.onAudioEvent(bf, nf, Qf, Kf)) throw Bf(bf, kf, Kf)
          } else if (bf >= Jf && bf <= rf) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(bf, nf, Qf, Kf)) throw Bf(bf, kf, Kf);
              Yf = !0
            }
          } else if (bf >= of.Jd && bf <= of.Md && bf !== uf.ab.EnvLighting) {
            if (!(0, of.Ke)(bf, nf, Qf, Kf, tf)) throw Bf(bf, kf, Kf);
            Yf = !0
          }
          if (Yf) {
            if (If()) return !1;
            nf = this.eventView()
          }
          kf = Qf + (0, uf.le)(Kf)
        }
        return !If()
      }
      applyListener() {
        var ff;
        if (!this.audio) return;
        const tf = of.y.audioViewPtr(this.apiView, 0),
          If = this.memory().buffer;
        let bf = this.audioView;
        (null === (ff = bf) || void 0 === ff ? void 0 : ff.buffer) === If && bf.byteOffset === tf || (bf = (0, Xf.f)(If, tf, of.A.BYTES, 8, "the audio view"), this.audioView = bf), bf && this.audio.applyListener(bf)
      }
      indexOf(ff) {
        return this.indexById.get("number" === typeof ff ? ff : +ff)
      }
      isLocal(ff) {
        return ff !== of.sd && ff === of.y.localId(this.apiView, 0)
      }
      PU(ff) {
        const tf = [0, 0, 0];
        return this.readPosition("number" === typeof ff ? ff : +ff, tf) ? tf : null
      }
      readPosition(ff, tf) {
        const If = this.apiView;
        if (void 0 !== this.indexById.get(ff) && this.isLocal(ff)) {
          for (let ff = 0; ff < 3; ff++) tf[ff] = of.y.localPos(If, 0, ff);
          return !0
        }
        return this.readDrawnPosition(ff, tf)
      }
      readDrawnPosition(ff, tf) {
        const If = this.apiView,
          bf = this.indexById.get(ff);
        if (void 0 === bf || bf >= this.renderCapacity) return tf[0] = tf[1] = tf[2] = NaN, !1;
        const ef = bf * Cf;
        for (let Lf = 0; Lf < 3; Lf++) tf[Lf] = this.render[ef + Lf] + of.y.origin(If, 0, Lf);
        return !0
      }
      checkValid(ff) {
        return void 0 !== this.indexOf(ff)
      }
      isAlive(ff) {
        const tf = this.indexOf(ff);
        if (void 0 === tf) return null;
        if (this.ensureViews(), tf >= this.renderCapacity) return null;
        const If = this.vis[tf];
        return 0 === If ? null : 0 !== (If & of.Ie.Alive)
      }
      getEntityType(ff) {
        const tf = this.indexOf(ff);
        return void 0 === tf ? this.isLocal("number" === typeof ff ? ff : +ff) ? "Player" : null : kf(this.kinds[tf])
      }
      spawned(ff, tf, If) {
        if (tf >= 1048576) throw new Xf.d(`entity ${ff} spawned at index ${tf}`);
        this.ensureIndex(tf), this.serverIds[tf] === ff && null !== this.idStr[tf] || (this.idStr[tf] = String(ff)), this.serverIds[tf] = ff, this.kinds[tf] = If, this.indexById.set(ff, tf)
      }
      despawned(ff, tf) {
        let If = !1;
        return this.indexById.get(ff) === tf && (this.indexById.delete(ff), If = !0), tf < this.serverIds.length && this.serverIds[tf] === ff && (this.serverIds[tf] = of.sd, this.kinds[tf] = 0, this.idStr[tf] = null), If
      }
      ensureIndex(ff) {
        const tf = this.serverIds.length;
        if (ff < tf) return;
        let If = 2 * tf;
        for (; If <= ff;) If *= 2;
        const bf = new Int32Array(If).fill(of.sd);
        bf.set(this.serverIds), this.serverIds = bf;
        const ef = new Uint16Array(If);
        ef.set(this.kinds), this.kinds = ef;
        for (let Lf = tf; Lf < If; Lf++) this.idStr.push(null)
      }
      eventView() {
        const ff = this.memory().buffer;
        return ff !== this.eventsBuffer && (this.eventsBuffer = ff, this.events = new DataView(ff, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ff = this.memory().buffer;
        this.buffer = ff, this.viewPtr < 0 && (this.viewPtr = this.core.jF()), this.view = new DataView(ff, this.viewPtr, of.y.BYTES), this.rereadDirectory()
      }
    }

    function Of(ff) {
      return ff >>> of.c === of.v.Item
    }

    function kf(ff) {
      var tf, If;
      const bf = ff & of.g;
      switch (ff >>> of.c) {
        case of.v.Lifeform:
          return null !== (tf = Df.i[bf]) && void 0 !== tf ? tf : null;
        case of.v.Throwable:
          return null !== (If = zf.m[bf]) && void 0 !== If ? If : null;
        case of.v.Mesh:
          return "Mesh";
        case of.v.Audio:
          return "AudioEntity";
        case of.v.Item:
          return "Item";
        default:
          return null
      }
    }
    const Kf = new TextDecoder;

    function lf(ff, tf, If) {
      if (If < uf.wd.HEAD_BYTES) return null;
      const bf = ff.getUint32(tf, !0),
        ef = ff.getUint32(tf + 20, !0),
        Lf = ff.getUint32(tf + 24, !0),
        nf = uf.wd.HEAD_BYTES + (0, uf.le)(ef);
      if (bf !== uf.wd.UPDATE && bf !== uf.wd.REMOVE || ef > If || nf + Lf > If) return null;
      const Ef = (If, bf) => Kf.decode(new Uint8Array(ff.buffer, ff.byteOffset + tf + If, bf)),
        af = ff.getFloat64(tf + 12, !0);
      return {
        op: bf,
        level: ff.getFloat64(tf + 4, !0),
        durationMs: Number.isNaN(af) ? null : af,
        name: Ef(uf.wd.HEAD_BYTES, ef),
        icon: Ef(nf, Lf)
      }
    }

    function Bf(ff, tf, If) {
      return new Xf.d(`event ${ff} at ${tf} of ${If} bytes`)
    }
    var Qf = If(8579),
      Yf = If(429);
    var Af = If(40647),
      Sf = If(2428),
      Vf = If(42221),
      jf = If(2364),
      Rf = If(40541);
    const Pf = ["linear", "easeIn", "easeOut", "easeInOut"],
      yf = ["feet", "eye"],
      mf = ["movement", "camera", "cursor"],
      hf = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function vf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (ff === tf || Number.isNaN(ff) && Number.isNaN(tf)) return !0;
      if ("object" !== typeof ff || "object" !== typeof tf || null === ff || null === tf || Array.isArray(ff) !== Array.isArray(tf)) return !1;
      const bf = ff,
        ef = tf;
      for (const Lf of new Set([...Object.keys(bf), ...Object.keys(ef)]))
        if (!If.includes(Lf) && !vf(bf[Lf], ef[Lf])) return !1;
      return !0
    }
    const Nf = 1e4,
      Gf = 10,
      Zf = 120,
      xf = 128,
      Mf = 5e3,
      Wf = 1e4,
      qf = 5e3,
      gf = 200,
      pf = 333,
      Ff = 180,
      Hf = 64,
      ft = 6e5,
      tt = 64,
      It = 128,
      bt = 360,
      et = 90,
      Lt = 1e6,
      nt = 1e-6,
      Et = -1,
      dt = 2,
      ct = "#000000";
    var st = If(40784);

    function Dt(ff, tf, If, bf) {
      if (!(bf > 0)) return tf;
      const ef = tf > ff ? Math.min(tf, ff + If / bf) : Math.max(tf, ff - If / bf);
      return Math.abs(tf - ef) < 1e-9 ? tf : ef
    }
    class zt {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.yV = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: ct,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(ff) {
        !this.isGoingOut() && this.sinceTurnMs < pf ? this.waiting = {
          turn: "out",
          transition: ff
        } : (this.waiting = null, this.startOut(ff))
      }
      fadeIn(ff) {
        this.isGoingOut() ? this.sinceTurnMs < pf ? this.waiting = {
          turn: "in",
          minMs: ff
        } : (this.waiting = null, this.startIn(ff)) : this.waiting = null
      }
      advance(ff) {
        const tf = this.waiting;
        if (null === tf) return this.step(ff);
        const If = pf - this.sinceTurnMs;
        if (If > ff) return this.step(ff);
        const bf = this.step(If);
        return this.waiting = null, "out" === tf.turn ? this.startOut(tf.transition) : this.startIn(tf.minMs), this.step(ff - If) || bf
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(ff) {
        ("in" === this.phase || null === this.phase && this.clearMs < pf) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = ff.colour), this.outMs = ff.outMs, this.holdMs = ff.holdMs, this.inMs = ff.inMs
      }
      startIn(ff) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(ff, this.inMs)
      }
      step(ff) {
        const tf = this.screen;
        this.sinceTurnMs += ff, null === this.phase && (this.clearMs += ff);
        let If = !1,
          bf = ff;
        if ("out" === this.phase) {
          const ef = (1 - tf.alpha) * this.outMs;
          if (tf.alpha = Dt(tf.alpha, 1, ff, this.outMs), tf.alpha < 1) return !1;
          this.phase = "hold", this.yV = 0, bf = Math.max(0, ff - ef), If = !0
        }
        let ef = ff;
        if ("hold" === this.phase) {
          this.yV += bf;
          const ff = Math.min(this.yV - this.holdMs, this.sinceTurnMs - pf);
          if (ff < 0 || If) return If;
          this.phase = "in", this.sinceTurnMs = ff, ef = ff
        }
        return "in" === this.phase && (tf.alpha = Dt(tf.alpha, 0, ef, this.inMs), tf.alpha <= 0 && (this.phase = null, this.clearMs = 0)), If
      }
    }
    const ut = {
      jV: 0,
      RV: 0
    };

    function Xt(ff, tf) {
      return tf[0] = ff[0], tf[1] = ff[1], tf[2] = ff[2], tf
    }

    function ot(ff, tf) {
      return Xt(ff.position, tf.position), tf.heading = ff.heading, tf.pitch = ff.pitch, tf.fov = ff.fov, tf
    }

    function Ct(ff, tf) {
      return Array.isArray(ff) && ff.length === tf && ff.every(Number.isFinite)
    }

    function wt(ff) {
      return Ct(ff.position, 3) && Number.isFinite(ff.heading) && Number.isFinite(ff.pitch) && Number.isFinite(ff.fov)
    }
    const Ut = Pf,
      Jt = mf,
      rt = yf;

    function Tt(ff, tf, If, bf) {
      return Number.isFinite(ff) ? Math.min(If, Math.max(tf, ff)) : bf
    }

    function Ot(ff, tf, If) {
      return void 0 !== ff && Number.isFinite(ff) ? Math.min(If, Math.max(tf, ff)) : void 0
    }

    function kt(ff) {
      const tf = Lt;
      return [Math.min(tf, Math.max(-tf, ff[0])), Math.min(tf, Math.max(-tf, ff[1])), Math.min(tf, Math.max(-tf, ff[2]))]
    }

    function Kt(ff) {
      return "string" === typeof ff ? ff : Ct(ff, 3) ? kt(ff) : void 0
    }
    const lt = new RegExp("^-[1-9][0-9]*$");

    function Bt(ff) {
      return "string" === typeof ff && lt.test(ff)
    }

    function Qt(ff) {
      const tf = [];
      if (!Array.isArray(ff)) return tf;
      for (const If of ff.slice(0, tt)) {
        const ff = Kt(If);
        void 0 === ff || "string" === typeof ff && !Bt(ff) || tf.push(ff)
      }
      return tf
    }

    function Yt(ff) {
      if (!Ct(ff, 3)) return;
      const tf = Math.max(Math.abs(ff[0]), Math.abs(ff[1]), Math.abs(ff[2])),
        If = Math.hypot(ff[0] / tf, ff[1] / tf, ff[2] / tf);
      return 0 === tf || tf * If < nt ? void 0 : [ff[0] / tf / If, ff[1] / tf / If, ff[2] / tf / If]
    }

    function At(ff) {
      if (void 0 !== ff) return "string" === typeof ff ? Ut.includes(ff) ? ff : void 0 : Ct(ff, 4) ? [Tt(ff[0], 0, 1, 0), Tt(ff[1], Et, dt, 0), Tt(ff[2], 0, 1, 1), Tt(ff[3], Et, dt, 1)] : "linear"
    }

    function St(ff) {
      if (ff) return {
        maxYaw: Tt(ff.maxYaw, 0, Ff, 0),
        maxPitch: Tt(ff.maxPitch, 0, Ff, 0),
        returnMs: Ot(ff.returnMs, 0, Wf)
      }
    }
    const Vt = new RegExp("^#[0-9a-fA-F]{6}$");

    function jt(ff) {
      var tf;
      if ("object" !== typeof ff || null === ff) return;
      const If = qf,
        bf = gf;
      return {
        colour: "string" === typeof ff.colour && Vt.test(ff.colour) ? ff.colour : ct,
        outMs: Tt(ff.outMs, bf, If, bf),
        holdMs: Tt(null !== (tf = ff.holdMs) && void 0 !== tf ? tf : 0, 0, If, 0),
        inMs: Tt(ff.inMs, bf, If, bf)
      }
    }

    function Rt(ff) {
      return !0 === ff || void 0
    }

    function Pt(ff) {
      if ("object" !== typeof ff || null === ff) return !1;
      const tf = ff.lookAt;
      return Number.isFinite(ff.timeMs) && Ct(ff.position, 3) && (void 0 === tf || "string" === typeof tf || Ct(tf, 3))
    }

    function yt(ff) {
      return {
        ...ff,
        timeMs: Tt(ff.timeMs, 0, ft, 0),
        position: kt(ff.position),
        lookAt: Kt(ff.lookAt),
        lookDirection: Yt(ff.lookDirection),
        fov: Ot(ff.fov, Gf, Zf),
        easing: At(ff.easing)
      }
    }

    function mt(ff) {
      const tf = [];
      if (!Array.isArray(ff)) return tf;
      for (const If of ff.slice(0, Hf)) {
        if (!Pt(If)) continue;
        const ff = yt(If);
        (0 === tf.length || ff.timeMs > tf[tf.length - 1].timeMs) && tf.push(ff)
      }
      return tf
    }
    var ht = If(40786),
      vt = If(40366);

    function Nt(ff, tf) {
      for (let If = 0; If < tf.length; If++) tf[If] = ff[If]
    }

    function Gt(ff, tf) {
      var If;
      return null !== (If = ff.fov) && void 0 !== If ? If : tf.getDefaultFov()
    }

    function Zt(ff, tf, If, bf, ef) {
      const Lf = 2 / bf,
        nf = Math.exp(-Lf * ef);
      for (let Ef = 0; Ef < ff.length; Ef++) {
        const bf = ff[Ef] - If[Ef],
          af = (tf[Ef] + Lf * bf) * ef;
        ff[Ef] = If[Ef] + (bf + af) * nf, tf[Ef] = (tf[Ef] - Lf * af) * nf
      }
    }
    class xt {
      constructor(ff, tf, If, bf) {
        var ef, Lf, nf, Ef, af;
        this.settings = ff, this.nD = tf, this.targets = If, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.uo = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Rf.u)((0, jf.i)(null !== (ef = ff.viewHeading) && void 0 !== ef ? ef : 0)),
          pitch: (0, Rf.k)((0, jf.i)(null !== (Lf = ff.viewElevation) && void 0 !== Lf ? Lf : 45))
        }, this.closestDistance = null !== (nf = ff.closestDistance) && void 0 !== nf ? nf : Math.min(6, null !== (Ef = ff.furthestDistance) && void 0 !== Ef ? Ef : 1 / 0), this.furthestDistance = null !== (af = ff.furthestDistance) && void 0 !== af ? af : Math.max(64, this.closestDistance);
        const df = (0, Rf.g)(this.base.heading, this.base.pitch, this.forward),
          sf = bf.position,
          Df = this.closestDistance;
        this.goal = [sf[0] + df[0] * Df, sf[1] + df[1] * Df, sf[2] + df[2] * Df, Df, this.base.heading, this.base.pitch]
      }
      update(ff, tf, If) {
        var bf, ef;
        this.placeGoal(null !== (bf = this.settings.fov) && void 0 !== bf ? bf : this.nD.getBaseFov()), this.goal[4] = (0, Rf.B)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Lf = null !== (ef = this.settings.smoothMs) && void 0 !== ef ? ef : 400;
        !this.started || Lf < 1 ? (Nt(this.goal, this.smoothed), this.uo.fill(0), this.started = !0) : Zt(this.smoothed, this.uo, this.goal, Lf, ff), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Rf.k)(this.smoothed[5]), tf.apply(this.angles, If);
        const nf = (0, Rf.g)(If.heading, If.pitch, this.forward);
        for (let Ef = 0; Ef < 3; Ef++) If.position[Ef] = this.smoothed[Ef] - nf[Ef] * this.smoothed[3];
        If.fov = Gt(this.settings, this.nD)
      }
      continueFrom(ff) {
        ff instanceof xt && (Nt(ff.goal, this.goal), Nt(ff.smoothed, this.smoothed), Nt(ff.uo, this.uo), this.framedTargets = ff.framedTargets, this.started = ff.started)
      }
      reset() {
        this.uo.fill(0), this.started = !1
      }
      placeGoal(ff) {
        var tf;
        let If = 0;
        for (const df of this.settings.targets) {
          const ff = this.targets.currentAimPoint(df);
          ff && Xt(ff, this.pointAt(If++))
        }
        if (If > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const ff = this.targets.aimPoint(this.nD.localPlayerId);
          ff && Xt(ff, this.pointAt(If++))
        }
        const bf = this.goal;
        if (0 === If) return void(bf[3] = this.withinDistances(bf[3]));
        for (let df = 0; df < 3; df++) {
          let ff = 1 / 0,
            tf = -1 / 0;
          for (let bf = 0; bf < If; bf++) ff = Math.min(ff, this.points[bf][df]), tf = Math.max(tf, this.points[bf][df]);
          bf[df] = (ff + tf) / 2
        }
        let ef = 0;
        for (let df = 0; df < If; df++) {
          const ff = this.points[df];
          ef = Math.max(ef, Math.hypot(ff[0] - bf[0], ff[1] - bf[1], ff[2] - bf[2]))
        }
        const Lf = Math.tan((0, jf.i)(ff) / 2),
          nf = Math.atan(Lf * (!0 === this.settings.letterbox ? vt.f : 1)),
          Ef = Math.atan(Lf * this.nD.getAspectRatio()),
          af = (ef + (null !== (tf = this.settings.padding) && void 0 !== tf ? tf : 2)) / Math.sin(Math.min(nf, Ef));
        bf[3] = this.withinDistances(af)
      }
      withinDistances(ff) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, ff))
      }
      pointAt(ff) {
        return ff === this.points.length && this.points.push([0, 0, 0]), this.points[ff]
      }
    }
    class it {
      constructor(ff) {
        this.limits = ff, this.yawOffset = 0, this.pitchOffset = 0, this.Oz = 0, this.pointedAt = null
      }
      continueFrom(ff) {
        this.limits && (this.yawOffset = ff.yawOffset, this.pitchOffset = ff.pitchOffset, this.Oz = ff.Oz)
      }
      update(ff, tf) {
        const If = this.limits;
        if (!If) return;
        const bf = Number.isFinite(tf.jV) ? tf.jV : 0,
          ef = Number.isFinite(tf.RV) ? tf.RV : 0;
        if (tf.pointedAt) this.Oz = 0, this.pointedAt = {
          heading: tf.pointedAt.heading,
          pitch: tf.pointedAt.pitch
        };
        else if (0 !== bf || 0 !== ef) this.Oz = 0, this.yawOffset += bf, this.pitchOffset += ef;
        else {
          const tf = Math.max(0, this.Oz + ff - 200) - Math.max(0, this.Oz - 200);
          if (this.Oz += ff, void 0 !== If.returnMs && tf > 0) {
            const ff = If.returnMs > 0 ? Math.exp(-3 * tf / If.returnMs) : 0;
            this.yawOffset *= ff, this.pitchOffset *= ff
          }
        }
        this.clampOffsets(If)
      }
      clampOffsets(ff) {
        if (ff.maxYaw >= 180) this.yawOffset = (0, Rf.y)(0, this.yawOffset);
        else {
          const tf = (0, jf.i)(ff.maxYaw);
          this.yawOffset = Math.max(-tf, Math.min(tf, this.yawOffset))
        }
        const tf = (0, jf.i)(ff.maxPitch);
        this.pitchOffset = Math.max(-tf, Math.min(tf, this.pitchOffset))
      }
      apply(ff, tf) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Rf.y)(ff.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ff.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const If = (0, Rf.k)(ff.pitch + this.pitchOffset);
        this.pitchOffset = If - ff.pitch, tf.heading = (0, Rf.u)(ff.heading + this.yawOffset), tf.pitch = If
      }
      unapply(ff, tf) {
        tf.heading = (0, Rf.u)(ff.heading - this.yawOffset), tf.pitch = (0, Rf.k)(ff.pitch - this.pitchOffset)
      }
    }
    const Mt = 1e-6;

    function Wt(ff) {
      return Math.sqrt(ff[0] * ff[0] + ff[1] * ff[1] + ff[2] * ff[2])
    }

    function qt(ff, tf, If, bf, ef) {
      const Lf = ef * ef,
        nf = Lf * ef;
      return (2 * nf - 3 * Lf + 1) * ff + (nf - 2 * Lf + ef) * tf + (-2 * nf + 3 * Lf) * If + (nf - Lf) * bf
    }

    function gt(ff, tf, If, bf, ef) {
      const Lf = ef * ef;
      return (6 * Lf - 6 * ef) * ff + (3 * Lf - 4 * ef + 1) * tf + (-6 * Lf + 6 * ef) * If + (3 * Lf - 2 * ef) * bf
    }

    function pt(ff, tf) {
      const If = tf[0] - ff[0],
        bf = tf[1] - ff[1],
        ef = tf[2] - ff[2];
      return Math.sqrt(If * If + bf * bf + ef * ef)
    }

    function Ft(ff, tf, If, bf, ef, Lf) {
      for (let nf = 0; nf < 3; nf++) Lf[nf] = ef ? ff[nf] * bf : If[nf] - tf[nf];
      return ef && function(ff, tf) {
        const If = Wt(ff);
        if (If > tf) {
          const bf = tf / If;
          ff[0] *= bf, ff[1] *= bf, ff[2] *= bf
        }
      }(Lf, 3 * pt(tf, If)), Lf
    }

    function Ht(ff, tf, If, bf) {
      for (let ef = 0; ef < 3; ef++) bf[ef] = 6 * (tf[ef] - ff[ef]) - 2 * If[ef];
      if (Wt(bf) < Mt)
        for (let ef = 0; ef < 3; ef++) bf[ef] = tf[ef] - ff[ef];
      return bf
    }

    function fI(ff, tf) {
      return [2 * tf[0] - ff[0], 2 * tf[1] - ff[1], 2 * tf[2] - ff[2]]
    }

    function tI(ff, tf, If, bf, ef, Lf, nf) {
      if (!Lf && !nf) return 0;
      const Ef = Lf ? ff : 2 * tf - If,
        af = nf ? If : 2 * tf - ff,
        df = Lf ? bf : ef,
        sf = nf ? ef : bf,
        Df = (tf - Ef) / df,
        zf = (af - tf) / sf;
      if (Df * zf <= 0) return 0;
      const uf = (af - Ef) / (df + sf),
        Xf = 3 * Math.min(Math.abs(Df), Math.abs(zf));
      return Math.max(-Xf, Math.min(Xf, uf))
    }

    function II(ff, tf, If, bf, ef, Lf, nf) {
      const {
        u: Ef,
        segmentMs: af
      } = ff;
      if (!ff.curved) return If + (bf - If) * Ef;
      return qt(If, tI(tf, If, bf, ff.beforeMs, af, Lf, !0) * af, bf, tI(If, bf, ef, af, ff.afterMs, !0, nf) * af, Ef)
    }

    function bI(ff) {
      return Math.abs(ff.pitch) >= Rf.c
    }
    class eI {
      constructor(ff, tf, If, bf, ef) {
        this.nodes = ff, this.prevNodes = If, this.nextNodes = bf, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
          heading: 0,
          pitch: 0
        }, this.fromAngles = {
          heading: 0,
          pitch: 0
        }, this.toAngles = {
          heading: 0,
          pitch: 0
        }, this.afterAngles = {
          heading: 0,
          pitch: 0
        }, this.borrowedAngles = {
          heading: 0,
          pitch: 0
        }, this.tangents = ff.map(((ff, If) => this.nodeTangent(tf, ef, If)))
      }
      sample(ff, tf, If) {
        const {
          index: bf,
          toIndex: ef,
          segmentMs: Lf,
          curved: nf
        } = ff, Ef = this.fromAngles, af = this.toAngles, df = this.nodeAngles(bf, If.position, tf, Ef), sf = this.nodeAngles(ef, If.position, tf, af);
        if (Lf > 0 && "aim" !== df && "aim" !== sf && this.liveTangent(ff, Ef)) return If.heading = (0, Rf.u)(Ef.heading), void(If.pitch = Ef.pitch);
        if ("none" === df && "none" === sf) return;
        !nf && Lf > 0 && ("tangent" === df && this.liveTangent(ff, Ef), "tangent" === sf && this.liveTangent(ff, af)), "none" === df ? (0, Rf.m)(af, Ef) : "none" === sf && (0, Rf.m)(Ef, af);
        const Df = nf && ff.beforeIndex >= 0 && "none" !== this.nodeAngles(ff.beforeIndex, If.position, tf, this.beforeAngles),
          zf = nf && ff.afterIndex >= 0 && "none" !== this.nodeAngles(ff.afterIndex, If.position, tf, this.afterAngles),
          uf = (0, Rf.B)(Ef.heading, af.heading),
          Xf = II(ff, Df ? (0, Rf.B)(Ef.heading, this.beforeAngles.heading) : 0, Ef.heading, uf, zf ? (0, Rf.B)(uf, this.afterAngles.heading) : 0, Df, zf);
        If.heading = (0, Rf.u)(Xf), If.pitch = (0, Rf.k)(II(ff, this.beforeAngles.pitch, Ef.pitch, af.pitch, this.afterAngles.pitch, Df, zf))
      }
      nodeAngles(ff, tf, If, bf) {
        const ef = this.rawNodeAngles(ff, tf, If, bf);
        return "none" !== ef && bI(bf) && !this.borrowHeading(this.prevNodes[ff], tf, If, bf) && this.borrowHeading(this.nextNodes[ff], tf, If, bf), ef
      }
      borrowHeading(ff, tf, If, bf) {
        const ef = this.borrowedAngles;
        return !(ff < 0 || "none" === this.rawNodeAngles(ff, tf, If, ef) || bI(ef)) && (bf.heading = ef.heading, !0)
      }
      rawNodeAngles(ff, tf, If, bf) {
        const ef = this.nodes[ff].keyframe;
        if (ef.lookDirection) return (0, Rf.p)(ef.lookDirection, bf), "aim";
        if (void 0 !== ef.lookAt) {
          const ff = If(ef.lookAt);
          if (ff) return (0, Rf.s)(tf, ff, bf), "aim"
        }
        const Lf = this.tangents[ff];
        return Lf ? ((0, Rf.m)(Lf, bf), "tangent") : "none"
      }
      liveTangent(ff, tf) {
        const If = this.nodes[ff.index].position,
          bf = this.nodes[ff.toIndex].position,
          ef = this.derivative;
        for (let Lf = 0; Lf < 3; Lf++) ef[Lf] = gt(If[Lf], ff.fromTangent[Lf], bf[Lf], ff.toTangent[Lf], ff.u);
        return Wt(ef) > 1e-9 ? ((0, Rf.p)(ef, tf), !0) : !(pt(If, bf) < Mt) && ((0, Rf.p)(Ht(If, bf, ff.u < .5 ? ff.toTangent : ff.fromTangent, ef), tf), !0)
      }
      nodeTangent(ff, tf, If) {
        var bf;
        const ef = ff[If];
        if (Wt(ef) > 1e-9) return (0, Rf.p)(ef, {
          heading: 0,
          pitch: 0
        });
        const Lf = null !== (bf = this.restDirectionTo(If, If + 1, ff, tf)) && void 0 !== bf ? bf : this.restDirectionTo(If, If - 1, ff, tf);
        return Lf ? (0, Rf.p)(Lf, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(ff, tf, If, bf) {
        const ef = this.nodes[ff],
          Lf = this.nodes[tf];
        if (!Lf || pt(ef.position, Lf.position) < Mt) return null;
        const [nf, Ef] = tf > ff ? [ef, Lf] : [Lf, ef], af = Ft(If[tf], nf.position, Ef.position, Ef.timeMs - nf.timeMs, bf, [0, 0, 0]);
        return Ht(nf.position, Ef.position, af, [0, 0, 0])
      }
    }

    function LI(ff, tf) {
      const If = ff.lookDirection || tf.lookDirection ? function(ff, tf) {
        if (!ff || !tf) return ff === tf;
        const If = Wt(ff),
          bf = Wt(tf);
        return Math.hypot(ff[0] / If - tf[0] / bf, ff[1] / If - tf[1] / bf, ff[2] / If - tf[2] / bf) < Mt
      }(ff.lookDirection, tf.lookDirection) : (bf = ff.lookAt, ef = tf.lookAt, "object" !== typeof bf || "object" !== typeof ef ? bf === ef : pt(bf, ef) < Mt);
      var bf, ef;
      return pt(ff.position, tf.position) < Mt && ff.fov === tf.fov && If
    }
    class nI {
      constructor(ff, tf, If) {
        if (this.smooth = tf, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
            index: 0,
            toIndex: 0,
            u: 0,
            segmentMs: 0,
            curved: !1,
            beforeIndex: -1,
            afterIndex: -1,
            beforeMs: 0,
            afterMs: 0,
            fromTangent: [0, 0, 0],
            toTangent: [0, 0, 0]
          }, 0 === ff.length) throw new Error("A camera path needs at least one keyframe");
        for (let nf = 1; nf < ff.length; nf++)
          if (!(ff[nf].timeMs > ff[nf - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = ff.map((ff => {
          var tf;
          return {
            timeMs: ff.timeMs,
            position: [...ff.position],
            keyframe: ff,
            easing: (0, st.q)(null !== (tf = ff.easing) && void 0 !== tf ? tf : "linear")
          }
        }));
        const bf = this.nodes[0],
          ef = this.nodes[this.nodes.length - 1],
          Lf = If && this.nodes.length > 1;
        Lf && !LI(bf.keyframe, ef.keyframe) && this.nodes.push({
          ...bf,
          timeMs: ef.timeMs + (ef.timeMs - bf.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Lf ? this.nodes[this.nodes.length - 1].timeMs - bf.timeMs : 0, this.prevNodes = this.nodes.map(((ff, tf) => this.neighbour(tf, -1))), this.nextNodes = this.nodes.map(((ff, tf) => this.neighbour(tf, 1))), this.prevGaps = this.prevNodes.map(((ff, tf) => ff >= 0 ? this.gapMs(tf, -1) : 0)), this.nextGaps = this.nextNodes.map(((ff, tf) => ff >= 0 ? this.gapMs(tf, 1) : 0)), this.velocities = this.nodes.map(((ff, tf) => {
          const If = this.prevNodes[tf],
            bf = this.nextNodes[tf];
          return function(ff, tf, If, bf, ef, Lf) {
            if (Lf[0] = 0, Lf[1] = 0, Lf[2] = 0, !ff && !If) return Lf;
            const nf = null !== ff && void 0 !== ff ? ff : fI(null !== If && void 0 !== If ? If : tf, tf),
              Ef = null !== If && void 0 !== If ? If : fI(null !== ff && void 0 !== ff ? ff : tf, tf),
              af = ff ? bf : ef,
              df = If ? ef : bf,
              sf = pt(nf, tf),
              Df = pt(tf, Ef);
            if (sf < Mt || Df < Mt) return Lf;
            const zf = Math.sqrt(sf),
              uf = Math.sqrt(Df),
              Xf = (zf + uf) / (af + df);
            for (let of = 0; of < 3; of ++) {
              const ff = (tf[of] - nf[of]) / zf - (Ef[of] - nf[of]) / (zf + uf) + (Ef[of] - tf[of]) / uf;
              Lf[of] = ff * Xf
            }
            return Lf
          }(If >= 0 ? this.nodes[If].position : null, ff.position, bf >= 0 ? this.nodes[bf].position : null, this.prevGaps[tf], this.nextGaps[tf], [0, 0, 0])
        })), this.aim = new eI(this.nodes, this.velocities, this.prevNodes, this.nextNodes, tf)
      }
      sample(ff, tf, If, bf) {
        const ef = this.findSegment(this.pathTime(ff));
        this.samplePosition(ef, bf.position), this.aim.sample(ef, tf, bf);
        const {
          beforeIndex: Lf,
          afterIndex: nf
        } = ef;
        bf.fov = II(ef, Lf >= 0 ? this.fovAt(Lf, If) : 0, this.fovAt(ef.index, If), this.fovAt(ef.toIndex, If), nf >= 0 ? this.fovAt(nf, If) : 0, Lf >= 0, nf >= 0)
      }
      pathTime(ff) {
        const tf = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || ff <= tf) return ff;
        const If = ff - tf;
        return tf + If - this.loopMs * Math.floor(If / this.loopMs)
      }
      findSegment(ff) {
        const tf = this.nodes,
          If = this.segment;
        let bf = If.index;
        for (ff < tf[bf].timeMs && (bf = 0); bf < tf.length - 2 && tf[bf + 1].timeMs <= ff;) bf++;
        const ef = Math.min(bf + 1, tf.length - 1),
          Lf = tf[ef].timeMs - tf[bf].timeMs;
        return If.index = bf, If.toIndex = ef, If.segmentMs = Lf, If.u = Lf > 0 ? (0, st.p)((ff - tf[bf].timeMs) / Lf, tf[bf].easing) : 1, If.curved = this.smooth && Lf > 0, If.beforeIndex = this.prevNodes[bf], If.afterIndex = this.nextNodes[ef], If.beforeMs = this.prevGaps[bf], If.afterMs = this.nextGaps[ef], If
      }
      samplePosition(ff, tf) {
        const {
          fromTangent: If,
          toTangent: bf,
          curved: ef
        } = ff, Lf = this.nodes[ff.index].position, nf = this.nodes[ff.toIndex].position;
        Ft(this.velocities[ff.index], Lf, nf, ff.segmentMs, ef, If), Ft(this.velocities[ff.toIndex], Lf, nf, ff.segmentMs, ef, bf);
        const Ef = ff.u;
        for (let af = 0; af < 3; af++) tf[af] = ef ? qt(Lf[af], If[af], nf[af], bf[af], Ef) : Lf[af] + (nf[af] - Lf[af]) * Ef
      }
      fovAt(ff, tf) {
        var If;
        return null !== (If = this.nodes[ff].keyframe.fov) && void 0 !== If ? If : tf
      }
      neighbour(ff, tf) {
        const If = this.nodes.length - 1,
          bf = ff + tf;
        return bf >= 0 && bf <= If ? bf : this.loopMs <= 0 || If < 2 ? -1 : bf < 0 ? If - 1 : 1
      }
      gapMs(ff, tf) {
        const If = this.nodes.length - 1;
        if (1 === tf) {
          const tf = ff === If ? 0 : ff;
          return this.nodes[tf + 1].timeMs - this.nodes[tf].timeMs
        }
        const bf = 0 === ff ? If : ff;
        return this.nodes[bf].timeMs - this.nodes[bf - 1].timeMs
      }
    }

    function EI(ff, tf, If) {
      return null !== If && Number.isFinite(If) ? (ff.set(tf, If), If) : ff.get(tf)
    }
    class aI {
      constructor(ff) {
        this.nD = ff, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = tf => ff.getEntityPosition(tf), this.readAimPoint = tf => ff.getEntityAimPoint(tf)
      }
      aimPoint(ff) {
        return "string" !== typeof ff ? Ct(ff, 3) ? ff : null : this.resolve(ff, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(ff) {
        const tf = "string" === typeof ff ? this.nD.getEntityAimPoint(ff) : ff;
        return tf && Ct(tf, 3) ? tf : null
      }
      feetPosition(ff) {
        return this.resolve(ff, this.readFeet, this.lastFeet)
      }
      heading(ff) {
        const tf = EI(this.lastHeadings, ff, this.nD.getEntityHeading(ff));
        return void 0 !== tf ? tf : ff === this.nD.localPlayerId ? 0 : this.heading(this.nD.localPlayerId)
      }
      pitch(ff) {
        var tf;
        return null !== (tf = EI(this.lastPitches, ff, this.nD.getEntityPitch(ff))) && void 0 !== tf ? tf : 0
      }
      lookHeading(ff) {
        var tf;
        return null !== (tf = EI(this.lastLookHeadings, ff, this.nD.getEntityLookHeading(ff))) && void 0 !== tf ? tf : this.heading(ff)
      }
      resolve(ff, tf, If) {
        const bf = tf(ff);
        let ef = If.get(ff);
        return bf && Ct(bf, 3) ? (ef || (ef = [0, 0, 0], If.set(ff, ef)), ef[0] = bf[0], ef[1] = bf[1], ef[2] = bf[2], ef) : ef || (ff === this.nD.localPlayerId ? null : this.resolve(this.nD.localPlayerId, tf, If))
      }
    }
    const dI = 20 * Math.PI / 180,
      cI = Math.cos(dI);
    class sI {
      constructor() {
        this.UD = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(ff, tf, If, bf) {
        this.advance(bf);
        const ef = this.slice;
        ff < tf && (ff < this.nearest[ef] || !this.holdsAlong(ef, If)) && (this.nearest[ef] = ff, this.nearestDir.set(If, 3 * ef));
        let Lf = Math.min(ff, tf);
        for (let af = 0; af < 8; af++) this.nearest[af] < Lf && this.holdsAlong(af, If) && (Lf = this.nearest[af]);
        const nf = this.UD,
          Ef = nf < 0 || Lf <= nf ? Lf : Lf + (nf - Lf) * Math.exp(-bf / 150);
        return tf - Ef < .001 ? (this.reset(), tf) : (this.UD = Ef, Ef)
      }
      reset() {
        this.UD = -1, this.clearHold()
      }
      Bx(ff) {
        this.UD = ff.UD, this.nearest.set(ff.nearest), this.nearestDir.set(ff.nearestDir), this.slice = ff.slice, this.sliceLeftMs = ff.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(ff, tf) {
        const If = 3 * ff;
        return tf[0] * this.nearestDir[If] + tf[1] * this.nearestDir[If + 1] + tf[2] * this.nearestDir[If + 2] >= cI
      }
      advance(ff) {
        if (ff >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= ff; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function DI(ff) {
      return {
        heading: ff.heading,
        pitch: ff.pitch
      }
    }

    function zI(ff, tf) {
      Number.isFinite(ff.heading) && Number.isFinite(ff.pitch) || (0, Rf.m)(tf, ff)
    }

    function uI(ff, tf, If, bf, ef) {
      if (tf) return void(0, Rf.p)(tf, ef);
      const Lf = bf.aimPoint(If);
      Lf && (0, Rf.s)(ff, Lf, ef)
    }
    class XI {
      constructor(ff, tf, If, bf) {
        this.settings = ff, this.nD = tf, this.targets = If, this.base = void 0, this.base = DI(bf)
      }
      update(ff, tf, If) {
        var bf;
        const ef = this.settings;
        Xt(ef.position, If.position), uI(ef.position, ef.lookDirection, null !== (bf = ef.lookAt) && void 0 !== bf ? bf : this.nD.localPlayerId, this.targets, this.base), tf.apply(this.base, If), If.fov = Gt(ef, this.nD)
      }
      continueFrom(ff) {
        ff instanceof XI && (0, Rf.m)(ff.base, this.base)
      }
      reset(ff) {
        zI(this.base, ff)
      }
    }
    class oI {
      constructor(ff, tf, If, bf) {
        this.settings = ff, this.nD = tf, this.targets = If, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.uo = [0, 0, 0], this.started = !1, this.pull = new sI, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new ht.e, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = DI(bf), this.goal = [...bf.position]
      }
      update(ff, tf, If, bf) {
        var ef, Lf;
        const nf = this.settings,
          Ef = null !== (ef = nf.target) && void 0 !== ef ? ef : this.nD.localPlayerId,
          af = this.targets.feetPosition(Ef),
          df = "eye" === nf.anchor,
          sf = df && !nf.lookDirection && void 0 === nf.lookAt;
        this.drag.update(bf);
        let Df = !1;
        var zf, uf;
        af && (Df = this.foundFeet && pt(this.lastFeet, af) > 32 + .1 * ff, Xt(af, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (zf = df ? this.targets.aimPoint(Ef) : null) && void 0 !== zf ? zf : af, Ef), sf || this.drag.orbit(this.goal, null !== (uf = this.targets.aimPoint(Ef)) && void 0 !== uf ? uf : af));
        const Xf = null !== (Lf = nf.smoothMs) && void 0 !== Lf ? Lf : 0;
        !this.started || Xf < 1 || Df ? (Xt(this.goal, this.smoothed), this.uo.fill(0), this.started = !0) : Zt(this.smoothed, this.uo, this.goal, Xf, ff), Df && this.pull.reset(), Xt(this.smoothed, If.position);
        const of = !0 === nf.avoidTerrain ? this.pullIn(Ef, ff, If) : 1;
        let Cf = this.goal;
        if ("target" === nf.offsetSpace) Cf = If.position;
        else if (of < 1) {
          Cf = this.aimOrigin;
          for (let ff = 0; ff < 3; ff++) Cf[ff] = If.position[ff] + (this.goal[ff] - this.smoothed[ff]) * of
        }
        if (sf) {
          const tf = this.targets.lookHeading(Ef),
            If = this.targets.pitch(Ef),
            bf = 1 - Math.exp(-ff / 50),
            ef = (0, Rf.u)(this.eyeHeading + (0, Rf.y)(this.eyeHeading, tf) * bf),
            Lf = this.eyePitch + (If - this.eyePitch) * bf,
            nf = Ef !== this.nD.localPlayerId && Number.isFinite(ef) && Number.isFinite(Lf) && !Df;
          this.eyeHeading = nf ? ef : (0, Rf.u)(tf), this.eyePitch = nf ? Lf : If, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var wf;
          this.eyeHeading = NaN, this.eyePitch = NaN, uI(Cf, nf.lookDirection, null !== (wf = nf.lookAt) && void 0 !== wf ? wf : Ef, this.targets, this.base)
        }
        tf.apply(sf && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, If), If.fov = Gt(nf, this.nD)
      }
      continueFrom(ff) {
        ff instanceof oI && vf(ff.settings.target, this.settings.target) && ((0, Rf.m)(ff.base, this.base), Xt(ff.goal, this.goal), Xt(ff.lastFeet, this.lastFeet), this.foundFeet = ff.foundFeet, Xt(ff.smoothed, this.smoothed), Xt(ff.uo, this.uo), this.started = ff.started, this.eyeHeading = ff.eyeHeading, this.eyePitch = ff.eyePitch, ff.settings.anchor === this.settings.anchor && this.drag.Bx(ff.drag), !0 === ff.settings.avoidTerrain && this.pull.Bx(ff.pull))
      }
      reset(ff) {
        zI(this.base, ff), this.uo.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(ff, tf, If) {
        const bf = this.targets.aimPoint(ff),
          ef = If.position,
          Lf = bf ? pt(bf, ef) : NaN;
        if (!bf || !(Lf > 0)) return this.pull.reset(), 1;
        const nf = this.toCamera;
        for (let af = 0; af < 3; af++) nf[af] = (ef[af] - bf[af]) / Lf;
        const Ef = this.pull.update(function(ff, tf, If, bf) {
          const ef = ff.raycastTerrain(tf, If, bf);
          return null !== ef && Number.isFinite(ef) ? Math.min(bf, Math.max(0, ef - .2)) : bf
        }(this.nD, bf, nf, Lf), Lf, nf, tf);
        if (Ef >= Lf) return 1;
        for (let af = 0; af < 3; af++) ef[af] = bf[af] + nf[af] * Ef;
        return Ef / Lf
      }
      placeGoal(ff, tf) {
        const If = this.settings.offset;
        let bf = If[0],
          ef = If[2];
        if ("target" === this.settings.offsetSpace) {
          const ff = this.targets.heading(tf),
            Lf = Math.cos(ff),
            nf = Math.sin(ff);
          bf = If[0] * Lf + If[2] * nf, ef = -If[0] * nf + If[2] * Lf
        }
        this.goal[0] = ff[0] + bf, this.goal[1] = ff[1] + If[1], this.goal[2] = ff[2] + ef
      }
    }
    class CI {
      constructor(ff, tf, If, bf) {
        var ef, Lf;
        this.settings = ff, this.nD = tf, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ff.keyframes.length > 0 ? new nI(ff.keyframes, null === (ef = ff.smooth) || void 0 === ef || ef, null !== (Lf = ff.loop) && void 0 !== Lf && Lf) : null, this.base = ot(bf, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = ff => If.aimPoint(ff)
      }
      update(ff, tf, If) {
        this.elapsedMs += ff;
        const bf = Gt(this.settings, this.nD);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, bf, this.base) : this.base.fov = bf, Xt(this.base.position, If.position), If.fov = this.base.fov, tf.apply(this.base, If)
      }
      continueFrom(ff) {
        ff instanceof CI && vf(ff.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = ff.elapsedMs, ot(ff.base, this.base))
      }
      reset(ff) {
        zI(this.base, ff), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function wI(ff, tf) {
      return function(ff, tf) {
        return vf(ff, tf, hf)
      }(ff, tf)
    }
    class UI {
      constructor(ff, tf, If) {
        var bf;
        this.settings = ff, this.nD = tf, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const ef = null !== If && If.settings.mode === ff.mode,
          Lf = ef ? If.pose : tf.getDefaultPose();
        this.pose = ot(Lf, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = ot(ef ? If.lastGoodPose : Lf, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new it(ff.playerLook), this.targets = null !== (bf = null === If || void 0 === If ? void 0 : If.targets) && void 0 !== bf ? bf : new aI(tf);
        const nf = ot(Lf, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        ef && If.look.unapply(nf, nf), this.mode = function(ff, tf, If, bf) {
          switch (ff.mode) {
            case "fixed":
              return new XI(ff, tf, If, bf);
            case "follow":
              return new oI(ff, tf, If, bf);
            case "path":
              return new CI(ff, tf, If, bf);
            case "frame":
              return new xt(ff, tf, If, bf)
          }
        }(ff, tf, this.targets, nf), ef && (this.look.continueFrom(If.look), this.mode.continueFrom(If.mode))
      }
      update(ff, tf) {
        return this.look.update(ff, tf), this.mode.update(ff, this.look, this.pose, tf), wt(this.pose) ? ot(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), ot(this.lastGoodPose, this.pose), this.mode.reset(wt(this.lastGoodPose) ? this.lastGoodPose : this.nD.getDefaultPose())), this.pose
      }
    }

    function JI(ff) {
      return [0, 0, ff[2], ff[3]]
    }
    class rI {
      constructor(ff) {
        this.nD = ff, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new zt, this.shot = null, this.blend = null, this.mixed = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.output = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(ff) {
        const tf = function(ff) {
          if ("object" !== typeof ff || null === ff) return {
            mode: "default"
          };
          const tf = {
              blendInMs: Ot(ff.blendInMs, 0, Nf),
              blendEasing: At(ff.blendEasing),
              transition: jt(ff.transition),
              letterbox: Rt(ff.letterbox),
              hideHud: Rt(ff.hideHud)
            },
            If = {
              mode: "default",
              ...tf
            };
          if ("default" === ff.mode || "fixed" === ff.mode && !Ct(ff.position, 3)) return If;
          const bf = {
            ...tf,
            fov: Ot(ff.fov, Gf, Zf),
            playerFacing: (ef = ff.playerFacing, Jt.includes(ef) ? ef : void 0),
            playerLook: St(ff.playerLook)
          };
          var ef, Lf, nf;
          switch (ff.mode) {
            case "fixed":
              return {
                ...ff, ...bf, position: kt(ff.position), lookAt: Kt(ff.lookAt), lookDirection: Yt(ff.lookDirection)
              };
            case "follow":
              return {
                ...ff, ...bf, target: "string" === typeof ff.target ? ff.target : void 0, anchor: (nf = ff.anchor, rt.includes(nf) ? nf : void 0), lookAt: Kt(ff.lookAt), offset: (Lf = ff.offset, Array.isArray(Lf) ? [Tt(Lf[0], -xf, xf, 0), Tt(Lf[1], -xf, xf, 0), Tt(Lf[2], -xf, xf, 0)] : [0, 0, 0]), lookDirection: Yt(ff.lookDirection), smoothMs: Ot(ff.smoothMs, 0, Mf)
              };
            case "path":
              return {
                ...ff, ...bf, keyframes: mt(ff.keyframes)
              };
            case "frame":
              return {
                ...ff, ...bf, targets: Qt(ff.targets), viewHeading: Ot(ff.viewHeading, -bt, bt), viewElevation: Ot(ff.viewElevation, 0, et), padding: Ot(ff.padding, 0, It), closestDistance: Ot(ff.closestDistance, 0, It), furthestDistance: Ot(ff.furthestDistance, 0, It), smoothMs: Ot(ff.smoothMs, 0, Mf)
              };
            default:
              return If
          }
        }(ff);
        if (vf(tf, this.pending ? this.pending.settings : this.settings)) return;
        const If = wI(this.settings, tf);
        if (void 0 !== tf.transition && !If) return this.pending = {
          settings: tf,
          shot: "default" === tf.mode ? null : new UI(tf, this.nD, null)
        }, void this.fade.fadeOut(tf.transition);
        const bf = null !== this.pending;
        this.pending = null, !bf && If || this.fade.fadeIn(gf), this.show(tf, !1)
      }
      show(ff, tf) {
        var If, bf;
        if (vf(ff, this.settings)) return;
        const ef = !tf && wI(this.settings, ff);
        this.settings = ff;
        const Lf = null !== this.blend && this.blend.elapsedMs > 0,
          nf = ot(this.hasOutput ? this.output : this.nD.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === ff.mode ? null : new UI(ff, this.nD, tf ? null : this.shot), ef) return;
        const Ef = tf || !this.shot && !this.hasOutput ? 0 : null !== (If = ff.blendInMs) && void 0 !== If ? If : 0;
        if (Ef <= 0) return void(this.blend = null);
        const af = (0, st.q)(null !== (bf = ff.blendEasing) && void 0 !== bf ? bf : "easeInOut");
        this.blend = {
          from: nf,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Ef,
          easing: Lf ? JI(af) : af
        }
      }
      getSettings() {
        return this.settings
      }
      getScreenFade() {
        return this.fade.getScreen()
      }
      getLoadingPositions() {
        return this.loadingPositions
      }
      isActive() {
        return null !== this.shot || null !== this.blend
      }
      update(ff, tf) {
        const If = Number.isFinite(ff) && ff > 0 ? ff : 0;
        if (this.fade.advance(If) && null !== this.pending) {
          const {
            settings: ff
          } = this.pending;
          this.pending = null, this.show(ff, !0)
        }
        this.loadingPositions.length = 0;
        const bf = this.pending;
        if (null !== bf && void 0 !== bf && bf.shot) {
          const ff = "path" === bf.settings.mode ? 0 : If;
          this.noteLoadingPosition(bf.shot.update(ff, ut).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const ef = this.shot ? this.shot.update(If, tf) : this.nD.getDefaultPose();
        this.shot && this.noteLoadingPosition(ef.position);
        const Lf = this.blend;
        if (!Lf) return this.writeOutput(ef);
        Lf.elapsedMs += If;
        const nf = Math.min(1, Lf.elapsedMs / Lf.durationMs);
        if (Lf.headingDelta = Number.isFinite(Lf.headingDelta) ? (0, Rf.B)(Lf.headingDelta, ef.heading - Lf.from.heading) : (0, Rf.y)(Lf.from.heading, ef.heading), function(ff, tf, If, bf, ef) {
            for (let Lf = 0; Lf < 3; Lf++) ef.position[Lf] = ff.position[Lf] + (tf.position[Lf] - ff.position[Lf]) * bf;
            ef.heading = (0, Rf.u)(ff.heading + If * bf), ef.pitch = ff.pitch + (tf.pitch - ff.pitch) * bf, ef.fov = ff.fov + (tf.fov - ff.fov) * bf
          }(Lf.from, ef, Lf.headingDelta, (0, st.p)(nf, Lf.easing), this.mixed), nf >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Lf.fromScripted && this.noteLoadingPosition(Lf.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(ff) {
        if (ff.every(Number.isFinite)) {
          const tf = this.loadingPositions;
          tf.push(Xt(ff, this.loadingSlots[tf.length]))
        }
      }
      writeOutput(ff) {
        const tf = this.output;
        wt(ff) ? ot(ff, tf) : this.hasOutput || ot(this.nD.getDefaultPose(), tf), tf.pitch = (0, Rf.k)(tf.pitch);
        const If = this.nD.getDefaultFov(),
          bf = Number.isFinite(If) && If > 0 && If < 180,
          ef = bf ? Math.min(Gf, If) : Gf,
          Lf = bf ? Math.max(Zf, If) : Zf;
        return tf.fov = Number.isFinite(tf.fov) ? Math.min(Lf, Math.max(ef, tf.fov)) : Lf, this.hasOutput = !0, tf
      }
    }
    var TI = If(41911),
      OI = If(3927);

    function kI(ff) {
      if (!Bt(ff)) return null;
      const tf = Number(ff);
      return (0 | tf) === tf ? tf : null
    }
    class KI {
      constructor(ff) {
        this.api = ff, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.iL = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = of.sd, this.localName = String(of.sd)
      }
      readView() {
        this.defaultPoseRead = !1, this.iL = null;
        const ff = this.api.queries.directorView() >= of.Mb.BYTES ? this.api.scratchData(of.Mb.BYTES, "the director's view") : null;
        null !== ff && (this.defaultFov = (0, jf.u)(of.Mb.fov(ff, 0)), this.baseFov = (0, jf.u)(of.Mb.baseFov(ff, 0)), this.aspect = of.Mb.aspect(ff, 0), this.bodyHeading = of.Mb.bodyHeading(ff, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ff) {
        this.viewHeading = ff
      }
      get localPlayerId() {
        const ff = of.y.localId(this.api.apiView, 0);
        return ff !== this.localId && (this.localId = ff, this.localName = String(ff)), this.localName
      }
      getEntityPosition(ff) {
        return this.readEntity(ff) ? this.entityFeet : null
      }
      getEntityAimPoint(ff) {
        return this.readEntity(ff) ? this.entityAim : null
      }
      getEntityHeading(ff) {
        const tf = kI(ff);
        if (null === tf) return null;
        const If = of.y.localId(this.api.apiView, 0);
        return tf === If && If !== of.sd ? this.viewHeading : this.readEntity(ff) ? this.entityHeading : null
      }
      getEntityPitch(ff) {
        return this.readEntity(ff) ? this.entityPitch : null
      }
      getEntityLookHeading(ff) {
        return this.readEntity(ff) ? this.entityLookHeading : null
      }
      raycastTerrain(ff, tf, If) {
        const bf = this.api.queries.cameraSweep(ff[0], ff[1], ff[2], tf[0], tf[1], tf[2], If);
        return bf < If - 1e-6 ? bf : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ff = this.defaultPose;
        ff.fov = this.defaultFov;
        const tf = this.api.queries.directorDefaultPose() >= of.Eb.BYTES ? this.api.scratchData(of.Eb.BYTES, "the director's default pose") : null;
        if (null === tf) return ff;
        for (let If = 0; If < 3; If++) ff.position[If] = of.Eb.eye(tf, 0, If);
        return ff.heading = of.Eb.heading(tf, 0), ff.pitch = of.Eb.pitch(tf, 0), ff
      }
      getDefaultFov() {
        return this.defaultFov
      }
      getBaseFov() {
        return this.baseFov
      }
      getAspectRatio() {
        return this.aspect
      }
      readEntity(ff) {
        const tf = kI(ff);
        if (null === tf) return !1;
        if (tf === this.iL) return this.entityLive;
        this.iL = tf;
        const If = this.api.queries.directorEntity(tf) >= of.Hb.BYTES ? this.api.scratchData(of.Hb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== If, null === If) return !1;
        for (let Lf = 0; Lf < 3; Lf++) this.entityFeet[Lf] = of.Hb.feet(If, 0, Lf), this.entityAim[Lf] = this.entityFeet[Lf];
        this.entityAim[1] += of.Hb.eyeHeight(If, 0), this.entityHeading = of.Hb.heading(If, 0);
        const bf = of.Hb.pitch(If, 0);
        this.entityPitch = Number.isNaN(bf) ? null : bf;
        const ef = of.Hb.lookHeading(If, 0);
        return this.entityLookHeading = Number.isNaN(ef) ? null : ef, !0
      }
    }
    const lI = {
        mode: "default"
      },
      BI = {
        show: () => {},
        clear: () => {}
      };

    function QI() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class YI {
      constructor(ff) {
        this.options = ff, this.nD = void 0, this.director = void 0, this.latest = lI, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          jV: 0,
          RV: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = of.Ab.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Tz = new Int32Array(3 * of.re), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * of.re), this.nD = new KI(ff.api), this.director = new rI(this.nD)
      }
      settingsChanged(ff) {
        let tf = lI;
        if (ff.length > 0) try {
          tf = (0, TI.e)(ff)
        } catch {}
        this.latest = tf, this.pending = tf
      }
      call(ff, tf, If, bf, ef, Lf) {
        var nf, Ef;
        this.holding = !1;
        const af = this.answeredPose && 0 === (bf & of.Jb.Held);
        let df;
        try {
          df = this.answer(ff, tf, If, bf, ef, Lf), this.threw = !1
        } catch (sf) {
          this.options.reportError(sf);
          df = !this.threw && this.answeredPose && !af ? this.sendLastPose() : of.Ab.None, this.threw = !0
        }
        return this.answeredPose = df !== of.Ab.None, this.holding = this.answeredPose && !af, null === (nf = (Ef = this.options).showFacing) || void 0 === nf || nf.call(Ef, this.holding ? this.facing : null), df
      }
      holdsView() {
        return this.holding
      }
      answer(ff, tf, If, bf, ef, Lf) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          nD: nf
        } = this;
        nf.readView();
        if (0 !== (bf & of.Jb.Held) || nf.setViewHeading((0, Rf.u)(nf.bodyHeading)), void 0 !== this.pending) {
          const ff = this.pending;
          this.pending = void 0, this.director.setSettings(ff), this.syncShownSettings()
        }
        this.readLook((0, OI.e)(tf), (0, OI.e)(If), bf, (0, OI.e)(ef), (0, OI.e)(Lf));
        const Ef = this.director.update(ff / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Ef) return of.Ab.None;
        const af = this.lastPose;
        return Xt(Ef.position, af.position), af.heading = (0, Rf.u)(Ef.heading), af.pitch = (0, Rf.k)(Ef.pitch), af.fovRadians = (0, jf.i)(Ef.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return of.Ab.Pose;
        switch (this.facing) {
          case "camera":
            return of.Ab.FaceCamera;
          case "cursor":
            return of.Ab.FaceCursor;
          default:
            return of.Ab.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ff,
          heading: tf,
          pitch: If,
          fovRadians: bf
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ff[0], ff[1], ff[2], tf, If, bf) ? of.Ab.None : this.lastAnswer
      }
      afterFrame(ff) {
        ff ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = lI, this.idle()
      }
      restart() {
        const ff = this.holding;
        this.idle(), this.holding = ff
      }
      idle() {
        var ff, tf;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new rI(this.nD), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ff = (tf = this.options).showFacing) || void 0 === ff || ff.call(tf, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ff = this.director.getSettings();
        if (ff === this.shownSettings) return;
        this.shownSettings = ff;
        const tf = function(ff) {
          var tf;
          const If = "default" === ff.mode ? "movement" : null !== (tf = ff.playerFacing) && void 0 !== tf ? tf : "movement";
          return "cursor" === If ? {
            facing: If,
            mouseTurns: null
          } : {
            facing: If,
            mouseTurns: "default" !== ff.mode && void 0 !== ff.playerLook ? "look" : "view"
          }
        }(ff);
        this.facing = tf.facing, this.mouseTurns = tf.mouseTurns
      }
      readLook(ff, tf, If, bf, ef) {
        const Lf = this.look;
        (0, ht.n)(Lf);
        const nf = 0 !== (If & of.Jb.LookPointed);
        if (null === this.mouseTurns && !nf) return Lf.jV = 0, Lf.RV = 0, void(Lf.pointedAt = void 0);
        let Ef;
        nf && (this.pointedAt.heading = bf, this.pointedAt.pitch = ef, Ef = this.pointedAt);
        const {
          nD: af
        } = this;
        af.setViewHeading(function(ff, tf, If, bf, ef, Lf) {
          return Lf.jV = 0, Lf.RV = 0, Lf.pointedAt = void 0, void 0 !== bf ? ef ? (Lf.pointedAt = bf, ff) : (0, Rf.u)(bf.heading) : ef ? (Lf.jV = tf, Lf.RV = If, ff) : (0, Rf.u)(ff + tf)
        }(af.getViewHeading(), ff, tf, Ef, "look" === this.mouseTurns, Lf))
      }
      writeCentres(ff) {
        const tf = this.next,
          If = Math.min(ff.length, of.re);
        for (let bf = 0; bf < If; bf++)
          for (let If = 0; If < 3; If++) tf[3 * bf + If] = Math.floor(ff[bf][If] / of.I);
        this.setCentres(If)
      }
      setCentres(ff) {
        const {
          Tz: tf,
          next: If
        } = this;
        let bf = ff === this.centresLen;
        for (let ef = 0; bf && ef < 3 * ff; ef++) bf = tf[ef] === If[ef];
        bf || (tf.fill(0), tf.set(If.subarray(0, 3 * ff)), this.centresLen = ff, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ff = this.options.cmd();
        null !== ff && (0, of.qg)(ff, 0, this.Tz, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ff, tf, If;
        return null !== (ff = null === (tf = (If = this.options).screen) || void 0 === tf ? void 0 : tf.call(If)) && void 0 !== ff ? ff : BI
      }
      hidden() {
        var ff;
        return (null !== (ff = this.options.isPageHidden) && void 0 !== ff ? ff : QI)()
      }
      now() {
        var ff, tf, If;
        return null !== (ff = null === (tf = (If = this.options).now) || void 0 === tf ? void 0 : tf.call(If)) && void 0 !== ff ? ff : performance.now()
      }
    }
    var AI = If(876);
    var SI = If(39878);
    const VI = of.I * of.I * of.I,
      jI = Math.log2(of.I),
      RI = of.I - 1,
      PI = 65535,
      yI = of.V.BYTES / 4,
      mI = new Uint16Array(VI);

    function hI(ff, tf, If) {
      return ff * of.I * of.I + tf * of.I + If
    }
    class vI {
      constructor(ff) {
        this.chunk = ff
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ff, tf, If) {
        return hI(ff, tf, If)
      }
    }
    class NI {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class GI {
      constructor(ff, tf, If, bf) {
        this.table = ff, this.slot = tf, this.generation = If, this.epoch = bf, this.hD = new vI(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = mI, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Gff() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get PX() {
        const ff = this.gameVoxels(),
          tf = this.layers ??= new Uint16Array(of.I);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let If = 0; 0 !== this.staleLayers; If++) {
          const bf = 1 << If;
          0 !== (this.staleLayers & bf) && (this.staleLayers &= ~bf, tf[If] = ZI(ff, If))
        }
        return tf
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ff = this.voxelData(),
          tf = this.writes;
        if (null === tf || 0 === tf.ids.size) return ff;
        if (tf.from !== ff) {
          const If = tf.patched ??= new Uint16Array(VI);
          If.set(ff);
          for (const [ff, bf] of tf.ids) If[ff] = bf;
          tf.from = ff
        }
        return tf.patched
      }
      written(ff) {
        var tf;
        return null === (tf = this.writes) || void 0 === tf ? void 0 : tf.ids.get(ff)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ff, tf, If) {
        const bf = this.writes ??= new NI;
        bf.ids.set(ff, tf), If && bf.cleared.add(ff), null !== bf.from && (bf.patched[ff] = tf);
        const ef = 1 << (ff >> jI & RI);
        bf.layers |= ef, this.staleLayers |= ef, this.writeCount++
      }
      clearWrites() {
        const ff = this.writes;
        null !== ff && (this.staleLayers |= ff.layers, ff.ids.clear(), ff.cleared.clear(), ff.layers = 0, ff.from = null)
      }
      dataCleared(ff) {
        var tf;
        return !0 === (null === (tf = this.writes) || void 0 === tf ? void 0 : tf.cleared.has(ff))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ff = this.table.slotWords(),
          tf = this.slot * yI;
        if (this.epoch !== this.table.epoch || tf + yI > ff.length || 0 === ff[tf + 3] || ff[tf + 2] !== this.generation) return this.data = mI, this.dataPtr = 0, mI;
        this.version = ff[tf + 1];
        const If = ff[tf + 0],
          bf = ff.buffer;
        return If === this.dataPtr && bf === this.dataBuffer || (this.dataPtr = If, this.dataBuffer = bf, this.data = this.table.voxelsAt(bf, If)), this.data
      }
    }

    function ZI(ff, tf) {
      const If = ff[tf * of.I];
      for (let bf = 0; bf < of.I; bf++) {
        const ef = hI(bf, tf, 0);
        for (let tf = 0; tf < of.I; tf++)
          if (ff[ef + tf] !== If) return PI
      }
      return If
    }
    const xI = new Uint32Array(0);

    function iI(ff, tf, If) {
      return hI(ff & RI, tf & RI, If & RI)
    }
    class MI {
      constructor(ff, tf) {
        this.memory = ff, this.apiView = tf, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = xI, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = xI, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ff, tf, If, bf, ef, Lf) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Lf === of.Z.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Lf !== of.Z.Stored && Lf !== of.Z.Unloaded) throw new Xf.d(`ChunkSlot flags ${Lf}`);
        const nf = (0, SI.b)(ff, tf, If);
        if (nf < 0) return;
        if (Lf === of.Z.Unloaded) return void this.chunks.delete(nf);
        const Ef = this.chunks.get(nf);
        (null === Ef || void 0 === Ef ? void 0 : Ef.slot) === bf && Ef.generation === ef || this.chunks.set(nf, new GI(this, bf, ef, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ff = this.apiView(),
          tf = of.y.chunkSlotsPtr(ff, 0),
          If = of.y.chunkSlotsLen(ff, 0);
        tf === this.slotsPtr && If === this.slotsLen || (this.slotsPtr = tf, this.slotsLen = If, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ff = this.apiView(),
          tf = of.y.walkThroughPtr(ff, 0),
          If = of.y.walkThroughLen(ff, 0);
        tf === this.walkPtr && If === this.walkLen || (this.walkPtr = tf, this.walkLen = If, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const ff of this.written) ff.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const ff = this.memory().buffer;
        var tf;
        ff !== this.slotsBuffer && (this.slotsBuffer = ff, this.slots = null !== (tf = (0, Xf.o)(Uint32Array, ff, this.slotsPtr, this.slotsLen * yI, "the chunk directory")) && void 0 !== tf ? tf : xI);
        return this.slots
      }
      voxelsAt(ff, tf) {
        try {
          var If;
          return null !== (If = (0, Xf.o)(Uint16Array, ff, tf, VI, "a chunk's voxels")) && void 0 !== If ? If : mI
        } catch (bf) {
          if (!(bf instanceof Xf.d)) throw bf;
          return this.corruption ??= bf, mI
        }
      }
      chunk(ff, tf, If) {
        var bf;
        return null !== (bf = this.chunks.get((0, SI.b)(ff, tf, If))) && void 0 !== bf ? bf : null
      }
      isLoaded(ff, tf, If) {
        return void 0 !== this.chunkAt(Math.floor(ff), Math.floor(tf), Math.floor(If))
      }
      Rc(ff, tf, If) {
        var bf;
        const ef = Math.floor(ff),
          Lf = Math.floor(tf),
          nf = Math.floor(If),
          Ef = this.chunkAt(ef, Lf, nf);
        if (!Ef) return 0;
        const af = iI(ef, Lf, nf);
        return null !== (bf = Ef.written(af)) && void 0 !== bf ? bf : Ef.voxelData()[af]
      }
      setOverlay(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Lf = this.chunkAt(ff, tf, If);
        return !!Lf && (Lf.hasWrites() || this.written.push(Lf), Lf.write(iI(ff, tf, If), bf, ef), !0)
      }
      version(ff, tf, If) {
        var bf, ef;
        return null !== (bf = null === (ef = this.chunks.get((0, SI.b)(ff, tf, If))) || void 0 === ef ? void 0 : ef.Gff) && void 0 !== bf ? bf : null
      }
      scan(ff, tf, If, bf, ef, Lf, nf, Ef) {
        const af = of.I;
        let df = 0;
        for (let sf = Math.floor(tf / af); sf * af < ef; sf++) {
          const Df = sf * af,
            zf = Math.min(ef - Df, af);
          for (let ef = Math.floor(ff / af); ef * af < bf; ef++) {
            const uf = ef * af,
              Xf = Math.min(bf - uf, af);
            for (let bf = Math.floor(If / af); bf * af < Lf; bf++) {
              const of = this.chunks.get((0, SI.b)(ef, sf, bf));
              if (!of) continue;
              const Cf = bf * af,
                wf = Math.max(If - Cf, 0),
                Uf = Math.min(Lf - Cf, af),
                Jf = of.PX,
                rf = of.gameVoxels();
              for (let If = Math.max(tf - Df, 0); If < zf; If++) {
                const tf = Jf[If];
                if (tf === PI || 0 !== nf[tf]) {
                  df++;
                  for (let tf = Math.max(ff - uf, 0); tf < Xf; tf++) {
                    const ff = hI(tf, If, 0);
                    for (let bf = wf; bf < Uf; bf++) {
                      const ef = rf[ff + bf];
                      0 !== nf[ef] && Ef.push(uf + tf, Df + If, Cf + bf, ef)
                    }
                  }
                }
              }
            }
          }
        }
        return df
      }
      columnTops(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        ! function(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf) {
          const Df = AI.d.Gs,
            zf = ef - If;
          let uf = zf * (Lf - bf);
          df.fill(0, 0, uf);
          for (let Xf = Math.floor((Ef - 1) / Df);
            (Xf + 1) * Df > nf; Xf--) {
            const of = Xf * Df;
            for (let Cf = Math.floor(If / Df); Cf * Df < ef; Cf++) {
              const wf = Cf * Df,
                Uf = Math.max(If - wf, 0),
                Jf = Math.min(ef - wf, Df);
              for (let ef = Math.floor(bf / Df); ef * Df < Lf; ef++) {
                const rf = ff(Cf, Xf, ef);
                if (!rf) continue;
                const Tf = ef * Df,
                  Of = Math.max(bf - Tf, 0),
                  kf = Math.min(Lf - Tf, Df),
                  Kf = rf.PX,
                  lf = rf.hD,
                  Bf = lf.data;
                for (let ff = Math.min(Ef - 1 - of, Df - 1); ff >= Math.max(nf - of, 0); ff--) {
                  const ef = Kf[ff],
                    Lf = ef === tf;
                  if (Lf || 0 !== af[ef]) {
                    for (let tf = Uf; tf < Jf; tf++)
                      for (let nf = Of; nf < kf; nf++) {
                        const Ef = (Tf + nf - bf) * zf + wf + tf - If;
                        if (0 !== df[Ef]) continue;
                        const Df = Lf ? Bf[lf.index(tf, ff, nf)] : ef;
                        0 !== af[Df] && (df[Ef] = Df, sf[Ef] = of + ff, uf--)
                      }
                    if (0 === uf) return
                  }
                }
              }
            }
          }
        }(((ff, tf, If) => {
          var bf;
          return null !== (bf = this.chunks.get((0, SI.b)(ff, tf, If))) && void 0 !== bf ? bf : null
        }), PI, ff, tf, If, bf, ef, Lf, nf, Ef, af)
      }
      dataCleared(ff, tf, If) {
        var bf;
        const ef = Math.floor(ff),
          Lf = Math.floor(tf),
          nf = Math.floor(If);
        return !0 === (null === (bf = this.chunkAt(ef, Lf, nf)) || void 0 === bf ? void 0 : bf.dataCleared(iI(ef, Lf, nf)))
      }
      isWalkThrough(ff) {
        if (!Number.isInteger(ff) || ff < 0 || ff > 65535) return !1;
        const tf = this.walkWords(),
          If = ff >>> 5;
        return If < tf.length && 1 === (tf[If] >>> (31 & ff) & 1)
      }
      walkWords() {
        const ff = this.memory().buffer;
        var tf;
        ff !== this.walkBuffer && (this.walkBuffer = ff, this.walk = null !== (tf = (0, Xf.o)(Uint32Array, ff, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== tf ? tf : xI);
        return this.walk
      }
      chunkAt(ff, tf, If) {
        if ((0 | ff) !== ff || (0 | tf) !== tf || (0 | If) !== If) return;
        const bf = (0, SI.b)(ff >> jI, tf >> jI, If >> jI);
        return bf !== this.lastKey && (this.lastKey = bf, this.lastChunk = this.chunks.get(bf)), this.lastChunk
      }
    }
    var WI = If(44196),
      qI = If(42988),
      gI = If(43125),
      pI = If(40181),
      FI = If(40532),
      HI = If(37323),
      fb = If(44205);
    const tb = {
        now: () => performance.now(),
        after: (ff, tf) => {
          const If = setTimeout(tf, ff);
          return () => {
            clearTimeout(If)
          }
        }
      },
      Ib = fb.g / fb.j * 1e3 + 200;
    class bb {
      constructor(ff, tf, If) {
        this.send = ff, this.isSuspended = tf, this.clock = If, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(ff, tf) {
        const If = (0, fb.l)(ff, tf);
        null !== If && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ff)}: 100 are already waiting to be sent`) : (this.held.push({
          message: If,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(If))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < fb.g || this.clock.now() - this.sentAt[0] >= Ib
      }
      sendNow(ff) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > fb.g && this.sentAt.shift(), this.send(ff)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= fb.i) return;
        const ff = this.held.map((ff => {
          let {
            message: tf
          } = ff;
          return tf.Oc
        }));
        this.held.length = 0, console.warn(`Dropping ${ff.length} game messages, the oldest held over ${fb.i} ms: ${JSON.stringify(ff)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const ff = this.isSuspended() ? 250 : this.sentAt[0] + Ib - this.clock.now();
        this.cancelFlush = this.clock.after(ff, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const ff = this.held[0];
            this.held.shift(), this.sendNow(ff.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var eb = If(4022),
      Lb = If.n(eb);
    const nb = [1, 1, 1];

    function Eb(ff) {
      if (!ff) return [...nb];
      try {
        const [tf, If, bf] = Lb()(ff).rgb().array();
        return [tf / 255, If / 255, bf / 255]
      } catch (tf) {
        return console.warn(`Invalid groundArrowPath colour "${ff}":`, tf), [...nb]
      }
    }
    var ab = If(40173);
    const db = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      cb = [
        ["ZombieGrunt1", 34],
        ["ZombieGrunt2", 34],
        ["ZombieGrunt3", 34],
        ["ZombieHurt1", 34],
        ["ZombieHurt2", 34],
        ["ZombieHurt3", 34],
        ["ZombieHurt4", 34],
        ["bass", 35],
        ["bassattack", 35],
        ["bd", 35],
        ["bearRoar1", 15],
        ["bearRoar2", 15],
        ["bearRoar3", 15],
        ["bearRoar4", 15],
        ["bearRoar5", 15],
        ["beep", 38],
        ["bigDrumSwish1", 35],
        ["bigDrumSwish2", 35],
        ["bigDrumSwish3", 35],
        ["bow", 45],
        ["bucketEmpty1", 45],
        ["bucketEmpty2", 45],
        ["bucketEmpty3", 45],
        ["bucketFill1", 45],
        ["bucketFill2", 45],
        ["bucketFill3", 45],
        ["bullet_shell_bounce_general_07", 8],
        ["bullet_shell_bounce_general_08", 8],
        ["burp", 45],
        ["cameraShutter", 36],
        ["cannonFire1", 39],
        ["cannonFire2", 39],
        ["cannonFire3", 39],
        ["carCrash", 1],
        ["carDoorClose", 1],
        ["carDoorOpen", 1],
        ["carDriveLoop", 1],
        ["carEngineStart", 1],
        ["carHorn", 1],
        ["carIdleLoop", 1],
        ["carLockChirp", 1],
        ["cashRegister", 40],
        ["catHiss1", 16],
        ["catHiss2", 16],
        ["catHiss3", 16],
        ["catHiss4", 16],
        ["catHurt1", 16],
        ["catHurt2", 16],
        ["catHurt3", 16],
        ["catMeow1", 16],
        ["catMeow2", 16],
        ["catMeow3", 16],
        ["catMeow4", 16],
        ["catMeow5", 16],
        ["caughtFish", 6],
        ["chestClose", 45],
        ["chestOpen", 45],
        ["cloth1", 4],
        ["cloth2", 4],
        ["cloth3", 4],
        ["cloth4", 4],
        ["coinsDrop", 36],
        ["cowHurt1", 17],
        ["cowMoo1", 17],
        ["cowMoo2", 17],
        ["cowMoo3", 17],
        ["croneAttack1", 18],
        ["croneHurt1", 18],
        ["croneIdle1", 18],
        ["crowdAmbience", 2],
        ["crowdCheer", 2],
        ["crowdMurmur", 52],
        ["cryptWhoosh", 3],
        ["deerGrunt1", 19],
        ["deerHurt1", 19],
        ["dogBark1", 20],
        ["dogBark2", 20],
        ["dogBark3", 20],
        ["dogGrowl1", 20],
        ["dogGrowl2", 20],
        ["dogGrowl3", 20],
        ["dogHurt1", 20],
        ["dogHurt2", 20],
        ["doorClose", 45],
        ["doorClose2", 45],
        ["doorKnock", 3],
        ["doorOpen-bloxd1", 45],
        ["doorOpen-bloxd2", 45],
        ["doorbell", 52],
        ["drink", 45],
        ["drumSwish1", 35],
        ["drumSwish2", 35],
        ["eat1", 45],
        ["equip_leather1", 45],
        ["exp_collect", 41],
        ["exp_levelup", 41],
        ["extinguisherSpray", 5],
        ["fallsmall", 42],
        ["fennecYip1", 21],
        ["fennecYip2", 21],
        ["fennecYip3", 21],
        ["fireAlarmBell", 5],
        ["fireBurn", 43],
        ["fireCrackle", 5],
        ["fireTruckHorn", 5],
        ["firecracker1", 44],
        ["firecracker2", 44],
        ["firecracker3", 44],
        ["firecracker4", 44],
        ["futureStrangePulse", 3],
        ["game_start_countdown_01", 7],
        ["game_start_countdown_02", 7],
        ["game_start_countdown_03", 7],
        ["game_start_countdown_final", 7],
        ["gateCreak", 52],
        ["glass1", 4],
        ["glass2", 4],
        ["glass3", 4],
        ["golemGrunt1", 22],
        ["golemGrunt2", 22],
        ["gorillaIdle1", 23],
        ["gorillaIdle2", 23],
        ["gorillaIdle3", 23],
        ["gorillaIdle4", 23],
        ["gorillaRoar1", 23],
        ["grass1", 4],
        ["grass2", 4],
        ["grass3", 4],
        ["grass4", 4],
        ["gravel1", 4],
        ["gravel2", 4],
        ["gravel3", 4],
        ["gravel4", 4],
        ["handcuffsLock", 37],
        ["harp_pling", 35],
        ["hat", 35],
        ["hauntedHorrorImpact", 3],
        ["headshot_04", 8],
        ["headshot_06", 8],
        ["headshot_08", 8],
        ["headshot_11", 8],
        ["hit1", 50],
        ["hit2", 50],
        ["hit3", 50],
        ["hoeTill1", 45],
        ["hoeTill2", 45],
        ["hoeTill3", 45],
        ["hoeTill4", 45],
        ["horrorAccent1", 3],
        ["horrorFright", 3],
        ["horrorMaleDrone", 3],
        ["horseHurt1", 24],
        ["horseHurt2", 24],
        ["horseIdle1", 24],
        ["horseIdle2", 24],
        ["horseIdle3", 24],
        ["indicatorTick", 1],
        ["intensiveRainLoop", 3],
        ["jobComplete", 36],
        ["keysJingle", 52],
        ["kidsPlaying", 52],
        ["knightGrunt1", 25],
        ["knightGrunt2", 25],
        ["knightGrunt3", 25],
        ["laugh1", 46],
        ["laugh2", 46],
        ["laugh3", 46],
        ["lavaEnter", 14],
        ["lavaExit", 14],
        ["lavaFlow", 0],
        ["lavaNear", 14],
        ["lavaPop1", 14],
        ["lavaPop2", 14],
        ["lavaPop3", 14],
        ["levelup", 35],
        ["lowDrum1", 35],
        ["lowDrum2", 35],
        ["lowDrum3", 35],
        ["magicAccent1", 47],
        ["magicAccent2", 47],
        ["magicAccent3", 47],
        ["magicAccent4", 47],
        ["messageReceive", 36],
        ["metalDoorKnock", 3],
        ["ominousBellHit", 3],
        ["parkBirds", 52],
        ["phoneNotify", 36],
        ["phoneTap", 36],
        ["phoneVibrate", 36],
        ["pickUp", 4],
        ["pigHurt1", 26],
        ["pigHurt2", 26],
        ["pigHurt3", 26],
        ["pigOink1", 26],
        ["pigOink2", 26],
        ["pigOink3", 26],
        ["pigOink4", 26],
        ["pigOink5", 26],
        ["pistol_cock_01", 9],
        ["pistol_cock_02", 9],
        ["pistol_cock_03", 9],
        ["pistol_cock_06", 9],
        ["pistol_magazine_load_01", 9],
        ["pistol_magazine_load_02", 9],
        ["pistol_magazine_load_03", 9],
        ["pistol_magazine_unload_01", 9],
        ["pistol_magazine_unload_02", 9],
        ["pistol_magazine_unload_03", 9],
        ["pistol_shot_01", 9],
        ["pistol_shot_02", 9],
        ["pistol_shot_03", 9],
        ["pistol_shot_04", 9],
        ["pistol_shot_05", 9],
        ["pulseFromTheDark", 3],
        ["radioBeep", 37],
        ["radioChatter", 37],
        ["rainLoop", 53],
        ["rainOnRoofLoop", 53],
        ["reaverAttack1", 27],
        ["reaverAttack2", 27],
        ["reaverAttack3", 27],
        ["reaverGrunt1", 27],
        ["reaverGrunt2", 27],
        ["reaverGrunt3", 27],
        ["reel", 6],
        ["refereeWhistle", 2],
        ["reverseBeep", 1],
        ["rifle_cock_01", 10],
        ["rifle_cock_02", 10],
        ["rifle_magazine_load_01", 10],
        ["rifle_magazine_load_02", 10],
        ["rifle_magazine_load_03", 10],
        ["rifle_magazine_unload_01", 10],
        ["rifle_magazine_unload_02", 10],
        ["rifle_magazine_unload_04", 10],
        ["rifle_shot_01", 10],
        ["rifle_shot_02", 10],
        ["rifle_shot_03", 10],
        ["rifle_shot_04", 10],
        ["rocketEngineLoop", 51],
        ["rpgBeltCloth1", 49],
        ["rpgBeltCloth2", 49],
        ["rpgBeltHandle1", 49],
        ["rpgBeltHandle2", 49],
        ["rpgBookClose", 49],
        ["rpgBookFlip1", 49],
        ["rpgBookFlip2", 49],
        ["rpgBookFlip3", 49],
        ["rpgBookOpen", 49],
        ["rpgBookPlace1", 49],
        ["rpgBookPlace2", 49],
        ["rpgBookPlace3", 49],
        ["rpgChop", 49],
        ["rpgCloth1", 49],
        ["rpgCloth2", 49],
        ["rpgCloth3", 49],
        ["rpgCloth4", 49],
        ["rpgCreak1", 49],
        ["rpgCreak2", 49],
        ["rpgCreak3", 49],
        ["rpgDoorClose1", 49],
        ["rpgDoorClose2", 49],
        ["rpgDoorClose3", 49],
        ["rpgDoorClose4", 49],
        ["rpgDoorOpen1", 49],
        ["rpgDoorOpen2", 49],
        ["rpgDrawKnife1", 49],
        ["rpgDrawKnife2", 49],
        ["rpgDrawKnife3", 49],
        ["rpgDropLeather", 49],
        ["rpgFootstep00", 49],
        ["rpgFootstep01", 49],
        ["rpgFootstep02", 49],
        ["rpgFootstep03", 49],
        ["rpgFootstep04", 49],
        ["rpgFootstep05", 49],
        ["rpgFootstep06", 49],
        ["rpgFootstep07", 49],
        ["rpgFootstep08", 49],
        ["rpgFootstep09", 49],
        ["rpgHandleCoins1", 49],
        ["rpgHandleCoins2", 49],
        ["rpgHandleSmallLeather1", 49],
        ["rpgHandleSmallLeather2", 49],
        ["rpgKnifeSlice1", 49],
        ["rpgKnifeSlice2", 49],
        ["rpgMetalClick", 49],
        ["rpgMetalLatch", 49],
        ["rpgMetalPot1", 49],
        ["rpgMetalPot2", 49],
        ["rpgMetalPot3", 49],
        ["runningSteps", 37],
        ["sand1", 4],
        ["sand2", 4],
        ["sand3", 4],
        ["sand4", 4],
        ["seatbeltClick", 1],
        ["semiAuto_cock_01", 11],
        ["semiAuto_cock_02", 11],
        ["semiAuto_cock_03", 11],
        ["semiAuto_cock_04", 11],
        ["semiAuto_cock_05", 11],
        ["semiAuto_first_shot_01", 11],
        ["semiAuto_magazine_load_01", 11],
        ["semiAuto_magazine_load_02", 11],
        ["semiAuto_magazine_load_03", 11],
        ["semiAuto_magazine_load_04", 11],
        ["semiAuto_magazine_load_05", 11],
        ["semiAuto_magazine_unload_01", 11],
        ["semiAuto_magazine_unload_02", 11],
        ["semiAuto_magazine_unload_03", 11],
        ["semiAuto_magazine_unload_04", 11],
        ["semiAuto_shot_01", 11],
        ["semiAuto_shot_02", 11],
        ["semiAuto_shot_03", 11],
        ["semiAuto_shot_04", 11],
        ["semiAuto_shot_05", 11],
        ["semiAuto_shot_06", 11],
        ["semiAuto_shot_07", 11],
        ["semiAuto_shot_08", 11],
        ["semiAuto_tail_only_shot_01", 11],
        ["sheepBaa1", 28],
        ["sheepBaa2", 28],
        ["sheepBaa3", 28],
        ["sheepBaa4", 28],
        ["sheepHurt1", 28],
        ["shopDoorbell", 52],
        ["shotgun_cock_01", 12],
        ["shotgun_cock_02", 12],
        ["shotgun_cock_03", 12],
        ["shotgun_cock_04", 12],
        ["shotgun_cock_05", 12],
        ["shotgun_load_bullet_01", 12],
        ["shotgun_load_bullet_02", 12],
        ["shotgun_load_bullet_03", 12],
        ["shotgun_load_bullet_04", 12],
        ["shotgun_load_bullet_05", 12],
        ["shotgun_load_bullet_06", 12],
        ["shotgun_load_bullet_07", 12],
        ["shotgun_load_bullet_08", 12],
        ["shotgun_shot_01", 12],
        ["shotgun_shot_02", 12],
        ["shotgun_shot_03", 12],
        ["shotgun_shot_04", 12],
        ["sirenChirp", 37],
        ["sirenWail", 37],
        ["sirenYelp", 37],
        ["skeletonRattle1", 29],
        ["skeletonRattle2", 29],
        ["skeletonRattle3", 29],
        ["skeletonRattle4", 29],
        ["snare", 35],
        ["snow1", 4],
        ["snow2", 4],
        ["snow3", 4],
        ["snow4", 4],
        ["sonarBeep", 35],
        ["splash1", 48],
        ["stagGrunt1", 30],
        ["stagHurt1", 30],
        ["stalkerAttack1", 31],
        ["stalkerIdle1", 31],
        ["step_cloth1", 50],
        ["step_cloth2", 50],
        ["step_cloth3", 50],
        ["step_cloth4", 50],
        ["step_grass1", 50],
        ["step_grass2", 50],
        ["step_grass3", 50],
        ["step_grass4", 50],
        ["step_grass5", 50],
        ["step_gravel1", 50],
        ["step_gravel2", 50],
        ["step_gravel3", 50],
        ["step_gravel4", 50],
        ["step_sand2", 50],
        ["step_sand3", 50],
        ["step_sand4", 50],
        ["step_sand5", 50],
        ["step_snow1", 50],
        ["step_snow2", 50],
        ["step_snow3", 50],
        ["step_snow4", 50],
        ["step_stone1", 50],
        ["step_stone2", 50],
        ["step_stone3", 50],
        ["step_stone4", 50],
        ["step_stone5", 50],
        ["step_stone6", 50],
        ["step_wood1", 50],
        ["step_wood2", 50],
        ["step_wood3", 50],
        ["step_wood4", 50],
        ["step_wood5", 50],
        ["step_wood6", 50],
        ["stone1", 4],
        ["stone2", 4],
        ["stone3", 4],
        ["stone4", 4],
        ["stunZap", 37],
        ["submachine_cock_01", 13],
        ["submachine_cock_02", 13],
        ["submachine_cock_03", 13],
        ["submachine_cock_04", 13],
        ["submachine_first_shot_01", 13],
        ["submachine_magazine_load_01", 13],
        ["submachine_magazine_load_02", 13],
        ["submachine_magazine_load_03", 13],
        ["submachine_magazine_load_04", 13],
        ["submachine_magazine_unload_01", 13],
        ["submachine_magazine_unload_02", 13],
        ["submachine_magazine_unload_03", 13],
        ["submachine_shot_01", 13],
        ["submachine_shot_02", 13],
        ["submachine_shot_03", 13],
        ["submachine_shot_04", 13],
        ["submachine_shot_05", 13],
        ["submachine_shot_06", 13],
        ["submachine_shot_07", 13],
        ["submachine_shot_08", 13],
        ["submachine_shot_09", 13],
        ["submachine_tail_only_shot_01", 13],
        ["successfulBowHit", 45],
        ["suspenseRiser", 3],
        ["sweep6", 50],
        ["thunderRain", 53],
        ["tillPurchase", 36],
        ["trapdoorOpen", 45],
        ["trumpetFlare", 35],
        ["trumpetNote1", 35],
        ["trumpetNote2", 35],
        ["trumpetNote3", 35],
        ["tyreScreech", 1],
        ["vanIdleLoop", 1],
        ["warperGrunt1", 32],
        ["warperGrunt2", 32],
        ["warperGrunt3", 32],
        ["warperGrunt4", 32],
        ["warperGrunt5", 32],
        ["warperPhase1", 32],
        ["warperPhase2", 32],
        ["waterBubble1", 14],
        ["waterBubble2", 14],
        ["waterBubble3", 14],
        ["waterDive", 14],
        ["waterEnter1", 14],
        ["waterEnter2", 14],
        ["waterMove", 14],
        ["waterSwim1", 14],
        ["waterSwim2", 14],
        ["waterSwim3", 14],
        ["waterSwim4", 14],
        ["waterUnder", 14],
        ["whistle", 37],
        ["wood1", 4],
        ["wood2", 4],
        ["wood3", 4],
        ["wood4", 4],
        ["wraithGrunt1", 33],
        ["wraithGrunt2", 33],
        ["wraithHurt", 33],
        ["zapAccent1", 3],
        ["zapAccent2", 3]
      ],
      sb = cb.map((ff => {
        let [tf] = ff;
        return tf
      })),
      Db = Uint8Array.from(cb, (ff => {
        let [, tf] = ff;
        return tf
      })),
      zb = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      ub = 8,
      Xb = [
        [20, 3],
        [23, 3],
        [26, 2],
        [30, 3],
        [57, 4],
        [83, 2],
        [86, 2],
        [115, 3],
        [125, 4],
        [129, 4],
        [137, 4],
        [198, 4],
        [202, 3],
        [205, 3],
        [208, 5],
        [227, 2],
        [229, 3],
        [232, 3],
        [235, 4],
        [292, 4],
        [297, 5],
        [303, 5],
        [308, 4],
        [312, 8],
        [327, 5],
        [332, 8],
        [340, 4],
        [352, 4],
        [362, 4],
        [366, 5],
        [371, 4],
        [375, 4],
        [379, 4],
        [383, 6],
        [389, 6],
        [395, 4],
        [400, 4],
        [405, 4],
        [409, 3],
        [412, 9],
        [441, 3],
        [445, 2],
        [448, 4],
        [454, 4]
      ];
    var ob = If(40118),
      Cb = If(40142),
      wb = If(2847),
      Ub = If(40167);
    const Jb = "waterEnter",
      rb = "waterDive",
      Tb = "waterSwim",
      Ob = "waterUnder",
      kb = "waterMove",
      Kb = "waterBubble",
      lb = [Ob, kb],
      Bb = [Jb, rb, Tb, Kb, ...lb];
    var Qb = If(40138),
      Yb = If(912);
    class Ab {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yb.e;
        this.sound = ff, this.onError = tf, this.idle = If, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ff => {
          this.cancelIdle = null;
          try {
            if (ff.timeRemaining() >= 1) {
              let ff = this.queue.shift();
              for (; void 0 !== ff && !this.load(ff);) ff = this.queue.shift()
            }
          } catch (tf) {
            this.onError(tf)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ff) {
        const tf = [...ff].sort(((ff, tf) => ff - tf));
        for (const If of tf) this.asked.has(If) || (this.asked.add(If), this.queue.push(If));
        this.schedule()
      }
      cancel() {
        var ff;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (ff = this.cancelIdle) || void 0 === ff || ff.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(ff) {
        const tf = this.sound(ff, !1),
          If = this.sound(ff, !0),
          [bf, ef] = "unloaded" === tf.state() && "unloaded" !== If.state() ? [If, tf] : [tf, If],
          Lf = this.gen,
          nf = () => {
            try {
              Lf === this.gen && "unloaded" === ef.state() && ef.load()
            } catch (ff) {
              this.onError(ff)
            }
          },
          Ef = bf.state();
        return "unloaded" === Ef ? (bf.once("load", nf), bf.load(), !0) : "unloaded" === ef.state() && ("loading" === Ef ? (bf.once("load", nf), !1) : (ef.load(), !0))
      }
    }
    var Sb = If(42065);

    function Vb(ff) {
      var tf;
      const If = function(ff) {
        let tf = 0,
          If = sb.length;
        for (; tf < If;) {
          const bf = tf + If >>> 1;
          sb[bf] < ff ? tf = bf + 1 : If = bf
        }
        return tf
      }(ff);
      if ("" === ff || null === (tf = sb[If]) || void 0 === tf || !tf.startsWith(ff)) return null;
      if (sb[If] === ff) return [If, 1];
      let bf = If + 1;
      for (; bf < sb.length && sb[bf].startsWith(ff);) bf++;
      return [If, bf - If]
    }

    function jb(ff) {
      let [tf, If] = ff, bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === If ? tf : tf + Math.floor(bf() * If)
    }

    function Rb(ff) {
      for (const tf of Xb)
        if (tf[0] <= ff && ff < tf[0] + tf[1]) return tf;
      return null
    }

    function Pb(ff) {
      const tf = [];
      for (const If of ff) {
        const ff = Vb(If);
        if (null !== ff)
          for (let If = ff[0]; If < ff[0] + ff[1]; If++) tf.push(If)
      }
      return tf
    }

    function yb(ff) {
      const tf = [];
      for (let If = 0; If < Db.length; If++) Db[If] === ff && tf.push(If);
      return tf
    }
    const mb = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      hb = AI.d.Dz * AI.d.playerEyeToHeightRatio,
      vb = [0, 0, -1, 0, 1, 0],
      Nb = db.indexOf("note");

    function Gb(ff) {
      return ff >= 0 ? Math.min(1, ff) : 0
    }
    class Zb {
      constructor(ff, tf, If, bf, ef) {
        this.group = ff, this.loudness = tf, this.startMs = If, this.howl = bf, this.host = ef, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const ff = this.host.alive(this.id);
        return ff ? 1e3 * this.howl.duration(this.id) / ff.rate : 0
      }
      isAlive() {
        return void 0 !== this.host.alive(this.id)
      }
      canStop() {
        return this.isAlive() && (this.direct || this.host.started(this.id)) && this.howl.playing(this.id) && !this.howl._playLock
      }
      stop() {
        this.host.drop(this.id)
      }
    }
    class xb {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          bf = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ff, this.listener = tf, this.now = If, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Qb.d, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ff => this.aliveVoice(ff),
          started: ff => this.started.has(ff),
          drop: ff => {
            var tf;
            null === (tf = this.live.get(ff)) || void 0 === tf || tf.howl.stop(ff), this.forget(ff)
          }
        }, this.handlers = {
          playSound: (ff, tf, If, bf, ef, Lf, nf, Ef, af) => {
            if (bf >= sb.length) return;
            const df = 0 !== (ef & of.Ae.Loop);
            (0, wb.n)("audio") && sb[bf].startsWith("water") && (0, wb.i)("audio", `water: play ${sb[bf]} volume ${nf.toFixed(2)}${df?" loop":""}${ef&of.Ae.TwoD?"":" spatial (not the local player's)"}`), ef & of.Ae.TwoD ? this.start(bf, !1, nf, Lf, Ef, df, Rb(bf)) : this.startSpatial(bf, nf, Lf, Ef, df, ff, tf, If, af, this.earDistSq(ff, tf, If), Rb(bf))
          },
          soundPos: (ff, tf, If, bf) => {
            const ef = this.core.get(bf);
            var Lf;
            void 0 !== ef && (null === (Lf = this.live.get(ef)) || void 0 === Lf || Lf.howl.pos(If, tf, ff, ef))
          },
          soundSet: (ff, tf, If, bf) => {
            const ef = this.core.get(ff),
              Lf = void 0 === ef ? void 0 : this.live.get(ef);
            void 0 !== ef && Lf && (this.setRel(ef, tf), Lf.rate = If, Lf.howl.rate(If, ef), Lf.spatial && Lf.howl.pannerAttr({
              refDistance: bf
            }, ef))
          },
          soundFade: (ff, tf, If, bf) => {
            const ef = this.core.get(ff);
            void 0 !== ef && this.fade(ef, tf, If, 0 !== (bf & of.ye.StopAfter))
          },
          soundStop: ff => {
            const tf = this.core.get(ff);
            var If;
            void 0 !== tf && (null === (If = this.live.get(tf)) || void 0 === If || If.howl.stop(tf), this.forget(tf))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Ab(((ff, tf) => this.howl(ff, tf)), (ff => {
          this.errors++, console.error("Audio preload failed", ff)
        }), bf)
      }
      preload(ff) {
        this.loader.preload(ff)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ff = 0; ff < sb.length; ff++) {
          if (Cb.c.has(db[Db[ff]])) continue;
          const tf = [];
          for (const If of [!1, !0]) {
            const bf = ib(ff, If),
              ef = this.howls.get(bf);
            void 0 !== ef && "loading" !== ef.state() && tf.push({
              key: bf,
              howl: ef
            })
          }
          if (tf.some((ff => {
              let {
                howl: tf
              } = ff;
              return "loaded" === tf.state()
            })))
            for (const {
                key: ff,
                howl: If
              }
              of tf) this.howls.delete(ff), "loaded" === If.state() ? (0, ob.f)(If) : If.unload()
        }
      }
      onAudioEvent(ff, tf, If, bf) {
        if (ff < of.t.PlaySound || ff > of.t.SoundReset) return !1;
        try {
          return (0, of.Ke)(ff, tf, If, bf, this.handlers)
        } catch (ef) {
          return this.errors++, console.error("Audio event failed", ef), !0
        }
      }
      applyListener(ff) {
        const tf = 0 !== of.A.underwater(ff, 0);
        tf !== this.underwater && (this.underwater = tf, this.listener.muffle(tf));
        const If = 0 !== of.A.waterNear(ff, 0);
        if (If !== this.waterNear && (this.waterNear = If, If)) try {
          for (const ff of Pb(lb)) {
            const tf = this.howl(ff, !1);
            "unloaded" === tf.state() && tf.load()
          }
        } catch (Lf) {
          this.errors++, console.error("Audio preload failed", Lf)
        }
        const bf = this.nextPose;
        for (let nf = 0; nf < 3; nf++) bf[2 - nf] = of.A.listener(ff, 0, nf), bf[5 - nf] = of.A.forward(ff, 0, nf), bf[8 - nf] = of.A.up(ff, 0, nf);
        0 === bf[3] && 0 === bf[4] && 0 === bf[5] && bf.set(this.posed ? this.pose.subarray(3) : vb, 3);
        for (let nf = 0; nf < 9; nf++)
          if (!Number.isFinite(bf[nf])) return;
        const ef = this.pose;
        if (this.posed) {
          let ff = !0;
          for (let tf = 0; tf < 9 && ff; tf++) ff = bf[tf] === ef[tf];
          if (ff) return
        }
        this.listener.apply(bf) && (ef.set(bf), this.posed = !0)
      }
      playGame(ff, tf, If, bf, ef, Lf, nf) {
        const Ef = Vb(ff);
        if (null === Ef) return Sb.e;
        const af = jb(Ef),
          df = Ef[1] > 1 ? Ef : null;
        if (!If) {
          const {
            howl: ff,
            id: If
          } = this.start(af, !1, tf, 0, 1, nf, df);
          return this.gameSound(ff, If, !1)
        }
        const sf = If[0],
          Df = If[1] + hb,
          zf = If[2];
        if (!Number.isFinite(sf) || !Number.isFinite(Df) || !Number.isFinite(zf)) return Sb.e;
        let uf;
        if (bf) {
          const ff = sf - bf[0],
            tf = Df - bf[1],
            If = zf - bf[2];
          if (uf = ff * ff + tf * tf + If * If, uf > ef * ef) return Sb.e
        } else uf = this.earDistSq(sf, Df, zf);
        const Xf = this.startSpatial(af, tf, 0, 1, nf, sf, Df, zf, Lf, uf, df);
        return Xf ? this.gameSound(Xf.howl, Xf.id, !0) : Sb.e
      }
      setMaster(ff, tf) {
        this.level = Gb(ff);
        const If = tf ? this.level : 0;
        if (If !== this.master) {
          this.master = If;
          for (const [ff, tf] of this.live) tf.fadeMs = 0, tf.gain = tf.rel * this.master, tf.howl.volume(tf.gain, ff)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const tf of [...this.core.values()]) {
          var ff;
          null === (ff = this.live.get(tf)) || void 0 === ff || ff.howl.stop(tf)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ff, tf] of [...this.live]) tf.howl.stop(ff), this.forget(ff);
        this.core.clear()
      }
      gameSound(ff, tf, If) {
        const bf = {
          stop: () => (this.live.has(tf) && ff.stop(tf), bf),
          fade: (ff, If, ef) => {
            var Lf, nf;
            const Ef = this.level > 0 ? If / this.level : If > 0 && null !== (Lf = null === (nf = this.live.get(tf)) || void 0 === nf ? void 0 : nf.rel) && void 0 !== Lf ? Lf : 0;
            return this.fade(tf, Ef, ef, !1), bf
          },
          rate: If => {
            const ef = this.live.get(tf);
            return ef && (ef.rate = function(ff) {
              return ff > 0 && ff < 1 / 0 ? ff : 1
            }(If), ff.rate(ef.rate, tf)), bf
          },
          getVolume: () => {
            var ff, If;
            return (null !== (ff = null === (If = this.live.get(tf)) || void 0 === If ? void 0 : If.rel) && void 0 !== ff ? ff : 0) * this.level
          },
          getRelativeVolume: () => {
            var ff, If;
            return null !== (ff = null === (If = this.live.get(tf)) || void 0 === If ? void 0 : If.rel) && void 0 !== ff ? ff : 0
          },
          setRelativeVolume: ff => (this.setRel(tf, ff), bf),
          setPannerAttr: ef => {
            if (If && this.live.has(tf)) {
              const If = {
                ...mb,
                refDistance: pI.g
              };
              for (const [ff, tf] of Object.entries(ef)) "number" !== typeof tf && "string" !== typeof tf || (If[ff] = tf);
              ff.pannerAttr({
                coneOuterAngle: If.coneOuterAngle
              }, tf), ff.pannerAttr(If, tf)
            }
            return bf
          },
          setPosition: ef => (If && this.live.has(tf) && Number.isFinite(ef[0] + ef[1] + ef[2]) && ff.pos(ef[2], ef[1], ef[0], tf), bf),
          setMuffle: If => (this.live.has(tf) && this.listener.muffleSound(ff, tf, If), bf)
        };
        return bf
      }
      startSpatial(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf) {
        const Df = this.howl(ff, !0);
        let zf = null;
        if (!ef) {
          if (this.failed.has(Df)) return null;
          const If = Db[ff] === Nb ? null : (0, Qb.l)(sb[ff]),
            bf = (0, Qb.h)(Gb(tf), Math.sqrt(df), af);
          if (zf = new Zb(If, bf, this.now(), Df, this.voiceHost), !this.voices.admit(zf)) return null
        }
        this.loadOnFirstPlay(Df, sf, !0);
        const uf = function(ff, tf, If, bf, ef) {
          if ("loaded" !== ff.state() || 0 !== ff._queue.length || !Number.isFinite(tf + If + bf)) return ef();
          ff._pos = [bf, If, tf];
          try {
            return ef()
          } finally {
            ff._pos = null
          }
        }(Df, Lf, nf, Ef, (() => this.start(ff, !0, tf, If, bf, ef, sf)));
        return zf && (zf.id = uf.id, zf.direct = "loaded" === Df.state() && !Df._playLock), Df.pannerAttr({
          coneOuterAngle: 360
        }, uf.id), Df.pannerAttr({
          ...mb,
          refDistance: af
        }, uf.id), Df.pos(Ef, nf, Lf, uf.id), !ef && this.posed && (0, Ub.g)() && (0, Ub.f)(db[Db[ff]], sb[ff], Lf - this.pose[2], Ef - this.pose[0]), uf
      }
      aliveVoice(ff) {
        const tf = this.live.get(ff);
        if (!tf) return;
        const If = tf.howl._soundById(ff);
        if (If && !If._ended) return tf;
        this.forget(ff)
      }
      earDistSq(ff, tf, If) {
        if (!this.posed) return 0;
        const bf = ff - this.pose[2],
          ef = tf - this.pose[1],
          Lf = If - this.pose[0];
        return bf * bf + ef * ef + Lf * Lf
      }
      start(ff, tf, If, bf, ef, Lf, nf) {
        const Ef = Gb(If),
          af = this.howl(ff, tf);
        this.loadOnFirstPlay(af, nf, tf);
        const df = af.play(ob.d),
          sf = Ef * this.master;
        return af.volume(sf, df), this.live.set(df, {
          howl: af,
          rel: Ef,
          gain: sf,
          fadeFrom: sf,
          fadeAt: 0,
          fadeMs: 0,
          rate: ef,
          handle: bf,
          spatial: tf,
          stopTimer: void 0
        }), 0 !== bf && this.core.set(bf, df), 1 !== ef && af.rate(ef, df), Lf && af.loop(!0, df), {
          howl: af,
          id: df
        }
      }
      loadOnFirstPlay(ff, tf, If) {
        "unloaded" === ff.state() && (ff.load(), null !== tf && this.loadPick(tf, If))
      }
      loadPick(ff, tf) {
        let [If, bf] = ff;
        for (let Lf = If; Lf < If + bf; Lf++) {
          var ef;
          const ff = this.howl(Lf, tf);
          "unloaded" === ff.state() && "loading" !== (null === (ef = this.howls.get(ib(Lf, !tf))) || void 0 === ef ? void 0 : ef.state()) && ff.load()
        }
      }
      howl(ff, tf) {
        const If = ib(ff, tf);
        let bf = this.howls.get(If);
        if (!bf) {
          const ef = this.createHowl(sb[ff], tf);
          ef.on("end", (ff => {
            ef.loop(ff) || this.forget(ff)
          })), ef.on("stop", (ff => {
            this.forget(ff)
          })), ef.on("play", (ff => {
            this.live.has(ff) && this.started.add(ff)
          })), ef.on("loaderror", (ff => {
            if ("loaded" !== ef.state()) {
              this.failed.add(ef);
              for (const [ff, tf] of this.live) tf.howl === ef && this.forget(ff)
            } else "number" === typeof ff && this.forget(ff)
          })), this.howls.set(If, ef), bf = ef
        }
        return bf
      }
      setRel(ff, tf) {
        const If = this.live.get(ff);
        If && (Mb(If), If.fadeMs = 0, If.rel = Gb(tf), If.gain = If.rel * this.master, If.howl.volume(If.gain, ff))
      }
      fade(ff, tf, If, bf) {
        const ef = this.live.get(ff);
        if (!ef) return;
        Mb(ef);
        const {
          howl: Lf
        } = ef, nf = this.gainNow(ef);
        ef.rel = Gb(tf), ef.gain = ef.rel * this.master;
        const Ef = If > 0 ? Math.min(If, 65535) : 0,
          af = "loaded" !== Lf.state() || Lf._playLock,
          df = 0 === Ef || nf === ef.gain || af && Lf._queue.some((ff => "fade" === ff.event));
        ef.fadeMs = df ? 0 : Ef, df ? Lf.volume(ef.gain, ff) : (ef.fadeFrom = nf, ef.fadeAt = this.now(), Lf.fade(nf, ef.gain, Ef, ff)), bf && (df ? Lf.stop(ff) : ef.stopTimer = setTimeout((() => {
          ef.stopTimer = void 0, Lf.stop(ff)
        }), Ef))
      }
      gainNow(ff) {
        if (ff.fadeMs > 0) {
          const tf = (this.now() - ff.fadeAt) / ff.fadeMs;
          if (tf < 1) return ff.fadeFrom + (ff.gain - ff.fadeFrom) * Math.max(0, tf);
          ff.fadeMs = 0
        }
        return ff.gain
      }
      forget(ff) {
        this.started.delete(ff);
        const tf = this.live.get(ff);
        tf && (Mb(tf), this.live.delete(ff), 0 !== tf.handle && this.core.get(tf.handle) === ff && this.core.delete(tf.handle))
      }
    }

    function ib(ff, tf) {
      return 2 * ff + (tf ? 1 : 0)
    }

    function Mb(ff) {
      void 0 !== ff.stopTimer && (clearTimeout(ff.stopTimer), ff.stopTimer = void 0)
    }
    var Wb = If(41900);

    function qb(ff, tf) {
      return tf.set(ff), tf
    }
    class gb {
      constructor(ff, tf, If, bf) {
        this.key = ff, this.model = tf, this.host = bf, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.yR = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Cz = !1, this.capacity = Math.max(1, Math.ceil(If)), this.records = new Float32Array(this.capacity * WI.d), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * of.Hc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(bf.cmd())
      }
      setOrigin(ff, tf, If) {
        this.origin[0] = ff, this.origin[1] = tf, this.origin[2] = If
      }
      markDirty(ff) {
        !this.Cz && ff >= 0 && ff < this.capacity && ff < of.Hc.Max && this.bS(ff, ff + 1)
      }
      commit(ff) {
        if (this.Cz) return;
        (ff = Math.min(Math.max(Math.floor(ff), 0), this.capacity, of.Hc.Max)) > this.count && this.bS(this.count, ff), this.count = ff;
        const {
          origin: tf,
          sentOrigin: If,
          dirtyList: bf
        } = this, ef = this.yR !== ff, Lf = If[0] !== tf[0] || If[1] !== tf[1] || If[2] !== tf[2];
        if (0 === bf.length && !ef && !Lf) return;
        const nf = this.host.cmd();
        if (!nf || !this.make(nf)) return;
        const Ef = bf.length,
          {
            records: af,
            tailView: df
          } = this;
        for (let sf = 0; sf < Ef; sf++) {
          const ff = bf[sf],
            tf = ff * WI.d,
            If = sf * of.Hc.Bytes,
            ef = 0 !== af[tf + WI.g] ? of.Hc.Hidden : 0;
          df.setUint32(If, (ff | ef) >>> 0, !0), df.setFloat32(If + 4, af[tf], !0), df.setFloat32(If + 8, af[tf + 1], !0), df.setFloat32(If + 12, af[tf + 2], !0)
        }
        if ((0, of.nf)(nf, 0, this.key, ff, tf, Ef, this.tailOf(Ef))) {
          for (let ff = 0; ff < Ef; ff++) this.isDirty[bf[ff]] = 0;
          bf.length = 0, this.yR = ff, If[0] = tf[0], If[1] = tf[1], If[2] = tf[2]
        }
      }
      grow(ff) {
        (ff = Math.ceil(ff)) <= this.capacity || this.Cz || (this.records = qb(this.records, new Float32Array(ff * WI.d)), this.isDirty = qb(this.isDirty, new Uint8Array(ff)), this.tail = new Uint8Array(ff * of.Hc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ff)
      }
      dispose() {
        this.Cz || (this.Cz = !0, this.host.Cz(this, this.made ? this.key : null))
      }
      make(ff) {
        if (!this.made && ff) {
          const {
            item: tf,
            scale: If,
            yaw: bf
          } = this.model;
          this.made = (0, of.sf)(ff, 0, this.key, tf, If, bf)
        }
        return this.made
      }
      tailOf(ff) {
        const tf = ff * of.Hc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === tf || (this.tailCut = this.tail.subarray(0, tf)), this.tailCut
      }
      bS(ff, tf) {
        const {
          dirtyList: If,
          isDirty: bf
        } = this;
        for (let ef = ff; ef < tf; ef++) 0 === bf[ef] && (bf[ef] = 1, If.push(ef))
      }
    }
    var pb = If(728),
      Fb = If(44213);
    const Hb = new TextEncoder,
      fe = new Uint8Array(0),
      te = [0, 0, 0];
    class Ie {
      constructor(ff, tf) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ff,
          serverId: tf,
          owes: ff => {
            this.owing.add(ff)
          },
          settled: (ff, tf) => {
            this.owing.delete(ff), tf && this.live.delete(ff)
          }
        }
      }
      create(ff, tf) {
        return If = ff, pb.j.includes(If) ? this.add({
          lifeform: Df.i.indexOf(ff)
        }, tf) : null;
        var If
      }
      createCosmetic(ff, tf) {
        const If = Fb.COSMETIC_MODEL_KEYS.get(ff);
        return void 0 === If ? null : this.add({
          attachment: If
        }, tf)
      }
      add(ff, tf) {
        const If = new be(++this.keys, ff, tf, this.host);
        return this.live.add(If), If
      }
      disposeAll() {
        for (const ff of [...this.live]) ff.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ff = this.host.cmd();
        for (const tf of this.owing)
          if (!tf.sync(ff)) return
      }
    }
    class be {
      constructor(ff, tf, If, bf) {
        this.key = ff, this.source = tf, this.scale = If, this.host = bf, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = fe, this.perch = null, this.owed = 1, this.Cz = !1, this.sync()
      }
      setPose(ff, tf) {
        this.Cz || (this.feet[0] = ff[0], this.feet[1] = ff[1], this.feet[2] = ff[2], this.yaw = tf, this.owed |= 2, this.sync())
      }
      setVisible(ff) {
        this.Cz || ff === this.visible || (this.visible = ff, this.owed |= 4, this.sync())
      }
      setClip(ff) {
        this.Cz || ff === this.clip || (this.clip = ff, this.clipBytes = null === ff ? fe : Hb.encode(ff), this.owed |= 16, this.sync())
      }
      setPerch(ff) {
        this.Cz || (this.perch = ff, this.owed |= 32, this.sync())
      }
      dispose() {
        this.Cz || (this.Cz = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ff) ? (this.host.settled(this, this.Cz), !0) : (this.host.owes(this), !1)
      }
      write(ff) {
        if (!ff) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, of.Af)(ff, 0, this.key, this.source.lifeform, this.scale) : (0, of.Xe)(ff, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: tf,
          perch: If
        } = this, bf = (2 & tf ? of.ld.Pose : 0) | (4 & tf ? of.ld.Visible : 0) | (16 & tf ? of.ld.Clip : 0) | (32 & tf ? of.ld.Perch : 0);
        if (0 !== bf) {
          var ef, Lf;
          if (!(0, of.yf)(ff, 0, this.key, bf, this.visible ? 1 : 0, If ? 1 : 0, this.feet, this.yaw, If ? this.host.serverId(If.iL) : 0, null !== (ef = null === If || void 0 === If ? void 0 : If.offset) && void 0 !== ef ? ef : te, null !== (Lf = null === If || void 0 === If ? void 0 : If.yaw) && void 0 !== Lf ? Lf : 0, 16 & tf ? this.clipBytes : fe)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, of.wf)(ff, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var ee = If(42194);

    function Le(ff, tf, If, bf) {
      return (0, ee.e)(), (0, of.ug)(ff, tf, If, bf)
    }
    var ne = If(41884),
      Ee = If(42214);
    const ae = [0, 0, 0],
      de = [0, 0, 0],
      ce = [0, 0, 0],
      se = [0, 0, 0],
      De = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      ze = [0, 0, 0],
      ue = [0, 0],
      Xe = [1, 1, 1],
      oe = 1 / 3;
    const Ce = qI.f;

    function we(ff) {
      const tf = qI.b[ff],
        If = tf && qI.f[tf.mainMultiblock];
      return If && {
        main: If,
        x: tf.compX,
        y: tf.compY,
        z: tf.compZ
      }
    }

    function Ue(ff) {
      if (null === ff || void 0 === ff) return of.sd;
      const tf = +ff;
      return Number.isInteger(tf) && tf >= -2147483648 && tf <= 2147483647 && String(tf) === String(ff) ? tf : of.sd
    }

    function Je(ff, tf, If) {
      return (0, of.Bg)(ff, 0, tf, null !== If && void 0 !== If ? If : Number.NaN)
    }
    class re {
      constructor(ff) {
        this.deps = ff, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Ie((() => this.deps.cmd()), Ue), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new bb((ff => {
          const tf = this.deps.sendCmd();
          null !== tf && Le(tf, 0, ne.d.GameCodeMessage, (0, TI.g)((0, ne.A)(ff)))
        }), (() => this.deps.connectionSuspended()), tb), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Cz: (ff, tf) => {
            this.livePools.delete(ff), null !== tf && (this.owedFrees.push(tf), this.flushOwed())
          }
        }, this.api = ff.api, this.live = ff.live, this.chunks = ff.chunks, this.items = ff.items, this.tables = ff.tables
      }
      isLocal(ff) {
        return null !== ff && void 0 !== ff && +ff === this.api.localId
      }
      assertLocal(ff, tf) {
        if (!this.isLocal(ff)) throw new Error(`Attempted to ${tf} for a player that is not the local player`)
      }
      PU(ff) {
        const tf = this.api.PU(ff);
        if (!tf) throw new Error(`Entity ${ff} has no replicated position`);
        return tf
      }
      checkValid(ff) {
        return !!this.deps.isSessionLive() && (null === ff || void 0 === ff || this.api.checkValid(ff))
      }
      isAlive(ff) {
        return !1 !== this.api.isAlive(ff)
      }
      getItemStat(ff, tf, If) {
        return this.isLocal(ff) || null !== ff && "Player" === this.api.getEntityType(ff) ? this.tables.getItemStat(tf, If) : this.tables.getDefaultItemStat(tf, If)
      }
      getClientOption(ff, tf) {
        return this.assertLocal(ff, "get a client option"), this.tables.getClientOption(tf)
      }
      openShop(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ff, "open shop"), Ef.f.Os("showShopFromServer", {
          toggle: tf,
          hf: If
        }, !0)
      }
      sendMessage(ff, tf, If) {
        this.assertLocal(ff, "send a message");
        const bf = "string" === typeof tf ? [{
          str: tf,
          style: If
        }] : tf;
        Ef.f.Os("chat", {
          content: bf
        }, !0)
      }
      getEntityType(ff) {
        return this.api.getEntityType(ff)
      }
      getEntityName(ff) {
        const tf = Ue(ff);
        return tf === of.sd ? void 0 : (0, Wb.h)(this.api, tf)
      }
      hasEffect(ff, tf) {
        const If = Ue(ff);
        return If !== of.sd && (0, Wb.f)(this.api, If, tf)
      }
      getMetaInfo(ff) {
        return this.tables.getMetaInfo(ff)
      }
      getPlayerDbId(ff) {
        return this.assertLocal(ff, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ff, tf, If) {
        if (!this.chunks.dataCleared(ff, tf, If)) return (0, Wb.b)(this.api, ff, tf, If)
      }
      CD(ff, tf, If, bf) {
        this.setBlockId(ff, tf, If, this.tables.getItemId(bf))
      }
      setOtherEntitySetting(ff, tf, If, bf) {
        if (!this.isLocal(ff)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(of.Hd, If)) throw new Error(`Unknown other-entity setting ${If}`);
        const ef = of.Hd[If],
          Lf = Ue(tf);
        if (Lf === of.sd || !this.deps.beforeWrite()) return;
        const nf = (0, TI.g)(bf);
        if (nf.length > 16384) throw new Error(`The other-entity setting ${If}'s value is over 16384 bytes`);
        const Ef = this.api.memoryView(Uint8Array, this.api.scratch(), nf.length, "set_other_entity_setting's value");
        Ef && (Ef.set(nf), this.api.queries.setOtherEntitySetting(Lf, ef, nf.length))
      }
      getPositionView(ff) {
        return this.live.position(+ff)
      }
      readDrawnPosition(ff, tf) {
        return this.api.readDrawnPosition(Ue(ff), tf)
      }
      getDrawnHeading(ff) {
        const tf = this.drawnEntity(ff);
        if (!tf) return null;
        if (1 === of.Hb.headingIsDrawn(tf, 0)) return of.Hb.heading(tf, 0);
        const If = this.api.apiView;
        return this.isLocal(ff) && 0 === (of.y.playerFlags(If, 0) & of.fe.FreeCam) ? of.y.heading(If, 0) : null
      }
      getDrawnEyeHeight(ff) {
        const tf = this.drawnEntity(ff),
          If = tf ? of.Hb.eyeHeight(tf, 0) : 0;
        return If > 0 ? If : null
      }
      isArmourPartWorn(ff, tf) {
        const If = this.drawnEntity(ff);
        return null !== If && 0 !== (of.Hb.armourWorn(If, 0) & 1 << Df.b.indexOf(tf))
      }
      drawnEntity(ff) {
        const tf = Ue(ff);
        return tf === of.sd || this.api.queries.directorEntity(tf) < of.Hb.BYTES ? null : this.api.scratchData(of.Hb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ff) {
        const tf = Ue(ff);
        return tf !== of.sd && 1 === this.api.queries.entityDrawn(tf)
      }
      getPlayerIds() {
        return Ee.e.ids()
      }
      getPlayerCosmetics(ff) {
        var tf;
        return null !== (tf = (0, Ee.g)(ff)) && void 0 !== tf ? tf : null
      }
      getLocalPlayerMovement() {
        const ff = of.y.playerFlags(this.api.apiView, 0);
        return 0 === (ff & of.fe.Replay) && this.api.readDrawnPosition(this.api.localId, ce) ? {
          onGround: 0 !== (ff & of.fe.OnGround),
          jumpHeld: 0 !== (ff & of.fe.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, gI.k)(this.deps.localPhysicsType())
      }
      Tm(ff) {
        return this.isLocal(ff) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ff, tf;
        return "Gun" === (null === (ff = this.aliveHeld()) || void 0 === ff || null === (tf = ff.typeObj) || void 0 === tf ? void 0 : tf.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var ff, tf;
        const If = (0, FI.c)(bf.c.get("crosshairGameView"), bf.c.get("crosshairShownOverride"));
        if (null !== If) return If;
        const ef = null === (ff = this.aliveHeld()) || void 0 === ff ? void 0 : ff.typeObj,
          Lf = "Gun" === (null === ef || void 0 === ef ? void 0 : ef.type),
          nf = Lf || !0 === (null === ef || void 0 === ef ? void 0 : ef.showsAimingUi),
          Ef = 0 === (of.y.playerFlags(this.api.apiView, 0) & of.fe.ZoomFirstPerson),
          af = null !== (tf = this.tables.getClientOption("gunshotOrigin")) && void 0 !== tf ? tf : null;
        return (0, FI.i)({
          gun: Lf,
          aimable: nf
        }, Ef, (0, HI.e)(), af)
      }
      setCrosshairShown(ff) {
        bf.c.set({
          crosshairShownOverride: ff
        })
      }
      getInventoryFreeSlotCount(ff) {
        return this.isLocal(ff) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ff) {
        return this.isLocal(ff) ? this.items.selectedSlot : null
      }
      getItemSlot(ff, tf) {
        return this.isLocal(ff) ? this.items.slot(tf) : null
      }
      swapInventorySlots(ff, tf) {
        return this.items.swap(ff, tf)
      }
      isPlayerCrouching(ff) {
        if (this.isLocal(ff)) return 0 !== (of.y.playerFlags(this.api.apiView, 0) & of.fe.Crouching);
        const tf = Ue(ff);
        return tf !== of.sd && 1 === this.api.queries.entityCrouching(tf)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (of.y.playerFlags(this.api.apiView, 0) & of.fe.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.qm()
      }
      getActionRay() {
        const ff = this.api.apiView;
        for (let tf = 0; tf < 3; tf++) De.origin[tf] = of.y.Mff(ff, 0, tf), De.direction[tf] = of.y.actionDir(ff, 0, tf);
        return De
      }
      canModifyBlockAt(ff, tf, If) {
        return 1 === this.api.queries.canModify(ff, tf, If)
      }
      isSolidToPlayerBlockId(ff) {
        return this.tables.isSolidBlockId(ff) && !this.chunks.isWalkThrough(ff)
      }
      blockNameToBlockId(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ff, tf)
      }
      blockIdToBlockName(ff) {
        return this.tables.nameOfId(ff)
      }
      Wff(ff, tf, If, bf, ef) {
        return 1 === this.api.queries.terrainBlocked(bf, ff, tf, If, Ue(null !== ef && void 0 !== ef ? ef : null))
      }
      getChunkVersion(ff, tf, If) {
        return this.chunks.version(ff, tf, If)
      }
      scanBlocks(ff, tf, If, bf, ef, Lf, nf, Ef) {
        return this.chunks.scan(ff, tf, If, bf, ef, Lf, nf, Ef)
      }
      readColumnTops(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        this.chunks.columnTops(ff, tf, If, bf, ef, Lf, nf, Ef, af)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ff, tf, If) {
        return this.chunks.isLoaded(ff, tf, If)
      }
      getBlockId(ff, tf, If) {
        return this.chunks.Rc(ff, tf, If)
      }
      playSound(ff, tf, If, bf, ef) {
        let Lf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ff)) return null;
        const nf = this.playSoundFrom(tf, If, ef, Lf);
        return 1 === bf ? nf : nf.rate(bf)
      }
      preloadSounds(ff) {
        var tf, If;
        null === (tf = (If = this.deps).preloadSounds) || void 0 === tf || tf.call(If, ff)
      }
      prepareSoundMuffle(ff) {
        (0, ab.f)(ff)
      }
      playSoundFrom(ff, tf, If, bf) {
        var ef, Lf;
        const nf = this.deps.playSound;
        if (!nf) return Sb.e;
        const Ef = null === If || void 0 === If ? void 0 : If.cL,
          af = null !== (ef = null === If || void 0 === If ? void 0 : If.maxHearDist) && void 0 !== ef ? ef : pI.d,
          df = null !== (Lf = null === If || void 0 === If ? void 0 : If.refDistance) && void 0 !== Lf ? Lf : pI.g;
        let sf = null;
        if (Array.isArray(Ef)) ae[0] = Ef[0], ae[1] = Ef[1], ae[2] = Ef[2], sf = ae;
        else if (void 0 !== Ef && null !== Ef) {
          const ff = Ue(Ef);
          if (!this.api.isLocal(ff)) {
            if (!this.api.readPosition(ff, ae)) return Sb.e;
            sf = ae
          }
        }
        return nf(ff, tf, sf, sf && this.ear(), af, df, bf)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, de)) de[1] += hb;
        else {
          const ff = this.api.apiView;
          if (0 === of.y.viewProj(ff, 0, 3) && 0 === of.y.viewProj(ff, 0, 7) && 0 === of.y.viewProj(ff, 0, 11)) return null;
          for (let tf = 0; tf < 3; tf++) de[tf] = of.y.eye(ff, 0, tf)
        }
        return Number.isFinite(de[0] + de[1] + de[2]) ? de : null
      }
      setBlockId(ff, tf, If, bf) {
        if (!Number.isInteger(bf) || bf < 0 || bf > 65535) throw new Error(`Invalid block id ${bf}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ff, tf, If)) return;
        const ef = Math.floor(ff),
          Lf = Math.floor(tf),
          nf = Math.floor(If),
          Ef = this.predictedCells(ef, Lf, nf, bf);
        if (1 === this.api.queries.CD(ef, Lf, nf, bf)) {
          for (let ff = 0; ff < Ef.length; ff += 5) this.chunks.setOverlay(Ef[ff], Ef[ff + 1], Ef[ff + 2], Ef[ff + 3], 1 === Ef[ff + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(ff, tf) {
        return this.deps.particles.create(ff, tf)
      }
      playParticleEffect(ff) {
        this.deps.particles.playEffect(ff)
      }
      burstParticlePreset(ff, tf, If) {
        this.deps.particles.burstPreset(ff, tf, If)
      }
      createGameMesh(ff, tf, If) {
        const bf = ++this.meshKeys,
          ef = this.deps.cmd();
        if (!ef) return bf;
        const {
          look: Lf,
          colour: nf
        } = function(ff) {
          switch (ff.kind) {
            case void 0:
            case "flatEmissive":
              return ff.onTop ? {
                look: of.mc.FlatOnTop,
                colour: [...ff.rgb, ff.alpha]
              } : ff.opaque ? {
                look: of.mc.FlatOpaque,
                colour: [...ff.rgb, 1]
              } : {
                look: of.mc.Flat,
                colour: [...ff.rgb, ff.alpha]
              };
            case "chevronPath":
              return {
                look: of.mc.Chevrons, colour: [...Eb(ff.colour), ff.alpha]
              };
            case "furnaceFire":
              return {
                look: of.mc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(tf), Ef = Math.floor(ff.positions.length / 3), af = function(ff, tf) {
          const If = Math.floor(ff.positions.length / 3),
            bf = ff.indices.length,
            ef = If * (tf ? 5 : 3),
            Lf = new Uint8Array(4 * (ef + bf)),
            nf = new DataView(Lf.buffer);
          for (let df = 0; df < 3 * If; df++) nf.setFloat32(4 * df, ff.positions[df], !0);
          if (tf) {
            var Ef;
            const tf = null !== (Ef = ff.uvs) && void 0 !== Ef ? Ef : [];
            for (let ff = 0; ff < 2 * If; ff++) {
              var af;
              nf.setFloat32(4 * (3 * If + ff), null !== (af = tf[ff]) && void 0 !== af ? af : 0, !0)
            }
          }
          for (let df = 0; df < bf; df++) nf.setUint32(4 * (ef + df), ff.indices[df], !0);
          return Lf
        }(ff, (0, WI.j)(tf));
        return (0, of.df)(ef, 0, bf, Lf, nf, If, Ef, ff.indices.length, af) && this.liveMeshes.add(bf), bf
      }
      setGameMesh(ff, tf) {
        var If;
        const bf = this.deps.cmd();
        if (!bf) return;
        let ef = 0;
        tf.anchor && (ef |= of.oc.Anchor, ze[0] = tf.anchor[0], ze[1] = tf.anchor[1], ze[2] = tf.anchor[2]), void 0 !== tf.visible && (ef |= of.oc.Visible), tf.uvOffset && (ef |= of.oc.UvOffset, ue[0] = tf.uvOffset[0], ue[1] = tf.uvOffset[1]);
        const Lf = null !== (If = tf.visibility) && void 0 !== If ? If : 1;
        void 0 !== tf.visibility && (ef |= of.oc.Visibility), tf.scale && (ef |= of.oc.Scale, Xe[0] = tf.scale[0], Xe[1] = tf.scale[1], Xe[2] = tf.scale[2]), 0 !== ef && (0, of.hf)(bf, 0, ff, ef, tf.visible ? 1 : 0, ze, ue, Lf, Xe)
      }
      disposeGameMesh(ff) {
        const tf = this.deps.cmd();
        tf && !(0, of.ff)(tf, 0, ff) || this.liveMeshes.delete(ff)
      }
      hasPackModel(ff) {
        var tf, If, bf;
        return null !== (tf = null === (If = (bf = this.deps).hasPackModel) || void 0 === If ? void 0 : If.call(bf, ff)) && void 0 !== tf && tf
      }
      disposeGameOutput() {
        const ff = ff => {
          try {
            ff()
          } catch (tf) {
            console.error("Error freeing client game output", tf)
          }
        };
        for (const tf of [...this.liveMeshes]) ff((() => {
          this.disposeGameMesh(tf)
        }));
        for (const tf of [...this.livePools]) ff((() => {
          tf.dispose()
        }));
        ff((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), ff((() => {
          this.setGroundArrowStyle(null)
        })), ff((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), ff((() => {
          this.setCrosshairShown(null)
        })), ff((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), ff((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(ff, tf) {
        const If = this.tables.idOf(ff.item);
        if (void 0 === If) return null;
        const bf = new gb(++this.poolKeys, {
          item: If,
          scale: ff.scale,
          yaw: ff.yaw
        }, tf, this.poolHost);
        return this.livePools.add(bf), bf
      }
      createMobModel(ff, tf) {
        return this.mobModels.create(ff, tf)
      }
      createCosmeticModel(ff, tf) {
        return this.mobModels.createCosmetic(ff, tf)
      }
      setRouteChevrons(ff) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ff || 0 === ff.cells.length) return;
        const tf = `${ff.colour} ${ff.alpha}`;
        tf !== this.routeLook && (this.routeLook = tf, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ff) {
          const [tf, If, bf] = ff[0].pos, ef = [], Lf = [], nf = [];
          return ff.forEach(((ff, Ef) => {
            let {
              pos: af,
              way: [df, sf]
            } = ff;
            const Df = af[0] - tf + .5,
              zf = af[1] - If + .04,
              uf = af[2] - bf + .5,
              [Xf, of] = [.35 * -sf, .35 * df],
              [Cf, wf] = [Ef * oe, (Ef + 1) * oe],
              Uf = ef.length / 3;
            ef.push(Df - .5 * df + Xf, zf, uf - .5 * sf + of), ef.push(Df - .5 * df - Xf, zf, uf - .5 * sf - of), ef.push(Df + .5 * df + Xf, zf, uf + .5 * sf + of), ef.push(Df + .5 * df - Xf, zf, uf + .5 * sf - of), Lf.push(0, Cf, 1, Cf, 0, wf, 1, wf), nf.push(Uf, Uf + 1, Uf + 2, Uf + 1, Uf + 3, Uf + 2)
          })), {
            positions: ef,
            uvs: Lf,
            indices: nf
          }
        }(ff.cells), {
          kind: "chevronPath",
          colour: ff.colour,
          alpha: ff.alpha
        }, ff.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ff) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ff, 250) / 1e3 * 1.2 * oe) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ff) {
        this.pendingStyle = ff, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ff = this.owedFrees;
        if (0 === ff.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const tf = this.deps.cmd();
        if (!tf) return ff.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let If = 0;
        for (; If < ff.length && (0, of.rf)(tf, 0, ff[If]);) If++;
        ff.splice(0, If);
        const bf = this.pendingStyle;
        if (void 0 !== bf) {
          (bf ? (0, of.Cg)(tf, 0, bf.width, bf.alpha, 1, bf.endAtSolidFace ? 1 : 0) : (0, of.Cg)(tf, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const ef = this.pendingFar;
        void 0 !== ef && (0, of.Ag)(tf, 0, null !== ef && void 0 !== ef ? ef : 0, null === ef ? 1 : 0) && (this.pendingFar = void 0);
        const Lf = this.pendingTurn;
        void 0 !== Lf && (0, of.Re)(tf, 0, Lf.direction, Lf.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(ff, tf) {
        const If = this.deps.cmd(),
          bf = Ue(ff);
        If && bf !== of.sd && (0, of.Lg)(If, 0, bf, tf)
      }
      setFacingTolerance(ff, tf) {
        const If = this.deps.cmd(),
          bf = Ue(ff);
        If && bf !== of.sd && Je(If, bf, tf)
      }
      forEachEntity(ff) {
        const {
          api: tf
        } = this;
        for (let If = 0; If < tf.idStr.length; If++) {
          const bf = tf.idStr[If];
          null === bf || Of(tf.kinds[If]) || ff(bf)
        }
      }
      getEntityInfo(ff) {
        return this.deps.entityInfo.get(ff)
      }
      isEntityInteractable(ff) {
        const tf = Ue(ff);
        return tf !== of.sd && 1 === this.api.queries.entityInteractable(tf)
      }
      isLocalPlayer(ff) {
        return this.isLocal(ff)
      }
      getLineOwner(ff) {
        var tf;
        const If = null === (tf = this.deps.entityInfo.get(ff)) || void 0 === tf ? void 0 : tf.meshOpts;
        if (!If) return null;
        try {
          const {
            lineToEId: ff
          } = JSON.parse(If);
          return null !== ff && void 0 !== ff ? ff : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ff = this.api.apiView;
        return se[0] = of.y.eye(ff, 0, 0), se[1] = of.y.eye(ff, 0, 1), se[2] = of.y.eye(ff, 0, 2), se
      }
      getCameraFar() {
        return of.y.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ff) {
        null !== ff && (this.farSet = !0), this.pendingFar = ff, this.flushOwed()
      }
      turnCamera(ff, tf) {
        this.writeTurn({
          direction: [ff[0], ff[1], ff[2]],
          ms: tf
        })
      }
      writeTurn(ff) {
        const tf = this.deps.cmd();
        this.pendingTurn = tf && !(0, of.Re)(tf, 0, ff.direction, ff.ms) ? ff : void 0
      }
      clearPickupDelay(ff) {
        const tf = this.deps.cmd(),
          If = Ue(ff);
        tf && If !== of.sd && (0, of.Se)(tf, 0, If)
      }
      sendChat(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const If = this.deps.sendCmd();
        return null !== If && Le(If, 0, ne.d.Chat, (0, TI.g)((0, ne.r)({
          Xn: ff,
          Cn: tf
        })))
      }
      sendMessageToServer(ff, tf) {
        this.gameMessages.push(ff, tf)
      }
      predictedCells(ff, tf, If, bf) {
        const ef = this.chunks,
          Lf = [],
          nf = (ff, tf, If, bf, ef) => {
            Lf.push(ff, tf, If, bf, this.tables.blockRootId(ef) === this.tables.blockRootId(bf) ? 0 : 1)
          },
          Ef = ef.Rc(ff, tf, If),
          af = we(Ef);
        if (af) {
          const [bf, Lf, df] = [ff - af.x, tf - af.y, If - af.z], sf = Ce[ef.Rc(bf, Lf, df)], Df = null === sf || void 0 === sf ? void 0 : sf.positions.some((ff => ff.id === Ef && ff.x === af.x && ff.y === af.y && ff.z === af.z));
          for (const ff of (Df && sf ? sf : af.main).positions) ef.Rc(bf + ff.x, Lf + ff.y, df + ff.z) === ff.id && nf(bf + ff.x, Lf + ff.y, df + ff.z, 0, ff.id)
        }
        const df = we(bf);
        if (df)
          for (const Df of df.main.positions) {
            const [bf, Lf, Ef] = [ff + Df.x - df.x, tf + Df.y - df.y, If + Df.z - df.z];
            nf(bf, Lf, Ef, Df.id, ef.Rc(bf, Lf, Ef))
          } else nf(ff, tf, If, bf, Ef);
        const sf = this.tables;
        if ((0 !== sf.attachedTopOf(Ef) || 0 !== sf.attachedTopOf(bf)) && ef.isLoaded(ff, tf + 1, If)) {
          let af = ef.Rc(ff, tf + 1, If);
          for (let bf = 0; bf < Lf.length; bf += 5) Lf[bf] === ff && Lf[bf + 1] === tf + 1 && Lf[bf + 2] === If && (af = Lf[bf + 3]);
          const df = this.attachedTopWrite(Ef, bf, af);
          void 0 !== df && nf(ff, tf + 1, If, df, af)
        }
        return Lf
      }
      attachedTopWrite(ff, tf, If) {
        const bf = this.tables,
          ef = bf.attachedTopOf(ff),
          Lf = bf.attachedTopOf(tf),
          nf = 0 !== ef && 0 !== If && bf.blockRootId(If) === bf.blockRootId(ef);
        return 0 !== ef && 0 !== Lf && bf.blockRootId(ff) === bf.blockRootId(tf) ? nf && If !== Lf ? Lf : void 0 : 0 === Lf || !nf && 0 !== If ? nf ? 0 : void 0 : Lf
      }
    }
    const Te = of.Dc + of.Ec * of.Mc.BYTES,
      Oe = 2147483647,
      ke = new TextDecoder,
      Ke = new TextEncoder,
      le = Object.freeze({
        dd: 0,
        zc: null,
        amountAddedToSlot: 0
      }),
      Be = new Proxy({}, {
        get: () => () => of.Ed
      });

    function Qe(ff) {
      return Number.isInteger(ff) && ff >= 0 && ff <= 65535
    }

    function Ye(ff) {
      return Number.isInteger(ff) && ff >= 0 && ff <= 4294967295
    }
    class Ae {
      constructor(ff) {
        this.deps = ff, this.jt = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(of.Ec), this.ids = new Uint16Array(of.Ec), this.amounts = new Uint16Array(of.Ec), this.attrRead = new Float64Array(of.Ec).fill(-1), this.stale = new Uint16Array(of.Ec), this.staleVersion = new Uint32Array(of.Ec), this.instances = new Uint32Array(of.Ec), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
      }
      get length() {
        return this.len
      }
      get selectedSlot() {
        return this.selected
      }
      get slotIcon() {
        return this.slotIconId
      }
      get changes() {
        return this.version
      }
      slot(ff) {
        var tf;
        return Number.isInteger(ff) && ff >= 0 && ff < this.len && 0 !== this.ids[ff] && null !== (tf = this.facades[ff]) && void 0 !== tf ? tf : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ff = [];
        for (let tf = 0; tf < Math.min(of.Pd, this.len); tf++) ff.push(this.slot(tf));
        return ff
      }
      freeSlots() {
        let ff = 0;
        for (let tf = 0; tf < Math.min(of.Pd - of.j, this.len); tf++) 0 === this.ids[tf] && ff++;
        return ff
      }
      amountOf(ff) {
        let tf = 0;
        for (let bf = 0; bf < Math.min(of.Pd, this.len); bf++) {
          const ef = this.slot(bf);
          var If;
          if ((null === ef || void 0 === ef ? void 0 : ef.name) === ff) tf += null !== (If = ef.amount) && void 0 !== If ? If : 1
        }
        return tf
      }
      instance(ff) {
        var tf;
        return null !== (tf = this.instances[ff]) && void 0 !== tf ? tf : 0
      }
      watch(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      touch() {
        this.version++
      }
      flush(ff) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const If of [...this.listeners]) try {
            If()
          } catch (tf) {
            ff(tf)
          }
        }
      }
      chestOpened(ff, tf, If) {
        this.jt[0] = ff, this.jt[1] = tf, this.jt[2] = If, this.version++
      }
      refresh() {
        const ff = this.deps.api.apiView,
          tf = of.y.inventoryViewPtr(ff, 0),
          If = of.y.inventoryVersion(ff, 0),
          bf = of.y.selectedSlot(ff, 0);
        bf !== this.selected && (this.selected = bf, this.version++);
        const ef = of.y.slotIcon(ff, 0);
        if (ef !== this.slotIconId && (this.slotIconId = ef, this.iconChanged = !0), tf === this.viewPtr && If === this.viewVersion) return;
        this.viewPtr = tf, this.viewVersion = If;
        const Lf = this.deps.api.memoryData(tf, Te, 4, "the inventory view"),
          nf = Lf ? Math.min(Lf.getUint32(0, !0), of.Ec) : 0;
        nf !== this.len && (this.len = nf, this.version++);
        let Ef = 0;
        for (let af = 0; af < of.Ec; af++) {
          const ff = of.Dc + af * of.Mc.BYTES,
            tf = null !== Lf && af < nf ? of.Mc.item(Lf, ff) : 0;
          if (0 === tf || null === Lf) {
            0 !== this.ids[af] && (this.ids[af] = 0, this.attrRead[af] = -1, this.instances[af]++, this.version++);
            continue
          }
          const If = of.Mc.amount(Lf, ff),
            bf = of.Mc.attrVersion(Lf, ff);
          tf === this.ids[af] && If === this.amounts[af] || this.fill(af, tf, If), bf !== this.attrRead[af] && (this.stale[Ef] = af, this.staleVersion[Ef] = bf, Ef++)
        }
        Ef > 0 && this.fetchAttributes(Ef)
      }
      fill(ff, tf, If) {
        const {
          tables: bf
        } = this.deps, ef = tf !== this.ids[ff];
        let Lf = this.facades[ff];
        Lf || (Lf = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ff] = Lf), ef && (Lf.name = bf.nameOfId(tf), Lf.typeObj = bf.itemType(tf), Lf.attributes = {
          customAttributes: {}
        }, this.attrRead[ff] = -1, this.instances[ff]++), Lf.amount = 0 === If ? null : If, this.ids[ff] = tf, this.amounts[ff] = If, this.version++
      }
      fetchAttributes(ff) {
        const {
          api: tf,
          onError: If
        } = this.deps, bf = tf.memoryView(Uint16Array, tf.scratch(), ff, "item_attributes_batch's slots");
        if (!bf) return void this.markRead(ff);
        bf.set(this.stale.subarray(0, ff));
        const ef = tf.queries.itemAttributesBatch(ff),
          Lf = 4294967295 === ef ? null : tf.memoryData(tf.scratch(), ef, 4, "item_attributes_batch's answer");
        if (!Lf) return void this.markRead(ff);
        const nf = new Uint8Array(Lf.buffer, Lf.byteOffset, ef);
        for (let af = 0; af + 8 <= ef;) {
          const ff = Lf.getUint16(af, !0),
            tf = Lf.getUint32(af + 4, !0),
            bf = nf.subarray(af + 8, af + 8 + tf);
          af += 8 + (0, uf.le)(tf);
          const ef = this.facades[ff];
          if (ef && 0 !== this.ids[ff] && 0 !== tf) {
            try {
              ef.attributes = JSON.parse(ke.decode(bf))
            } catch (Ef) {
              If(Ef)
            }
            this.version++
          }
        }
        this.markRead(ff)
      }
      markRead(ff) {
        for (let tf = 0; tf < ff; tf++) this.attrRead[this.stale[tf]] = this.staleVersion[tf]
      }
      swap(ff, tf) {
        return Qe(ff) && Qe(tf) && this.settle(this.queries().invSwap(ff, tf))
      }
      move(ff, tf, If) {
        return Qe(ff) && Qe(tf) && Ye(If) && this.settle(this.queries().invMove(ff, tf, If))
      }
      quickMove(ff, tf, If, bf) {
        var ef, Lf;
        if (!Qe(ff) || !Qe(tf) || !Qe(If) || null !== bf && !Ye(bf)) return null;
        const nf = this.queries().invQuickMove(ff, tf, If, null === bf ? -1 : Math.min(bf, Oe)),
          Ef = nf === of.Ed ? of.Yb : null !== (ef = null === (Lf = this.extras()) || void 0 === Lf ? void 0 : Lf[1]) && void 0 !== ef ? ef : of.Yb;
        return this.settle(nf), Ef === of.Yb ? null : Ef
      }
      remove(ff, tf, If) {
        return Qe(ff) && Ye(tf) && this.settle(this.queries().invRemove(ff, tf, If ? 1 : 0))
      }
      selectSlot(ff) {
        return Qe(ff) && this.settle(this.queries().selectSlot(ff))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ff, tf, If) {
        if (!Qe(ff) || !Number.isInteger(tf)) return !1;
        const [bf, ef, Lf] = If;
        return this.settle(this.queries().invEnchant(ff, tf, Math.floor(bf), Math.floor(ef), Math.floor(Lf)))
      }
      craft(ff, tf, If) {
        let bf;
        try {
          bf = this.deps.tables.getItemId(ff)
        } catch {
          return le
        }
        if (!Qe(tf) || null !== If && (Number.isNaN(If) || If < 0)) return le;
        const ef = null === If || If > Oe ? -1 : Math.floor(If),
          Lf = this.queries().craft(bf, tf, ef);
        let nf = le;
        const Ef = Lf === of.Ed ? null : this.extras();
        if (Ef) {
          const [ff, tf, If] = Ef;
          nf = {
            dd: ff,
            zc: tf === of.Yb ? null : tf,
            amountAddedToSlot: If
          }
        }
        return this.settle(Lf), nf
      }
      salvage(ff, tf, If) {
        let bf;
        try {
          bf = this.deps.tables.getItemId(tf)
        } catch {
          return !1
        }
        return Qe(ff) && Number.isInteger(If) && this.settle(this.queries().salvage(ff, bf, Math.max(Math.min(If, Oe), -Oe)))
      }
      craftingView(ff, tf, If) {
        var bf;
        if (this.stopped) return null;
        const {
          api: ef,
          onError: Lf
        } = this.deps, nf = ff ? Ke.encode(ff) : null;
        if (null !== nf) {
          if (nf.length > 1024) return Lf(new Error(`The crafting station ${ff}'s name is over 1024 bytes`)), null;
          const tf = ef.memoryView(Uint8Array, ef.scratch(), nf.length, "crafting_view's station");
          if (!tf) return null;
          tf.set(nf)
        }
        const Ef = Qe(tf) && Qe(If),
          af = ef.queries.craftingView(null !== (bf = null === nf || void 0 === nf ? void 0 : nf.length) && void 0 !== bf ? bf : 0, Ef ? tf : 0, Ef ? If : 0);
        return af < of.wb.BYTES ? (ef.reportCorruption(`crafting_view's answer of ${af} bytes`), null) : ef.memoryData(ef.scratch(), af, 1, "crafting_view's answer")
      }
      queries() {
        var ff, tf;
        return !1 === (null === (ff = (tf = this.deps).beforeOp) || void 0 === ff ? void 0 : ff.call(tf)) ? (this.stopped = !0, Be) : this.deps.api.queries
      }
      extras() {
        const {
          api: ff
        } = this.deps;
        return ff.memoryView(Uint32Array, ff.scratch(), 3, "a sync query's extra words")
      }
      settle(ff) {
        if (ff === of.Bd)(0, ee.e)();
        else if (ff !== of.Ed) {
          const tf = this.deps.cmd();
          tf && function(ff, tf, If) {
            return (0, ee.e)(), (0, of.Xg)(ff, tf, If)
          }(tf, 0, ff) || this.deps.onError(new Error(`Sync op ${ff}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ff !== of.Ed
      }
    }
    const Se = 1 / .6,
      Ve = [0, 1, 0],
      je = [0, 0, 0],
      Re = new Uint8Array(0),
      Pe = 1.2 * AI.d.sz,
      ye = new TextEncoder,
      me = [0, 0, 0],
      he = [0, 0, 0],
      ve = new Map;

    function Ne(ff) {
      let tf = ve.get(ff);
      return tf || (ve.size >= 64 && ve.clear(), tf = ye.encode(`{"emitRate":${ff}}`), ve.set(ff, tf)), tf
    }

    function Ge(ff) {
      return Number.isFinite(ff) && ff > 0 ? ff : 0
    }

    function Ze(ff, tf) {
      for (let If = 0; If < 3; If++) {
        const bf = Math.abs(tf[If]);
        me[If] = ff[If] - bf, he[If] = 2 * bf
      }
      return Number.isFinite(me[0] + me[1] + me[2] + he[0] + he[1] + he[2])
    }

    function xe(ff, tf) {
      return "pos1" === ff || "pos2" === ff ? void 0 : tf
    }

    function ie(ff, tf, If) {
      return ff.length > of.ce.MaxOpts ? (If(new Error(`${tf}'s particle opts are over ${of.ce.MaxOpts} bytes of JSON`)), null) : ff
    }
    const Me = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class We {
      constructor(ff) {
        this.deps = ff, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ff, tf) {
        var If;
        const bf = this.sink(),
          ef = null !== (If = tf.half) && void 0 !== If ? If : je;
        if (!bf || this.live >= of.ce.MaxLiveKeys || this.nextKey > of.ce.MaxKey || !Ze(tf.pos, ef)) return Me;
        const Lf = this.nextKey,
          nf = ie(function(ff) {
            var tf, If, bf;
            const ef = JSON.stringify({
              texture: "string" === typeof ff.texture ? ff.texture : "smokePuff",
              capacity: ff.capacity,
              minLifeTime: ff.minLifeTime,
              maxLifeTime: ff.maxLifeTime,
              minSize: ff.minSize,
              maxSize: ff.maxSize,
              minEmitPower: ff.minEmitPower,
              maxEmitPower: ff.maxEmitPower,
              emitRate: Ge(ff.emitRate),
              gravity: null !== (tf = ff.gravity) && void 0 !== tf ? tf : je,
              dir1: null !== (If = ff.dir1) && void 0 !== If ? If : Ve,
              dir2: null !== (bf = ff.dir2) && void 0 !== bf ? bf : Ve,
              colorGradients: ff.colorGradients,
              blendMode: ff.blendMode
            });
            return ye.encode(ef)
          }(ff), "createParticles", this.deps.onError),
          Ef = ff.isLocal ? of.ce.Local : 0;
        return nf && (0, of.Nf)(bf, 0, Lf, 0, of.ce.PresetNone, Ef, me, he, nf) ? (this.nextKey++, this.live++, this.started = !0, new qe(this, this.session, Lf, ff, ef)) : Me
      }
      playEffect(ff) {
        const tf = this.sink(),
          {
            pos1: If,
            pos2: bf
          } = ff;
        if (!tf || !If || !bf) return;
        for (let Lf = 0; Lf < 3; Lf++) me[Lf] = Math.min(If[Lf], bf[Lf]), he[Lf] = Math.abs(bf[Lf] - If[Lf]);
        if (!Number.isFinite(me[0] + me[1] + me[2] + he[0] + he[1] + he[2])) return;
        const ef = ie(ye.encode(JSON.stringify(ff, xe)), "playParticleEffect", this.deps.onError);
        ef && (0, of.Hf)(tf, 0, 0, of.ce.PresetNone, of.ce.HasBox, 0, me, he, ef)
      }
      burstPreset(ff, tf, If) {
        const bf = this.sink(),
          ef = Math.min(Math.floor(If), of.ce.MaxBurst);
        if (!bf || !Object.hasOwn(of.rc, ff) || !(ef > 0)) return;
        const Lf = Pe;
        for (let nf = 0; nf < 3; nf++) me[nf] = tf[nf] - Lf / 2, he[nf] = Lf;
        Number.isFinite(me[0] + me[1] + me[2]) && (0, of.Hf)(bf, 0, 0, of.rc[ff], of.ce.HasBox, ef, me, he, Re)
      }
      sessionEnded() {
        this.session++;
        const ff = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ff || (0, of.Of)(ff, 0)
      }
      isSession(ff) {
        return ff === this.session
      }
      sinkFor(ff) {
        return this.isSession(ff) ? this.deps.cmd() : null
      }
      stop(ff, tf) {
        const If = this.sinkFor(ff);
        If && (0, of.Rf)(If, 0, tf) && this.live--
      }
    }
    class qe {
      constructor(ff, tf, If, bf, ef) {
        this.owner = ff, this.session = tf, this.key = If, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(ef[0]), Math.abs(ef[1]), Math.abs(ef[2])], this.rate = Ge(bf.emitRate), this.emitted = this.rate > 0;
        const Lf = bf.maxLifeTime * Se * 1e3 + 250;
        this.stopDelayMs = Lf >= 0 ? Math.min(Lf, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ff, tf) {
        const If = this.sink();
        if (If) {
          if (tf)
            for (let ff = 0; ff < 3; ff++) this.half[ff] = Math.abs(tf[ff]);
          Ze(ff, this.half) && (0, of.Vf)(If, 0, this.key, of.ce.HasBox, me, he, Re)
        }
      }
      setEmitRate(ff) {
        const tf = this.sink(),
          If = Ge(ff);
        tf && If !== this.rate && (0, of.Vf)(tf, 0, this.key, 0, je, je, Ne(If)) && (this.rate = If, this.emitted ||= If > 0)
      }
      emit(ff) {
        const tf = this.sink(),
          If = Math.min(Math.floor(ff), of.ce.MaxBurst);
        tf && If > 0 && (0, of.Hf)(tf, 0, this.key, of.ce.PresetNone, 0, If, je, je, Re) && (this.emitted = !0)
      }
      emitPoints(ff, tf, If) {
        const bf = this.sink(),
          ef = Math.min(Math.floor(If), of.ce.MaxPoints, Math.floor(tf.length / 4));
        if (!bf || !(ef > 0) || !Number.isFinite(ff[0] + ff[1] + ff[2])) return;
        const Lf = new Uint8Array(tf.buffer, tf.byteOffset, ef * of.ce.PointBytes);
        (0, of.Jf)(bf, 0, this.key, ef, ff, Lf) && (this.emitted = !0)
      }
      setDirections(ff, tf) {
        const If = this.sink();
        if (!If || !Number.isFinite(ff[0] + ff[1] + ff[2] + tf[0] + tf[1] + tf[2])) return;
        const bf = ye.encode(JSON.stringify({
          dir1: [ff[0], ff[1], ff[2]],
          dir2: [tf[0], tf[1], tf[2]]
        }));
        (0, of.Vf)(If, 0, this.key, 0, je, je, bf)
      }
      stop() {
        const ff = this.sink();
        this.stopped = !0, ff && (this.emitted ? (this.rate > 0 && (0, of.Vf)(ff, 0, this.key, 0, je, je, Ne(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      isLive() {
        return !this.stopped && this.owner.isSession(this.session)
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const ge = pb.m,
      pe = new TextDecoder;

    function Fe(ff, tf) {
      const {
        serverIds: If,
        kinds: bf
      } = ff;
      let ef = 0;
      for (let Lf = 0; Lf < If.length; Lf++) {
        const ff = If[Lf];
        if (ff !== of.sd && !Of(bf[Lf])) {
          if (ef === tf.length) {
            const ff = new Int32Array(Math.max(64, 2 * ef));
            ff.set(tf), tf = ff
          }
          tf[ef++] = ff
        }
      }
      return {
        ids: tf,
        count: ef
      }
    }

    function He(ff, tf) {
      return ff.length >= tf ? ff : new Int32Array(Math.max(tf, 2 * ff.length))
    }

    function fL(ff, tf, If, bf) {
      for (let ef = 0; ef < If; ef += 4096) {
        const Lf = Math.min(4096, If - ef),
          nf = ff.memoryView(Int32Array, ff.scratch(), Lf, "entity_info_batch's ids");
        if (!nf) return !1;
        nf.set(tf.subarray(ef, ef + Lf));
        const Ef = ff.queries.entityInfoBatch(Lf),
          af = 4294967295 === Ef ? null : ff.memoryData(ff.scratch(), Ef, 4, "entity_info_batch's records");
        if (!af) return !1;
        for (let ff = 0; ff + of.ec.BYTES <= Ef;) {
          const tf = of.ec.len(af, ff);
          bf(of.ec.serverId(af, ff), tL(af, ff, tf)), ff += of.ec.BYTES + (0, uf.le)(tf)
        }
      }
      return !0
    }

    function tL(ff, tf, If) {
      var bf, ef, Lf;
      const nf = of.ec.kind(ff, tf),
        Ef = 0 === nf ? null : kf(nf);
      if (null === Ef) return null;
      const af = of.ec.variation(ff, tf),
        df = of.ec.pose(ff, tf),
        sf = of.ec.meta(ff, tf),
        Df = of.ec.mesh(ff, tf),
        zf = 0 !== (of.ec.flags(ff, tf) & of.cc.HasOpts),
        uf = ge[Ef];
      return Object.freeze({
        type: Ef,
        variation: af === of.yd ? void 0 : null !== (bf = null !== (ef = null === uf || void 0 === uf ? void 0 : uf[af]) && void 0 !== ef ? ef : null === uf || void 0 === uf ? void 0 : uf[0]) && void 0 !== bf ? bf : "default",
        pose: df === of.Ac ? void 0 : null !== (Lf = of.Rb[df]) && void 0 !== Lf ? Lf : of.Rb[0],
        metaInfo: sf === of.Ac ? void 0 : of.hd[sf],
        meshKind: Df === of.Ac ? void 0 : of.ed[Df],
        meshOpts: zf ? pe.decode(new Uint8Array(ff.buffer, ff.byteOffset + tf + of.ec.BYTES, If)) : void 0
      })
    }
    const IL = 1,
      bL = 2;
    class eL {
      constructor(ff) {
        this.deps = ff, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(ff, tf) {
        this.wanted = tf ? this.wanted | ff : this.wanted & ~ff;
        const If = 0 !== this.wanted;
        if (If === this.held) return;
        const bf = this.deps.cmd();
        null !== bf ? (0, of._g)(bf, 0, If ? 1 : 0) ? (this.held = If, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class LL {
      constructor(ff) {
        this.deps = ff, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ff) {
        var tf;
        return this.complete || this.fill(), null !== (tf = this.entries.get("string" === typeof ff ? ff : String(ff))) && void 0 !== tf ? tf : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(ff) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const ff = new Int32Array(2 * this.pending.length);
            ff.set(this.pending), this.pending = ff
          }
          this.pending[this.pendingCount++] = ff
        }
      }
      removed(ff) {
        this.entries.size > 0 && this.entries.delete(String(ff))
      }
      refresh() {
        const ff = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (ff > 0 && this.complete) {
          const {
            api: tf
          } = this.deps;
          let If = 0;
          const bf = this.ids = He(this.ids, ff);
          for (let ef = 0; ef < ff; ef++) {
            const ff = this.pending[ef],
              Lf = tf.indexById.get(ff);
            void 0 === Lf || Of(tf.kinds[Lf]) ? this.entries.delete(String(ff)) : bf[If++] = ff
          }
          If > 0 && !this.batch(bf, If) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(IL, !1)
      }
      fill() {
        const {
          api: ff
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ff
          } = this.deps, tf = ff.on;
          ff.want(IL, !0), !tf && ff.on && (this.refill = this.midFrame)
        }
        const {
          ids: tf,
          count: If
        } = Fe(ff, this.ids);
        this.ids = tf, If > 0 && !this.batch(tf, If) && (this.refill = !0)
      }
      batch(ff, tf) {
        return fL(this.deps.api, ff, tf, ((ff, tf) => {
          null === tf ? this.entries.delete(String(ff)) : this.entries.set(String(ff), tf)
        }))
      }
    }
    var nL = If(6964);

    function EL(ff) {
      if ("message" !== ff.type || ff.Xn !== nL.Ic.NewClientOptions || ff.payloadKind !== uf.ic.Msgpack) return null;
      const tf = (0, TI.e)(ff.payload);
      if (null === tf || "object" !== typeof tf || Array.isArray(tf)) throw new Error("NewClientOptions whose body isn't an object of options");
      return tf
    }
    var aL = If(755),
      dL = If(40535);

    function cL(ff, tf, If, bf, ef, Lf, nf) {
      var af, df, sf;
      switch (ff) {
        case of.Ce.ToggleMenu: {
          const ff = of.O[tf];
          Ef.f.Os("toggleMenu", void 0 === ff ? "inventory" : `inventory|${ff}`);
          break
        }
        case of.Ce.EditBoard:
          Ef.f.Os("EditBoard", {
            pos: 0 === tf ? null : If
          });
          break;
        case of.Ce.EditCodeBlock:
        case of.Ce.ViewCodeBlock:
          Ef.f.Os("EditCodeBlock", {
            pos: If,
            canChangePos: ff === of.Ce.EditCodeBlock,
            source: "code_block"
          });
          break;
        case of.Ce.EditCustomLobbyBlock:
          Ef.f.Os("EditCustomLobbyBlock", {
            pos: If
          });
          break;
        case of.Ce.OpenIronChest:
          Ef.f.Os("OpenIronChest", {
            pos: If
          });
          break;
        case of.Ce.EditNameTag:
          Ef.f.Os("EditNameTag", null !== (af = null === (df = ef.held()) || void 0 === df || null === (sf = df.attributes.customAttributes) || void 0 === sf ? void 0 : sf.text) && void 0 !== af ? af : "");
          break;
        case of.Ce.EditBook: {
          var Df, zf, uf;
          const ff = null === (Df = ef.held()) || void 0 === Df ? void 0 : Df.attributes;
          Ef.f.Os("EditBook", {
            pages: (0, aL.Q)(null === ff || void 0 === ff || null === (zf = ff.customAttributes) || void 0 === zf ? void 0 : zf.pages),
            title: null !== (uf = null === ff || void 0 === ff ? void 0 : ff.customDisplayName) && void 0 !== uf ? uf : "Title",
            isPublished: !(null === ff || void 0 === ff || !ff.customDescription)
          });
          break
        }
        case of.Ce.CantChangeBlock:
          ! function(ff, tf) {
            const If = tf.getClientOption("cantChangeError"),
              bf = tf.getClientOption(ff ? "cantBuildError" : "cantBreakError"),
              ef = ff ? If : bf;
            (tf.getClientOption("canChange") || ef || "You cannot modify this block" !== If) && Ef.f.Os("showBottomMessage", {
              message: bf || If,
              type: "Error"
            })
          }(1 === tf, Lf);
          break;
        case of.Ce.MiddleBarStart:
          Ef.f.Os("middleScreenBarInitiate", {
            duration: bf,
            oL: 1 === If[0],
            horizBarRemOffset: tf
          });
          break;
        case of.Ce.MiddleBarStop:
          Ef.f.Os("middleScreenBarRemove");
          break;
        case of.Ce.Hitmarker:
          Ef.f.Os("localGunHitmarker", {
            Et: 1 === tf
          });
          break;
        case of.Ce.ShotsLeft:
          Ef.f.Os("localPlayerNewShotsLeft", bf);
          break;
        case of.Ce.AimingOverlay:
          Ef.f.Os("aimingOverlay", 3 === (3 & tf) ? "sniper" : "none");
          break;
        case of.Ce.BottomMessage:
          Ef.f.Os("showBottomMessage", JSON.parse(nf()));
          break;
        case of.Ce.Crosshair:
          ef.inaccuracy = (0, OI.e)(bf), (0, dL.e)().crosshairAccuracy(ef.inaccuracy);
          break;
        case of.Ce.ChargeStage:
          break;
        case of.Ce.EmoteWheelClose:
          Ef.f.Os("requestEmoteWheelClose");
          break;
        case of.Ce.BlockMined:
          Ef.f.Os("localBlockMined");
          break;
        default:
          throw new Xf.d(`UiEvent of no kind: what ${ff}`)
      }
    }
    var sL = If(43114),
      DL = If(37386),
      zL = If(2445),
      uL = If(40610),
      XL = If(37411),
      oL = If(6953);
    const CL = 10,
      wL = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      UL = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      JL = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function rL(ff, tf) {
      let If, bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Lf = () => (If = (0, zL.l)(If, tf()), If);
      return {
        current: Lf,
        watch(tf) {
          const If = () => {
              tf(Lf())
            },
            nf = [ff.watch(If)];
          return null !== bf && nf.push((0, zL.p)((ff => {
            ff.some(bf) && If()
          }))), null !== ef && nf.push(ef(If)), () => {
            for (const ff of nf) ff()
          }
        }
      }
    }

    function TL(ff) {
      return ff && {
        name: ff.name,
        amount: ff.amount,
        attributes: ff.attributes
      }
    }
    const OL = new WeakMap;

    function kL(ff) {
      let tf = OL.get(ff);
      return void 0 === tf && (tf = (0, XL.creativeItemIds)().map((tf => ({
        name: ff.nameOfId(tf),
        amount: ff.isStackableId(tf) ? 1 : null,
        attributes: (0, sL.d)("Gun" === (0, XL.itemTypeOf)(tf) ? {
          type: "Gun",
          clipSize: (0, XL.clipSizeOf)(tf)
        } : void 0)
      }))), OL.set(ff, tf)), tf
    }

    function KL(ff, tf, If, bf) {
      const ef = tf => (ff.flush(bf), tf),
        Lf = If => {
          var bf, ef, Lf, nf, Ef, af, df;
          const sf = ff.slot(If);
          if (!sf) return null;
          const {
            rootName: Df,
            metaStr: zf
          } = tf.getMetaInfo(sf.name);
          return {
            name: sf.name,
            amount: sf.amount,
            attributes: sf.attributes,
            instance: ff.instance(If),
            displayName: null !== (bf = sf.attributes.customDisplayName) && void 0 !== bf ? bf : tf.getDisplayName(Df),
            requiresAmmo: "RequiresAmmo" === zf,
            clipSize: null !== (ef = null !== (Lf = null === (nf = sf.attributes.customAttributes) || void 0 === nf || null === (Ef = nf.gunStats) || void 0 === Ef ? void 0 : Ef.clipSize) && void 0 !== Lf ? Lf : null === (af = tf.getGunStats(Df)) || void 0 === af ? void 0 : af.clipSize) && void 0 !== ef ? ef : null === (df = sf.typeObj) || void 0 === df ? void 0 : df.clipSize
          }
        },
        nf = function(ff, tf) {
          let If = null,
            bf = {
              focus: null,
              recipes: [],
              detail: null
            },
            ef = -1;
          const Lf = new Set;
          return {
            read() {
              var Lf, nf;
              if (null === If) return null !== bf.focus && (bf = {
                ...bf,
                focus: null
              }), bf;
              if (bf.focus === If && ef === ff.changes) return bf;
              if (ef = ff.changes, 0 === ff.length) return bf = {
                focus: If,
                recipes: [],
                detail: null
              }, bf;
              let Ef = 0;
              if (null !== If.recipe) try {
                Ef = tf.getItemId(If.recipe.name)
              } catch {}
              const af = ff.craftingView(If.station, Ef, null !== (Lf = null === (nf = If.recipe) || void 0 === nf ? void 0 : nf.Ed) && void 0 !== Lf ? Lf : 0);
              return bf = null === af ? {
                focus: If,
                recipes: [],
                detail: null
              } : function(ff, tf, If) {
                let bf = of.wb.BYTES;
                const ef = [];
                for (let sf = of.wb.recipes(ff, 0); sf > 0; sf--) {
                  const If = of.nb.flags(ff, bf),
                    Lf = {
                      name: tf.nameOfId(of.nb.item(ff, bf)),
                      Ed: of.nb.recipe(ff, bf),
                      requires: [],
                      produces: of.nb.produces(ff, bf),
                      haveIngredients: 0 !== (If & of.jb.HaveIngredients),
                      listed: 0 !== (If & of.jb.Listed)
                    };
                  let nf = of.nb.requires(ff, bf);
                  for (bf += of.nb.BYTES; nf > 0; nf--) {
                    const If = of.rb.items(ff, bf);
                    Lf.requires.push({
                      items: QL(ff, bf + of.rb.BYTES, If, tf),
                      amt: of.rb.amount(ff, bf)
                    }), bf += of.rb.BYTES + 2 * If
                  }
                  ef.push(Lf)
                }
                const Lf = of.wb.flags(ff, 0);
                if (null === If.recipe || 0 === (Lf & of.tb.Detail)) return {
                  focus: If,
                  recipes: ef,
                  detail: null
                };
                const nf = {},
                  Ef = {};
                for (let sf = of.wb.ingredients(ff, 0); sf > 0; sf--) {
                  const If = of.gb.item(ff, bf),
                    ef = of.gb.from(ff, bf),
                    Lf = of.gb.amount(ff, bf);
                  bf += of.gb.BYTES;
                  const af = ef === of.M ? null : QL(ff, bf, ef, tf);
                  if (null !== af && (bf += 2 * ef), 0 === If) continue;
                  const df = tf.nameOfId(If);
                  nf[df] = Lf, null !== af && (Ef[df] = af)
                }
                const {
                  name: af,
                  Ed: df
                } = If.recipe;
                return {
                  focus: If,
                  recipes: ef,
                  detail: {
                    name: af,
                    Ed: df,
                    craftAllTimes: of.wb.craftAllTimes(ff, 0),
                    roomForOne: 0 !== (Lf & of.tb.RoomForOne),
                    resultStackable: Boolean(tf.getItemStat(af, "stackable")),
                    amounts: nf,
                    ingredientsCraftedFrom: Ef
                  }
                }
              }(af, tf, If), bf
            },
            setFocus(ff) {
              If = ff;
              for (const tf of [...Lf]) tf()
            },
            watchFocus: ff => (Lf.add(ff), () => {
              Lf.delete(ff)
            })
          }
        }(ff, tf);
      return {
        states: {
          inventory: rL(ff, (() => {
            const If = ff.length;
            if (0 === If) return wL;
            const bf = [];
            for (let tf = 0; tf < of.Pd; tf++) bf.push(TL(ff.slot(tf)));
            const ef = ff.slotIcon,
              Lf = bf[ff.selectedSlot];
            0 !== ef && Lf && (bf[ff.selectedSlot] = {
              ...Lf,
              icon: tf.nameOfId(ef)
            });
            const nf = !0 === tf.getClientOption("creative");
            let Ef = [],
              af = null;
            if (If > of.Pd) {
              for (let tf = of.Pd; tf < If; tf++) Ef.push(TL(ff.slot(tf)));
              af = {
                type: null,
                pos: [...ff.jt],
                numSlots: If - of.Pd,
                ironChest: null
              }
            } else nf && (Ef = kL(tf));
            return {
              player: bf,
              chestOrCreative: Ef,
              chest: af,
              creative: nf,
              selectedSlot: ff.selectedSlot,
              freeSlots: ff.freeSlots()
            }
          }), (0, zL.h)("creative")),
          hotbar: rL(ff, (() => {
            if (0 === ff.length) return UL;
            const tf = [];
            for (let ff = 0; ff < CL; ff++) tf.push(Lf(ff));
            return {
              items: tf,
              ammo: ff.amountOf("Ammo"),
              selectedSlot: ff.selectedSlot
            }
          }), (0, zL.e)("DisplayName", "GunStats")),
          crafting: rL(ff, nf.read, null, nf.watchFocus),
          heldItemAim: rL(ff, (() => {
            var tf;
            if (!If()) return JL;
            const bf = null === (tf = ff.held()) || void 0 === tf ? void 0 : tf.typeObj,
              ef = "Gun" === (null === bf || void 0 === bf ? void 0 : bf.type);
            return {
              gun: ef,
              aimable: ef || !0 === (null === bf || void 0 === bf ? void 0 : bf.showsAimingUi),
              chargeName: "Chargeable" === (null === bf || void 0 === bf ? void 0 : bf.type) ? bf.name : null
            }
          }), null, (ff => function(ff, tf) {
            let If = ff();
            return (0, oL.t)((() => {
              const bf = ff();
              bf !== If && (If = bf, tf(bf))
            }))
          }(If, ff)))
        },
        events: {
          hotbarSlotRequested: (0, zL.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, zL.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, zL.d)("numkeyPressed"),
          inventoryDropRequested: (0, zL.d)("DropInvenItem"),
          chestToggled: (0, zL.d)("chestToggleFromServer"),
          chestRefreshed: (0, zL.d)("chestRefreshedFromServer", BL),
          inventorySynced: (0, zL.d)("syncedInvenFromServer", BL),
          enchantingTableOpened: (0, zL.d)("enchantingTable", (ff => {
            let {
              position: If,
              Rc: bf
            } = ff;
            return {
              position: [...If],
              blockName: tf.getMetaInfo(bf).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(tf) {
            ff.selectSlot(tf), ff.flush(bf)
          },
          removeInventoryItem(tf) {
            let {
              slot: If,
              amount: bf,
              drop: Lf
            } = tf;
            return ef(ff.remove(If, bf, Lf))
          },
          swapInventorySlots(tf) {
            let {
              a: If,
              b: bf
            } = tf;
            return ef(ff.swap(If, bf))
          },
          moveInventoryItem(tf) {
            let {
              from: If,
              to: bf,
              amount: Lf
            } = tf;
            return ef(ff.move(If, bf, Lf))
          },
          quickMoveInventoryItem(tf) {
            let {
              slot: If,
              start: bf,
              end: Lf,
              amount: nf
            } = tf;
            return ef(ff.quickMove(If, bf, Lf, nf))
          },
          closeChest() {
            ff.closeChest(), ff.flush(bf), Ef.f.Os("chestClosedByPlayer")
          },
          focusCrafting(ff) {
            nf.setFocus(ff)
          },
          craftRecipe(tf) {
            let {
              name: If,
              Ed: bf,
              times: Lf
            } = tf;
            return ef(ff.craft(If, bf, Lf))
          },
          salvageItem(tf) {
            let {
              slot: If,
              name: bf,
              amount: Lf
            } = tf;
            return ef(ff.salvage(If, bf, Lf))
          },
          enchantItem(tf) {
            let {
              slot: If,
              level: bf,
              tablePos: ef
            } = tf;
            ff.enchant(If, bf, ef)
          }
        },
        queries: {
          enchantingOffer(If) {
            let {
              slot: bf,
              blockName: ef
            } = If;
            return function(ff, tf, If, bf) {
              const ef = ff.slot(If);
              if (!ef || !tf.getClientOption("canCraft") || !(0, DL.k)(bf) || (0, DL.i)(ef.attributes)) return lL;
              const Lf = (0, XL.enchantmentPerksOf)(tf.getItemId(ef.name));
              if (0 === Lf.length) return lL;
              const nf = [];
              for (let Ef = 0; Ef < uL.e; Ef++) {
                const {
                  commonProb: ff,
                  uncommonProb: tf,
                  rareProb: If,
                  epicProb: ef,
                  legendaryProb: Lf,
                  level: af
                } = (0, DL.d)(bf, Ef);
                nf.push({
                  level: af,
                  odds: [ff, tf, If, ef, Lf].map((ff => 100 * ff))
                })
              }
              return {
                perks: [...Lf],
                options: nf
              }
            }(ff, tf, bf, ef)
          }
        }
      }
    }
    const lL = Object.freeze({
      perks: [],
      options: []
    });

    function BL() {
      return null
    }

    function QL(ff, tf, If, bf) {
      const ef = [];
      for (let Lf = 0; Lf < If; Lf++) {
        const If = ff.getUint16(tf + 2 * Lf, !0);
        0 !== If && ef.push(bf.nameOfId(If))
      }
      return ef
    }
    class YL {
      constructor(ff) {
        this.api = ff, this.positions = new Map, this.targeted = {
          zN: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          Bz: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ff) {
        let tf = this.positions.get(ff);
        return tf || (this.api.checkValid(ff) || this.api.isLocal(ff) ? (tf = [NaN, NaN, NaN], this.api.readPosition(ff, tf), this.positions.set(ff, tf), tf) : null)
      }
      qm() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [tf, If] of this.positions) this.api.readPosition(tf, If) || this.api.checkValid(tf) || this.api.isLocal(tf) || this.positions.delete(tf);
        const ff = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (of.y.playerFlags(ff, 0) & of.fe.Breaking) && of.y.breakingProgress(ff, 0) >= 0, this.isBreaking)
          for (let tf = 0; tf < 3; tf++) this.breaking[tf] = of.y.breakingPos(ff, 0, tf)
      }
      refreshTarget() {
        const ff = this.api.apiView,
          tf = of.y.targetBlockId(ff, 0);
        if (this.hasTarget = tf !== of.vd, this.hasTarget) {
          const If = this.targeted;
          If.zN = tf;
          for (let tf = 0; tf < 3; tf++) If.position[tf] = of.y.targetBlock(ff, 0, tf), If.normal[tf] = of.y.targetNormal(ff, 0, tf), If.Bz[tf] = of.y.targetAdjacent(ff, 0, tf)
        }
      }
      despawned(ff) {
        const tf = this.positions.get(ff);
        tf && !this.api.isLocal(ff) && (tf.fill(NaN), this.positions.delete(ff))
      }
    }
    var AL = If(41919),
      SL = If(41904),
      VL = If(40084),
      jL = If(40183);
    const RL = 1,
      PL = 2;
    class yL {
      constructor() {
        this.game = new jL.c, this.client = new jL.c, this.held = 0, this.movesFly = null
      }
      setGame(ff) {
        if (null === ff || "object" !== typeof ff) return !1;
        const {
          key: tf,
          value: If
        } = ff;
        return "string" === typeof tf && (this.game.setBooleanType(tf, Boolean(If)), !0)
      }
      setClient(ff, tf) {
        this.client.setBooleanType(ff, tf)
      }
      clearGame() {
        this.game = new jL.c, this.movesFly = null
      }
      setMovesFly(ff) {
        this.movesFly = ff
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? RL : 0) | (this.client._getTotalBooleanVal() ? PL : 0)
      }
      write(ff) {
        const tf = this.perms(),
          {
            movesFly: If
          } = this;
        if (tf === this.held && null === If) return !0;
        let bf = of.fc.Keep;
        return null !== If && (bf = If ? of.fc.On : of.fc.Off), !(!ff || !(0, of.af)(ff, 0, bf, tf, If ? 1 : 0)) && (this.held = tf, this.movesFly = null, !0)
      }
    }
    var mL = If(42098);
    class hL {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ff, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: af.b,
          get y() {
            return tf()
          }
        }
      }
      get hasView() {
        const ff = this.api.apiView,
          tf = of.y.viewProj;
        return 0 !== tf(ff, 0, 3) || 0 !== tf(ff, 0, 7) || 0 !== tf(ff, 0, 11) || 0 !== tf(ff, 0, 15)
      }
      get cameraPosition() {
        const ff = this.api.apiView,
          {
            eye: tf
          } = this;
        for (let If = 0; If < 3; If++) tf[If] = of.y.eye(ff, 0, If);
        return tf
      }
      get cameraDirection() {
        const ff = this.api.apiView,
          tf = of.y.viewProj,
          If = tf(ff, 0, 3),
          bf = tf(ff, 0, 7),
          ef = tf(ff, 0, 11),
          Lf = Math.hypot(If, bf, ef),
          {
            forward: nf
          } = this;
        return Lf > 0 && (nf[0] = If / Lf, nf[1] = bf / Lf, nf[2] = ef / Lf), nf
      }
      get cameraHeading() {
        return of.y.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return of.y.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return of.y.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return of.y.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ff) {
        return this.screenPos(ff, !0)
      }
      screenPos(ff, tf) {
        this.clip(ff, tf);
        const {
          clipX: If,
          clipY: bf,
          clipW: ef
        } = this;
        if (ef > 0) {
          const ff = If / ef * 50,
            tf = -bf / ef * 50;
          return Math.abs(ff) <= this.screenBandPct.x && Math.abs(tf) <= this.screenBandPct.y ? {
            x: 50 + ff,
            y: 50 + tf
          } : this.clampToBand(ff, tf)
        }
        const Lf = this.cameraPosition,
          nf = Math.hypot(ff[0] - Lf[0], ff[1] - Lf[1], ff[2] - Lf[2]),
          Ef = this.api.apiView,
          af = of.y.viewProj,
          df = nf > 0 ? If / nf : 0,
          sf = nf > 0 ? -bf / nf : 0,
          Df = Math.hypot(af(Ef, 0, 1), af(Ef, 0, 5), af(Ef, 0, 9)),
          zf = df / Math.hypot(af(Ef, 0, 0), af(Ef, 0, 4), af(Ef, 0, 8)),
          uf = sf / Df,
          Xf = !(Math.abs(zf) >= .001 || Math.abs(uf) >= .001);
        return this.clampToBand(df, Xf ? -(Df || 1) : sf)
      }
      projectDirectionToScreenPos(ff) {
        if (!this.hasView) return;
        const tf = this.cameraPosition,
          If = this.along;
        for (let bf = 0; bf < 3; bf++) If[bf] = tf[bf] + 10 * ff[bf];
        return this.screenPos(If, !1)
      }
      projectWorldPosToViewport(ff) {
        this.clip(ff, !0);
        const {
          clipX: tf,
          clipY: If,
          clipW: bf
        } = this;
        return bf > 0 ? {
          x: 50 + tf / bf * 50,
          y: 50 - If / bf * 50
        } : null
      }
      clip(ff, tf) {
        tf && (0, mL.e)();
        const If = this.api.apiView,
          bf = ff[0] - of.y.origin(If, 0, 0),
          ef = ff[1] - of.y.origin(If, 0, 1),
          Lf = ff[2] - of.y.origin(If, 0, 2),
          nf = of.y.viewProj;
        this.clipX = nf(If, 0, 0) * bf + nf(If, 0, 4) * ef + nf(If, 0, 8) * Lf + nf(If, 0, 12), this.clipY = nf(If, 0, 1) * bf + nf(If, 0, 5) * ef + nf(If, 0, 9) * Lf + nf(If, 0, 13), this.clipW = nf(If, 0, 3) * bf + nf(If, 0, 7) * ef + nf(If, 0, 11) * Lf + nf(If, 0, 15)
      }
      clampToBand(ff, tf) {
        return (0, af.e)(ff, tf, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var vL = If(6972);
    const NL = new TextEncoder,
      GL = new Uint8Array(of.T * of.R);
    class ZL {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(ff) {
        this.buttons = ff, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(ff) {
        if (this.held) return;
        const tf = new Uint8Array(of.T),
          If = new Uint8Array(of.T);
        let bf = 0,
          ef = 0;
        for (const {
            id: Lf,
            keycode: nf
          }
          of this.buttons) {
          if (bf === of.T) break;
          const {
            read: ff,
            written: Ef
          } = NL.encodeInto(Lf, GL.subarray(ef, ef + of.R));
          if (ff < Lf.length) continue;
          const af = vL.i[nf];
          tf[bf] = "number" === typeof af ? af : 0, If[bf] = Ef, bf++, ef += Ef
        }
        this.held = (0, of.Oe)(ff, 0, bf, tf, If, GL.subarray(0, ef))
      }
    }

    function xL(ff, tf, If) {
      const bf = NL.encode(tf);
      return bf.length <= of.R && function(ff, tf, If, bf) {
        return (0, ee.e)(), (0, of.Yf)(ff, tf, If, bf)
      }(ff, 0, If ? 1 : 0, bf)
    }
    const iL = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      ML = new TextDecoder,
      WL = new TextEncoder,
      qL = new Uint8Array(0),
      gL = [0, 0, 0],
      pL = {
        off: of.ie.Off,
        key: of.ie.Key,
        touch: of.ie.Touch
      };
    class FL {
      constructor(ff) {
        var tf;
        this.options = ff, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new ZL, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Qf.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new yL, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Vs = ff => {
          if ((0, Xf.h)(ff)) throw ff;
          this.onError(ff)
        }, this.api = ff.api, this.tables = ff.tables, this.onError = null !== (tf = ff.onError) && void 0 !== tf ? tf : ff => {
          console.error("Error in client game callback", ff)
        }, this.renderFrame = new hL(this.api, ff.screenBandY), this.live = new YL(this.api), this.chunks = new MI(this.api.memory, (() => this.api.apiView)), this.items = new Ae({
          api: this.api,
          tables: ff.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ff.beforeOp
        });
        const If = () => this.stopped() ? null : this.cmd,
          bf = () => this.sessionLive;
        this.entityInfoWatch = new eL({
          cmd: If,
          onError: this.onError
        }), this.entityInfo = new LL({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: bf
        }), this.particles = new We({
          cmd: If,
          isSessionLive: bf,
          onError: this.onError
        }), this.clientApi = new re({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ff.tables,
          cmd: If,
          sendCmd: () => this.sendCmd(),
          isSessionLive: bf,
          beforeWrite: () => {
            var tf;
            if (this.stopped()) return !1;
            const If = this.generation;
            return !1 !== (null === (tf = ff.beforeWrite) || void 0 === tf ? void 0 : tf.call(ff)) && If === this.generation
          },
          playerDbId: () => {
            const ff = this.session;
            if (null === ff) throw new Error("No game session has started, so the local player has no DB id");
            return ff.playerDbId
          },
          playSound: ff.playSound,
          preloadSounds: ff.preloadSounds,
          hasPackModel: ff.hasPackModel,
          connectionSuspended: ff.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new YI({
          api: this.api,
          reportError: tf => {
            var If;
            this.Vs(tf), null === (If = ff.reportCameraFault) || void 0 === If || If.call(ff, tf)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ff.cameraScreen,
          showFacing: ff.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= KL(this.items, this.tables, (() => this.localPlayerAlive()), this.Vs), this.itemSources
      }
      get isSessionLive() {
        return this.sessionLive
      }
      get isCoreRunning() {
        return this.sessionLive && !this.stopped()
      }
      localPlayerAlive() {
        return !this.sessionLive || this.stopped() || !1 !== this.api.isAlive(this.boundId)
      }
      localDeaths() {
        return this.isCoreRunning ? this.api.localDeaths() : null
      }
      clickCodeBlock(ff) {
        const tf = this.sessionLive ? this.sendCmd() : null;
        return null !== tf && (If = tf, bf = 0, ef = ff[0], Lf = ff[1], nf = ff[2], (0, ee.e)(), (0, of.We)(If, bf, ef, Lf, nf));
        var If, bf, ef, Lf, nf
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ff) {
        const tf = this.liveCmd();
        return null === tf ? (this.pendingZoom = ff, !1) : (this.pendingZoom = null, (0, of.Vg)(tf, 0, ff, 1))
      }
      rV(ff) {
        const tf = this.stopped() ? null : this.cmd;
        return null !== tf && (0, of.Og)(tf, 0, ff ? 1 : 0)
      }
      respawn() {
        const ff = this.sessionLive ? this.sendCmd() : null;
        return null !== ff && (tf = ff, If = 0, (0, ee.e)(), (0, of.mg)(tf, If));
        var tf, If
      }
      bindCustomButtonKeys(ff) {
        this.customButtons.set(ff)
      }
      pressCustomButton(ff, tf) {
        const If = this.sessionLive ? this.sendCmd() : null;
        return null !== If && xL(If, ff, tf)
      }
      padMove(ff, tf, If, bf, ef, Lf) {
        const nf = this.liveCmd();
        return null !== nf && (0, of.Df)(nf, 0, ff, tf, If, bf, ef, Lf)
      }
      thirdPersonFor(ff) {
        const tf = this.liveCmd();
        return null !== tf && (0, of.Zg)(tf, 0, null !== ff && void 0 !== ff ? ff : 1 / 0)
      }
      send(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const bf = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== bf && Le(bf, If ? uf.md : 0, ff, (0, TI.g)(tf))
      }
      socketAttached(ff) {
        this.openSocket = ff, this.socketLeftSinceAttach = !1
      }
      socketDetached(ff) {
        this.openSocket === ff && (this.openSocket = 0)
      }
      socketLeft() {
        this.openSocket = 0, this.socketLeftSinceAttach = !0
      }
      sendCmd() {
        return this.socketLeftSinceAttach || this.stopped() ? null : this.cmd
      }
      liveCmd() {
        return this.isCoreRunning ? this.cmd : null
      }
      attach(ff) {
        const tf = () => ff.isStopped;
        this.stopped = tf, this.cmd = ff.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const If = this.api.apiView;
        this.overflowGen = of.y.eventOverflowGen(If, 0), this.resyncOwed = 0 !== of.y.eventOverflowMask(If, 0), ff.setGameHost(this), ff.setEventWalker((ff => {
          this.api.walk(ff, this, tf)
        }))
      }
      watchPromptPick(ff) {
        this.promptWatch = ff, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : HL(of.y.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? of.Kc.None : of.y.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : of.y.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ff || ff >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ff, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ff) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ff)
      }
      netEvent(ff) {
        "connection" === ff.type ? ff.phase === uf.M.Activated && ff.conn !== this.activeConn && ff.conn > this.closedThrough ? (this.endSession(), this.activeConn = ff.conn, this.endGameGrants(), this.dropGameCamera()) : ff.phase !== uf.M.Left && ff.phase !== uf.M.Closed || ff.conn !== this.activeConn ? ff.phase === uf.M.Resumed && 0 !== this.activeConn && ff.conn > this.closedThrough && (this.activeConn = ff.conn) : this.closeGame() : ff.conn === this.activeConn && 0 !== ff.conn && (ff.Xn === SL.u ? this.gunHit(ff.payload) : ff.Xn === nL.Ic.EditItemCraftingRecipes || ff.Xn === SL.R ? this.items.touch() : (this.serverOptions(ff), this.gameMessage(ff)));
        const tf = this.options.onNetEvent;
        tf && this.guard((() => {
          tf(ff)
        }))
      }
      serverOptions(ff) {
        const tf = this.options.serverOptions,
          If = tf ? this.decoded(EL, ff) : null;
        if (tf && If) {
          this.guard((() => {
            tf.applyNewClientOptions(If)
          }));
          const ff = If.holdThirdPerson;
          void 0 !== ff && (this.thirdPersonWanted = ff, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ff) {
        let tf = null;
        try {
          tf = function(ff) {
            if ("message" !== ff.type || ff.Xn !== nL.Ic.GameCodeMessage || ff.payloadKind !== uf.ic.Msgpack) return null;
            const tf = (0, TI.e)(ff.payload);
            if (null === tf || "object" !== typeof tf || "string" !== typeof tf.messageType) throw new Error("GameCodeMessage without a messageType");
            return tf
          }(ff)
        } catch (If) {
          this.sessionLive && this.onError(If)
        }
        if (tf) {
          const {
            messageType: ff,
            data: If
          } = tf;
          if ((0, Af.f)(ff)) return void this.guard((() => {
            (0, Af.e)(ff, If)
          }));
          "freeCamPerms" === ff && this.freeCam.setGame(If) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (tf => {
            tf.onReceivedMessageFromServer(ff, If)
          }))
        }
      }
      decoded(ff, tf) {
        try {
          return ff(tf)
        } catch (If) {
          return this.onError(If), null
        }
      }
      setClientFreeCameraGrant(ff, tf) {
        this.freeCam.setClient(ff, tf), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(ff) {
        this.freeCam.setMovesFly(ff), this.writeFreeCam()
      }
      setBlockHighlight(ff) {
        this.highlight = ff, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const ff = this.thirdPersonWanted;
        ff !== this.thirdPersonHeld && this.thirdPersonFor(ff ? void 0 : 0) && (this.thirdPersonHeld = ff)
      }
      writeOwedHighlight() {
        const ff = this.liveCmd();
        if (null === ff || !this.highlightOwed) return;
        const tf = this.highlight;
        this.highlightOwed = null === tf ? !(0, of.jf)(ff, 0, gL, gL, 0) : !(0, of.jf)(ff, 0, tf.pos, tf.normal, 1)
      }
      localPlayerBound(ff) {
        var tf, If;
        if (0 === this.activeConn || this.sessionLive && ff === this.boundId) return;
        const bf = this.sessionLive;
        let ef, nf, Ef, af;
        this.endSession(), bf && this.restartGameCamera();
        try {
          var df;
          this.session = null;
          const ff = this.options.sessionInfo(this.activeConn);
          if (this.session = ff, !ff) return;
          ef = ff.gameNameWithVariation, nf = null !== (df = (0, Lf.Pb)(ef)) && void 0 !== df ? df : void 0, Ef = (0, Yf.l)(ff.lobbyName), af = (0, Yf.w)(ff.lobbyName)
        } catch (Jf) {
          return void this.onError(Jf)
        }
        const sf = {
          localPlayerId: String(ff)
        };
        let Df = {},
          zf = [];
        try {
          var uf, Xf;
          Df = null !== (uf = null === (Xf = this.options.gameFactory((0, Lf.Tb)(ef))) || void 0 === Xf ? void 0 : Xf(af, Ef, nf, sf)) && void 0 !== uf ? uf : {}
        } catch (Jf) {
          this.Vs(Jf)
        }
        try {
          var of, Cf;
          zf = function(ff, tf) {
            return Object.values({
              ...ff,
              ...tf
            }).filter((ff => null !== ff))
          }(null === (of = (Cf = this.options).defaultPlugins) || void 0 === of ? void 0 : of.call(Cf, af, Ef, nf, sf), Df.plugins)
        } catch (Jf) {
          this.Vs(Jf)
        }
        const wf = [Df, ...zf];
        this.owners = wf, this.tickers = wf.filter((ff => void 0 !== ff.tD)), this.renderers = wf.filter((ff => void 0 !== ff.onAfterRender)), this.receivers = wf.filter((ff => void 0 !== ff.onReceivedMessageFromServer)), this.writeAltVeto(wf), this.writeHooks(wf), this.writePublicLobby(af), this.writeLocalDbId(null !== (tf = null === (If = this.session) || void 0 === If ? void 0 : If.playerDbId) && void 0 !== tf ? tf : null), this.boundId = ff, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(wf, (ff => {
          var tf;
          null === (tf = ff.onCreate) || void 0 === tf || tf.call(ff, this.clientApi)
        }));
        const Uf = this.generation;
        setTimeout((() => {
          Uf === this.generation && !0 === this.tables.getClientOption("creative") && kL(this.tables)
        }), 0)
      }
      chunkSlot(ff, tf, If, bf, ef, Lf) {
        this.chunks.apply(ff, tf, If, bf, ef, Lf)
      }
      entityAdded(ff) {
        var tf;
        this.entityInfo.stale(ff), null === (tf = this.options.replayEntities) || void 0 === tf || tf.entityAdded(ff)
      }
      entityInfoChanged(ff) {
        var tf;
        this.entityInfo.stale(ff), null === (tf = this.options.replayEntities) || void 0 === tf || tf.entityInfoChanged(ff)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ff = performance.now();
          this.round(this.tickers, fn), (0, oL.e)(performance.now() - ff)
        }
      }
      afterWalk(ff) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const tf = this.options.replayEntities;
        tf && this.guard((() => {
          this.entityInfoWatch.want(bL, tf.wantsWatch), tf.flush(this.entityInfoWatch.on)
        }));
        const If = this.api.apiView,
          bf = of.y.frameMs(If, 0);
        VL.n.frame(bf, of.y.heading(If, 0), of.y.pitch(If, 0), VL.h[ff]);
        const ef = (0, oL.k)(ff, bf);
        if (null !== ef) {
          const ff = this.renderFrame;
          this.guard((() => {
            (0, dL.e)().turnDamageIndicators(ff.cameraHeading), (0, dL.e)().turnSoundCues(ff.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(ef)
          })), this.round(this.renderers, (tf => {
            tf.onAfterRender(ef, ff)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== ef)
        } catch (nf) {
          this.Vs(nf)
        }
        this.showZoom(), this.items.flush(this.Vs), this.writePromptWatch(), this.writeCustomButtons();
        const Lf = this.ticks;
        this.ticks = 0, (0, oL.j)(Lf, ff, ef, this.Vs)
      }
      entityRemoved(ff) {
        this.live.despawned(ff), this.entityInfo.removed(ff)
      }
      ackEventOverflow() {
        const ff = this.api.apiView,
          tf = of.y.eventOverflowGen(ff, 0),
          If = tf - this.overflowGen >>> 0;
        if (0 === If && !this.resyncOwed) return;
        this.overflowGen = tf;
        const bf = of.y.eventOverflowMask(ff, 0),
          ef = this.cmd;
        0 === bf || null === ef || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, of._e)(ef, 0, bf);
        const Lf = this.options.onEventOverflow;
        0 !== If && Lf && this.guard((() => {
          Lf(bf, If)
        }))
      }
      gameCall(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
        if (ff === of.zc.Director) try {
          return this.scriptedCamera.call(tf, If, bf, ef, Lf, nf)
        } catch (df) {
          return this.Vs(df), of.Ab.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ff === of.zc.AltVeto ? of.m.Allow : 0;
        try {
          return this.callGames(ff, tf, If, bf, ef, Lf, nf, Ef)
        } catch (df) {
          throw (0, Xf.h)(df) && (this.fault = df), df
        }
      }
      takeFault() {
        const ff = this.fault;
        return this.fault = void 0, ff
      }
      callGames(ff, tf, If, bf, ef, Lf, nf, Ef) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: af
        } = this.options, df = String(this.boundId);
        switch (ff) {
          case of.zc.AltVeto:
          case of.zc.AltAction: {
            const Ef = 0 !== nf,
              [sf, Df, zf] = Ef ? [tf, If, bf] : [void 0, void 0, void 0],
              uf = Ef ? af.nameOfId(ef) : "Air",
              Xf = HL(Lf);
            if (ff === of.zc.AltAction) return this.first((ff => {
              var tf;
              return null === (tf = ff.onPlayerAltAction) || void 0 === tf ? void 0 : tf.call(ff, df, sf, Df, zf, uf, Xf)
            })), 0;
            const Cf = this.first((ff => {
              var tf;
              return null === (tf = ff.onPlayerAttemptAltAction) || void 0 === tf ? void 0 : tf.call(ff, df, sf, Df, zf, uf, Xf)
            }));
            return "preventAction" === Cf ? of.m.Prevent : "preventPlacement" === Cf ? of.m.PreventPlacement : of.m.Allow
          }
          case of.zc.Click: {
            const ff = Ef,
              sf = 0 !== (ff & of._.Alt),
              Df = 0 !== (ff & of._.HasPos),
              zf = Df ? af.nameOfId(ef) : "Air",
              [uf, Xf, Cf] = Df ? [tf, If, bf] : [null, null, null],
              wf = HL(Lf),
              Uf = 0 !== (ff & of._.Up),
              Jf = HL(nf);
            if (0 === (ff & of._.AttackOnly) && this.first((ff => {
                var tf, If;
                return Uf ? null === (tf = ff.onPlayerClickUp) || void 0 === tf ? void 0 : tf.call(ff, df, sf, uf, Xf, Cf, zf, wf) : null === (If = ff.onPlayerClick) || void 0 === If ? void 0 : If.call(ff, df, sf, uf, Xf, Cf, zf, wf)
              })), !Uf && !sf && null !== Jf) {
              const ff = this.clientApi.getPositionView(Jf),
                tf = ff ? [ff[0], ff[1], ff[2]] : [0, 0, 0];
              this.first((ff => {
                var If;
                return null === (If = ff.onPlayerAttackEntity) || void 0 === If ? void 0 : If.call(ff, df, Jf, tf)
              }))
            }
            return 0
          }
          case of.zc.ChangeBlock: {
            const ff = af.nameOfId(ef),
              nf = af.nameOfId(Lf);
            return this.first((ef => {
              var Lf;
              return null === (Lf = ef.onPlayerChangeBlock) || void 0 === Lf ? void 0 : Lf.call(ef, df, tf, If, bf, ff, nf)
            })), 0
          }
          case of.zc.DropItem: {
            const ff = af.nameOfId(tf);
            return this.first((tf => {
              var ef;
              return null === (ef = tf.onPlayerDropItem) || void 0 === ef ? void 0 : ef.call(tf, df, ff, If, bf)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ff}`)), 0
        }
      }
      changeBlockFail(ff, tf, If, bf, ef, Lf, nf) {
        const Ef = ef === of.od ? null : ML.decode(this.api.eventBytes(Lf, Math.min(ef, nf)));
        this.failures.push({
          et: [ff, tf, If],
          Lt: bf,
          nt: Ef
        })
      }
      changeBlockFailEnd() {
        const ff = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (tf => {
          var If;
          null === (If = tf.onChangeBlockFail) || void 0 === If || If.call(tf, ff)
        })), this.Os("blockChangeRefused", null), this.Os("EditBoard", {
          pos: null
        }), this.Os("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ff, tf, If, bf, ef, Lf) {
        ff === of.Pc.ChestOpened ? this.items.chestOpened(If, bf, ef) : ff !== of.Pc.Synced && ff !== of.Pc.ChestClosed && ff !== of.Pc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ff, tf, If, bf) {
            switch (ff) {
              case of.Pc.Synced:
                Ef.f.Os("syncedInvenFromServer");
                break;
              case of.Pc.ChestOpened:
              case of.Pc.ChestClosed:
                Ef.f.Os("chestToggleFromServer", ff === of.Pc.ChestOpened, !0);
                break;
              case of.Pc.ChestRefreshed:
                Ef.f.Os("chestRefreshedFromServer");
                break;
              case of.Pc.EnchantingTable:
                Ef.f.Os("enchantingTable", {
                  Rc: bf,
                  position: If
                });
                break;
              case of.Pc.HotbarRequest:
                Ef.f.Os("setSelectedInventorySlotI", tf, !0);
                break;
              case of.Pc.Scrolled:
                Ef.f.Os("ScrollInventorySlot", tf);
                break;
              case of.Pc.NumberKey:
                Ef.f.Os("numkeyPressed", tf + 1);
                break;
              case of.Pc.DropRequested:
                Ef.f.Os("DropInvenItem", 0 !== tf);
                break;
              default:
                throw new Xf.d(`InventoryEvent of no kind: what ${ff}`)
            }
          }(ff, tf, [If, bf, ef], Lf)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ff, tf, If, bf) {
        this.Os("shotPlayer", {
          playerId: String(ff),
          damage: tf,
          wasCrit: 0 !== bf,
          UD: If
        })
      }
      localHurt(ff, tf) {
        this.Os("closeShopOnDamaged", null), this.guard((() => {
          Ef.f.Os("damagedByOtherPlayer", {
            Mb: null,
            direction: Number.isNaN(tf) ? null : tf,
            fe: ff
          })
        }))
      }
      attackHit(ff, tf, If, bf, ef) {
        this.guard((() => {
          Ef.f.Os("yourAttackHit", {
            Et: bf,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ff, tf, If]),
            hitSelf: ef
          })
        }))
      }
      physicsType(ff) {
        this.localPhysicsType = ff, this.Os("PlayerPhysicsTypeUpdate", ff)
      }
      vehicleEffect(ff, tf, If, bf, ef) {
        this.guard((() => {
          ff === uf.wd.UPDATE ? (0, Vf.h)(tf, {
            icon: If,
            level: bf,
            displayName: null,
            durationMs: ef
          }) : Sf.d.remove(tf)
        }))
      }
      zoomChanged(ff) {
        this.zoom = ff, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Os("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Os("showBottomMessage", iL)
      }
      showZoom() {
        const ff = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ff && this.zoomHeld || (this.zoomUnshown = !1, this.Os("cameraZoomSet", this.zoom)), this.zoomHeld = ff
      }
      gunHit(ff) {
        this.guard((() => {
          const {
            Mb: tf,
            Wb: If
          } = (0, AL.b)(SL.u, ff);
          Ef.f.Os("damagedByOtherPlayer", {
            Mb: tf,
            direction: If
          })
        }))
      }
      uiEvent(ff, tf, If, bf, ef, Lf, nf, Ef) {
        this.guard((() => {
          cL(ff, tf, [If, bf, ef], Lf, this.items, this.options.tables, (() => ML.decode(this.api.eventBytes(nf, Ef))))
        }))
      }
      writeAltVeto(ff) {
        const tf = this.cmd;
        if (!tf) return;
        let If;
        try {
          If = function(ff, tf) {
            const If = new Set;
            let bf = !1;
            for (const ef of ff)
              if (ef.onPlayerAttemptAltAction) {
                if (bf = !0, !ef.altVetoBlocks) return {
                  mode: of.Ge.All,
                  roots: []
                };
                for (const ff of ef.altVetoBlocks) If.add(tf.getMetaInfo(ff).rootId)
              } return bf ? If.size > of.dd ? {
              mode: of.Ge.All,
              roots: []
            } : {
              mode: of.Ge.Filter,
              roots: [...If]
            } : {
              mode: of.Ge.Off,
              roots: []
            }
          }(ff, this.options.tables)
        } catch (ef) {
          this.onError(ef), If = {
            mode: of.Ge.All,
            roots: []
          }
        }
        if (If.mode === of.Ge.Off && !this.vetoSet) return;
        const bf = new Uint8Array(new Uint32Array(If.roots).buffer);
        (0, of.xg)(tf, 0, If.mode, If.roots.length, bf) ? this.vetoSet = If.mode !== of.Ge.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ff) {
        const tf = this.cmd;
        if (!tf) return;
        const If = function(ff) {
          let tf = 0;
          for (const If of ff) If.onPlayerAltAction && (tf |= 1 << of.zc.AltAction), (If.onPlayerClick || If.onPlayerClickUp || If.onPlayerAttackEntity) && (tf |= 1 << of.zc.Click), If.onPlayerChangeBlock && (tf |= 1 << of.zc.ChangeBlock), If.onPlayerDropItem && (tf |= 1 << of.zc.DropItem);
          return tf
        }(ff);
        (0 !== If || this.hooksSet) && ((0, of.Fg)(tf, 0, If) ? this.hooksSet = 0 !== If : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ff = this.cmd;
        ff && !this.stopped() && this.customButtons.write(ff)
      }
      writePromptWatch() {
        const ff = this.cmd,
          tf = this.promptWatch;
        tf !== this.promptWatchSent && ff && !this.stopped() && (0, of.ch)(ff, 0, pL[tf]) && (this.promptWatchSent = tf)
      }
      writePublicLobby(ff) {
        const tf = this.cmd;
        tf && ff !== this.writtenPublicLobby && ((0, of.Rg)(tf, 0, ff ? 1 : 0) ? this.writtenPublicLobby = ff : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ff) {
        const tf = this.cmd;
        tf && ((0, of.Ig)(tf, 0, null === ff ? 0 : 1, null === ff ? qL : WL.encode(ff)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ff) {
        const tf = this.generation;
        for (const bf of this.owners) {
          if (tf !== this.generation) break;
          try {
            const tf = ff(bf);
            if (void 0 !== tf) return tf
          } catch (If) {
            this.Vs(If)
          }
        }
      }
      Os(ff, tf) {
        this.guard((() => {
          Ef.f.Os(ff, tf)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ff) {
          this.Vs(ff)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ff) {
          this.Vs(ff)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Qf.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ff = this.owners;
        let tf;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (bf) {
          tf = bf
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (bf) {
          tf ??= bf
        }
        this.round(ff, tn, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (bf) {
          tf ??= bf
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (bf) {
          tf ??= bf
        }
        const If = this.options.onSessionEnd;
        if (If) try {
          If()
        } catch (bf) {
          this.onError(bf)
        }
        void 0 !== tf && this.Vs(tf)
      }
      round(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const bf = this.generation;
        for (const Lf of ff) {
          if (bf !== this.generation) break;
          try {
            tf(Lf)
          } catch (ef) {
            If ? this.onError(ef) : this.Vs(ef)
          }
        }
      }
      guard(ff) {
        try {
          ff()
        } catch (tf) {
          this.Vs(tf)
        }
      }
    }

    function HL(ff) {
      return ff === of.rd ? null : String(ff)
    }

    function fn(ff) {
      ff.tD(uf.pd)
    }

    function tn(ff) {
      var tf;
      null === (tf = ff.onClose) || void 0 === tf || tf.call(ff)
    }

    function In(ff, tf) {
      ff.watch((() => {
        const If = function(ff) {
          const tf = [],
            If = Math.min(CL, ff.length);
          for (let ef = 0; ef < If; ef++) {
            var bf;
            const If = null === (bf = ff.slot(ef)) || void 0 === bf ? void 0 : bf.typeObj,
              Lf = If ? (0, XL.gunTypeOf)(If.id) : void 0;
            void 0 !== Lf && tf.push(zb[Lf])
          }
          return tf
        }(ff);
        If.length > 0 && (tf.preload(If.flatMap((ff => yb(ff)))), tf.preload(yb(ub)))
      }))
    }
    const bn = "lavaEnter",
      en = "lavaExit",
      Ln = [bn, en];
    const nn = [...Ln, ...Bb];
    var En = If(40122),
      an = If(7033),
      dn = If(40164),
      cn = If(40113),
      sn = If(40153);

    function Dn(ff) {
      const tf = (0, En.countDecodesAs)(new an.Howl({
          src: [...(0, cn.z)(ff).src],
          pool: 15,
          preload: !1
        }), "sound"),
        If = tf.load.bind(tf);
      return tf.load = () => (tf._preload = !0, (0, sn.i)(ff), If()), tf
    }

    function zn(ff, tf, If) {
      const bf = ff.listener;
      if (bf.positionX) un(bf.positionX, tf, If, 0), un(bf.positionY, tf, If, 1), un(bf.positionZ, tf, If, 2), un(bf.forwardX, tf, If, 3), un(bf.forwardY, tf, If, 4), un(bf.forwardZ, tf, If, 5), un(bf.upX, tf, If, 6), un(bf.upY, tf, If, 7), un(bf.upZ, tf, If, 8);
      else {
        let ff = !1;
        for (let bf = 0; bf < 9; bf++) ff ||= tf[bf] !== If[bf];
        ff && (bf.setPosition(tf[0], tf[1], tf[2]), bf.setOrientation(tf[3], tf[4], tf[5], tf[6], tf[7], tf[8]), If.set(tf))
      }
    }

    function un(ff, tf, If, bf) {
      tf[bf] !== If[bf] && (ff.value = tf[bf], If[bf] = tf[bf])
    }
    class Xn {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ff) {
        this.pose.set(ff);
        const tf = an.Howler.ctx;
        return !!tf && (tf !== this.watchedCtx && (this.watchedCtx = tf, this.written.fill(Number.NaN), tf.addEventListener("statechange", (() => {
          "running" === tf.state && zn(tf, this.pose, this.written)
        }))), "running" === tf.state && zn(tf, ff, this.written), !0)
      }
      muffle(ff) {
        (0, dn.f)(ff)
      }
      muffleSound(ff, tf, If) {
        (0, ab.c)(ff, tf, If)
      }
    }
    var Cn = If(40357);
    class wn {
      constructor(ff) {
        this.screen = ff, this.hidesHud = !1
      }
      show(ff, tf) {
        this.screen.setFade(ff.colour, ff.alpha), this.screen.setLetterbox(!0 === tf.letterbox, ff.alpha < 1), this.setHudHidden(!0 === tf.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(ff) {
        this.hidesHud !== ff && (this.hidesHud = ff, bf.c.set({
          isUiHiddenByCamera: ff
        }))
      }
    }
    let Un = null,
      Jn = null;

    function rn() {
      return null === Un && (Un = document.createElement("div"), Un.className = "WasmCameraLayer", Un.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Un)), Un
    }

    function Tn() {
      return Jn ??= new wn(new Cn.g(rn)), Jn
    }

    function On() {
      var ff;
      null === (ff = Jn) || void 0 === ff || ff.clear(), kn(null)
    }

    function kn(ff) {
      bf.c.get("scriptedCameraFacing") !== ff && bf.c.set({
        scriptedCameraFacing: ff
      })
    }
    var Kn = If(11963),
      Bn = If(11880),
      Qn = If(41959),
      Yn = If(42263),
      An = If(5567);
    const Sn = Object.entries(of.vc).reduce(((ff, tf) => {
      let [If, bf] = tf;
      return ff[bf] = If, ff
    }), []);

    function Vn(ff, tf) {
      var If;
      return 0 !== ((null !== (If = ff.itemFlags[tf]) && void 0 !== If ? If : 0) & of.Tc.Stackable)
    }
    const jn = /^(0|[1-9][0-9]*)$/,
      Rn = {
        displayName: (ff, tf) => (0, XL.displayNameOf)(tf),
        description: (ff, tf) => (0, XL.descriptionOf)(tf),
        type: (ff, tf) => (0, XL.itemTypeOf)(tf),
        clipSize: (ff, tf) => (0, XL.clipSizeOf)(tf),
        armourReduction: (ff, tf) => (0, XL.armourReductionOf)(tf),
        scopeType: (ff, tf) => (0, XL.scopeTypeOf)(tf),
        stackable: Vn,
        harvestType: (ff, tf) => Sn[ff.blockHarvestTypes[tf]],
        harvestLevel: (ff, tf) => {
          const If = ff.blockHarvestLevels[tf];
          return If === of._c ? void 0 : If
        },
        harvests: (ff, tf) => {
          var If;
          const bf = null !== (If = ff.itemHarvests[tf]) && void 0 !== If ? If : 0;
          return 0 !== bf ? Sn[bf] : void 0 === (0, XL.harvestsNullLevelOf)(tf) ? void 0 : null
        },
        level: (ff, tf) => {
          var If, bf;
          const ef = null !== (If = ff.itemLevels[tf]) && void 0 !== If ? If : of._c;
          return ef !== of._c ? ef : null !== (bf = (0, XL.harvestsNullLevelOf)(tf)) && void 0 !== bf ? bf : void 0
        }
      };

    function Pn(ff, tf, If) {
      return mn(new Uint8Array(Math.floor(ff.length / tf)), ff, tf, If)
    }

    function yn(ff, tf, If) {
      return mn(new Uint16Array(Math.floor(ff.length / tf)), ff, tf, If)
    }

    function mn(ff, tf, If, bf) {
      const ef = new DataView(tf.buffer, tf.byteOffset, tf.byteLength);
      for (let Lf = 0; Lf < ff.length; Lf++) ff[Lf] = bf(ef, Lf * If);
      return ff
    }
    class hn {
      constructor(ff, tf) {
        this.options = tf, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ff => {
          const tf = this.idOf(ff);
          if (void 0 === tf) throw new Error(`No item is named ${ff}, an item's root`);
          return tf
        };
        const If = tf => {
            const If = tf();
            return new Uint8Array(ff.memory().buffer, ff.scratch(), If).slice()
          },
          bf = (new TextDecoder).decode(If((() => ff.queries.itemNames()))).split("\n"),
          ef = If((() => ff.queries.blockProps())),
          Lf = If((() => ff.queries.itemProps()));
        this.props = {
          blockFlags: Pn(ef, of.F.BYTES, of.F.flags),
          blockHarvestTypes: Pn(ef, of.F.BYTES, of.F.harvestType),
          blockHarvestLevels: Pn(ef, of.F.BYTES, of.F.harvestLevel),
          blockAttachedTops: yn(ef, of.F.BYTES, of.F.attachedTop),
          itemFlags: Pn(Lf, of.Wc.BYTES, of.Wc.flags),
          itemHarvests: Pn(Lf, of.Wc.BYTES, of.Wc.harvests),
          itemLevels: Pn(Lf, of.Wc.BYTES, of.Wc.level)
        }, (0, An.n)(Object.freeze(bf)), (0, Yn.g)()
      }
      idOf(ff) {
        if ("number" === typeof ff) return void 0 === (0, An.h)(ff) ? void 0 : ff;
        const tf = (0, An.e)(ff);
        return void 0 === tf && jn.test(ff) ? void 0 === (0, An.h)(+ff) ? void 0 : +ff : tf
      }
      getMetaInfo(ff) {
        if (!ff || ff === Kn.b) return Kn.e;
        const tf = this.idOf(ff);
        if (void 0 === tf) throw new Error(`Item ${ff} not found in registry`);
        return this.metaOf(tf)
      }
      blockRootId(ff) {
        return 0 !== ff && void 0 !== (0, An.h)(ff) ? this.metaOf(ff).rootId : ff
      }
      metaOf(ff) {
        return this.metas[ff] ??= (0, Bn.j)((0, An.h)(ff), ff, this.rootIdOf, (0, XL.rootMetaDescOf)(ff))
      }
      getItemId(ff) {
        if (!ff || ff === Kn.b) return 0;
        const tf = this.idOf(ff);
        if (void 0 === tf) throw new Error(`Invalid block name. You sent ${ff}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return tf
      }
      getItemName(ff) {
        if (!ff || ff === Kn.b) return Kn.b;
        const tf = this.idOf(ff);
        if (void 0 === tf) throw new Error(`Item ${ff} not found in registry`);
        return (0, An.h)(tf)
      }
      blockNameToBlockId(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ff === Kn.b) return 0;
        let If = this.idOf(ff);
        if (void 0 === If || !this.isBlockId(If)) {
          const tf = ff.indexOf("|"),
            bf = tf > 0 ? (0, An.e)(ff.slice(0, tf)) : void 0;
          If = void 0 !== bf && this.isBlockId(bf) && (0, XL.rootMetaDescOf)(bf) === ff ? bf : void 0
        }
        if (void 0 !== If) return If;
        if (!tf) throw new Error(`Invalid block name. You sent ${ff}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ff) {
        return ff > 0 && ff < this.props.blockFlags.length
      }
      nameOfId(ff) {
        return 0 !== ff && (0, An.h)(ff) || Kn.b
      }
      itemType(ff) {
        const tf = ff ? this.idOf(ff) : void 0;
        if (!tf) return null;
        let If = this.types.get(tf);
        return void 0 === If && (If = Object.freeze({
          id: tf,
          name: (0, An.h)(tf),
          meta: this.getMetaInfo(tf),
          stackable: Vn(this.props, tf),
          type: (0, XL.itemTypeNameOf)(tf),
          clipSize: (0, XL.clipSizeOf)(tf),
          scopeType: (0, XL.scopeTypeOf)(tf),
          showsAimingUi: (0, XL.showsAimingUi)(tf)
        }), this.types.set(tf, If)), If
      }
      getItemStat(ff, tf) {
        if (Qn.d.has(tf)) {
          const If = "minChargeStateToUse" === tf ? this.getMetaInfo(ff).rootName : this.getItemName(ff),
            bf = this.options.get((0, Qn.g)(If, tf));
          if (null !== bf && void 0 !== bf) return bf
        }
        return this.defaultStat(ff, tf, this.statOf(tf))
      }
      getDisplayName(ff) {
        return this.getItemStat(ff, "displayName")
      }
      getDefaultItemStat(ff, tf) {
        return this.defaultStat(ff, tf, this.statOf(tf))
      }
      statOf(ff) {
        const tf = Rn[ff];
        return void 0 === tf && function(ff, tf) {
          throw new Error(`ClientApi.${ff} is not available yet in the wasm client (${tf})`)
        }(`getItemStat("${ff}")`, `a table of the stat: the wasm client answers ${Object.keys(Rn).join(", ")}`), tf
      }
      defaultStat(ff, tf, If) {
        const bf = this.idOf(ff),
          ef = void 0 === bf ? void 0 : If(this.props, bf);
        return null !== ef && void 0 !== ef || "displayName" !== tf ? ef : this.getItemName(ff)
      }
      getClientOption(ff) {
        return this.options.get(ff)
      }
      getGunStats(ff) {
        return this.getClientOption(`${ff}GunStats`)
      }
      watchClientOption(ff, tf) {
        return this.options.subscribe(ff, tf)
      }
      isSolidBlockId(ff) {
        var tf;
        return 0 !== ((null !== (tf = this.props.blockFlags[ff]) && void 0 !== tf ? tf : 0) & of.C.Solid)
      }
      isStackableId(ff) {
        return Vn(this.props, ff)
      }
      isFluidBlockId(ff) {
        var tf;
        return 0 !== ((null !== (tf = this.props.blockFlags[ff]) && void 0 !== tf ? tf : 0) & of.C.Fluid)
      }
      canPlaceOverBlockId(ff) {
        var tf;
        return 0 !== ((null !== (tf = this.props.blockFlags[ff]) && void 0 !== tf ? tf : 0) & of.C.PlaceOver)
      }
      attachedTopOf(ff) {
        var tf;
        return null !== (tf = this.props.blockAttachedTops[ff]) && void 0 !== tf ? tf : 0
      }
      isDroplessBlockId(ff) {
        return (0, XL.dropsNothing)(ff)
      }
    }

    function vn(ff, tf) {
      const If = new Map;
      return (bf, ef) => {
        const Lf = tf.idOf(bf),
          nf = void 0 === Lf ? null : (bf => {
            let ef = If.get(bf);
            if (void 0 === ef) {
              const Lf = ff.queries.salvageRecipe(bf),
                nf = new DataView(ff.memory().buffer, ff.scratch(), Lf),
                Ef = [];
              for (let ff = 0; ff + of.ve.BYTES <= Lf; ff += of.ve.BYTES) Ef.push(Object.freeze({
                item: tf.nameOfId(of.ve.item(nf, ff)),
                amt: of.ve.amount(nf, ff)
              }));
              ef = 0 === Ef.length ? null : Object.freeze(Ef), If.set(bf, ef)
            }
            return ef
          })(Lf);
        if (null === nf || void 0 === ef) return nf;
        const Ef = ef <= 0 ? 1 : ef;
        return nf.map((ff => {
          let {
            item: tf,
            amt: If
          } = ff;
          return {
            item: tf,
            amt: If * Ef
          }
        }))
      }
    }
    var Nn = If(39859),
      Gn = If(37352),
      Zn = If(37531),
      xn = If(11505),
      Mn = If(40284),
      Wn = If(40924),
      qn = If(52834);
    const gn = -1,
      pn = new Uint8Array(0),
      Fn = new TextEncoder;

    function Hn(ff) {
      if (null === ff) return null;
      const tf = Fn.encode(ff);
      return tf.byteLength < uf.Gc ? tf : tf.subarray(0, uf.Gc - 1)
    }
    class fE {
      constructor(ff) {
        this.deps = ff, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = gn, this.keyframesSettled = !1, this.reloadFrom = gn
      }
      reloadKeyframes() {
        var ff, tf;
        this.keyframesVersion = gn, this.reloadFrom = null !== (ff = null === (tf = this.view()) || void 0 === tf ? void 0 : tf.version) && void 0 !== ff ? ff : gn
      }
      setPlayback(ff) {
        const tf = 1 === this.deps.core.w6(ff);
        return tf && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = gn, this.reloadFrom = gn), tf
      }
      async open(ff, tf) {
        const If = await this.deps.replay.open(ff, tf);
        return "opening" === If && (this.reloadKeyframes(), this.deps.recorder.prefetch()), If
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ff)), tf)
      }
      setSpeed(ff) {
        this.deps.replay.setSpeed(ff)
      }
      setCameraMode(ff) {
        this.deps.replay.setCameraMode(qn.c.indexOf(ff))
      }
      view() {
        var ff;
        const tf = of.y.replayViewPtr(this.deps.apiView(), 0);
        if (0 === tf) return this.lastView = null, null;
        const If = new DataView(this.deps.buffer(), tf, of.pe.BYTES),
          bf = of.pe.version(If, 0),
          ef = this.lastView;
        if (null !== ef && ef.version === bf) return ef;
        const Lf = of.pe.markIn(If, 0),
          nf = {
            version: bf,
            state: of.pe.state(If, 0),
            cameraMode: null !== (ff = qn.c[of.pe.cameraMode(If, 0)]) && void 0 !== ff ? ff : "recording",
            tD: of.pe.tD(If, 0),
            totalTicks: of.pe.totalTicks(If, 0),
            speed: of.pe.speed(If, 0),
            mark: Lf === of.le ? null : {
              inTick: Lf,
              outTick: of.pe.markOut(If, 0)
            },
            editVersion: of.pe.editVersion(If, 0)
          };
        return this.lastView = nf, nf
      }
      keyframes() {
        const ff = this.view();
        if (null === ff) return [];
        ff.version !== this.reloadFrom && (this.reloadFrom = gn);
        const tf = this.reloadFrom === gn && ff.state !== uf.hd.Cropping && ff.state !== uf.hd.None,
          If = tf ? ff.editVersion : ff.version;
        if (If === this.keyframesVersion && tf === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: bf
        } = this.deps, ef = bf.j_(), Lf = bf.bz(), nf = [];
        if (0 !== Lf && ef > 0) {
          const ff = new DataView(this.deps.buffer(), Lf, ef * uf.tc);
          for (let tf = 0; tf < ef; tf++) {
            const If = tf * uf.tc,
              bf = tf => ff.getFloat64(If + tf, !0);
            nf.push({
              tD: ff.getUint32(If + uf.Cc, !0),
              position: [bf(uf.zc), bf(uf.zc + 8), bf(uf.zc + 16)],
              direction: [bf(uf.wc), bf(uf.wc + 8), bf(uf.wc + 16)],
              easing: [bf(uf.yc), bf(uf.yc + 8), bf(uf.yc + 16), bf(uf.yc + 24)]
            })
          }
        }
        return this.keyframesVersion = If, this.keyframesSettled = tf, this.lastKeyframes = nf, nf
      }
      addKeyframe() {
        const ff = this.deps.apiView(),
          tf = [of.y.eye(ff, 0, 0), of.y.eye(ff, 0, 1), of.y.eye(ff, 0, 2)];
        return this.deps.replay.addKeyframe(tf, function(ff, tf) {
          const If = Math.cos(tf);
          return [If * Math.sin(ff), -Math.sin(tf), If * Math.cos(ff)]
        }(of.y.heading(ff, 0), of.y.pitch(ff, 0)))
      }
      setKeyframe(ff) {
        return this.deps.replay.setKeyframe(ff.tD, Float64Array.from([...ff.position, ...ff.direction, ...ff.easing]))
      }
      moveKeyframe(ff, tf) {
        return this.deps.replay.moveKeyframe(ff, tf)
      }
      deleteKeyframes(ff, tf) {
        return this.deps.replay.deleteKeyframes(ff, tf)
      }
      setMark(ff) {
        var tf, If;
        return this.deps.replay.setMark(null !== (tf = null === ff || void 0 === ff ? void 0 : ff.inTick) && void 0 !== tf ? tf : -1, null !== (If = null === ff || void 0 === ff ? void 0 : ff.outTick) && void 0 !== If ? If : -1)
      }
      crop(ff, tf) {
        const If = this.deps.replay.crop(ff, tf);
        return If && this.reloadKeyframes(), If
      }
      save(ff) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ff)
      }
      recorderControl(ff) {
        this.deps.recorder.control(ff)
      }
      recorderPrefs(ff, tf) {
        this.deps.recorder.prefs(ff, tf)
      }
      recorderOption(ff, tf) {
        const If = this.deps.cmd();
        return null !== If && (0, of.hg)(If, 0, ff, null === tf ? pn : Fn.encode(tf))
      }
      recordFlyingText(ff, tf, If, bf) {
        const ef = this.deps.cmd(),
          Lf = Math.max(0, Math.min(4294967295, Math.round(bf)));
        return null !== ef && (0, of.$f)(ef, 0, tf, If, Lf, Fn.encode(ff))
      }
      recordPlayerKilled(ff, tf, If, bf) {
        const ef = this.deps.cmd();
        return null !== ef && (0, of.kg)(ef, 0, ff, tf, Math.max(0, If), Fn.encode(bf))
      }
      recordKillfeed(ff, tf, If) {
        var bf, ef;
        const Lf = this.deps.cmd(),
          nf = function(ff) {
            const tf = ff.reduce(((ff, tf) => {
                var If;
                return ff + nL.Jb + (null !== (If = null === tf || void 0 === tf ? void 0 : tf.byteLength) && void 0 !== If ? If : 0)
              }), 0),
              If = new Uint8Array(tf),
              bf = new DataView(If.buffer);
            let ef = 0;
            for (const nf of ff) {
              var Lf;
              bf.setUint16(ef, null !== (Lf = null === nf || void 0 === nf ? void 0 : nf.byteLength) && void 0 !== Lf ? Lf : uf.Gc, !0), ef += nL.Jb, null !== nf && (If.set(nf, ef), ef += nf.byteLength)
            }
            return If
          }([Hn(ff.name), Hn(ff.colour), Hn(tf.name), Hn(tf.colour), Hn(If)]);
        return null !== Lf && (0, of.dg)(Lf, 0, null !== (bf = ff.id) && void 0 !== bf ? bf : of.sd, null !== (ef = tf.id) && void 0 !== ef ? ef : of.sd, nf)
      }
      recorderSession(ff, tf) {
        this.deps.recorder.session({
          session: tf,
          lobbyType: ff.lobbyType,
          game: ff.gameNameWithVariation,
          lobby: ff.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.Q_()
      }
      filePartDone(ff, tf) {
        this.deps.recorder.filePartDone(ff, tf)
      }
      fileDone(ff) {
        this.deps.recorder.fileDone(ff)
      }
    }
    const tE = -2147483648;
    class IE {
      constructor(ff) {
        var tf;
        this.deps = ff, this.state = uL.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (tf = ff.now) && void 0 !== tf ? tf : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ff, tf, If;
        return null === (ff = null === (tf = (If = this.deps).live) || void 0 === tf ? void 0 : tf.call(If)) || void 0 === ff || ff
      }
      activated(ff) {
        var tf, If;
        this.live && (this.viewerShown(!0 === (null === (tf = (If = this.deps).viewerOpen) || void 0 === tf ? void 0 : tf.call(If))), this.deps.client.recorderSession(ff, (0, qn.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ff, tf;
        this.live && (this.state.recording || !0 !== (null === (ff = (tf = this.deps).viewerOpen) || void 0 === ff ? void 0 : ff.call(tf))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(uf.Tc.ToggleRecording)) : this.deps.notify(xn.c.appCantSave) : this.deps.notify(xn.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(uf.Tc.SaveClip) : this.deps.notify(xn.c.appCantSave) : this.deps.notify(xn.c.clippingNotOn)
      }
      viewerShown(ff) {
        this.live && this.deps.client.recorderControl(ff ? uf.Tc.ViewerOpened : uf.Tc.ViewerClosed)
      }
      setPrefs(ff, tf) {
        if (this.live) {
          const If = ff && this.deps.canDownload();
          If && this.releaseOptions(), this.deps.client.recorderPrefs(If, tf)
        }
      }
      setAllOptions(ff) {
        var tf;
        this.live && (null === (tf = this.heldOptions) || void 0 === tf || tf.clear(), ff.forEach(((ff, tf) => {
          this.sendOption(tf, ff)
        })))
      }
      setOption(ff, tf) {
        this.live && (this.heldOptions ? this.heldOptions.set(ff, tf) : this.sendOption(ff, tf))
      }
      releaseOptions() {
        const ff = this.heldOptions;
        if (ff) {
          this.heldOptions = null;
          for (const [tf, If] of ff) this.sendOption(tf, If)
        }
      }
      sendOption(ff, tf) {
        var If;
        this.deps.client.recorderOption(ff, void 0 === tf || null === tf ? null : null !== (If = JSON.stringify(tf)) && void 0 !== If ? If : null)
      }
      recordFlyingText(ff, tf, If, bf) {
        this.live && this.deps.client.recordFlyingText(ff, tf, If, bf)
      }
      recordPlayerKilled(ff, tf, If, bf) {
        this.live && this.deps.client.recordPlayerKilled(ff, tf, If, bf)
      }
      recordKillfeed(ff, tf, If) {
        this.live && this.deps.client.recordKillfeed(ff, tf, If)
      }
      tD() {
        let ff = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ff = {
            ...ff,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const tf = Math.floor((this.now() - this.recordingSince) / 1e3);
          tf !== ff.seconds && (ff = {
            ...ff,
            seconds: tf
          })
        }
        this.set(ff)
      }
      onEvent(ff) {
        var tf, If;
        const {
          notify: bf
        } = this.deps, ef = xn.c;
        switch (ff.what) {
          case uf.Sc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), bf(ef.recordingStarted);
            break;
          case uf.Sc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && bf(ef.recordingStopped), this.saveState(uf.$c.Recording, "saving");
            break;
          case uf.Sc.RecordingDiscarded:
            this.stopRecording(), bf(ef.recordingDiscarded);
            break;
          case uf.Sc.RecordingTurnedOff:
            this.stopRecording(), bf(ef.recordingTurnedOff);
            break;
          case uf.Sc.LimitReached:
            this.deps.canDownload() && bf(ef.limitReached);
            break;
          case uf.Sc.ClipSaved:
            this.saveState(uf.$c.Clip, "saving");
            break;
          case uf.Sc.ClipEmpty:
            bf(ef.clipEmpty);
            break;
          case uf.Sc.ClippingNotOn:
            bf(ef.clippingNotOn);
            break;
          case uf.Sc.Disallowed:
            bf(ef.disallowed);
            break;
          case uf.Sc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case uf.Sc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case uf.Sc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case uf.Sc.SaveBusy:
            null === (tf = (If = this.deps).onSaveState) || void 0 === tf || tf.call(If, ff.kind, "busy"), bf(ef.saveBusy);
            break;
          case uf.Sc.CloseViewerFirst:
            bf(ef.closeViewerFirst)
        }
      }
      fileReady(ff, tf) {
        if (!this.deps.canDownload()) return this.saveState(ff, "failed"), void this.deps.notify(xn.c.appCantSave);
        this.deps.download(tf), this.saveState(ff, "done"), this.deps.notify(ff === uf.$c.Clip ? xn.c.clipSaved : xn.c.recordingSaved)
      }
      failed(ff) {
        this.saveState(ff, "failed"), this.deps.notify(ff === uf.$c.Clip ? xn.c.clipFailed : xn.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(uL.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ff, tf) {
        var If, bf;
        null === (If = (bf = this.deps).onSaveState) || void 0 === If || If.call(bf, ff, tf)
      }
      set(ff) {
        ff !== this.state && (this.state = ff, this.deps.onState(ff))
      }
    }
    const bE = new TextDecoder;

    function eE(ff, tf, If, bf) {
      const ef = [];
      for (let Lf = 0; Lf < bf; Lf++) {
        if (tf + nL.Jb > If) return null;
        const bf = ff.getUint16(tf, !0);
        if (tf += nL.Jb, bf !== uf.Gc) {
          if (tf + bf > If) return null;
          ef.push(bE.decode(new Uint8Array(ff.buffer, ff.byteOffset + tf, bf))), tf += bf
        } else ef.push(null)
      }
      return tf === If ? ef : null
    }

    function LE(ff, tf) {
      let If = new DataView(new ArrayBuffer(0)),
        bf = !0;
      const ef = {
        replayFailed: (tf, If, bf) => {
          ff.replayFailed({
            reason: tf,
            code: If,
            version: bf
          })
        },
        replayOption: (tf, ef, Lf, nf) => {
          const Ef = function(ff, tf, If, bf) {
            switch (tf) {
              case uf.cd.Cleared:
                return 0 === bf ? null : void 0;
              case uf.cd.Text:
                return bE.decode(new Uint8Array(ff.buffer, ff.byteOffset + If, bf));
              case uf.cd.Int:
                return bf === Int32Array.BYTES_PER_ELEMENT ? ff.getInt32(If, !0) : void 0;
              case uf.cd.Double:
                return bf === Float64Array.BYTES_PER_ELEMENT ? ff.getFloat64(If, !0) : void 0;
              default:
                return
            }
          }(If, ef, Lf, nf);
          void 0 !== Ef ? ff.replayOption({
            key: tf,
            value: Ef
          }) : bf = !1
        },
        replayUiEvent: (tf, ef, Lf, nf, Ef, af) => {
          const df = function(ff, tf, If, bf, ef, Lf, nf) {
            const Ef = Lf + nf;
            switch (tf) {
              case uf.ed.FlyingText: {
                const nf = eE(ff, Lf, Ef, 1);
                return null !== nf && null !== nf[0] ? {
                  what: tf,
                  gt: If,
                  Wt: bf,
                  angle: ef,
                  contentJson: nf[0]
                } : null
              }
              case uf.ed.PlayerKilled: {
                const bf = eE(ff, Lf, Ef, 3);
                return bf ? {
                  what: tf,
                  killstreak: If,
                  dead: bf[0],
                  killer: bf[1],
                  withItem: bf[2]
                } : null
              }
              case uf.ed.Killfeed: {
                const If = eE(ff, Lf, Ef, 7);
                return If ? {
                  what: tf,
                  killerId: If[0],
                  killerName: If[1],
                  killerColour: If[2],
                  victimId: If[3],
                  victimName: If[4],
                  victimColour: If[5],
                  withItem: If[6]
                } : null
              }
              default:
                return null
            }
          }(If, tf, ef, Lf, nf, Ef, af);
          null !== df ? ff.replayUiEvent(df) : bf = !1
        },
        replayFilePart: (If, ef, Lf, nf) => {
          const Ef = tf();
          Lf + nf > Ef.byteLength ? bf = !1 : ff.filePart(If, ef, new Uint8Array(Ef, Lf, nf).slice())
        },
        replayFileReady: (tf, If, bf, ef) => {
          ff.fileReady({
            save: tf,
            kind: If,
            parts: bf,
            bytes: ef
          })
        },
        recorderEvent: (tf, If, bf) => {
          ff.recorderEvent({
            what: tf,
            kind: If,
            save: bf
          })
        },
        replayOpened: (tf, bf, ef) => {
          ff.replayOpened(bE.decode(new Uint8Array(If.buffer, If.byteOffset + bf, ef)))
        }
      };
      return (ff, tf, Lf, nf) => !(ff < uf.ab.ReplayFailed || ff > uf.ab.RecorderEvent) && (If = tf, bf = !0, (0, of.Ke)(ff, tf, Lf, nf, ef) && bf)
    }

    function nE(ff) {
      let tf = null;
      const If = LE(ff, (() => {
        if (null === tf) throw new Error("a recorder event read outside recorderEventReader's call");
        return tf.buffer
      }));
      return (ff, bf) => {
        tf = bf;
        try {
          ! function(ff, tf) {
            const If = ff.slice(),
              bf = new DataView(If.buffer);
            for (let ef = 0; ef < If.byteLength;) {
              if (ef + uf.$ > If.byteLength) throw new Error(`the recorder module's events end mid-head at ${ef}`);
              const ff = bf.getUint32(ef, !0),
                Lf = 65535 & ff,
                nf = ff >>> 16,
                Ef = ef + uf.$;
              if (Ef + nf > If.byteLength || !tf(Lf, bf, Ef, nf)) throw new Error(`the recorder module wrote a malformed event ${Lf} (${nf} bytes) at ${ef}`);
              ef = Ef + (0, uf.le)(nf)
            }
          }(ff, If)
        } finally {
          tf = null
        }
      }
    }
    class EE {
      constructor(ff, tf) {
        this.acks = ff, this.handlers = tf, this.parts = new Map
      }
      onPart(ff, tf, If) {
        let bf = this.parts.get(ff);
        bf || (bf = [], this.parts.set(ff, bf)), bf[tf] = If, this.acks.filePartDone(ff, tf)
      }
      onReady(ff) {
        var tf;
        const If = null !== (tf = this.parts.get(ff.save)) && void 0 !== tf ? tf : [];
        this.parts.delete(ff.save);
        const bf = function(ff, tf, If) {
          if (ff.length !== tf) return null;
          let bf = 0;
          for (let nf = 0; nf < tf; nf++) {
            if (void 0 === ff[nf]) return null;
            bf += ff[nf].byteLength
          }
          if (bf !== If) return null;
          if (1 === tf) return ff[0];
          const ef = new Uint8Array(If);
          let Lf = 0;
          for (const nf of ff) ef.set(nf, Lf), Lf += nf.byteLength;
          return ef
        }(If, ff.parts, ff.bytes);
        this.acks.fileDone(ff.save), null === bf ? this.handlers.fileIncomplete(ff.save, ff.kind) : this.handlers.fileReady(ff.save, ff.kind, bf)
      }
      onDiscarded(ff) {
        this.parts.delete(ff)
      }
    }

    function aE() {
      return If.e(83).then((() => If(63942)))
    }
    class dE {
      constructor(ff) {
        var tf;
        this.deps = ff, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: If
        } = ff;
        this.recorder = new IE({
          client: If,
          live: () => {
            var ff;
            return !0 !== (null === (ff = this.viewer) || void 0 === ff ? void 0 : ff.inPlayback)
          },
          viewerOpen: ff.viewerOpen,
          notify: ff.notify,
          download: tf => {
            var If;
            null === (If = ff.download) || void 0 === If || If.call(ff, tf)
          },
          canDownload: null !== (tf = ff.canDownload) && void 0 !== tf ? tf : () => !0,
          onState: ff.onRecorderState,
          onSaveState: ff.onSaveState
        }), this.parts = new EE(If, {
          fileReady: (ff, tf, If) => {
            var bf;
            tf === uf.$c.Edited ? null === (bf = this.viewer) || void 0 === bf || bf.saveDone(If) : this.recorder.fileReady(tf, If)
          },
          fileIncomplete: (ff, tf) => {
            this.saveFailed(tf)
          }
        });
        const bf = {
          replayFailed: ff => {
            var tf;
            null === (tf = this.viewer) || void 0 === tf || tf.onFailed(ff)
          },
          replayOption: tf => {
            var If;
            null === (If = ff.onReplayOption) || void 0 === If || If.call(ff, tf)
          },
          replayUiEvent: tf => {
            var If;
            null === (If = ff.onReplayUiEvent) || void 0 === If || If.call(ff, tf)
          },
          filePart: (ff, tf, If) => {
            this.parts.onPart(ff, tf, If)
          },
          fileReady: ff => {
            this.parts.onReady(ff)
          },
          replayOpened: tf => {
            var If;
            null === (If = ff.onReplayOpened) || void 0 === If || If.call(ff, tf)
          },
          recorderEvent: ff => {
            var tf;
            switch (ff.what) {
              case uf.Sc.FileDiscarded:
                this.parts.onDiscarded(ff.save);
                break;
              case uf.Sc.SaveFailed:
                this.saveFailed(ff.kind);
                break;
              case uf.Sc.SaveBusy:
                if (null !== (tf = this.viewer) && void 0 !== tf && tf.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(ff);
                break;
              default:
                this.recorder.onEvent(ff)
            }
          }
        };
        this.sink = function(ff, tf) {
          return {
            onReplayEvent: LE(ff, tf)
          }
        }(bf, ff.buffer), this.recorderEvents = nE(bf)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ff;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ff = this.deps.loadViewer) && void 0 !== ff ? ff : aE)().catch((ff => {
          throw this.viewerChunk = null, ff
        })), this.viewerChunk.then((ff => (this.viewer ??= new ff.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ff, tf;
            null === (ff = (tf = this.deps).onViewerChange) || void 0 === ff || ff.call(tf)
          }
        }), this.viewer))))
      }
      activated(ff) {
        this.recorder.activated(ff)
      }
      afterFrame(ff) {
        try {
          ff > 0 && this.recorder.tD()
        } finally {
          var tf;
          null === (tf = this.viewer) || void 0 === tf || tf.afterFrame()
        }
      }
      end() {
        var ff;
        null === (ff = this.viewer) || void 0 === ff || ff.end()
      }
      saveFailed(ff) {
        var tf;
        ff === uf.$c.Edited ? null === (tf = this.viewer) || void 0 === tf || tf.saveFailed(!1) : this.recorder.failed(ff)
      }
    }
    var cE = If(41908),
      sE = If(41923),
      DE = If(6968),
      zE = If(42102);
    class uE {
      constructor(ff) {
        this.deps = ff, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ff, tf) {
        if (!this.deps.live() || 0 === ff && 0 === tf) return;
        const If = (0, OI.n)(0, performance.now()),
          bf = this.deps.dragScale();
        (0, zE.h)((() => {
          (0, OI.t)(uf.ub.MouseDown, 0, 0, 0, If), (0, OI.t)(uf.ub.MouseMove, 0, ff * bf, tf * bf, 0), (0, OI.t)(uf.ub.MouseUp, 0, 0, 0, If)
        }))
      }
      move(ff) {
        var tf, If;
        this.analogue[0] = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.x) && void 0 !== tf ? tf : 0, this.analogue[1] = null !== (If = null === ff || void 0 === ff ? void 0 : ff.y) && void 0 !== If ? If : 0, this.send()
      }
      holdVertical(ff, tf) {
        const If = "freeCamUp" === ff ? of.jc.Up : of.jc.Down;
        this.keys = tf ? this.keys | If : this.keys & ~If, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ff = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ff && !(0, of.cf)(ff, 0, this.analogue, this.keys)
      }
    }
    var XE = If(5894),
      oE = If(1144),
      CE = If(944),
      wE = If(99),
      UE = If(11550),
      JE = If(37300),
      rE = If(1089),
      TE = If(11391);

    function OE() {
      const ff = bf.c.get("clientEscMenuOptions"),
        tf = (0, oE.m)(ff);
      return {
        mouse: (0, wE.isMobile)() ? tf : ff.mouseSensitivity,
        touch: tf,
        fovPercent: (0, oE.h)(ff)
      }
    }

    function kE() {
      const ff = (0, UE.e)(),
        tf = OE().mouse;
      return tf > 0 ? ff / tf : 1
    }

    function KE(ff) {
      const tf = () => {
        ff.setSoundPrefs(bf.c.get("soundVolume"), bf.c.get("soundOnFromAd"))
      };
      let If = null;
      const ef = () => {
        const {
          showFog: tf,
          enableLighting: ef,
          fogChunkDistance: Lf,
          chunkFadeIn: nf
        } = bf.c.get("clientEscMenuOptions"), Ef = {
          showFog: tf,
          lighting: ef,
          fogChunks: Lf,
          chunkFade: nf,
          cellLight: (0, XE.l)("cellLight") ? (0, XE.l)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        If && (0, uf.Xd)(If) === (0, uf.Xd)(Ef) && If.fogChunks === Lf || (If = Ef, ff.setEnvPrefs(If))
      };
      let nf = null;
      const af = () => {
        const tf = function() {
          const ff = bf.c.get("clientEscMenuOptions");
          return {
            nametagsHidden: bf.c.get("areNametagsHidden"),
            crouchToggle: ff.crouchIsToggle,
            bhopDisabled: ff.disableBunnyHopping,
            disableBobbing: ff.disableBobbing,
            ezTowering: ff.ezTowering ? (0, CE.h)() : null,
            ezBridging: ff.ezBridging,
            showChunkBorders: ff.showChunkBorders,
            touchWalk: !(0, TE.g)(),
            edgeGuard: ff.touchEdgeGuard,
            edgeGuardLong: (0, rE.c)(),
            nametagCutDistance: (0, JE.f)()
          }
        }();
        (0, Lf.wd)(nf, tf) || (nf = tf, ff.setUiPrefs(tf))
      };
      let df = null;
      const sf = () => {
        const tf = OE();
        (0, Lf.wd)(df, tf) || (df = tf, ff.setLookPrefs(tf))
      };
      tf(), ef(), af(), sf();
      const Df = [(0, Ef.g)("appManagerUpdated|soundVolume", tf), (0, Ef.g)("appManagerUpdated|soundOnFromAd", tf), (0, Ef.g)("appManagerUpdated|clientEscMenuOptions", (() => {
        ef(), af(), sf()
      })), (0, Ef.g)(TE.d, af), (0, Ef.g)("appManagerUpdated|enabledDebugFeatures", ef), (0, Ef.g)("appManagerUpdated|areNametagsHidden", af), (0, Ef.g)("appManagerUpdated|showDistantNametags", af), (0, oE.o)(sf)];
      return () => {
        for (const ff of Df) ff()
      }
    }
    var lE = If(42071),
      BE = If(42078);
    var QE = (0, BE.e)("lend"),
      YE = (0, BE.e)("starting"),
      AE = (0, BE.e)("generation"),
      SE = (0, BE.e)("end");
    class VE {
      constructor(ff) {
        this.deps = ff, Object.defineProperty(this, SE, {
          value: jE
        }), Object.defineProperty(this, QE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, YE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, AE, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, lE.d)(this, QE)[QE] || (0, lE.d)(this, YE)[YE]
      }
      async start(ff) {
        if (this.active) return "busy";
        const tf = (0, lE.d)(this, AE)[AE];
        (0, lE.d)(this, YE)[YE] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, lE.d)(this, YE)[YE] = !1
        }
        if (tf !== (0, lE.d)(this, AE)[AE]) return "refused";
        const If = this.deps.beginSave();
        if (!If) return "refused";
        const bf = Number(BigInt.asUintN(32, ff)),
          ef = Number(BigInt.asUintN(32, ff >> 32n));
        let Lf = "refused";
        return this.deps.recorderCall(((ff, tf) => {
          const nf = If.editState,
            Ef = ff.stage(nf.length);
          0 !== Ef ? (new Uint8Array(tf.buffer, Ef, nf.length).set(nf), ff.pff(If.headLen, bf, ef) && (Lf = "sealing")) : Lf = "tooLarge"
        }), !0), "sealing" !== Lf ? (If.end(), Lf) : ((0, lE.d)(this, QE)[QE] = If, "sealing")
      }
      beforeRecorderStep() {
        const ff = (0, lE.d)(this, QE)[QE];
        if (!ff) return null;
        let tf = -1,
          If = 0;
        if (!this.deps.recorderCall((ff => {
            tf = ff.Fff(), tf > 0 && (If = ff.Hff())
          }))) return (0, lE.d)(this, SE)[SE](ff, "stopped");
        if (tf < 0) return (0, lE.d)(this, SE)[SE](ff, "read");
        if (0 === tf) return null;
        const bf = ff.head(If, tf);
        let ef = !1;
        if (bf && this.deps.recorderCall(((ff, If) => {
            const Lf = ff.stage(tf);
            0 !== Lf && (new Uint8Array(If.buffer, Lf, tf).set(bf), ef = !0)
          }), !0), ef) return null;
        const Lf = ff.givenUp();
        this.deps.recorderCall((ff => {
          ff.ftf()
        }));
        const nf = (0, lE.d)(this, SE)[SE](ff, Lf ? "givenUp" : "stopped");
        return Lf && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), nf
      }
      stop() {
        (0, lE.d)(this, AE)[AE]++;
        const ff = (0, lE.d)(this, QE)[QE];
        ff && (this.deps.recorderCall((ff => {
          ff.ftf()
        })), (0, lE.d)(this, SE)[SE](ff, "stopped"))
      }
    }

    function jE(ff, tf) {
      return (0, lE.d)(this, QE)[QE] = null, ff.end(), tf
    }

    function RE(ff, tf) {
      const If = new Uint8Array(4),
        bf = new DataView(If.buffer);
      return bf.setUint8(0, ff ? 1 : 0), bf.setUint16(2, Math.max(0, Math.min(65535, Math.round(tf))), !0), If
    }

    function PE(ff, tf) {
      return ff > function(ff) {
        return 16777216 + 314572.8 * Math.max(0, ff)
      }(tf) + 33554432
    }
    let yE = null;

    function mE(ff) {
      return yE ??= async function(ff) {
        const tf = ff.loadInFlight();
        tf && await tf.catch((() => {}));
        if (ff.trapped()) return "trapped";
        if (ff.busy() || !PE(ff.memoryBytes(), ff.clipSeconds())) return "ls";
        ff.unload();
        let If = !1;
        try {
          If = await ff.load()
        } catch {
          If = !1
        }
        if (!If) return ff.trapped() ? "trapped" : ff.Cz() ? "Cz" : "failed";
        return "recycled"
      }(ff).finally((() => {
        yE = null
      })), yE
    }
    const hE = "Replay recording couldn't load, so try again.",
      vE = "Replay recording stopped working, so reload the page to record replays again.",
      NE = new Set([uf.Tc.ToggleRecording, uf.Tc.SaveClip]);
    var GE = (0, BE.e)("bindings"),
      ZE = (0, BE.e)("module"),
      xE = (0, BE.e)("memory"),
      iE = (0, BE.e)("trapped"),
      ME = (0, BE.e)("Cz"),
      WE = (0, BE.e)("recycleDue"),
      qE = (0, BE.e)("loading"),
      gE = (0, BE.e)("generation"),
      pE = (0, BE.e)("viewDrawn"),
      FE = (0, BE.e)("clip"),
      HE = (0, BE.e)("session"),
      fa = (0, BE.e)("control"),
      ta = (0, BE.e)("deferred"),
      Ia = (0, BE.e)("coreU8"),
      ba = (0, BE.e)("coreU32"),
      ea = (0, BE.e)("moduleU8"),
      La = (0, BE.e)("edited"),
      na = (0, BE.e)("sendSession"),
      Ea = (0, BE.e)("checkNotInEvents"),
      aa = (0, BE.e)("clipping"),
      da = (0, BE.e)("busy"),
      ca = (0, BE.e)("use"),
      sa = (0, BE.e)("ensureLoaded"),
      Da = (0, BE.e)("loadOnce"),
      za = (0, BE.e)("recycleAfterStep"),
      ua = (0, BE.e)("settleRecycle"),
      Xa = (0, BE.e)("load"),
      oa = (0, BE.e)("attach"),
      Ca = (0, BE.e)("resendHeld"),
      wa = (0, BE.e)("recycle"),
      Ua = (0, BE.e)("send"),
      Ja = (0, BE.e)("unload"),
      ra = (0, BE.e)("dropModule"),
      Ta = (0, BE.e)("coreBytes"),
      Oa = (0, BE.e)("coreWords"),
      ka = (0, BE.e)("moduleBytes"),
      Ka = (0, BE.e)("loadFailed"),
      la = (0, BE.e)("call"),
      Ba = (0, BE.e)("guard"),
      Qa = (0, BE.e)("trapOn");
    class Ya {
      constructor(ff) {
        this.deps = ff, Object.defineProperty(this, Qa, {
          value: fd
        }), Object.defineProperty(this, Ba, {
          value: Ha
        }), Object.defineProperty(this, la, {
          value: Fa
        }), Object.defineProperty(this, Ka, {
          value: pa
        }), Object.defineProperty(this, ka, {
          value: ga
        }), Object.defineProperty(this, Oa, {
          value: qa
        }), Object.defineProperty(this, Ta, {
          value: Wa
        }), Object.defineProperty(this, ra, {
          value: Ma
        }), Object.defineProperty(this, Ja, {
          value: ia
        }), Object.defineProperty(this, Ua, {
          value: xa
        }), Object.defineProperty(this, wa, {
          value: Za
        }), Object.defineProperty(this, Ca, {
          value: Ga
        }), Object.defineProperty(this, oa, {
          value: Na
        }), Object.defineProperty(this, Xa, {
          value: va
        }), Object.defineProperty(this, ua, {
          value: ha
        }), Object.defineProperty(this, za, {
          value: ma
        }), Object.defineProperty(this, Da, {
          value: ya
        }), Object.defineProperty(this, sa, {
          value: Pa
        }), Object.defineProperty(this, ca, {
          value: Ra
        }), Object.defineProperty(this, da, {
          value: ja
        }), Object.defineProperty(this, aa, {
          value: Va
        }), Object.defineProperty(this, Ea, {
          value: Sa
        }), Object.defineProperty(this, na, {
          value: Aa
        }), Object.defineProperty(this, GE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, iE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ME, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, WE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gE, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, pE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, FE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fa, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ta, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ia, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ba, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ea, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, La, {
          writable: !0,
          value: void 0
        }), (0, lE.d)(this, La)[La] = new VE({
          ensureLoaded: () => (0, lE.d)(this, sa)[sa](),
          recorderCall: (ff, tf) => {
            tf && (0, lE.d)(this, Ea)[Ea]("an edited save's stage");
            const If = (0, lE.d)(this, la)[la](((tf, If) => (ff(tf, If), !0)));
            return null !== If && void 0 !== If && If
          },
          beginSave: ff.beginSave,
          givenUp: ff.givenUp
        })
      }
      get active() {
        return null !== (0, lE.d)(this, ZE)[ZE]
      }
      get trapped() {
        return (0, lE.d)(this, iE)[iE]
      }
      get loading() {
        return null !== (0, lE.d)(this, qE)[qE]
      }
      prefetch() {
        (0, lE.d)(this, ME)[ME] || (0, lE.d)(this, iE)[iE] || (0, lE.d)(this, ZE)[ZE] || (0, lE.d)(this, qE)[qE] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, lE.d)(this, pE)[pE] = !0, (0, lE.d)(this, aa)[aa]() && (0, lE.d)(this, ca)[ca]()
      }
      prefs(ff, tf) {
        (0, lE.d)(this, FE)[FE] = {
          on: ff,
          seconds: tf
        }, (0, lE.d)(this, Ua)[Ua](uf.Pc.Prefs, RE(ff, tf)), ff && (0, lE.d)(this, pE)[pE] && (0, lE.d)(this, ca)[ca]()
      }
      control(ff) {
        const tf = function(ff) {
          return new Uint8Array([ff, 0, 0, 0])
        }(ff);
        if (NE.has(ff)) {
          if (!(0, lE.d)(this, iE)[iE]) return (0, lE.d)(this, ZE)[ZE] ? void(0, lE.d)(this, Ua)[Ua](uf.Pc.Control, tf) : ((0, lE.d)(this, fa)[fa] = tf, void(0, lE.d)(this, ca)[ca]());
          this.deps.failed(vE)
        } else(0, lE.d)(this, ME)[ME] || this.deps.coreCommand(uf.Pc.Control, tf)
      }
      session(ff) {
        (0, lE.d)(this, HE)[HE] = ff, (0, lE.d)(this, na)[na](ff)
      }
      filePartDone(ff, tf) {
        (0, lE.d)(this, Ua)[Ua](uf.Pc.FilePartDone, function(ff, tf) {
          const If = new Uint8Array(8),
            bf = new DataView(If.buffer);
          return bf.setUint32(0, ff, !0), bf.setUint32(4, tf, !0), If
        }(ff, tf))
      }
      fileDone(ff) {
        return (0, lE.d)(this, Ua)[Ua](uf.Pc.FileDone, function(ff) {
          const tf = new Uint8Array(4);
          return new DataView(tf.buffer).setUint32(0, ff, !0), tf
        }(ff)), (0, lE.d)(this, za)[za]()
      }
      saveEdited(ff) {
        return (0, lE.d)(this, Ea)[Ea]("saveEdited"), (0, lE.d)(this, La)[La].start(ff)
      }
      afterFrame() {
        if (!(0, lE.d)(this, ZE)[ZE]) return;
        "read" === (0, lE.d)(this, La)[La].beforeRecorderStep() && (0, lE.d)(this, za)[za]();
        const ff = (0, lE.d)(this, WE)[WE];
        (0, lE.d)(this, WE)[WE] = null;
        const tf = (0, lE.d)(this, ZE)[ZE],
          If = (0, lE.d)(this, xE)[xE];
        if (!tf || !If) return void(null === ff || void 0 === ff || ff.resolve((0, lE.d)(this, iE)[iE] ? "trapped" : "ls"));
        const {
          core: bf
        } = this.deps, ef = bf.l_(2);
        let Lf, nf, Ef, af, df = 0,
          sf = 0;
        if (0 !== ef) {
          var Df, zf;
          const ff = (0, lE.d)(this, Oa)[Oa]();
          df = null !== (Df = ff[ef >>> 2]) && void 0 !== Df ? Df : 0, sf = null !== (zf = ff[1 + (ef >>> 2)]) && void 0 !== zf ? zf : 0
        }
        try {
          if (sf > 0) {
            const ff = tf.feed(sf);
            0 !== ff && (0, lE.d)(this, ka)[ka](If).set((0, lE.d)(this, Ta)[Ta]().subarray(df, df + sf), ff)
          }
          Lf = tf.step(), nf = tf.etf(), Ef = tf.Ltf(), af = tf.ntf()
        } catch (uf) {
          if (!(0, lE.d)(this, Qa)[Qa](uf)) throw null === ff || void 0 === ff || ff.resolve("ls"), uf;
          return void(null === ff || void 0 === ff || ff.resolve("trapped"))
        }
        if (Lf > 0) {
          const ff = bf.T_(2, Lf);
          0 !== ff && (0, lE.d)(this, Ta)[Ta]().set((0, lE.d)(this, ka)[ka](If).subarray(nf, nf + Lf), ff)
        }
        if (Ef > 0) {
          (0, lE.d)(this, ta)[ta] = [];
          try {
            this.deps.events(new Uint8Array(If.buffer, af, Ef), If)
          } catch (uf) {
            throw null === ff || void 0 === ff || ff.resolve("ls"), uf
          } finally {
            const ff = (0, lE.d)(this, ta)[ta];
            (0, lE.d)(this, ta)[ta] = null;
            for (const [tf, If] of ff)(0, lE.d)(this, Ua)[Ua](tf, If)
          }
        }
        if (!(0, lE.d)(this, aa)[aa]() && !(0, lE.d)(this, da)[da]()) return (0, lE.d)(this, Ja)[Ja](), void(null === ff || void 0 === ff || ff.resolve("ls"));
        null === ff || void 0 === ff || ff.resolve((0, lE.d)(this, wa)[wa]())
      }
      dispose() {
        (0, lE.d)(this, ME)[ME] = !0, (0, lE.d)(this, Ja)[Ja]()
      }
    }

    function Aa(ff) {
      (0, lE.d)(this, Ua)[Ua](uf.Pc.Session, function(ff) {
        const tf = new TextEncoder,
          If = tf.encode(ff.game).subarray(0, 65535),
          bf = tf.encode(ff.lobby).subarray(0, 65535),
          ef = new Uint8Array(22 + If.length + 2 + bf.length),
          Lf = new DataView(ef.buffer);
        Lf.setFloat64(0, ff.unixMs, !0), Lf.setBigUint64(8, BigInt.asUintN(64, ff.session), !0), Lf.setUint8(16, ff.lobbyType);
        let nf = 20;
        for (const Ef of [If, bf]) Lf.setUint16(nf, Ef.length, !0), ef.set(Ef, nf + 2), nf += 2 + Ef.length;
        return ef
      }({
        ...ff,
        unixMs: this.deps.unixNow()
      }))
    }

    function Sa(ff) {
      false
    }

    function Va() {
      var ff, tf;
      return null !== (ff = null === (tf = (0, lE.d)(this, FE)[FE]) || void 0 === tf ? void 0 : tf.on) && void 0 !== ff && ff
    }

    function ja() {
      const ff = (0, lE.d)(this, ZE)[ZE];
      let tf = !0;
      if (ff) try {
        tf = ff.busy()
      } catch (If) {
        if (!(0, lE.d)(this, Qa)[Qa](If)) throw If
      }
      return tf || (0, lE.d)(this, La)[La].active
    }
    async function Ra() {
      !(0, lE.d)(this, ME)[ME] && this.deps.allowed() ? await (0, lE.d)(this, sa)[sa]() : (0, lE.d)(this, fa)[fa] = null
    }

    function Pa() {
      return (0, lE.d)(this, iE)[iE] || (0, lE.d)(this, ME)[ME] ? Promise.resolve(!1) : (0, lE.d)(this, ZE)[ZE] ? Promise.resolve(!0) : ((0, lE.d)(this, qE)[qE] ??= (0, lE.d)(this, Da)[Da](), (0, lE.d)(this, qE)[qE])
    }
    async function ya() {
      let ff = !1;
      try {
        return ff = await (0, lE.d)(this, Xa)[Xa](), ff
      } finally {
        ff || ((0, lE.d)(this, fa)[fa] = null), (0, lE.d)(this, qE)[qE] = null
      }
    }

    function ma() {
      if (!(0, lE.d)(this, ZE)[ZE]) return Promise.resolve((0, lE.d)(this, iE)[iE] ? "trapped" : "ls");
      if (!(0, lE.d)(this, WE)[WE]) {
        let ff = () => {};
        const tf = new Promise((tf => {
          ff = tf
        }));
        (0, lE.d)(this, WE)[WE] = {
          promise: tf,
          resolve: ff
        }
      }
      return (0, lE.d)(this, WE)[WE].promise
    }

    function ha(ff) {
      const tf = (0, lE.d)(this, WE)[WE];
      (0, lE.d)(this, WE)[WE] = null, null === tf || void 0 === tf || tf.resolve(ff)
    }
    async function va() {
      let ff = (0, lE.d)(this, GE)[GE];
      if (!ff) {
        const tf = (0, lE.d)(this, gE)[gE];
        try {
          ff = await this.deps.load()
        } catch (If) {
          return tf === (0, lE.d)(this, gE)[gE] && await (0, lE.d)(this, Ka)[Ka](If), !1
        }
        if (tf !== (0, lE.d)(this, gE)[gE]) return this.deps.unload(), !1;
        const bf = ff,
          ef = (0, lE.d)(this, Ba)[Ba]((() => bf.R_()));
        if (void 0 === ef) return !1;
        const Lf = this.deps.core.P_();
        if (ef !== Lf) return await (0, lE.d)(this, Ka)[Ka](new Error(`recorder port version ${ef}, the core's ${Lf}`)), !1;
        (0, lE.d)(this, GE)[GE] = ff
      }
      const tf = ff;
      try {
        if (!(0, lE.d)(this, Ba)[Ba]((() => ((0, lE.d)(this, ZE)[ZE] = new tf.Etf, (0, lE.d)(this, xE)[xE] = tf.Itf(), !0)))) return !1;
        (0, lE.d)(this, Ca)[Ca]();
        const ff = (0, lE.d)(this, fa)[fa];
        return (0, lE.d)(this, fa)[fa] = null, ff && (0, lE.d)(this, Ua)[Ua](uf.Pc.Control, ff), (0, lE.d)(this, oa)[oa]()
      } catch (If) {
        return (0, lE.d)(this, Ja)[Ja](), await (0, lE.d)(this, Ka)[Ka](If), !1
      }
    }

    function Na() {
      return this.deps.core.k_(0), 1 === this.deps.core.k_(1) || ((0, lE.d)(this, Ja)[Ja](), this.deps.failed(hE), !1)
    }

    function Ga() {
      (0, lE.d)(this, FE)[FE] && (0, lE.d)(this, Ua)[Ua](uf.Pc.Prefs, RE((0, lE.d)(this, FE)[FE].on, (0, lE.d)(this, FE)[FE].seconds)), (0, lE.d)(this, HE)[HE] && (0, lE.d)(this, na)[na]((0, lE.d)(this, HE)[HE])
    }

    function Za() {
      return mE({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ff, tf;
          return null !== (ff = null === (tf = (0, lE.d)(this, FE)[FE]) || void 0 === tf ? void 0 : tf.seconds) && void 0 !== ff ? ff : 0
        },
        trapped: () => (0, lE.d)(this, iE)[iE],
        busy: () => (0, lE.d)(this, da)[da](),
        loadInFlight: () => (0, lE.d)(this, qE)[qE],
        Cz: () => (0, lE.d)(this, ME)[ME],
        unload: () => {
          (0, lE.d)(this, Ja)[Ja]()
        },
        load: () => (0, lE.d)(this, sa)[sa]()
      })
    }

    function xa(ff, tf) {
      (0, lE.d)(this, ta)[ta] ? (0, lE.d)(this, ta)[ta].push([ff, tf]): (0, lE.d)(this, la)[la](((If, bf) => {
        const ef = If.btf(tf.length);
        0 !== ef && (new Uint8Array(bf.buffer, ef, tf.length).set(tf), If.command(ff, tf.length))
      }))
    }

    function ia() {
      (0, lE.d)(this, gE)[gE]++, (0, lE.d)(this, ua)[ua]("ls"), (0, lE.d)(this, La)[La].stop(), this.deps.core.k_(0), (0, lE.d)(this, ra)[ra](), (0, lE.d)(this, iE)[iE] || ((0, lE.d)(this, GE)[GE] = null, this.deps.unload())
    }

    function Ma() {
      (0, lE.d)(this, la)[la]((ff => {
        ff.free()
      })), (0, lE.d)(this, ZE)[ZE] = null, (0, lE.d)(this, xE)[xE] = null, (0, lE.d)(this, ea)[ea] = null
    }

    function Wa() {
      var ff;
      const tf = this.deps.coreBuffer();
      return (null === (ff = (0, lE.d)(this, Ia)[Ia]) || void 0 === ff ? void 0 : ff.buffer) !== tf && ((0, lE.d)(this, Ia)[Ia] = new Uint8Array(tf)), (0, lE.d)(this, Ia)[Ia]
    }

    function qa() {
      var ff;
      const tf = this.deps.coreBuffer();
      return (null === (ff = (0, lE.d)(this, ba)[ba]) || void 0 === ff ? void 0 : ff.buffer) !== tf && ((0, lE.d)(this, ba)[ba] = new Uint32Array(tf, 0, tf.byteLength >>> 2)), (0, lE.d)(this, ba)[ba]
    }

    function ga(ff) {
      var tf;
      const If = ff.buffer;
      return (null === (tf = (0, lE.d)(this, ea)[ea]) || void 0 === tf ? void 0 : tf.buffer) !== If && ((0, lE.d)(this, ea)[ea] = new Uint8Array(If)), (0, lE.d)(this, ea)[ea]
    }
    async function pa(ff) {
      await this.deps.staleOr(ff, (() => {
        this.deps.failed(hE)
      }))
    }

    function Fa(ff) {
      const tf = (0, lE.d)(this, ZE)[ZE],
        If = (0, lE.d)(this, xE)[xE];
      if (tf && If) return (0, lE.d)(this, Ba)[Ba]((() => ff(tf, If)))
    }

    function Ha(ff) {
      if (!(0, lE.d)(this, iE)[iE]) try {
        return ff()
      } catch (tf) {
        if (!(0, lE.d)(this, Qa)[Qa](tf)) throw tf;
        return
      }
    }

    function fd(ff) {
      return ff instanceof WebAssembly.RuntimeError && ((0, lE.d)(this, iE)[iE] = !0, (0, lE.d)(this, ZE)[ZE] = null, (0, lE.d)(this, xE)[xE] = null, (0, lE.d)(this, ea)[ea] = null, (0, lE.d)(this, GE)[GE] = null, (0, lE.d)(this, fa)[fa] = null, (0, lE.d)(this, ua)[ua]("trapped"), this.deps.core.k_(0), (0, lE.d)(this, La)[La].stop(), this.deps.crash(this.deps.markTrapped(ff)), this.deps.failed(vE), !0)
    }
    var td = If(52839);
    const Id = new Map([
      ["skyblock", () => If.e(67).then((() => If(64142)))]
    ]);

    function bd(ff) {
      const tf = Id.get(ff);
      return tf ? tf().then((() => {
        const tf = (0, td.c)(ff);
        if (!tf) throw new Error(`${ff}'s replay hook module registered no hook`);
        return tf
      })) : null
    }
    class ed {
      constructor(ff) {
        this.deps = ff, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ff) {
        if (this.pending.clear(), ff === this.game && null !== this.hook) return void(this.all = !0);
        const tf = ++this.generation;
        this.game = ff, this.hook = null, this.all = !1;
        const If = this.deps.loadHook(ff);
        null === If || void 0 === If || If.then((ff => {
          tf === this.generation && (this.hook = ff, this.all = !0)
        }), (ff => {
          tf === this.generation && this.deps.onError(ff)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(ff) {
        null === this.hook || this.all || this.pending.set(ff, !0)
      }
      entityInfoChanged(ff) {
        null === this.hook || this.all || this.pending.has(ff) || this.pending.set(ff, !1)
      }
      flush(ff) {
        const {
          hook: tf
        } = this;
        if (null === tf || !ff || !this.all && 0 === this.pending.size) return;
        const If = this.deps.cmd();
        if (null === If) return;
        const {
          api: bf
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ff,
            count: tf
          } = Fe(bf, this.ids);
          this.ids = ff;
          for (let If = 0; If < tf; If++) this.pending.set(ff[If], !0)
        }
        const ef = this.ids = He(this.ids, this.pending.size);
        let Lf = 0;
        for (const df of this.pending.keys()) ef[Lf++] = df;
        const nf = [],
          Ef = fL(bf, ef, Lf, ((ff, tf) => {
            null !== tf && nf.push({
              serverId: ff,
              info: tf,
              spawned: !0 === this.pending.get(ff)
            })
          }));
        if (Ef) {
          this.pending.clear();
          for (const {
              serverId: ff,
              info: bf,
              spawned: ef
            }
            of nf) try {
            tf(bf, {
              setFacingTolerance: tf => {
                null === tf && ef || Je(If, ff, tf) || this.pending.set(ff, ef)
              }
            })
          } catch (af) {
            this.deps.onError(af)
          }
        }
      }
    }
    var Ld = (0, BE.e)("bindings"),
      nd = (0, BE.e)("module"),
      Ed = (0, BE.e)("memory"),
      dd = (0, BE.e)("trapped"),
      cd = (0, BE.e)("generation"),
      sd = (0, BE.e)("loading"),
      Dd = (0, BE.e)("lend"),
      zd = (0, BE.e)("givenUp"),
      ud = (0, BE.e)("afterSave"),
      Xd = (0, BE.e)("opens"),
      od = (0, BE.e)("saveAskedAt"),
      Cd = (0, BE.e)("unload"),
      wd = (0, BE.e)("dropModule"),
      Ud = (0, BE.e)("loadFailed"),
      Jd = (0, BE.e)("saveReadsBody"),
      rd = (0, BE.e)("command"),
      Td = (0, BE.e)("call"),
      Od = (0, BE.e)("guard"),
      kd = (0, BE.e)("trapOn");
    class Kd {
      constructor(ff) {
        this.deps = ff, Object.defineProperty(this, kd, {
          value: jd
        }), Object.defineProperty(this, Od, {
          value: Vd
        }), Object.defineProperty(this, Td, {
          value: Sd
        }), Object.defineProperty(this, rd, {
          value: Ad
        }), Object.defineProperty(this, Jd, {
          get: Yd,
          set: void 0
        }), Object.defineProperty(this, Ud, {
          value: Qd
        }), Object.defineProperty(this, wd, {
          value: Bd
        }), Object.defineProperty(this, Cd, {
          value: ld
        }), Object.defineProperty(this, Ld, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ed, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dd, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, cd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, sd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Dd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zd, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ud, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xd, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, od, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, lE.d)(this, nd)[nd] && null === (0, lE.d)(this, ud)[ud]
      }
      async open(ff, tf) {
        if ((0, lE.d)(this, dd)[dd]) return uf.Yc.ModuleTrap;
        let If = (0, lE.d)(this, Ld)[Ld];
        if (!If) {
          const ff = (0, lE.d)(this, cd)[cd];
          (0, lE.d)(this, sd)[sd]++;
          try {
            If = await this.deps.load()
          } catch (ef) {
            return (0, lE.d)(this, sd)[sd]--, ff !== (0, lE.d)(this, cd)[cd] ? "stopped" : (0, lE.d)(this, Ud)[Ud](ef, tf)
          }
          if ((0, lE.d)(this, sd)[sd]--, ff !== (0, lE.d)(this, cd)[cd]) return (0, lE.d)(this, Ld)[Ld] || 0 !== (0, lE.d)(this, sd)[sd] || (0, lE.d)(this, dd)[dd] || this.deps.unload(), "stopped";
          if ((0, lE.d)(this, dd)[dd]) return uf.Yc.ModuleTrap;
          const bf = If.R_(),
            Lf = this.deps.core.P_();
          if (bf !== Lf) return (0, lE.d)(this, Ud)[Ud](new Error(`replay port version ${bf}, the core's ${Lf}`), tf);
          (0, lE.d)(this, Ld)[Ld] = If
        }
        if (!(0, lE.d)(this, nd)[nd]) {
          const ff = If;
          if (!(0, lE.d)(this, Od)[Od]((() => {
              (0, lE.d)(this, nd)[nd] = new ff.atf, (0, lE.d)(this, Ed)[Ed] = ff.dtf()
            }))) return uf.Yc.ModuleTrap
        }
        let bf = !1;
        return (0, lE.d)(this, Td)[Td](((tf, If) => {
          null !== (0, lE.d)(this, ud)[ud] && tf.step(0, 0);
          const ef = tf.stage(ff.length);
          0 !== ef && (new Uint8Array(If.buffer, ef, ff.length).set(ff), tf.open(), (0, lE.d)(this, zd)[zd] = (0, lE.d)(this, Dd)[Dd], (0, lE.d)(this, ud)[ud] = null, (0, lE.d)(this, Xd)[Xd]++, bf = !0)
        })) ? bf ? "opening" : uf.Yc.TooLarge : uf.Yc.ModuleTrap
      }
      beforeFrame(ff) {
        const tf = (0, lE.d)(this, nd)[nd],
          If = (0, lE.d)(this, Ed)[Ed];
        if (!tf || !If || null !== (0, lE.d)(this, ud)[ud]) return;
        const {
          core: bf
        } = this.deps, ef = bf.S_(ff);
        if (ef < 0) return;
        const Lf = Math.floor(ef);
        let nf, Ef;
        try {
          nf = tf.step(Lf, ef - Lf), Ef = tf.etf()
        } catch (df) {
          return void(0, lE.d)(this, kd)[kd](df)
        }
        const af = bf.T_(1, nf);
        if (0 === af) {
          const ff = (0, lE.d)(this, Td)[Td]((ff => {
            ff.close()
          }));
          if (!ff) return;
          return (0, lE.d)(this, Jd)[Jd] ? (0, lE.d)(this, ud)[ud] = "drop" : (0, lE.d)(this, wd)[wd](), void bf.A_(uf.Yc.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), af, nf).set(new Uint8Array(If.buffer, Ef, nf))
      }
      play() {
        (0, lE.d)(this, rd)[rd]((ff => {
          ff.play()
        }))
      }
      pause() {
        (0, lE.d)(this, rd)[rd]((ff => {
          ff.pause()
        }))
      }
      seek(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, lE.d)(this, rd)[rd]((If => {
          If.seek(ff, tf)
        }))
      }
      setMark(ff, tf) {
        return (0, lE.d)(this, rd)[rd]((If => {
          If.stf(ff, tf)
        }))
      }
      addKeyframe(ff, tf) {
        return (0, lE.d)(this, rd)[rd]((If => {
          If.Dtf(ff[0], ff[1], ff[2], tf[0], tf[1], tf[2])
        }))
      }
      setKeyframe(ff, tf) {
        return (0, lE.d)(this, rd)[rd]((If => {
          If.ztf(ff, tf)
        }))
      }
      moveKeyframe(ff, tf) {
        return (0, lE.d)(this, rd)[rd]((If => {
          If.Xtf(ff, tf)
        }))
      }
      deleteKeyframes(ff, tf) {
        return (0, lE.d)(this, rd)[rd]((If => {
          If.Ctf(ff, tf)
        }))
      }
      crop(ff, tf) {
        return null === (0, lE.d)(this, Dd)[Dd] && (0, lE.d)(this, rd)[rd]((If => {
          If.crop(ff, tf)
        }))
      }
      beginSave() {
        const ff = (0, lE.d)(this, od)[od];
        if ((0, lE.d)(this, od)[od] = null, null !== ff && ff !== (0, lE.d)(this, Xd)[Xd]) return null;
        let tf = 0,
          If = null;
        if ((0, lE.d)(this, Td)[Td](((ff, bf) => {
            tf = ff.save(), 0 !== tf && (If = new Uint8Array(bf.buffer, ff.Utf(), ff.Jtf()).slice())
          })), 0 === tf || !If) return null;
        const bf = {
          headLen: tf,
          editState: If,
          givenUp: () => (0, lE.d)(this, zd)[zd] === bf,
          head: (ff, tf) => {
            if ((0, lE.d)(this, Dd)[Dd] !== bf || !(0, lE.d)(this, Jd)[Jd]) return null;
            let If = null;
            return (0, lE.d)(this, Td)[Td](((bf, ef) => {
              const Lf = bf.Otf();
              0 !== Lf && ff >= 0 && tf >= 0 && ff + tf <= Lf && (If = new Uint8Array(ef.buffer, bf.ktf() + ff, tf))
            })), If
          },
          end: () => {
            if ((0, lE.d)(this, Dd)[Dd] !== bf) return;
            (0, lE.d)(this, Dd)[Dd] = null, (0, lE.d)(this, zd)[zd] = null, (0, lE.d)(this, Td)[Td]((ff => {
              ff.Ktf()
            }));
            const ff = (0, lE.d)(this, ud)[ud];
            (0, lE.d)(this, ud)[ud] = null, "unload" === ff ? (0, lE.d)(this, Cd)[Cd]() : "drop" === ff && (0, lE.d)(this, wd)[wd]()
          }
        };
        return (0, lE.d)(this, Dd)[Dd] = bf, bf
      }
      askSave() {
        (0, lE.d)(this, od)[od] = (0, lE.d)(this, Xd)[Xd]
      }
      setSpeed(ff) {
        (0, lE.d)(this, rd)[rd]((tf => {
          tf.ltf(ff)
        }))
      }
      setCameraMode(ff) {
        (0, lE.d)(this, rd)[rd]((tf => {
          tf.Btf(ff)
        }))
      }
      close() {
        (0, lE.d)(this, rd)[rd]((ff => {
          ff.close()
        }))
      }
      stop() {
        (0, lE.d)(this, cd)[cd]++, (0, lE.d)(this, Jd)[Jd] && ((0, lE.d)(this, Td)[Td]((ff => {
          ff.close()
        })), (0, lE.d)(this, nd)[nd]) ? (0, lE.d)(this, ud)[ud] = "unload" : (0, lE.d)(this, Cd)[Cd]()
      }
    }

    function ld() {
      (0, lE.d)(this, wd)[wd](), (0, lE.d)(this, dd)[dd] || ((0, lE.d)(this, Ld)[Ld] = null, this.deps.unload())
    }

    function Bd() {
      (0, lE.d)(this, Td)[Td]((ff => {
        ff.free()
      })), (0, lE.d)(this, nd)[nd] = null, (0, lE.d)(this, Ed)[Ed] = null
    }
    async function Qd(ff, tf) {
      return await this.deps.staleOr(ff, (() => {}), {
        beforeReload: tf
      }) ? "reloading" : uf.Yc.ModuleLoad
    }

    function Yd() {
      return null !== (0, lE.d)(this, Dd)[Dd] && (0, lE.d)(this, zd)[zd] !== (0, lE.d)(this, Dd)[Dd]
    }

    function Ad(ff) {
      return null === (0, lE.d)(this, ud)[ud] && (0, lE.d)(this, Td)[Td](ff)
    }

    function Sd(ff) {
      const tf = (0, lE.d)(this, nd)[nd],
        If = (0, lE.d)(this, Ed)[Ed];
      return !(!tf || !If) && (0, lE.d)(this, Od)[Od]((() => {
        ff(tf, If)
      }))
    }

    function Vd(ff) {
      if ((0, lE.d)(this, dd)[dd]) return !1;
      try {
        return ff(), !0
      } catch (tf) {
        return (0, lE.d)(this, kd)[kd](tf), !1
      }
    }

    function jd(ff) {
      if (!(ff instanceof WebAssembly.RuntimeError)) throw ff;
      (0, lE.d)(this, dd)[dd] = !0, (0, lE.d)(this, nd)[nd] = null, (0, lE.d)(this, Ed)[Ed] = null, (0, lE.d)(this, Ld)[Ld] = null, this.deps.crash(this.deps.markTrapped(ff)), this.deps.core.A_(uf.Yc.ModuleTrap)
    }
    var Rd = If(8585),
      Pd = If(42240);
    const yd = "[bloxd-wasm-client]";
    const md = String(tE);

    function hd(ff) {
      return null === ff || ff === md ? void 0 : ff
    }

    function vd(ff) {
      var tf, If, bf, ef, Lf, nf, af;
      switch (ff.what) {
        case uf.ed.FlyingText: {
          let tf;
          try {
            tf = JSON.parse(ff.contentJson)
          } catch (df) {
            return void console.warn(`${yd} a replay's flying text isn't JSON`, df)
          }
          Ef.f.Os("forceFlyingMiddleMessage", {
            content: tf,
            Wt: ff.Wt,
            angle: ff.angle,
            gt: ff.gt
          });
          break
        }
        case uf.ed.PlayerKilled:
          (0, Pd.g)({
            kind: "killed",
            body: {
              deadEId: null !== (tf = hd(ff.dead)) && void 0 !== tf ? tf : "",
              killerEId: hd(ff.killer),
              withItem: null !== (If = ff.withItem) && void 0 !== If ? If : "",
              killstreak: ff.killstreak
            }
          });
          break;
        case uf.ed.Killfeed:
          (0, Pd.g)({
            kind: "custom",
            body: {
              killer: {
                eId: hd(ff.killerId),
                name: null !== (bf = ff.killerName) && void 0 !== bf ? bf : void 0,
                colour: null !== (ef = ff.killerColour) && void 0 !== ef ? ef : void 0
              },
              victim: {
                eId: hd(ff.victimId),
                name: null !== (Lf = ff.victimName) && void 0 !== Lf ? Lf : void 0,
                colour: null !== (nf = ff.victimColour) && void 0 !== nf ? nf : void 0
              },
              withItem: null !== (af = ff.withItem) && void 0 !== af ? af : ""
            }
          })
      }
    }
    const Nd = "[bloxd-wasm-client]";

    function Gd(ff) {
      if (void 0 === ff || null === ff || "" === ff) return null;
      const tf = Number(ff);
      return Number.isInteger(tf) && tf > tE && tf <= 2147483647 ? tf : null
    }

    function Zd(ff) {
      return {
        id: Gd(ff.eId),
        name: "string" === typeof ff.name ? ff.name : null,
        colour: "string" === typeof ff.colour ? ff.colour : null
      }
    }

    function xd(ff) {
      const tf = (0, sE.g)(nL.Ic.PlayerKilled, (tf => {
          var If, bf;
          const ef = (0, cE.h)(tf);
          if (!(0, cE.c)(ef)) return;
          const {
            deadEId: Lf,
            killerEId: nf,
            withItem: Ef,
            killstreak: af
          } = ef;
          ff.recordPlayerKilled(null !== (If = Gd(Lf)) && void 0 !== If ? If : tE, null !== (bf = Gd(nf)) && void 0 !== bf ? bf : tE, "number" === typeof af ? af : 0, "string" === typeof Ef ? Ef : "")
        })),
        If = (0, sE.g)(nL.Ic.CustomKillfeed, (tf => {
          const If = (0, cE.h)(tf);
          if (!(0, cE.c)(If) || !(0, cE.c)(If.killer) || !(0, cE.c)(If.victim)) return;
          const {
            killer: bf,
            victim: ef,
            withItem: Lf
          } = If;
          ff.recordKillfeed(Zd(bf), Zd(ef), "string" === typeof Lf ? Lf : null)
        }));
      return () => {
        tf(), If()
      }
    }

    function Md(ff) {
      let tf = null;
      const If = () => {
        const {
          enableClipping: If,
          clipDurationSeconds: ef
        } = bf.c.get("clientEscMenuOptions"), Lf = `${If}:${ef}`;
        Lf !== tf && (tf = Lf, ff.recorder.setPrefs(If, ef))
      };
      return If(), (0, Ef.g)("appManagerUpdated|clientEscMenuOptions", If)
    }
    const Wd = "replayModule",
      qd = "recorderModule",
      gd = 64 << 20;

    function pd(ff, tf, If) {
      return function() {
        return ff.isStopped ? If : tf(...arguments)
      }
    }
    const Fd = {
      open: () => Promise.reject(new Error(xn.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Hd() {
      return If.e(89).then((() => If(64116)))
    }

    function fc(ff) {
      (0, xn.j)({
        text: ff,
        type: "Error"
      })
    }
    class tc {
      constructor(ff) {
        this.deps = ff, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: tf,
          api: bf,
          core: ef
        } = ff, nf = () => ff.memory().buffer, Ef = () => tf.isStopped ? null : tf.rings.cmd, af = pd(tf, ((ff, tf) => ef.T_(ff, tf)), 0), df = () => ef.P_();
        let sf = null;
        this.replay = new Kd({
          core: {
            S_: pd(tf, (ff => ef.S_(ff)), -1),
            T_: af,
            P_: df,
            A_: pd(tf, (ff => {
              ef.A_(ff)
            }), void 0)
          },
          coreBuffer: nf,
          load: async () => (sf = await If.e(90).then((() => If(64126))), sf.loadReplayModule()),
          unload: () => {
            var ff;
            null === (ff = sf) || void 0 === ff || ff.unloadReplayModule()
          },
          markTrapped: ff => sf ? sf.markReplayTrapped(ff) : new Error(String(ff)),
          staleOr: (tf, If, bf) => ff.staleOr(Wd, tf, If, bf),
          crash: tf => {
            ff.reportFault(Wd, tf)
          }
        });
        let Df = null;
        this.recorder = new Ya({
          core: {
            k_: pd(tf, (ff => ef.k_(ff)), 0),
            l_: pd(tf, (ff => ef.l_(ff)), 0),
            T_: af,
            P_: df
          },
          coreCommand: (ff, tf) => {
            var If, bf;
            return null !== (If = null === (bf = Ef()) || void 0 === bf ? void 0 : bf.writeCmd(ff, 0, tf)) && void 0 !== If && If
          },
          coreBuffer: nf,
          load: async () => (Df = await Hd(), Df.loadRecorderModule()),
          prefetch: () => {
            Hd().then((ff => ff.prefetchRecorderModule())).catch((ff => {
              console.warn(`${Nd} the recorder module didn't prefetch, so a save loads it:`, ff)
            }))
          },
          unload: () => {
            var ff;
            null === (ff = Df) || void 0 === ff || ff.unloadRecorderModule()
          },
          markTrapped: ff => Df ? Df.markRecorderTrapped(ff) : new Error(String(ff)),
          memoryBytes: () => {
            var ff, tf;
            return null !== (ff = null === (tf = Df) || void 0 === tf ? void 0 : tf.recorderMemoryBytes()) && void 0 !== ff ? ff : 0
          },
          staleOr: (tf, If) => ff.staleOr(qd, tf, If),
          crash: tf => {
            ff.reportFault(qd, tf)
          },
          allowed: () => !0 === ff.options.get("canRecordReplays"),
          failed: ff => {
            this.runtime.recorder.stopped(), fc(ff)
          },
          events: (ff, tf) => {
            this.runtime.recorderEvents(ff, tf)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: fc,
          unixNow: () => Date.now()
        });
        const zf = new fE({
          core: {
            w6: pd(tf, (ff => ef.w6(ff)), 0),
            Q_: pd(tf, (() => {
              ef.Q_()
            }), void 0),
            bz: pd(tf, (() => ef.bz()), 0),
            j_: pd(tf, (() => ef.j_()), 0)
          },
          buffer: nf,
          apiView: () => bf.apiView,
          cmd: Ef,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new ed({
          api: bf,
          cmd: Ef,
          loadHook: bd,
          onError: ff => {
            console.warn(`${Nd} the recorded game's replay hooks:`, ff)
          }
        });
        const uf = new dE({
          client: zf,
          buffer: nf,
          setHoldDraws: ff => {
            tf.setHoldDraws(ff)
          },
          notify: xn.j,
          onRecorderState: () => {
            var ff;
            null === (ff = (0, Wn.f)()) || void 0 === ff || ff.recorderChanged()
          },
          onViewerChange: () => {
            var ff;
            null === (ff = (0, Wn.f)()) || void 0 === ff || ff.viewerChanged()
          },
          onReplayOption: tf => {
            ! function(ff, tf) {
              var If, bf;
              const ef = nL.Gb[tf.key];
              if (void 0 === ef) return;
              let Lf = null !== (If = tf.value) && void 0 !== If ? If : JSON.parse(JSON.stringify(null !== (bf = Rd.d[ef]) && void 0 !== bf ? bf : null));
              if (null !== tf.value && tf.key < nL.mc.Environment && "string" === typeof Lf) try {
                Lf = JSON.parse(Lf)
              } catch (nf) {
                return void console.warn(`${yd} a replay's ${ef} isn't JSON`, nf)
              }
              ff.applyNewClientOptions({
                [ef]: Lf
              })
            }(ff.options, tf)
          },
          onReplayUiEvent: vd,
          onReplayOpened: tf => {
            this.entityHooks.opened((0, Lf.Tb)(tf)), ff.replayShaderPack(tf)
          },
          meshPending: () => {
            var ff, If;
            return null !== (ff = null === (If = tf.lastHeader) || void 0 === If ? void 0 : If.renderPending) && void 0 !== ff ? ff : 0
          },
          viewerOpen: Mn.b,
          download: ff => {
            (0, Gn.l)(ff)
          },
          canDownload: Gn.h
        });
        this.runtime = uf, bf.replay = uf.sink, (0, Wn.s)(uf);
        const Xf = new uE({
          live: () => {
            var ff;
            return !tf.isStopped && !0 === (null === (ff = uf.currentViewer) || void 0 === ff ? void 0 : ff.inPlayback)
          },
          cmd: Ef,
          dragScale: kE
        });
        this.freecam = Xf, (0, Wn.q)(Xf), this.recordedOptions = function(ff, tf) {
          const If = nL.Gb,
            bf = If.map(((If, bf) => tf.subscribe(If, (tf => {
              ff.setOption(bf, tf)
            }))));
          return {
            sendAll() {
              ff.setAllOptions(If.map((ff => tf.get(ff))))
            },
            stop() {
              for (const ff of bf) ff()
            }
          }
        }(uf.recorder, ff.options), this.stops = [(0, oL.l)((ff => {
          Xf.flush();
          try {
            this.replay.beforeFrame(ff)
          } catch (tf) {
            this.deps.reportFault("replayFrame", tf)
          }
        })), (0, oL.v)(((ff, tf) => {
          try {
            this.recorder.afterFrame(), tf && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (If) {
            this.deps.reportFault("recorderFrame", If)
          }
          try {
            uf.afterFrame(ff)
          } catch (If) {
            this.deps.reportFault("replayRuntime", If)
          }
        })), Md(uf), () => {
          this.recordedOptions.stop()
        }, xd(uf.recorder), (0, DE.e)((ff => {
          let {
            action: tf,
            down: If
          } = ff;
          var bf;
          If && (null === (bf = (0, Wn.f)()) || void 0 === bf || bf.keyDown(tf))
        }))];
        const of = () => {
          const ff = uf.currentViewer;
          return !0 === (null === ff || void 0 === ff ? void 0 : ff.isOpen) ? ff : null
        };
        (0, Zn.h)({
          open: (ff, tf) => this.open(ff, tf),
          replayKey: () => {
            var ff, tf;
            return null !== (ff = null === (tf = of()) || void 0 === tf ? void 0 : tf.id) && void 0 !== ff ? ff : null
          },
          maxBytes: gd,
          saveRefusal: () => {
            var ff, tf;
            return null !== (ff = null === (tf = of()) || void 0 === tf ? void 0 : tf.saveRefusal) && void 0 !== ff ? ff : null
          },
          encode: () => {
            var ff, tf;
            return null !== (ff = null === (tf = of()) || void 0 === tf ? void 0 : tf.save()) && void 0 !== ff ? ff : Promise.resolve(null)
          },
          fileHandle: () => {
            var ff, tf;
            return null !== (ff = null === (tf = uf.currentViewer) || void 0 === tf ? void 0 : tf.fileHandle) && void 0 !== ff ? ff : null
          },
          markSaved: (ff, tf) => {
            var If;
            null === (If = uf.currentViewer) || void 0 === If || If.markSaved(ff, tf)
          }
        })
      }
      netEvent(ff) {
        if ("connection" === ff.type)
          if (ff.phase === uf.M.Activated) {
            this.activeConn = ff.conn;
            const tf = this.deps.sessionInfo(ff.conn);
            null !== tf && (this.runtime.activated({
              lobbyType: (0, Yf.l)(tf.lobbyName),
              gameNameWithVariation: tf.gameNameWithVariation,
              lobbyName: tf.lobbyName
            }), this.recordedOptions.sendAll())
          } else ff.phase !== uf.M.Left && ff.phase !== uf.M.Closed || ff.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ff of this.stops) ff();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Wn.i)() === this.runtime && (0, Wn.s)(null), (0, Wn.g)() === this.freecam && (0, Wn.q)(null), (0, Zn.h)(Fd), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ff, tf) {
        const {
          running: If
        } = this.deps;
        if (If.isStopped) throw new Error(xn.c.coreStopped.text);
        if (ff.byteLength > gd) throw new Error(xn.c.cantOpen.text);
        let bf;
        try {
          bf = await async function(ff) {
            const tf = await ff.loadViewer();
            return tf.inPlayback || (0, oL.B)().leaveGame(null), tf
          }(this.runtime)
        } catch (ef) {
          throw console.warn(`${Nd} the replay viewer didn't load`, ef), new Error(xn.c.viewerLoadFailed.text)
        }
        if (If.isStopped) throw new Error(xn.c.coreStopped.text);
        await bf.open(ff, tf)
      }
    }
    var Ic = If(39625),
      bc = If(39697),
      ec = If(42122),
      Lc = If(42179),
      nc = If(3091);
    const Ec = [1e3, 3e3, 9e3];
    class ac {
      constructor(ff) {
        this.host = ff, this.sets = new Map, this.table = [], this.generation = 0, this.Cz = !1
      }
      onEvent(ff) {
        const tf = function(ff) {
          if (ff.byteLength !== uf.nd) return null;
          const tf = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
          return {
            want: tf.getUint16(0, !0),
            release: tf.getUint16(2, !0)
          }
        }(ff);
        tf && !this.Cz && (tf.release !== uf.od && this.release(tf.release), tf.want !== uf.od && this.want(tf.want))
      }
      reset(ff) {
        if (!this.Cz) {
          for (const [ff, tf] of this.sets) "ready" === tf.state && this.releaseAll(tf.distinct), this.sets.delete(ff);
          this.table = ff, this.generation++
        }
      }
      dispose() {
        if (this.Cz) return;
        this.Cz = !0, this.generation++, this.table = [];
        const ff = [...this.sets.values()];
        this.sets.clear();
        let tf = null;
        for (const bf of ff)
          for (const ff of "ready" === bf.state ? bf.distinct : []) try {
            this.host.Qp(ff)
          } catch (If) {
            tf ??= {
              error: If
            }
          }
        if (tf) throw tf.error
      }
      isReady(ff) {
        var tf;
        return "ready" === (null === (tf = this.sets.get(ff)) || void 0 === tf ? void 0 : tf.state)
      }
      want(ff) {
        const tf = this.sets.get(ff);
        if ("loading" === (null === tf || void 0 === tf ? void 0 : tf.state)) return tf.wanted = !0, void this.capAnswer(ff, tf);
        if ("ready" === (null === tf || void 0 === tf ? void 0 : tf.state)) return void this.host.sendReady(cc(ff, tf.images, tf.size));
        const If = this.table[ff];
        if (!If || 1 !== If.urls.length && If.urls.length !== nL.Ac.CubeFaces) return this.host.sendReady(sc(ff)), void this.host.onLoadFailed(ff, "", new Error(`no image set ${ff}`));
        const bf = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ff, bf), this.load(ff, If, bf, this.generation, 0), this.capAnswer(ff, bf)
      }
      capAnswer(ff, tf) {
        this.host.wait(4e3, (() => {
          this.sets.get(ff) === tf && tf.wanted && this.host.sendReady(sc(ff))
        }))
      }
      load(ff, tf, If, bf, ef) {
        const Lf = [...new Set(tf.urls)];
        Promise.allSettled(Lf.map((ff => this.host.loadImage(ff, tf.orientation)))).then((nf => {
          const Ef = nf.flatMap((ff => "fulfilled" === ff.status ? [ff.value] : [])),
            af = bf === this.generation && this.sets.get(ff) === If,
            df = nf.findIndex((ff => "rejected" === ff.status));
          if (!af || !If.wanted) return this.Cz ? void this.releaseAfterDispose(Ef.map(dc)) : (this.releaseAll(Ef.map(dc)), void(af && this.sets.delete(ff)));
          df < 0 ? this.loaded(ff, tf, Lf, Ef) : (this.releaseAll(Ef.map(dc)), this.host.sendReady(sc(ff)), ef < Ec.length ? this.host.wait(Ec[ef], (() => {
            bf === this.generation && this.sets.get(ff) === If && (If.wanted ? this.load(ff, tf, If, bf, ef + 1) : this.sets.delete(ff))
          })) : (this.sets.delete(ff), this.host.onLoadFailed(ff, Lf[df], nf[df].reason)))
        }))
      }
      loaded(ff, tf, If, bf) {
        const [ef] = bf, Lf = [ef.width, ef.height], nf = bf.every((ff => ff.width === Lf[0] && ff.height === Lf[1])), Ef = tf.urls.length === nL.Ac.CubeFaces;
        if (!nf || Lf[0] <= 0 || Lf[1] <= 0 || Lf[0] > 65535 || Lf[1] > 65535 || Ef && Lf[0] !== Lf[1]) {
          this.releaseAll(bf.map(dc)), this.sets.delete(ff), this.host.sendReady(sc(ff));
          const If = bf.map((ff => `${ff.width}x${ff.height}`));
          return void this.host.onLoadFailed(ff, tf.urls[0], new Error(`set ${ff}'s images can't make its texture: ${If.join(", ")}`))
        }
        const af = tf.urls.map((ff => bf[If.indexOf(ff)].id)),
          df = bf.map(dc);
        this.sets.set(ff, {
          state: "ready",
          images: af,
          distinct: df,
          size: Lf
        }), this.host.sendReady(cc(ff, af, Lf))
      }
      release(ff) {
        const tf = this.sets.get(ff);
        "loading" === (null === tf || void 0 === tf ? void 0 : tf.state) ? tf.wanted = !1: "ready" === (null === tf || void 0 === tf ? void 0 : tf.state) && (this.releaseAll(tf.distinct), this.sets.delete(ff))
      }
      releaseAll(ff) {
        for (const tf of ff) this.host.Qp(tf)
      }
      releaseAfterDispose(ff) {
        for (const tf of ff) try {
          this.host.Qp(tf)
        } catch {}
      }
    }

    function dc(ff) {
      return ff.id
    }

    function cc(ff, tf, If) {
      const bf = new Uint8Array(nL.Ac.SkyImagesReadyBytes),
        ef = new DataView(bf.buffer);
      return ef.setUint16(0, ff, !0), ef.setUint16(2, tf.length, !0), ef.setUint16(4, If[0], !0), ef.setUint16(6, If[1], !0), tf.slice(0, nL.Ac.CubeFaces).forEach(((ff, tf) => {
        ef.setUint32(8 + 4 * tf, ff, !0)
      })), bf
    }

    function sc(ff) {
      const tf = new Uint8Array(nL.Ac.SkyImagesReadyBytes),
        If = new DataView(tf.buffer);
      return If.setUint16(0, ff, !0), If.setUint16(2, nL.Ac.Failed, !0), tf
    }
    let Dc = Promise.resolve();
    async function zc(ff, tf) {
      let If;
      try {
        If = await (0, nc.D)(ff)
      } catch (Lf) {
        throw new ec.b("fetch", ff, {
          cause: Lf
        })
      }
      const bf = Dc.then((() => async function(ff, tf) {
        const If = new Blob([ff.slice()]);
        let bf = await createImageBitmap(If, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: tf
        });
        const ef = 1024 / Math.max(bf.width, bf.height);
        if (ef < 1) {
          const ff = bf;
          try {
            bf = await createImageBitmap(ff, {
              resizeWidth: Math.max(1, Math.round(ff.width * ef)),
              resizeHeight: Math.max(1, Math.round(ff.height * ef)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ff.close()
          }
        }
        return bf
      }(If, tf)));
      let ef;
      Dc = bf.catch((() => {}));
      try {
        ef = await bf
      } catch (Lf) {
        throw new ec.b("decode", ff, {
          cause: Lf
        })
      }
      return {
        id: (0, ec.t)(ef),
        width: ef.width,
        height: ef.height
      }
    }
    var uc = If(2759),
      Xc = If(37057),
      oc = (If(965), If(5262));
    const Cc = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function wc(ff) {
      return ff.map((ff => ff.replace(Cc, "/textures/skyBoxes/$1/1024/$2")))
    }
    const Uc = uc.c.length,
      Jc = new Set([...uc.c, "earth"]);

    function rc(ff) {
      const tf = [],
        If = [],
        bf = (ff, bf) => {
          if ("custom" === bf.type) {
            If.push({
              id: ff,
              kind: nL.Ac.KindCustom,
              set: tf.length,
              earth: null
            });
            const ef = [bf.px, bf.py, bf.pz, bf.nx, bf.ny, bf.nz];
            tf.push({
              urls: wc(ef),
              orientation: "none"
            })
          } else If.push({
            id: ff,
            kind: nL.Ac.KindEarth,
            set: 0,
            earth: bf
          })
        };
      uc.c.forEach(((tf, If) => {
        var ef;
        bf(If, null !== (ef = Tc(ff[tf])) && void 0 !== ef ? ef : Xc.k[tf])
      }));
      const ef = Tc(ff.earth);
      "earth" === (null === ef || void 0 === ef ? void 0 : ef.type) && bf(Uc, ef);
      const Lf = new TextEncoder,
        nf = [],
        Ef = [];
      for (const [uf, Xf] of Object.entries(ff)) {
        const ff = Jc.has(uf) ? null : Tc(Xf);
        if (null === ff) continue;
        const tf = Lf.encode(uf);
        tf.length > 255 ? Ef.push(`Ignoring texture pack skybox ${uf}, whose name is over 255 bytes`) : nf.length === nL.Ac.MaxAdded ? Ef.push(`Ignoring texture pack skybox ${uf}, past the ${nL.Ac.MaxAdded} skies a pack can add`) : (nf.push(tf), bf(nL.Ac.AddedId, ff))
      }
      const af = tf.length;
      tf.push({
        urls: Xc.d.map((ff => Xc.f + ff)),
        orientation: "none"
      }), tf.push({
        urls: [Xc.h],
        orientation: "flipY"
      }), tf.push({
        urls: [Xc.b],
        orientation: "flipY"
      });
      const df = nL.Ac.SkyTableHeaderBytes + If.length * nL.Ac.SkyTableEntryBytes,
        sf = new Uint8Array(df + nf.reduce(((ff, tf) => ff + 1 + tf.length), 0)),
        Df = new DataView(sf.buffer);
      Df.setUint16(0, af, !0), Df.setUint16(2, af + 1, !0), Df.setUint16(4, af + 2, !0), Df.setUint16(6, If.length, !0), If.forEach(((ff, tf) => {
        const If = nL.Ac.SkyTableHeaderBytes + tf * nL.Ac.SkyTableEntryBytes;
        Df.setUint16(If, ff.id, !0), Df.setUint8(If + 2, ff.kind);
        const bf = If + 4;
        ff.earth ? function(ff, tf, If) {
          const bf = ff;
          let ef = 0,
            Lf = 0;
          for (const [nf, Ef] of Oc) {
            const ff = bf[nf];
            "number" === typeof ff && Number.isFinite(ff) && (tf.setFloat32(If + 4 * Ef, ff, !0), ef |= 1 << Ef)
          }
          for (const [nf, Ef, af] of kc) {
            const ff = bf[nf];
            Array.isArray(ff) && 3 === ff.length && ff.every((ff => "number" === typeof ff && Number.isFinite(ff))) && (ff.forEach(((ff, bf) => {
              tf.setFloat32(If + af + 4 * bf, ff, !0)
            })), ef |= Ef)
          }
          Kc.forEach(((ff, Lf) => {
            let [nf, Ef] = ff;
            const af = bf[nf];
            "number" === typeof af && Number.isFinite(af) && (tf.setFloat32(If + nL.y.CameraOffsetAt + 4 * Lf, af, !0), ef |= Ef)
          }));
          for (const [nf, Ef] of lc) {
            const ff = bf[nf];
            null !== ff && void 0 !== ff && (ef |= Ef, ff && (Lf |= Ef >>> 14))
          }
          tf.setUint32(If + nL.y.PresentAt, ef, !0), tf.setUint8(If + nL.y.FlagsAt, Lf)
        }(ff.earth, Df, bf) : Df.setUint16(bf, ff.set, !0)
      }));
      let zf = df;
      for (const uf of nf) sf[zf] = uf.length, sf.set(uf, zf + 1), zf += 1 + uf.length;
      return {
        payload: sf,
        sets: tf,
        leftOut: Ef
      }
    }

    function Tc(ff) {
      if ("object" !== typeof ff || null === ff) return null;
      const tf = ff;
      if ("earth" === tf.type) return ff;
      return "custom" === tf.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ff => {
        const If = tf[ff];
        return "string" === typeof If && If.length > 0
      })) ? ff : null
    }
    const Oc = [
        ["inclination", nL.y.Inclination],
        ["turbidity", nL.y.Turbidity],
        ["luminance", nL.y.Luminance],
        ["rayleigh", nL.y.Rayleigh],
        ["mieCoefficient", nL.y.MieCoefficient],
        ["mieDirectionalG", nL.y.MieDirectionalG],
        ["UD", nL.y.Distance],
        ["azimuth", nL.y.Azimuth]
      ],
      kc = [
        ["sunPosition", nL.y.SunPosition, nL.y.SunPositionAt],
        ["up", nL.y.Up, nL.y.UpAt],
        ["vertexTint", nL.y.VertexTint, nL.y.VertexTintAt]
      ],
      Kc = [
        ["xCameraOffset", nL.y.CameraOffsetX],
        ["yCameraOffset", nL.y.CameraOffsetY],
        ["zCameraOffset", nL.y.CameraOffsetZ]
      ],
      lc = [
        ["useSunPosition", nL.y.UseSunPosition],
        ["dithering", nL.y.Dithering],
        ["infiniteDistance", nL.y.InfiniteDistance]
      ];

    function Bc(ff, tf, If) {
      const bf = new Yc({
        writeCmd: ff,
        warn: tf,
        followPack: Qc(If, tf)
      });
      return bf.start(), bf
    }

    function Qc(ff, tf) {
      return If => {
        let bf = () => {};
        const ef = ff((ff => {
          bf(), bf = () => {}, null !== ff ? bf = ff.subscribe((ff => {
            If(function(ff, tf, If) {
              if ("object" !== typeof ff || null === ff) return null;
              const bf = ff.skyBoxes;
              if ("object" !== typeof bf || null === bf) return null;
              if ("player" === tf) return bf;
              return Object.fromEntries(Object.entries(bf).filter((ff => {
                let [tf, bf] = ff;
                return !! function(ff) {
                  if ("object" !== typeof ff || null === ff) return !1;
                  return "earth" === ff.type || Object.entries(ff).every((ff => {
                    let [tf, If] = ff;
                    return "type" === tf || ("" === (bf = If) || null !== function(ff) {
                      var tf, If, bf;
                      return "string" !== typeof ff ? null : null !== (tf = null === (If = Ac.exec(ff)) || void 0 === If || null === (bf = If.groups) || void 0 === bf ? void 0 : bf.base64) && void 0 !== tf ? tf : null
                    }(bf));
                    var bf
                  }))
                }(bf) || (If(`Ignoring texture pack skybox ${tf}, whose faces are not all data URLs`, null), !1)
              })))
            }(ff.pack, null === ff.gameSource ? "player" : "customGame", tf))
          })) : If(null)
        }));
        return () => {
          ef(), bf()
        }
      }
    }
    class Yc {
      constructor(ff) {
        var tf, If, bf;
        this.host = ff, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Cz = !1, this.wait = null !== (tf = ff.wait) && void 0 !== tf ? tf : (ff, tf) => {
          setTimeout(tf, ff)
        }, this.loader = new ac({
          loadImage: null !== (If = ff.loadImage) && void 0 !== If ? If : zc,
          Qp: null !== (bf = ff.Qp) && void 0 !== bf ? bf : ec.x,
          sendReady: ff => {
            this.queue.push({
              kind: nL.Ac.SkyImagesReady,
              payload: ff
            })
          },
          onLoadFailed: (tf, If, bf) => {
            ff.warn(`sky image set ${tf} (${If}) didn't load: the last sky stays`, bf)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Lc.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((ff => {
          this.write(null !== ff && void 0 !== ff ? ff : {})
        }))
      }
      onEvent(ff) {
        this.loader.onEvent(ff)
      }
      drain() {
        if (0 === this.queue.length) return;
        let ff = 0;
        for (; ff < this.queue.length && this.host.writeCmd(this.queue[ff].kind, 0, this.queue[ff].payload);) ff++;
        ff > 0 && this.queue.splice(0, ff)
      }
      dispose() {
        this.Cz = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ff) {
        if (this.Cz) return;
        const tf = rc(ff);
        if (!(this.written && (If = this.written, bf = tf, If.payload.length === bf.payload.length && If.payload.every(((ff, tf) => ff === bf.payload[tf])) && If.sets.length === bf.sets.length && If.sets.every(((ff, tf) => {
            const If = bf.sets[tf];
            return ff.orientation === If.orientation && ff.urls.length === If.urls.length && ff.urls.every(((ff, tf) => ff === If.urls[tf]))
          }))))) {
          var If, bf;
          for (const ff of tf.leftOut) this.host.warn(ff, null);
          this.written = tf, this.loader.reset(tf.sets), this.queue = this.queue.filter((ff => ff.kind !== nL.Ac.SkyImagesReady)), this.queue.push({
            kind: nL.Ac.SkyTable,
            payload: tf.payload
          })
        }
      }
    }
    const Ac = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Sc = If(3630),
      Vc = If(3625),
      jc = If(956),
      Rc = If(856),
      Pc = If(5213),
      yc = If(5220),
      mc = If(922),
      hc = If(929),
      vc = If(5256),
      Nc = If(5283),
      Gc = If(5289),
      Zc = If(5383),
      xc = If(766),
      ic = If(5380),
      Mc = If(5371),
      Wc = If(998),
      qc = If(5163),
      gc = If(39963),
      pc = If(1632);
    class Fc {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, sE.g)(SL.O, (ff => {
          this.onReply((0, cE.f)(SL.O, ff), performance.now())
        }))
      }
      onFrame(ff, tf) {
        null === this.id ? this.id = ff : ff !== this.id && (this.id = ff, this.sentMs = document.hidden ? null : tf)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ff, tf) {
        ff === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(tf - this.sentMs), (0, pc.h)(this.roundTripMs, tf), this.sentMs = null)
      }
      take() {
        const ff = this.roundTripMs;
        return this.roundTripMs = null, ff
      }
      stop() {
        this.stopReplies()
      }
    }
    class Hc {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ff, tf, If, bf) {
        const ef = ff - this.sampled >>> 0,
          Lf = tf - this.timed >>> 0,
          nf = If - this.frameUs >>> 0,
          Ef = this.primed;
        return this.sampled = ff, this.timed = tf, this.frameUs = If, this.primed = !0, !(!Ef || ef > 64 || Lf > 64) && (bf && nf <= 1e6 * Lf && (this.windowTimed += Lf, this.windowUs += nf), bf && ef > 0)
      }
      reset() {}
      snapshotAndReset() {
        const ff = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: ff,
          submitToDoneMs: null
        }
      }
    }
    const fs = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class ts {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ff, tf) {
        const If = Math.min(4096, this.count + tf);
        this.samples.fill(ff, this.count, If), this.count = If
      }
      clear() {
        this.count = 0
      }
      take() {
        const ff = this.count;
        if (this.count = 0, ff < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const tf = this.samples.subarray(0, ff).sort(),
          If = If => tf[Math.min(ff - 1, Math.floor(If * ff))];
        return {
          lagP50Ms: If(.5),
          lagP90Ms: If(.9)
        }
      }
    }
    class Is {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(ff) {
        "held" === ff ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const ff = this.held + this.drawn,
          tf = ff >= 60 ? this.held / ff : null;
        return this.clear(), tf
      }
    }
    class bs {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new ts, this.frames = new Is
      }
      onFrame(ff, tf, If) {
        const bf = ff.headerWord(nL.K.Pacing),
          ef = ff.headerWord(nL.K.PacingLagUs),
          Lf = (bf >>> nL.ib.LagsShift) - (this.word >>> nL.ib.LagsShift) & nL.ib.CountMask,
          nf = Lf > 0 ? (ef - this.lagUs >>> 0) / Lf / 1e3 : 0,
          Ef = this.primed && Lf <= 64 && nf <= 6e4;
        this.word = bf, this.lagUs = ef, this.primed = !0, tf && this.atDefault() && (Ef && Lf > 0 && this.lags.add(nf, Lf), "paced" === If ? this.frames.add("held") : "drawn" === If && this.frames.add("drawn"))
      }
      onPeekHeld(ff) {
        ff && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & nL.ib.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(ff) {
        return ff ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), fs)
      }
    }
    var es = If(5250),
      Ls = If(37288),
      ns = If(42061),
      Es = If(37282),
      as = If(5227),
      ds = If(5270);
    const cs = {
      none: !0,
      compatibility_mode: !0,
      not_requested: !1,
      webgl_holdback: !1,
      off_after_loss: !1,
      old_intel_driver: !1,
      intel_gen9: !1,
      gpu_class_webgl: !1,
      gpu_wasm_arm: !1,
      safari_26: !1,
      safari_27: !1,
      ios_27: !1,
      few_wasm_memories: !1,
      firefox_148: !1,
      no_webgpu_api: !1,
      no_adapter: !0,
      compatibility_held: !0,
      software_adapter: !0,
      adapter_error: !0,
      load_failed: !0,
      start_no_adapter: !0,
      device_failed: !0,
      start_failed: !0,
      _unloaded: null
    };

    function ss(ff) {
      return new Ds(ff)
    }
    class Ds {
      constructor(ff) {
        this.shell = ff, this.tracker = new yc.e, this.gpu = new Hc, this.pacing = new bs, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Fc, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new es.e(this.tracker, ((ff, tf, If, bf) => {
          this.shell.mainStalled(ff, tf, If, bf)
        }), (ff => this.shell.ZY(ff))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, Ls.e)(ff.backend, ff.canvas, ff.adapterVendor), this.tracker.start((() => !ff.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, as.d)("wasm", (() => {
          const {
            n: tf,
            sampleCount: If
          } = (0, ns.c)();
          return `${ff.backend}, quality steps aim at up to ${ds.e.target.maxFps} fps, pixel n ${tf}, msaa ${If}`
        }), (tf => {
          tf.setLoadCounts(ff.readLoadCounts), this.frameDebug = tf
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(ff) {
        var tf;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(ff), null === (tf = this.frameDebug) || void 0 === tf || tf.animationFrame()
      }
      sendsWent(ff, tf, If) {
        this.ping.onFrame(ff.headerWord(nL.K.PingSent), tf), this.sendsStartMs = tf, this.sendsEndMs = If
      }
      frameRan(ff, tf, If, bf) {
        var ef;
        this.ping.onFrame(ff.headerWord(nL.K.PingSent), If);
        const Lf = this.tracker;
        this.pacing.onFrame(ff, Lf.isSampling(), bf);
        const nf = ff.headerWord(nL.K.TickUs) / 1e3 + (0, oL.F)();
        var Ef;
        (Lf.aU(nf), null === (ef = this.frameDebug) || void 0 === ef || ef.wasmFrame(ff, tf, If, bf, Lf.isSampling(), nf), null !== this.game) && (null === (Ef = this.frameDebug) || void 0 === Ef || Ef.inGame());
        const af = this.sendsStartMs >= tf ? this.sendsEndMs - this.sendsStartMs : 0,
          df = Math.max(0, If - tf - nf - af);
        if ("drawn" !== bf) return void("paced" === bf ? (this.pacedCpuMs += df, this.mainStall.paced()) : "skipped" === bf && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(tf), Lf.onFrameStart(tf);
        this.gpu.onFrame(ff.headerWord(nL.K.GpuSampled), ff.headerWord(nL.K.GpuTimed), ff.headerWord(nL.K.GpuFrameUs), Lf.isSampling()) && Lf.onGpuSampleStarted(), Lf.onFrameCpu(df + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(tf)
      }
      framePaced() {
        var ff;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (ff = this.frameDebug) || void 0 === ff || ff.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const ff of this.timers) clearInterval(ff);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ff = this.shell.joinedGame();
        if (ff !== this.game) {
          const If = null === this.game;
          var tf;
          if (this.game = ff, null !== ff) null === (tf = this.frameDebug) || void 0 === tf || tf.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, If ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== ff
      }
      countFpsFrame(ff) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ff
        }
        this.fpsFrames++;
        const tf = ff - this.fpsSpanStartMs;
        if (!(tf < Gc.e)) {
          if (!document.hidden) {
            const If = 1e3 * this.fpsFrames / tf;
            this.firstSpanFps ??= If, this.initialFps = this.firstSpanFps, this.fpsOverTime = If, (0, pc.d)(If, ff)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ff
        }
      }
      flush() {
        const ff = this.followGame(),
          {
            cpuFrameMs: tf,
            refreshHz: If,
            cpuBottleneck: ef,
            frameIntervalCv: Lf,
            ...nf
          } = this.tracker.snapshotAndReset(),
          Ef = this.shell.inGame(),
          af = Ef && this.inGameAtLastFlush,
          df = af ? nf : (0, Pc.f)(nf),
          sf = this.pacing.snapshotAndReset(af);
        if (this.inGameAtLastFlush = Ef, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !ff || !this.shell.canSend()) return;
        const Df = performance.now(),
          zf = (0, Nc.w)((0, Nc.v)(Df), this.unsentPage),
          Xf = function(ff, tf, If, ef, Lf, nf, Ef, af) {
            var df, sf, Df, zf, uf;
            const Xf = {},
              {
                canvas: of
              } = ff,
              Cf = (0, vc.i)({
                refreshHz: tf.refreshHz,
                msaa: ff.msaa(),
                autoMsaaOff: (0, Es.d)()
              });
            for (const wf of (0, Vc.d)()) {
              const Uf = wf.name;
              let Jf;
              if ((0, jc._)(Uf)) Jf = (0, Nc.b)(Uf);
              else if ((0, Nc.j)(Uf)) Jf = af[Uf];
              else if ((0, vc.j)(Uf)) Jf = Cf[Uf];
              else switch (Uf) {
                case "fps":
                  Jf = ef;
                  break;
                case "vn":
                  Jf = Lf;
                  break;
                case "Mn":
                  Jf = (0, oc.z)((0, ns.c)().n);
                  break;
                case "Wn":
                  Jf = Math.max(of.width, of.height);
                  break;
                case "qn":
                  Jf = Math.min(of.width, of.height);
                  break;
                case "gn":
                  Jf = navigator.hardwareConcurrency || null;
                  break;
                case "pn":
                  Jf = (0, wE.getWebGpuSupported)();
                  break;
                case "Fn":
                  Jf = null === ff.fallbackReason ? null : cs[ff.fallbackReason];
                  break;
                case "Hn":
                  Jf = tf.cpuFrameMs;
                  break;
                case "fE":
                  Jf = tf.refreshHz;
                  break;
                case "tE":
                  Jf = tf.cpuBottleneck;
                  break;
                case "IE":
                  Jf = tf.frameIntervalCv;
                  break;
                case "bE":
                  Jf = tf.frameMs;
                  break;
                case "eE":
                  Jf = tf.tickMs;
                  break;
                case "cE":
                  Jf = tf.mainBusyShare;
                  break;
                case "sE":
                  Jf = tf.mainProbeDelayMs;
                  break;
                case "LE":
                  Jf = tf.longAnimationFramesPerMin;
                  break;
                case "nE":
                  Jf = tf.longAnimationFrameTimeShare;
                  break;
                case "EE":
                  Jf = tf.longAnimationFrameScriptShare;
                  break;
                case "aE":
                  Jf = tf.framesOver50msPerMin;
                  break;
                case "dE":
                  Jf = tf.framesOver100msPerMin;
                  break;
                case "DE":
                  Jf = tf.gpuPassMs;
                  break;
                case "zE":
                  Jf = tf.gpuSubmitToDoneMs;
                  break;
                case "uE":
                  Jf = If.lagP50Ms;
                  break;
                case "XE":
                  Jf = If.lagP90Ms;
                  break;
                case "oE":
                  Jf = If.heldShare;
                  break;
                case "YE":
                  Jf = (0, Sc.e)(nf);
                  break;
                case "xn":
                  Jf = Ef;
                  break;
                case "CE":
                case "wE":
                case "UE":
                case "JE":
                case "rE":
                case "TE":
                case "OE":
                case "kE":
                case "KE":
                case "lE":
                case "QE":
                case "AE":
                case "SE":
                case "VE":
                case "jE":
                  Jf = null;
                  break;
                case "qE":
                  Jf = (0, wE.getPlatformType)();
                  break;
                case "gE":
                  Jf = (0, wE.getGpuVendor)();
                  break;
                case "pE":
                  Jf = gc.e[ff.backend];
                  break;
                case "FE":
                  Jf = (0, xc.e)();
                  break;
                case "fa":
                  Jf = (0, wE.getOperatingSystem)();
                  break;
                case "ta":
                  Jf = (0, wE.getTrafficSource)();
                  break;
                case "Ia":
                  Jf = null !== (df = bf.c.get("gameEntrySource")) && void 0 !== df ? df : Rc.j;
                  break;
                case "ba":
                  Jf = null !== (sf = tf.frameLimiter) && void 0 !== sf ? sf : Rc.j;
                  break;
                case "ea":
                  Jf = (0, mc.h)();
                  break;
                case "La":
                  Jf = null !== (Df = (0, hc.d)()) && void 0 !== Df ? Df : Rc.j;
                  break;
                case "na":
                  Jf = (0, mc.c)(of.width, of.height);
                  break;
                case "Ea":
                  Jf = (0, Vc.g)(-(new Date).getTimezoneOffset());
                  break;
                case "ua":
                  Jf = null !== (zf = ff.fallbackReason) && void 0 !== zf ? zf : Rc.j;
                  break;
                case "Ca":
                  Jf = "ready";
                  break;
                case "wa":
                  Jf = (0, wE.getSoftwareRenderer)();
                  break;
                case "da":
                  Jf = (0, ic.d)();
                  break;
                case "ca":
                  Jf = (0, Mc.d)().replayState;
                  break;
                case "sa":
                  Jf = (0, Mc.d)().replaySelection;
                  break;
                case "Da":
                  Jf = null !== ff.shaderPackReach() ? "true" : "false";
                  break;
                case "za":
                  Jf = qc.shaderPackPage.presetLabel(null !== ff.shaderPackReach());
                  break;
                case "Ua":
                  Jf = null !== (uf = ff.shaderPackReach()) && void 0 !== uf && uf.sceneDepth ? "true" : "false";
                  break;
                case "Ja": {
                  const tf = ff.shaderPackReach();
                  Jf = null !== tf && void 0 !== tf && tf.sunShadow ? "all" : null !== tf && void 0 !== tf && tf.airShadow ? "air" : "none";
                  break
                }
                case "ra":
                  Jf = Wc.z;
                  break;
                case "Qa":
                  Jf = (0, Nc.m)();
                  break;
                case "Ya":
                  Jf = Zc.b;
                  break;
                case "aa": {
                  const tf = ff.PB();
                  Jf = null === tf ? Rc.j : String(tf);
                  break
                }
                case "Xa":
                case "oa":
                  Jf = Rc.j;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${Uf}`)
              }
              if (void 0 === Jf) throw new Error(`Metric ${Uf} has no value`);
              Xf[Uf] = Jf
            }
            return Xf
          }(this.shell, {
            cpuFrameMs: tf,
            refreshHz: If,
            cpuBottleneck: ef,
            frameIntervalCv: Lf,
            ...df
          }, sf, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), zf);
        if (Cf = this.shell.writeCmd, wf = uf.md, Uf = function(ff) {
            const tf = (0, TI.g)((0, ne.j)(ff)),
              If = new Uint8Array(of.xe.BYTES + tf.length);
            return new DataView(If.buffer).setUint16(0, ne.d.AnalyticsUpdate, !0), If.set(tf, of.xe.BYTES), If
          }(Xf), (0, ee.e)(), !Cf(of.q.Send, wf, Uf)) return this.unsentPage = zf, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Cf, wf, Uf;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Sc.c), (0, Nc.r)(Xf, "wasm", Df)
      }
    }
    var zs = If(65),
      us = If(1708),
      Xs = If(1494),
      os = If(1975),
      Cs = If(4418),
      ws = If(1204),
      Us = If(799),
      rs = If(40475),
      Ts = If(6974);
    const Os = new Set(["forward", "backward", "left", "right"].flatMap((ff => zs.o[ff]))),
      ks = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class Ks {
      constructor(ff) {
        this.deps = ff, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(ff, tf, If) {
        const bf = ls(ff, tf);
        !this.reported && null !== bf && this.deps.inTouchLayout() && (this.held.add(bf), this.keys.add(`${ff||"none"}/${tf}`), this.since ??= If)
      }
      keyUp(ff, tf) {
        const If = ls(ff, tf);
        null !== If && this.held.delete(If), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(ff) {
        if (this.reported || null === this.since) return;
        const tf = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === tf) return void this.releaseAll();
        if (ff - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, tf)), this.padInHold ||= this.deps.padActive(), ff - this.since < 1500) return;
        const If = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, If || this.stillHolds++, (If || this.stillHolds >= 3) && (this.reported = !0, this.deps.Vs({
          moved: If,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (If ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function ls(ff, tf) {
      if ("" !== ff) return Os.has(ff) ? ff : null;
      const If = tf.toLowerCase();
      return ks.has(If) ? If : null
    }

    function Bs() {
      const ff = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((ff => ff ? [ff.id.slice(0, 60)] : []));
      return ff.length > 0 ? ff.join(" | ") : "none"
    }

    function Qs(ff) {
      const tf = ff.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, Xs.logClientLineFromEveryPage)(tf, {
        ...(0, ws.c)(),
        client: "wasm",
        keys: ff.keys.slice(0, 120),
        holds: String(ff.holds),
        max_speed: ff.maxSpeed.toFixed(2),
        active_device: bf.c.get("activeInputDevice"),
        pads: Bs().slice(0, 160),
        pad_holds: String(ff.padHolds),
        focused: String(document.hasFocus()),
        site: Us.siteUsed,
        mobile: String((0, wE.isMobile)()),
        FE: (0, xc.e)(),
        android: String((0, Cs.d)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, Cs.g)(navigator.userAgent))
      })
    }

    function Ys(ff) {
      const tf = new Ks({
        speed: () => function(ff) {
          if (null === ff || void 0 === ff || !ff.isCoreRunning || !ff.localPlayerAlive()) return null;
          const tf = ff.api.apiView;
          return Math.hypot(of.y.localVel(tf, 0, 0), of.y.localVel(tf, 0, 2))
        }(ff()),
        inTouchLayout: () => bf.c.get("isTouchScreen") && "inGame" === bf.c.get("gameState") && !(0, os.l)(),
        joystickPushed: rs.g,
        padActive: us.i,
        Vs: Qs
      });
      let If = 0;
      const ef = () => {
          window.clearInterval(If), If = 0
        },
        Lf = ff => {
          ff.repeat || (0, Ts.g)(ff.target) || (tf.keyDown(ff.code, ff.key, performance.now()), tf.timing && 0 === If && (If = window.setInterval((() => {
            tf.sample(performance.now()), tf.done ? af() : tf.timing || ef()
          }), 100)))
        },
        nf = ff => {
          tf.keyUp(ff.code, ff.key)
        },
        Ef = () => {
          tf.releaseAll()
        };
      window.addEventListener("keydown", Lf, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", nf, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", Ef);
      const af = () => {
        ef(), window.removeEventListener("keydown", Lf, {
          capture: !0
        }), window.removeEventListener("keyup", nf, {
          capture: !0
        }), window.removeEventListener("blur", Ef)
      };
      return af
    }
    var As = If(43142);

    function Ss(ff, tf, If) {
      const bf = new Map;
      return function(ff, tf, If) {
        var bf, ef, Lf, nf, Ef, af, df;
        const sf = (0, As.c)(ff, tf, If[0], If[1], If[2]),
          Df = sf ? null !== (bf = sf.textCell) && void 0 !== bf ? bf : sf.rect.anchor : If,
          zf = tf(Df[0], Df[1], Df[2]);
        return {
          pos: [If[0], If[1], If[2]],
          noticeboardSpan: sf && {
            width: sf.rect.width,
            height: sf.rect.height
          },
          text: null !== (ef = null === zf || void 0 === zf || null === (Lf = zf.persisted) || void 0 === Lf || null === (nf = Lf.shared) || void 0 === nf ? void 0 : nf.text) && void 0 !== ef ? ef : "",
          textSize: null !== (Ef = null === zf || void 0 === zf || null === (af = zf.persisted) || void 0 === af || null === (df = af.shared) || void 0 === df ? void 0 : df.textSize) && void 0 !== Ef ? Ef : null
        }
      }(((ff, If, bf) => tf.Rc(ff, If, bf)), ((tf, If, ef) => {
        const Lf = `${tf},${If},${ef}`;
        return bf.has(Lf) || bf.set(Lf, (0, Wb.b)(ff, tf, If, ef)), bf.get(Lf)
      }), If)
    }

    function Vs(ff) {
      if (ff === Kn.b) return 0;
      const tf = (0, An.e)(ff);
      if (void 0 !== tf && tf <= XL.MAX_BLOCK_ID) return tf;
      const If = (0, An.e)(ff.split("|")[0]);
      if (void 0 !== If && If <= XL.MAX_BLOCK_ID && (0, XL.rootMetaDescOf)(If) === ff) return If;
      throw new Error(`Invalid block name. You sent ${ff}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var Rs = If(42054);

    function Ps(ff) {
      const tf = null !== ff && 0 !== (of.y.playerFlags(ff.api.apiView, 0) & of.fe.CursorAim);
      tf !== (0, Rs.i)() && (0, Rs.G)(tf, null !== ff)
    }

    function ys(ff) {
      return (0, AL.b)(SL.G, ff)
    }
    var ms = If(42253);
    const hs = new class {
      constructor(ff) {
        this.importGame = ff, this.loads = new Map, this.loaded = new Map
      }
      load(ff) {
        const tf = (0, Lf.Tb)(ff);
        if (!nf.has(tf)) return Promise.resolve(void 0);
        let If = this.loads.get(tf);
        return If || (If = this.importGame(tf).then((ff => {
          const If = ff.default;
          if ("function" !== typeof If) throw new Error(`${tf}'s client code has no default-exported factory`);
          return this.loaded.set(tf, If), If
        })).catch((ff => {
          throw this.loads.delete(tf), ff
        })), this.loads.set(tf, If)), If
      }
      loadedFactory(ff) {
        const tf = (0, Lf.Tb)(ff);
        if (!nf.has(tf)) return;
        const If = this.loaded.get(tf);
        if (!If) throw new Error(`${tf}'s client code started before it loaded`);
        return If
      }
    }((ff => If(52847)(`./${ff}/${ff}Client`)));
    let vs = null,
      Ns = null;
    async function Gs(ff) {
      vs ??= Promise.all([If.e(126), If.e(37)]).then((() => If(64086))).then((ff => {
        Ns = ff.createDefaultClientPlugins
      }), (ff => {
        throw vs = null, ff
      })), await Promise.all([hs.load(ff), vs])
    }

    function Zs(ff) {
      ff.load(new xb(Dn, new Xn))
    }
    let xs = !1;
    const is = new WeakMap;

    function Ms(ff) {
      try {
        ff()
      } catch (tf) {
        console.error("[bloxd-wasm-client] a session-end step failed", tf)
      }
    }

    function Ws(ff, tf) {
      ! function() {
        var ff, tf;
        an.Howler.volume();
        const If = an.Howler;
        null === (ff = If._autoResume) || void 0 === ff || ff.call(If), null === (tf = If._autoSuspend) || void 0 === tf || tf.call(If)
      }();
      const If = new Tf(tf.core, tf.memory, tf.audio);
      let Lf;
      try {
        Lf = new hn(If, tf.options)
      } catch (zf) {
        return ff.crash(Nn.G, zf), null
      }(0, df.h)(vn(If, Lf));
      const nf = new tc({
        running: ff,
        api: If,
        core: tf.core,
        memory: tf.memory,
        staleOr: tf.staleOr,
        reportFault: tf.reportReplayFault,
        options: tf.options,
        sessionInfo: tf.sessionInfo,
        replayShaderPack: tf.replayShaderPack
      });
      (0, oL.w)();
      const Df = new FL({
        api: If,
        tables: Lf,
        sessionInfo: tf.sessionInfo,
        gameFactory: ff => hs.loadedFactory(ff),
        defaultPlugins: (ff, tf, If, bf) => {
          if (null === Ns) throw new Error("The default plugins started before they loaded");
          return Ns(ff, tf, If, bf)
        },
        serverOptions: tf.options,
        onNetEvent: ff => {
          nf.netEvent(ff), tf.onNetEvent(ff)
        },
        playSound: (ff, If, bf, ef, Lf, nf, Ef) => tf.audio.playGame(ff, If, bf, ef, Lf, nf, Ef),
        preloadSounds: ff => {
          tf.audio.preload(Pb(ff))
        },
        onSessionEnd: () => {
          Ms(ef.l), Ms(On), Ms((() => {
            bf.c.set({
              openInGameMenuName: null
            })
          })), Ms((() => {
            tf.audio.endSession()
          }))
        },
        beforeWrite: tf.beforeWrite,
        beforeOp: tf.beforeOp,
        cameraScreen: Tn,
        showCameraFacing: kn,
        reportCameraFault: tf.reportCameraFault,
        onEventOverflow: tf.onEventOverflow,
        screenBandY: af.i,
        replayEntities: nf.entityHooks,
        hasPackModel: tf.hasPackModel,
        connectionSuspended: tf.connectionSuspended
      });
      return Df.attach(ff), is.set(Df, nf), In(Df.items, tf.audio), tf.audio.preload(Pb(nn)),
        function(ff) {
          ff.setClientFreeCameraGrant("isDev", !1);
          const tf = tf => {
            ff.setClientFreeCameraGrant("hasDeveloperRank", tf.playerHasRank("developer"))
          };
          gs.set(ff, (0, Ef.g)("userContextUpdated", tf))
        }(Df), xs || (xs = !0, (0, Ef.g)("appManagerUpdated|openInGameMenuName", (ff => {
          !ff && (0, sf.n)().includes(sf.e) && (0, sf.o)(sf.e)
        }))), Df
    }

    function qs(ff) {
      try {
        ff.closeGame()
      } finally {
        var tf, If;
        null === (tf = is.get(ff)) || void 0 === tf || tf.stop(), is.delete(ff), null === (If = gs.get(ff)) || void 0 === If || If(), gs.delete(ff)
      }
    }
    const gs = new WeakMap
  },
  42061: (ff, tf, If) => {
    If.d(tf, {
      b: () => Of,
      c: () => zf,
      g: () => Jf,
      j: () => Tf,
      n: () => rf,
      o: () => kf
    });
    var bf = If(842),
      ef = If(22),
      Lf = If(28),
      nf = If(5262),
      Ef = If(1490),
      af = If(37282),
      df = If(965),
      sf = If(99),
      Df = If(839);

    function zf() {
      var ff;
      const tf = (0, nf.I)(),
        If = function(ff, tf) {
          return {
            sampleCount: ff.antiAliasing ? 4 : 1,
            n: (0, nf.v)(ff.pixelScale, tf),
            pixelated: (0, nf.r)(ff.pixelSmoothing)
          }
        }(ef.c.get("clientEscMenuOptions"), tf);
      return If.sampleCount > 1 && (0, af.d)() && (If.sampleCount = 1), If.n = null !== (ff = (0, af.p)()) && void 0 !== ff ? ff : If.n, bf.i.includes((0, sf.getSoftwareRenderer)()) && (If.sampleCount = 1, If.n = Math.max(If.n, (0, nf.v)(Df.p.pixelScale, tf))), If
    }
    let uf = null,
      Xf = null;
    const of = new Set;
    let Cf = null;

    function wf() {
      for (const ff of of) ff()
    }

    function Uf() {
      if (null === uf) {
        const ff = document.createElement("div");
        ff.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ff.setAttribute("aria-hidden", "true"), document.body.append(ff), Xf = ff, uf = new nf.d(ff, wf)
      }
      return uf
    }

    function Jf(ff) {
      const tf = (0, nf.l)(),
        [If, bf] = Uf().size(tf);
      return (0, nf.i)(If, bf, tf, ff.n)
    }

    function rf(ff) {
      var tf, If, bf, ef;
      const Lf = (0, nf.l)(),
        [af, df] = Uf().size(Lf);
      if (af <= 0 || df <= 0) return null;
      const sf = (0, nf.i)(af, df, Lf, zf().n);
      return (0, nf.g)(ff, sf), ff.style.left = `${null!==(tf=null===(If=Cf)||void 0===If?void 0:If.rect.left)&&void 0!==tf?tf:0}px`, ff.style.top = `${null!==(bf=null===(ef=Cf)||void 0===ef?void 0:ef.rect.top)&&void 0!==bf?bf:0}px`, (0, Ef.ab)(ff.style, Cf), sf
    }

    function Tf(ff) {
      Cf = ff, Uf(), (0, Ef.V)(Xf.style, ff, ""), wf()
    }

    function Of(ff, tf) {
      ff.style.imageRendering = (0, nf.M)(tf.pixelated)
    }

    function kf(ff, tf) {
      const If = (0, Lf.g)("appManagerUpdated|clientEscMenuOptions", (() => {
          Of(ff, zf()), tf()
        })),
        bf = (0, af.z)(tf),
        ef = (0, df.m)(tf);
      return Uf(), of.add(tf), () => {
        If(), bf(), ef(), of.delete(tf)
      }
    }
  },
  42122: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      f: () => rf,
      j: () => af,
      m: () => lf,
      p: () => Df,
      t: () => Kf,
      u: () => Qf,
      x: () => Yf
    });
    var bf = If(3091);
    const ef = 8388608,
      Lf = 1e3,
      nf = 3e4;
    class Ef extends Error {
      constructor(ff, tf, If) {
        super(`${"fetch"===ff?"fetching":"decoding"} ${tf} failed`, If), this.stage = ff, this.source = tf, this.name = "ShellImageError"
      }
    }
    async function af(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bf.D,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return zf(await df(ff, tf), "string" === typeof ff ? ff : null, If)
    }
    async function df(ff, tf) {
      if ("string" !== typeof ff) return ff;
      try {
        return await tf(ff)
      } catch (If) {
        throw new Ef("fetch", ff, {
          cause: If
        })
      }
    }
    let sf = null;

    function Df(ff) {
      sf = ff
    }
    async function zf(ff, tf, If) {
      const bf = sf,
        ef = null === bf ? 0 : performance.now();
      let Lf, nf = 0;
      try {
        const tf = new Blob([ff.slice()], {
            type: "image/png"
          }),
          ef = createImageBitmap(tf, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: If
          });
        nf = null === bf ? 0 : performance.now(), Lf = await ef
      } catch (af) {
        throw new Ef("decode", null !== tf && void 0 !== tf ? tf : `${ff.byteLength} bytes`, {
          cause: af
        })
      }
      if (null !== bf) try {
        bf({
          url: tf,
          bytes: ff.byteLength,
          width: Lf.width,
          height: Lf.height,
          startMs: ef,
          returnedMs: nf,
          resolvedMs: performance.now()
        })
      } catch (df) {
        console.warn("an image decode listener threw", df)
      }
      return Lf
    }
    let uf = null;
    const Xf = new Map;
    let of = 1;
    const Cf = new Map,
      wf = new Map,
      Uf = new Map;
    let Jf = null;

    function rf(ff) {
      var tf;
      if (uf = ff, null !== ff) {
        null === (tf = ff.Dp) || void 0 === tf || tf.call(ff, kf);
        for (const [tf, If] of Xf) Tf(ff, tf, If);
        Xf.clear()
      }
    }

    function Tf(ff, tf, If) {
      Cf.has(tf) && void 0 !== ff.Bp ? ff.Bp(tf, If) : ff.Xp(tf, If)
    }

    function Of(ff, tf) {
      uf ? Tf(uf, ff, tf) : Xf.set(ff, tf)
    }

    function kf(ff) {
      const tf = Cf.get(ff);
      void 0 === tf || tf.decoding || (tf.decoding = !0, zf(tf.bytes, tf.url, tf.orientation).then((If => {
        tf.decoding = !1, Cf.get(ff) === tf ? (tf.failures = 0, Of(ff, If)) : If.close()
      }), (If => {
        tf.decoding = !1, tf.failures++, 1 === tf.failures && console.warn(`shellImages: decoding image ${ff} again failed; trying again until it decodes`, If), setTimeout((() => {
          kf(ff)
        }), Math.min(Lf * 2 ** (tf.failures - 1), nf))
      })))
    }

    function Kf(ff) {
      const tf = of ++;
      return Of(tf, ff), tf
    }
    async function lf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bf.D,
        ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Lf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Lf && "string" === typeof tf && function() {
          if (null === Jf) {
            if ("undefined" === typeof window) return !1;
            let ff = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === ff) try {
              ff = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Jf = "off" !== ff
          }
          return Jf
        }()) {
        const bf = function(ff, tf, If, bf) {
          const ef = `${If} ${ff}`,
            Lf = wf.get(ef);
          if (void 0 === Lf) {
            const Lf = {
              key: ef,
              holders: new Set([bf]),
              loaded: Bf(ff, tf, If, !0)
            };
            return wf.set(ef, Lf), Lf.loaded.then((ff => {
              Uf.set(ff.id, Lf)
            }), (() => {
              wf.get(ef) === Lf && wf.delete(ef)
            })), Lf.loaded
          }
          if (Lf.holders.has(bf)) return null;
          return Lf.holders.add(bf), Lf.loaded.catch((() => Bf(ff, tf, If, !0)))
        }(tf, If, ef, ff);
        if (null !== bf) return bf
      }
      return Bf(tf, If, ef, Lf)
    }
    async function Bf(ff, tf, If, bf) {
      const Lf = "string" === typeof ff ? ff : null,
        nf = await df(ff, tf),
        Ef = await zf(nf, Lf, If),
        {
          width: af,
          height: sf
        } = Ef,
        Df = of ++;
      return bf && af * sf * 4 >= ef && Cf.set(Df, {
        bytes: nf.slice(),
        url: Lf,
        orientation: If,
        decoding: !1,
        failures: 0
      }), Of(Df, Ef), {
        id: Df,
        width: af,
        height: sf
      }
    }

    function Qf(ff, tf) {
      const If = Uf.get(tf);
      void 0 !== If && (!If.holders.delete(ff) || If.holders.size > 0) || Af(tf)
    }

    function Yf(ff) {
      const tf = Uf.get(ff);
      void 0 !== tf && tf.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ff} is shared: releaseHeldImage releases it once its last holder does`) : Af(ff)
    }

    function Af(ff) {
      var tf;
      const If = Uf.get(ff);
      void 0 !== If && (Uf.delete(ff), wf.get(If.key) === If && wf.delete(If.key)), Cf.delete(ff);
      const bf = Xf.get(ff);
      if (bf) return bf.close(), void Xf.delete(ff);
      null === (tf = uf) || void 0 === tf || tf.Qp(ff)
    }
  },
  37057: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      d: () => Ef,
      f: () => nf,
      h: () => ef,
      k: () => bf
    });
    const bf = {
        default: {
          type: "earth",
          vertexTint: [137, 207, 240]
        },
        gloomy: {
          type: "custom",
          nx: "/textures/skyBoxes/gloomy/_nx.jpg",
          ny: "/textures/skyBoxes/gloomy/_ny.jpg",
          nz: "/textures/skyBoxes/gloomy/_nz.jpg",
          px: "/textures/skyBoxes/gloomy/_px.jpg",
          py: "/textures/skyBoxes/gloomy/_py.jpg",
          pz: "/textures/skyBoxes/gloomy/_pz.jpg"
        },
        interstellar: {
          type: "custom",
          nx: "/textures/skyBoxes/interstellar/_nx.jpg",
          ny: "/textures/skyBoxes/interstellar/_ny.jpg",
          nz: "/textures/skyBoxes/interstellar/_nz.jpg",
          px: "/textures/skyBoxes/interstellar/_px.jpg",
          py: "/textures/skyBoxes/interstellar/_py.jpg",
          pz: "/textures/skyBoxes/interstellar/_pz.jpg"
        },
        space_blue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_blue/_nx.jpg",
          ny: "/textures/skyBoxes/space_blue/_ny.jpg",
          nz: "/textures/skyBoxes/space_blue/_nz.jpg",
          px: "/textures/skyBoxes/space_blue/_px.jpg",
          py: "/textures/skyBoxes/space_blue/_py.jpg",
          pz: "/textures/skyBoxes/space_blue/_pz.jpg"
        },
        space_lightblue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_lightblue/_nx.jpg",
          ny: "/textures/skyBoxes/space_lightblue/_ny.jpg",
          nz: "/textures/skyBoxes/space_lightblue/_nz.jpg",
          px: "/textures/skyBoxes/space_lightblue/_px.jpg",
          py: "/textures/skyBoxes/space_lightblue/_py.jpg",
          pz: "/textures/skyBoxes/space_lightblue/_pz.jpg"
        },
        space_red: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red/_nx.jpg",
          ny: "/textures/skyBoxes/space_red/_ny.jpg",
          nz: "/textures/skyBoxes/space_red/_nz.jpg",
          px: "/textures/skyBoxes/space_red/_px.jpg",
          py: "/textures/skyBoxes/space_red/_py.jpg",
          pz: "/textures/skyBoxes/space_red/_pz.jpg"
        },
        underwater: {
          type: "custom",
          nx: "/textures/skyBoxes/underwater/water.jpg",
          ny: "/textures/skyBoxes/underwater/water.jpg",
          nz: "/textures/skyBoxes/underwater/water.jpg",
          px: "/textures/skyBoxes/underwater/water.jpg",
          py: "/textures/skyBoxes/underwater/water.jpg",
          pz: "/textures/skyBoxes/underwater/water.jpg"
        },
        starry: {
          type: "custom",
          nx: "/textures/skyBoxes/starry/_nx.jpg",
          ny: "/textures/skyBoxes/starry/_ny.jpg",
          nz: "/textures/skyBoxes/starry/_nz.jpg",
          px: "/textures/skyBoxes/starry/_px.jpg",
          py: "/textures/skyBoxes/starry/_py.jpg",
          pz: "/textures/skyBoxes/starry/_pz.jpg"
        },
        space_red_2: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red_2/_nx.jpg",
          ny: "/textures/skyBoxes/space_red_2/_ny.jpg",
          nz: "/textures/skyBoxes/space_red_2/_nz.jpg",
          px: "/textures/skyBoxes/space_red_2/_px.jpg",
          py: "/textures/skyBoxes/space_red_2/_py.jpg",
          pz: "/textures/skyBoxes/space_red_2/_pz.jpg"
        },
        space_white: {
          type: "custom",
          nx: "/textures/skyBoxes/space_white/_nx.jpg",
          ny: "/textures/skyBoxes/space_white/_ny.jpg",
          nz: "/textures/skyBoxes/space_white/_nz.jpg",
          px: "/textures/skyBoxes/space_white/_px.jpg",
          py: "/textures/skyBoxes/space_white/_py.jpg",
          pz: "/textures/skyBoxes/space_white/_pz.jpg"
        }
      },
      ef = "/textures/dayNight/sun.png",
      Lf = "/textures/dayNight/moon.png",
      nf = "/textures/dayNight/stars",
      Ef = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  44205: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      g: () => Lf,
      i: () => Ef,
      j: () => nf,
      l: () => df
    });
    const bf = 64,
      ef = 8e3,
      Lf = 20,
      nf = 10,
      Ef = 5e3,
      af = Ef + 3e3;

    function df(ff, tf) {
      const If = JSON.stringify(tf);
      return 0 === ff.length || ff.length > bf || If.length > ef ? (console.error(`Not sending game message ${JSON.stringify(ff.slice(0,bf))}: its type must be 1-${bf} characters and its data's JSON at most ${ef} (${If.length})`), null) : {
        Oc: ff,
        kc: If
      }
    }
  },
  52847: (ff, tf, If) => {
    var bf = {
      "./bedwars/bedwarsClient": [64147, 201, 135, 11],
      "./bridgeBattle/bridgeBattleClient": [64264, 12],
      "./buildAFactory2/buildAFactory2Client": [64270, 101, 98, 100, 102, 99, 194, 13],
      "./carDash/carDashClient": [64315, 102, 14],
      "./classic/classicClient": [64318, 15],
      "./classic/smp2/smp2Client": [64321, 16],
      "./clutch/clutchClient": [64340, 17],
      "./containmentBreach/containmentBreachClient": [64344, 18],
      "./cooking/cookingClient": [64493, 19],
      "./defusal/defusalClient": [64497, 20],
      "./frontline/frontlineClient": [64506, 101, 98, 100, 102, 99, 252, 21],
      "./goalRush/goalRushClient": [64533, 22],
      "./greenville/greenvilleClient": [64538, 193, 237, 23],
      "./hideseek/hideseekClient": [64618, 24],
      "./luckyBedwars/luckyBedwarsClient": [64620, 25],
      "./murderMystery/murderMysteryClient": [64624, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [64629, 27],
      "./oneBlock/oneBlockClient": [64632, 28],
      "./plots/plotsClient": [64646, 318, 194, 29],
      "./pvpCiv/pvpCivClient": [64720, 30],
      "./secretSanta/secretSantaClient": [64724, 193, 31],
      "./shooting/shootingClient": [64733, 135, 252, 32],
      "./skyIslands/skyIslandsClient": [64736, 33],
      "./skyblock/skyblockClient": [64745, 101, 287, 126, 237, 34],
      "./snowballForts/snowballFortsClient": [64838, 193, 35],
      "./tsunami/tsunamiClient": [64847, 36]
    };

    function ef(ff) {
      if (!If.o(bf, ff)) return Promise.resolve().then((() => {
        var tf = new Error("Cannot find module '" + ff + "'");
        throw tf.code = "MODULE_NOT_FOUND", tf
      }));
      var tf = bf[ff],
        ef = tf[0];
      return Promise.all(tf.slice(1).map(If.e)).then((() => If(ef)))
    }
    ef.keys = () => Object.keys(bf), ef.id = 52847, ff.exports = ef
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);