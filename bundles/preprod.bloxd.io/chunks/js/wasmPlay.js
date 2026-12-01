export const id = 80;
export const ids = [80];
export const modules = {
  42223: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      h: () => oF
    });
    const HF = "The world isn't loaded, so no blocks can be seen.",
      oF = "The world isn't loaded, so nothing in it can be seen."
  },
  5912: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF
    });
    var HF = pF(20),
      oF = pF(23),
      vF = pF(1433),
      WF = pF(4155);
    const tF = 3e4,
      KF = 1e3;

    function zF() {
      return "visible" === document.visibilityState && "inGame" === HF.e.get("gameState") && (0, vF.o)()
    }

    function CF(FF, jF) {
      (0, WF.u)() || function(FF, jF, pF) {
        let HF = 0;
        const oF = setInterval((() => {
          jF() && (HF += KF, HF >= FF && (clearInterval(oF), pF()))
        }), KF)
      }(tF, zF, (() => {
        jF().then((() => {
          FF(`saved for the player after ${tF/1e3} s of play`), (0, WF.H)(), oF.l.Hq("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  35872: (FF, jF, pF) => {
    function HF(FF, jF) {
      return 0 === FF.length ? 0 : FF[Math.min(FF.length - 1, Math.floor(jF * FF.length))]
    }

    function oF(FF) {
      return FF.toFixed(1)
    }
    pF.d(jF, {
      c: () => oF,
      d: () => HF
    })
  },
  40266: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => zF,
      f: () => CF,
      j: () => DF,
      n: () => RF,
      q: () => JF
    });
    var HF = pF(5912),
      oF = pF(35872),
      vF = pF(4155);
    const WF = 20,
      tF = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "Nq", "jobMs"];

    function KF(FF) {
      return [...FF].sort(((FF, jF) => FF - jF))
    }
    const zF = [];

    function CF(FF, jF, pF) {
      return `${FF},${jF},${pF}`
    }
    class qF {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(FF, jF) {
        var pF;
        const HF = null !== (pF = this.pending.get(FF)) && void 0 !== pF ? pF : [];
        HF.push({
          editAt: jF,
          meshJobId: 0
        }), this.pending.set(FF, HF)
      }
      frame(FF) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, FF - this.lastFrameAt)), this.lastFrameAt = FF, this.frames++, FF - this.windowStart >= 1e3 && this.summarise(FF)
      }
      sent(FF, jF, pF, HF, oF, vF, WF) {
        this.jobs.set(jF, {
          sentAt: WF,
          receivedAt: 0,
          ahead: pF,
          inFlight: HF,
          Nq: oF,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, pF), this.maxCapacity = Math.max(this.maxCapacity, oF);
        for (const KF of null !== (tF = this.pending.get(FF)) && void 0 !== tF ? tF : []) {
          var tF;
          vF.includes(KF.meshJobId) || (KF.meshJobId = jF)
        }
      }
      received(FF, jF, pF) {
        const HF = this.jobs.get(FF);
        void 0 !== HF && (this.roundTrips.push(pF - HF.sentAt), HF.receivedAt = pF, HF.jobMs = jF)
      }
      failed(FF) {
        this.jobs.delete(FF)
      }
      reassign(FF, jF, pF) {
        this.jobs.delete(jF);
        for (const oF of null !== (HF = this.pending.get(FF)) && void 0 !== HF ? HF : []) {
          var HF;
          oF.meshJobId === jF && (oF.meshJobId = pF)
        }
      }
      applied(FF, jF, pF) {
        const HF = this.jobs.get(jF);
        this.jobs.delete(jF), void 0 !== HF && this.show(FF, HF, pF, (FF => FF.meshJobId === jF))
      }
      emptied(FF, jF) {
        const pF = {
          sentAt: jF,
          receivedAt: jF,
          ahead: 0,
          inFlight: 0,
          Nq: 0,
          jobMs: 0
        };
        this.show(FF, pF, jF, (() => !0))
      }
      show(FF, jF, pF, HF) {
        const oF = this.pending.get(FF);
        if (!oF) return;
        const vF = oF.filter((oF => !HF(oF) || (this.record(FF, oF.editAt, jF, pF), !1)));
        vF.length > 0 ? this.pending.set(FF, vF) : this.pending.delete(FF)
      }
      qq(FF) {
        this.reported += FF, this === iF && this.reported >= WF && null !== lF && (lF(), lF = null)
      }
      record(FF, jF, pF, HF) {
        const oF = {
          totalMs: HF - jF,
          slotMs: pF.sentAt - jF,
          workerMs: pF.receivedAt - pF.sentAt,
          applyMs: HF - pF.receivedAt,
          ahead: pF.ahead,
          inFlight: pF.inFlight,
          Nq: pF.Nq,
          jobMs: pF.jobMs
        };
        if (this.edits[this.nextEdit] = oF, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(oF.totalMs), this.qq(1), oF.totalMs < 100 || ++this.outliers > 5) return;
        const WF = FF => Math.round(FF);
        (0, vF.m)("remesh", `slow edit (${FF}) shown in ${WF(oF.totalMs)} ms: slot ${WF(oF.slotMs)}, worker ${WF(oF.workerMs)} (${oF.ahead} ahead, ${oF.inFlight}/${oF.Nq} in flight; job ${WF(oF.jobMs)}), apply ${WF(oF.applyMs)}`)
      }
      summarise(FF) {
        const jF = (FF - this.windowStart) / 1e3;
        for (const [pF, HF] of this.pending) {
          const jF = HF.filter((jF => FF - jF.editAt <= 1e4));
          this.gaveUp += HF.length - jF.length, this.qq(HF.length - jF.length), jF.length > 0 ? this.pending.set(pF, jF) : this.pending.delete(pF)
        }
        for (const [pF, HF] of this.jobs) FF - HF.sentAt > (HF.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(pF);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const FF = KF(this.roundTrips),
            pF = KF(this.windowEdits),
            HF = Math.max(0, this.outliers - 5);
          (0, vF.m)("remesh", `${Math.round(this.frames/jF)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,oF.d)(FF,.5))} max ${Math.round((0,oF.d)(FF,1))} ms | ${pF.length} edits shown, p50 ${Math.round((0,oF.d)(pF,.5))} max ${Math.round((0,oF.d)(pF,1))} ms${HF>0?`, ${HF} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = FF, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const FF = tF.map((FF => {
          const jF = KF(this.edits.map((jF => jF[FF])));
          return `${FF}: p50 ${Math.round((0,oF.d)(jF,.5))} p90 ${Math.round((0,oF.d)(jF,.9))} max ${Math.round((0,oF.d)(jF,1))}`
        }));
        return [`${this.edits.length} edits`, ...FF].join("\n")
      }
      dump() {
        const FF = this.edits.map((FF => tF.map((jF => Math.round(10 * FF[jF]) / 10)).join(",")));
        return [this.stats(), tF.join(","), ...FF].join("\n")
      }
    }
    class gF {
      constructor(FF, jF) {
        this.log = FF, this.Lg = jF
      }
      edit(FF, jF, pF) {
        const [HF, oF, vF] = this.Lg.fq.NoF(FF, jF, pF), WF = this.Lg.fq.Es.ds(HF, oF, vF);
        WF && WF.fs && this.log.edit(CF(HF, oF, vF), performance.now())
      }
      sent(FF, jF, pF, HF, oF) {
        this.log.sent(CF(FF.i, FF.j, FF.k), jF, pF, HF, oF, zF, performance.now())
      }
      received(FF) {
        this.log.received(FF.meshJobId, FF.jobMs, performance.now())
      }
      failed(FF) {
        this.log.failed(FF)
      }
      applied(FF, jF) {
        this.log.applied(CF(FF.i, FF.j, FF.k), jF, performance.now())
      }
    }
    let iF = null,
      lF = null,
      sF = !1,
      ZF = null;

    function yF() {
      return new Promise((FF => {
        null !== iF && iF.reported >= WF ? FF() : lF = FF
      }))
    }

    function JF() {
      const FF = new qF;
      return iF = FF, (0, vF.l)("remesh", (() => FF.dump())), (0, vF.e)("remeshStats", (() => {
        console.log(FF.stats())
      })), sF || (sF = !0, (0, HF.b)((FF => {
        (0, vF.m)("remesh", FF)
      }), yF)), FF
    }

    function RF(FF) {
      const jF = JF();
      ZF = new gF(jF, FF), FF.vY.meshProbe = ZF, FF.on("beforeRender", (() => {
        jF.frame(performance.now())
      }))
    }

    function DF(FF, jF, pF) {
      var HF;
      null === (HF = ZF) || void 0 === HF || HF.edit(FF, jF, pF)
    }
  },
  35919: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    const HF = new Set(["chunkBorders"])
  },
  39103: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => HF
    });
    const HF = 3,
      oF = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36108: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      f: () => oF,
      i: () => qF
    });
    var HF = pF(1777);

    function oF(FF) {
      var jF;
      return {
        ...tF.store,
        yaw: tF.store.yaw + (null !== (jF = HF.c[FF].previewYaw) && void 0 !== jF ? jF : 0)
      }
    }
    const vF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      WF = {
        ...vF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      tF = {
        player: vF,
        store: WF,
        showcase: {
          ...WF,
          target: [0, 1.9, 0]
        }
      };

    function KF(FF, jF) {
      FF instanceof Promise ? FF.then(jF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : jF(FF)
    }
    class zF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var jF;
        this.view = FF, null === (jF = this.opened) || void 0 === jF || jF.show(FF)
      }
      resize(FF, jF) {
        var pF;
        this.size = {
          width: FF,
          height: jF
        }, null === (pF = this.opened) || void 0 === pF || pF.resize(FF, jF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class CF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, jF;
        return null !== (FF = null === (jF = this.opened) || void 0 === jF ? void 0 : jF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, jF) {
        var pF;
        null === (pF = this.opened) || void 0 === pF || pF.setCosmetic(FF, jF)
      }
      setNametag(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setNametag(FF)
      }
      playEmote(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.playEmote(FF)
      }
      setOrbit(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var jF;
        await this.ready, await (null === (jF = this.opened) || void 0 === jF ? void 0 : jF.untilDrawn(FF))
      }
      resize() {
        for (var FF, jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        this.size = pF, null === (FF = this.opened) || void 0 === FF || FF.resize(...pF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const qF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(FF) {
        return new zF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new zF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new zF(this.current().openMobLineup(FF))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, jF) {
        return new CF(this.current().openCharacter(FF, jF))
      }
    }
  },
  41664: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => qF,
      d: () => gF
    });
    var HF = pF(147),
      oF = pF(175),
      vF = pF(1702),
      WF = pF(2038),
      tF = pF(1712),
      KF = pF(38862),
      zF = pF(708),
      CF = pF(4088);

    function qF(FF) {
      (0, WF.reportClientError)("matchmake_failed", FF, HF.j[HF.j.SHADER_PACK])
    }
    async function gF(FF, jF) {
      var pF;
      const HF = null === (pF = await CF.shaderPackPage.preload()) || void 0 === pF ? void 0 : pF.listing,
        WF = (0, KF.e)();
      HF && null !== WF && await tF.e.reportShaderPackSession(FF, {
        packId: HF.packId,
        sourceHash: HF.sourceHash,
        game: (0, vF.g)(jF, oF.w, "other"),
        playSessionId: WF,
        visitSessionId: (0, zF.getVisitSessionId)()
      })
    }
  },
  35964: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(1451);

    function oF() {
      var FF, jF;
      return null !== (FF = null === (jF = screen.orientation) || void 0 === jF ? void 0 : jF.type) && void 0 !== FF ? FF : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const vF = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && oF() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = oF(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, HF.es)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const FF of this.resizers) FF()
          }
        }), 1e3)
      }
      heldSizer(FF) {
        let jF = !1;
        return () => {
          if (jF && this.isHeld()) return null;
          const pF = FF();
          return jF ||= null !== pF, pF
        }
      }
      onRelease(FF) {
        return this.resizers.add(FF), () => {
          this.resizers.delete(FF)
        }
      }
    }
  },
  10531: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      d: () => oF
    });
    let HF = Promise.resolve();

    function oF(FF) {
      HF = FF
    }

    function vF() {
      return HF
    }
  },
  43602: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      f: () => zF,
      j: () => KF
    });
    var HF = pF(2021);
    const oF = 33177600,
      vF = 3e4;
    let WF = !1;

    function tF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: tF = 1,
        type: KF = "image/png",
        quality: zF
      } = HF;
      return FF.Oq() ? WF ? Promise.reject(new Error("A screenshot is already being taken")) : (WF = !0, new Promise(((HF, CF) => {
        let qF, gF = 2,
          iF = null;
        const lF = () => {
          var jF;
          WF = !1, null === (jF = iF) || void 0 === jF || jF(), clearTimeout(qF);
          try {
            FF.restoreSize()
          } catch (pF) {
            console.error("A screenshot couldn't size the canvas back", pF)
          }
        };
        qF = setTimeout((() => {
          lF(), CF(new Error("No frame was drawn to capture"))
        }), vF);
        try {
          const HF = function(FF, jF, pF) {
            const HF = Math.max(1, FF),
              vF = Math.max(1, jF),
              WF = Math.min(1, pF / Math.max(HF, vF), Math.sqrt(oF / (HF * vF)));
            return {
              width: Math.max(1, Math.floor(HF * WF)),
              height: Math.max(1, Math.floor(vF * WF))
            }
          }(jF, pF, FF.maxTextureSize);
          FF.resize(HF.width, HF.height, tF * HF.width / Math.max(1, jF))
        } catch (sF) {
          return lF(), void CF(sF)
        }
        iF = FF.onFrameDrawn((() => {
          if (gF--, gF > 0) return;
          const {
            canvas: jF
          } = FF, pF = {
            width: jF.width,
            height: jF.height
          };
          try {
            "toBlob" in jF ? jF.toBlob((FF => {
              FF ? HF({
                blob: FF,
                ...pF
              }) : CF(new Error("The canvas gave no image"))
            }), KF, zF) : jF.convertToBlob({
              type: KF,
              quality: zF
            }).then((FF => {
              HF({
                blob: FF,
                ...pF
              })
            }), CF)
          } catch (sF) {
            CF(sF)
          } finally {
            lF()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function KF(FF) {
      return FF.Oq() ? new Promise(((jF, pF) => {
        let HF;
        const oF = FF.onFrameDrawn((() => {
          oF(), clearTimeout(HF), createImageBitmap(FF.canvas).then(jF, pF)
        }));
        HF = setTimeout((() => {
          oF(), pF(new Error("No frame was drawn to take"))
        }), vF)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function zF(FF, jF, pF) {
      try {
        const oF = await tF(FF, jF, pF);
        (0, HF.d)(oF.blob, `bloxd-screenshot-${oF.width}x${oF.height}-${Date.now()}.png`)
      } catch (oF) {
        console.error("Error taking screenshot:", oF)
      }
    }
  },
  39998: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    const HF = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  41597: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(344),
      oF = pF(121),
      vF = pF(29);

    function WF() {
      vF.j.setItem(HF.Lb, vF.j.getItem(HF.Lb) + 1), (0, oF.is99NightsCrazyGamesBundle)() && vF.j.setItem(HF.Kb, vF.j.getItem(HF.Kb) + 1)
    }
  },
  35945: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => oF
    });
    let HF = null;

    function oF() {
      HF = performance.now()
    }

    function vF() {
      return HF
    }
  },
  43496: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => rF,
      B: () => EF,
      C: () => TF,
      F: () => VF,
      I: () => MF,
      J: () => GF,
      M: () => eF,
      P: () => xF,
      d: () => SF,
      f: () => nF,
      i: () => mF,
      l: () => wF,
      n: () => IF,
      q: () => QF,
      s: () => dF,
      w: () => LF,
      x: () => aF,
      y: () => fF
    });
    var HF = pF(1603),
      oF = pF(23),
      vF = pF(1433),
      WF = pF(3518),
      tF = pF(6085),
      KF = pF(6058),
      zF = pF(5039);
    let CF, qF = !1,
      gF = !1,
      iF = !1,
      lF = !1;
    const sF = 1300,
      ZF = 3e3;
    let yF = 0,
      JF = !1,
      RF = !1,
      DF = 0;
    const hF = 2;
    let bF = !1,
      OF = !1;
    const YF = new Set,
      XF = new Set;

    function QF() {
      return qF
    }

    function mF() {
      return RF
    }

    function IF() {
      return OF
    }

    function MF() {
      return (0, vF.o)() && !OF
    }

    function TF(FF) {
      let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (FF !== OF) {
        OF = FF;
        for (const FF of [...XF]) FF(OF);
        jF && eF()
      }
    }

    function LF(FF) {
      return XF.add(FF), () => {
        XF.delete(FF)
      }
    }

    function xF() {
      (0, tF.j)(WF.u.Menu, (0, vF.o)() ? 0 : WF.u.Menu)
    }

    function fF() {
      RF = !1, DF = 0, xF(), eF()
    }

    function aF(FF) {
      return YF.add(FF), () => {
        YF.delete(FF)
      }
    }

    function VF(FF) {
      gF = !1, FF !== qF && (qF = FF, lF = !1, clearTimeout(CF), iF = !qF && bF, qF ? (JF = !1, RF = !1, DF = 0) : MF() && !bF && (RF = !0), bF = !1, qF && !MF() && uF(), kF(), iF && eF())
    }

    function EF(FF) {
      FF !== JF && (JF = FF, FF || eF())
    }

    function dF() {
      gF = !1, lF || !0 !== (0, zF.h)() || (lF = !0, clearTimeout(CF), CF = setTimeout(BF, sF))
    }

    function nF() {
      return (!gF || performance.now() - yF > ZF) && (gF = (0, KF.H)().lockPointer(), yF = performance.now()), gF
    }

    function BF() {
      AF() && UF() && nF()
    }

    function AF() {
      return MF() && !qF && !JF && !(0, HF.o)()
    }

    function UF() {
      return iF && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, zF.e)()
    }

    function eF() {
      MF() ? AF() && !RF && UF() && nF() : qF && !bF && uF()
    }

    function GF() {
      RF ? (0, zF.g)() ? cF() : DF = hF : eF()
    }

    function SF() {
      DF > 0 && 0 === --DF && cF()
    }

    function wF() {
      DF = 0
    }

    function cF() {
      AF() && !0 === (0, zF.h)() && nF()
    }

    function uF() {
      bF = !0, (0, KF.H)().unlockPointer()
    }

    function rF() {
      gF = !1, iF = !1, lF = !1, clearTimeout(CF), JF = !1, RF = !1, DF = 0, bF = !1;
      const FF = qF;
      qF = !1, FF && kF()
    }

    function kF() {
      for (const FF of [...YF]) FF(qF);
      oF.l.Hq("pointerLockUpdate", qF)
    }
  },
  43475: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF,
      f: () => tF,
      j: () => qF,
      n: () => zF,
      p: () => WF,
      q: () => CF,
      s: () => KF
    });
    let HF = null,
      oF = null,
      vF = null;

    function WF(FF) {
      HF = FF
    }

    function tF() {
      return HF
    }

    function KF(FF) {
      oF = FF
    }

    function zF() {
      return oF
    }

    function CF(FF) {
      vF = FF
    }

    function qF() {
      return vF
    }

    function gF() {
      var FF, jF;
      return !0 === (null === (FF = oF) || void 0 === FF || null === (jF = FF.currentViewer) || void 0 === jF ? void 0 : jF.inPlayback)
    }
  },
  43420: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => KF
    });
    var HF = pF(42223),
      oF = pF(39103);

    function vF(FF) {
      return {
        current: () => FF,
        watch: () => () => {}
      }
    }

    function WF() {}
    const tF = Object.freeze([0, 0, 0]),
      KF = {
        states: {
          health: vF({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: vF({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: vF({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: vF({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: vF({}),
          creativeVisibility: vF({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: vF(null),
          heldItemAim: vF({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: vF(!1),
          gliderBoostFuel: vF(0),
          flight: vF({
            canFly: !1,
            flying: !1
          }),
          crafting: vF({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: vF({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: vF({}),
          fullInventory: vF(!1),
          crosshairTarget: vF({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: vF(!0),
          freeCamera: vF({
            allowed: !1,
            movesFly: !1
          }),
          replay: vF(null),
          replayEdits: vF(null),
          replayRecorder: vF(oF.e),
          replayVideoExporting: vF(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: WF,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: WF,
          setInventoryOpen: WF,
          changeIronChestPasskey: WF,
          dragReplayCamera: WF,
          applyTemporaryThirdPerson: WF,
          holdEmoteWheel: WF,
          recordFlyingMiddleText: WF,
          focusCrafting: WF,
          craftRecipe: () => ({
            Et: 0,
            ZW: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: WF,
          setShopOpen: WF,
          buyShopItem: WF,
          lobbyManage: WF,
          sendChatMessage: () => !1,
          ignorePlayer: WF,
          reportPlayer: WF,
          reportWorldCodeChat: WF,
          requestDiscordReportKey: WF,
          reportLobbyOrGame: WF,
          playEmote: WF,
          updateMyCosmetic: WF,
          writeOnBoard: WF,
          writeBook: WF,
          writeNameTag: WF,
          setCustomLobbyBlock: WF,
          openIronChest: WF,
          sendCodeCollab: WF,
          clickCodeBlock: WF,
          bindCustomButtonKeys: WF,
          pressCustomButton: WF,
          moveReplayFreecam: WF,
          holdReplayFreecamVertical: WF,
          respawn: WF,
          wakeUp: WF,
          requestLeaderboard: WF,
          completeTask: WF,
          setServerCookie: WF,
          achievementRequest: WF,
          answerUiRequest: WF,
          chooseRewardedAd: WF,
          setCameraZoom: WF,
          setFreeCameraMovesFly: WF,
          setBlockHighlight: WF,
          setCrosshairInteractPrompt: WF,
          setLookSensitivity: WF,
          replayAction: WF,
          setReplayPlaying: WF,
          seekReplay: WF,
          setReplayCameraMode: WF,
          syncReplayCameraMode: WF,
          setReplayCameraKeyframe: WF,
          moveReplayCameraKeyframe: WF,
          deleteReplayCameraKeyframes: WF,
          setReplayPlaybackMark: WF,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: WF,
          exportReplayVideo: WF,
          toggleRecording: WF,
          saveClip: WF,
          setRecorderPrefs: WF,
          setReplayViewerOpen: WF
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => HF.d,
          worldCodeAiGameState: () => HF.h
        },
        lookups: {
          localPos: () => tF,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  43428: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      d: () => vF,
      h: () => oF
    });
    let HF = null;

    function oF(FF) {
      HF = FF
    }

    function vF(FF) {
      HF === FF && (HF = null)
    }

    function WF() {
      var FF;
      null === (FF = HF) || void 0 === FF || FF()
    }
  },
  38976: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      f: () => gF,
      i: () => yF,
      j: () => zF
    });
    var HF = pF(20),
      oF = pF(3518),
      vF = pF(3524),
      WF = pF(3526),
      tF = pF(3681),
      KF = pF(23);

    function zF(FF, jF) {
      return (!(0, WF.b)() || 0 === FF && 0 === jF) && (0, vF.y)(oF.g.Joystick, 0, FF, jF, 0)
    }
    const CF = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function qF(FF) {
      return FF.classList.contains("TouchKeyHit") && iF() ? null : FF.firstElementChild
    }

    function gF(FF) {
      return FF.classList.contains("TouchKeyHit") && !FF.classList.contains("CanvasZone") ? {
        whole: !iF(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: lF(qF(FF))
      }
    }

    function iF() {
      return document.documentElement.classList.contains(tF.h)
    }

    function lF(FF) {
      return !(FF instanceof HTMLElement) || FF.offsetWidth <= 0 || FF.offsetHeight <= 0 ? null : {
        width: FF.offsetWidth,
        height: FF.offsetHeight
      }
    }

    function sF(FF, jF) {
      const pF = FF => Math.min(65535, Math.round(4 * FF));
      return (pF(FF) | pF(jF) << 16) >>> 0
    }

    function ZF(FF) {
      return {
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2,
        radius: Math.min(FF.width, FF.height) / 2
      }
    }
    const yF = new class {
      constructor(FF) {
        this.write = FF, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        jF ? this.elements.set(FF, {
          element: jF,
          hidden: pF
        }) : this.elements.delete(FF), this.measureOne(FF)
      }
      measure() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = FF.left, this.canvasTop = FF.top;
        for (const jF of this.elements.keys()) this.measureOne(jF)
      }
      hitZone(FF, jF) {
        let pF = null,
          HF = 1;
        for (const oF of this.elements.keys()) {
          const vF = this.shown(oF);
          if (!vF) continue;
          const {
            rect: WF,
            element: tF
          } = vF, KF = ZF(WF), zF = Math.max(0, WF.width / 2 - KF.radius), CF = Math.max(0, WF.height / 2 - KF.radius), gF = Math.max(0, Math.abs(FF - KF.x) - zF), iF = Math.max(0, Math.abs(jF - KF.y) - CF), sF = tF.firstElementChild;
          let yF = Math.hypot(gF, iF) / KF.radius;
          const JF = lF(qF(tF));
          JF && (yF = Math.min(yF, Math.max(2 * Math.abs(FF - KF.x) / JF.width, 2 * Math.abs(jF - KF.y) / JF.height))), yF < HF && (pF = {
            code: oF,
            element: tF,
            key: sF,
            ...KF
          }, HF = yF)
        }
        return pF
      }
      measureOne(FF) {
        const jF = this.shown(FF);
        if (!jF) return void this.write(oF.g.TouchZone, FF, 0, 0, 0);
        const {
          rect: pF,
          element: HF
        } = jF, vF = ZF(pF);
        this.write(oF.g.TouchZone, FF, vF.x - this.canvasLeft, vF.y - this.canvasTop, sF(pF.width, pF.height));
        const WF = lF(qF(HF));
        this.write(oF.g.TouchZone, 256 | FF, 0, 0, WF ? sF(WF.width, WF.height) : 0)
      }
      shown(FF) {
        const jF = this.elements.get(FF),
          pF = HF.e.get("worldPanelHud");
        if (!jF || jF.hidden || "none" === pF) return null;
        const oF = jF.element.getBoundingClientRect();
        return oF.width <= 0 || oF.height <= 0 ? null : {
          rect: oF,
          element: jF.element
        }
      }
    }(vF.y);
    (0, KF.p)(tF.c, (() => {
      yF.measure()
    }))
  },
  43482: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF,
      g: () => zF
    });
    var HF = pF(43486),
      oF = pF(41458),
      vF = pF(38854),
      WF = pF(38449),
      tF = pF(38599);
    const KF = HF.b.timeForPlayerToConnect - 1e4;
    async function zF(FF, jF, pF, HF) {
      let KF;
      try {
        KF = await FF.getTrafficCode()
      } catch (lF) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", lF), new tF.w(lF)
      }
      const {
        gameNameWithVariation: zF,
        lobbyName: CF
      } = jF, qF = () => {
        const jF = (0, vF.e)(FF, zF, CF, KF, (FF => {
          var jF;
          return null !== (jF = null === pF || void 0 === pF ? void 0 : pF.isUsingCustomGameTexturePack(FF)) && void 0 !== jF && jF
        }));
        jF.joinOptions.wasmClient = !0;
        const oF = (0, WF.D)();
        return null !== oF && (jF.joinOptions.renderBackend = oF), jF.joinOptions.joinAdHold = HF, jF
      }, {
        roomName: gF,
        joinOptions: iF
      } = qF();
      return {
        endpoint: jF.endpoint,
        roomName: gF,
        joinOptions: iF,
        session: {
          gameNameWithVariation: zF,
          lobbyName: CF,
          playerDbId: FF.whamm
        },
        optionsAfterRefusal: async jF => await (0, oF.d)(FF, jF) ? qF().joinOptions : null
      }
    }
  },
  6327: (FF, jF, pF) => {
    function HF(FF, jF) {
      return WF(FF, jF)
    }

    function oF(FF, jF) {
      return WF(vF(FF), vF(jF))
    }

    function vF(FF) {
      var jF, pF, HF, oF, vF;
      return {
        textureOverrides: null !== (jF = FF.textureOverrides) && void 0 !== jF ? jF : {},
        modelOverrides: null !== (pF = FF.modelOverrides) && void 0 !== pF ? pF : {},
        skyBoxes: null !== (HF = FF.skyBoxes) && void 0 !== HF ? HF : {},
        customCss: null !== (oF = FF.customCss) && void 0 !== oF ? oF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vF = FF.animations) && void 0 !== vF ? vF : {}
      }
    }

    function WF(FF, jF) {
      if (FF === jF) return !0;
      if ("object" !== typeof FF || "object" !== typeof jF || null === FF || null === jF || Array.isArray(FF) !== Array.isArray(jF)) return !1;
      const pF = FF,
        HF = jF,
        oF = Object.keys(pF);
      return oF.length === Object.keys(HF).length && oF.every((FF => Object.prototype.hasOwnProperty.call(HF, FF) && WF(pF[FF], HF[FF])))
    }
    pF.d(jF, {
      b: () => oF,
      d: () => HF
    })
  },
  43530: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => bF,
      h: () => DF,
      k: () => sF,
      o: () => lF
    });
    var HF = pF(2108),
      oF = pF(1335),
      vF = pF(41454),
      WF = pF(7786),
      tF = pF(38616),
      KF = pF(38599);
    const zF = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      CF = 3,
      qF = [500, 1500];

    function gF(FF) {
      const jF = new URL(FF);
      return {
        secure: "https:" === jF.protocol || "wss:" === jF.protocol,
        host: jF.host,
        pathname: jF.pathname.replace(/\/+$/, ""),
        search: jF.searchParams.toString()
      }
    }

    function iF(FF, jF, pF) {
      const {
        secure: HF,
        host: oF,
        pathname: vF,
        search: WF
      } = gF(FF);
      return `${HF?"https":"http"}://${oF}${vF}/matchmake/${jF}/${encodeURIComponent(pF)}${WF?`?${WF}`:""}`
    }

    function lF(FF, jF) {
      var pF;
      const HF = null !== (pF = jF.protocol) && void 0 !== pF ? pF : "ws";
      if ("ws" !== HF) throw new Error(`seat reservation asks for the ${HF} transport`);
      const {
        secure: oF,
        host: vF,
        pathname: WF,
        search: tF
      } = gF(FF), KF = new URLSearchParams(tF);
      KF.append("sessionId", jF.sessionId), jF.reconnectionToken && KF.append("reconnectionToken", jF.reconnectionToken);
      return `${oF?"wss":"ws"}://${jF.room.publicAddress||`${vF}${WF}`}/${jF.room.processId}/${jF.room.roomId}?${KF.toString()}`
    }
    async function sF(FF, jF, pF) {
      var tF;
      let zF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const gF = null !== (tF = zF.sleep) && void 0 !== tF ? tF : HF.e,
        lF = new oF.e(zF.signal),
        sF = new WF.c((() => {
          (0, oF.m)(lF.controller, new WF.e("seat"))
        })),
        {
          signal: RF
        } = lF;
      try {
        const HF = await (0, vF.d)((() => async function(FF, jF, pF, HF) {
          var vF;
          const {
            signal: WF,
            sleep: tF
          } = HF, zF = iF(FF, "joinOrCreate", jF), gF = JSON.stringify(pF);
          let lF = null;
          for (let iF = 0; iF < CF; iF++) {
            var sF;
            if (iF > 0) await tF(null !== (sF = qF[iF - 1]) && void 0 !== sF ? sF : 1500, WF);
            let FF;
            (0, oF.x)(WF);
            try {
              FF = await yF(zF, gF, HF)
            } catch (RF) {
              (0, oF.x)(WF), lF = ZF(RF);
              continue
            }
            const {
              response: jF,
              answer: pF,
              refusal: vF,
              lost: CF
            } = FF;
            if (null === CF) {
              if (null !== vF) throw JF(vF, pF);
              if (jF.ok && null !== pF && OF(pF)) return pF;
              lF = new KF.t(`seat request answered HTTP ${jF.status}${null===pF?" without JSON":" without a seat"}`, !1, void 0, jF.status)
            } else lF = ZF(CF.error)
          }
          throw null !== (vF = lF) && void 0 !== vF ? vF : new KF.t("seat request made no attempt", !1)
        }(FF, jF, pF, {
          ...zF,
          signal: RF,
          sleep: gF
        })), RF, gF);
        return sF.answered(), HF
      } finally {
        sF.stop(), lF.unfollow()
      }
    }

    function ZF(FF) {
      return new KF.t(FF instanceof Error ? FF.message : String(FF), !0, FF)
    }
    async function yF(FF, jF, pF) {
      var HF;
      const {
        signal: vF
      } = pF, WF = null !== (HF = pF.fetch) && void 0 !== HF ? HF : fetch, tF = await WF(FF, {
        method: "POST",
        headers: {
          ...zF,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: jF,
        credentials: "include",
        signal: vF
      }), {
        answer: KF,
        lost: CF
      } = await async function(FF) {
        try {
          const jF = await FF.json();
          return {
            answer: "object" === typeof jF && null !== jF ? jF : null,
            lost: null
          }
        } catch (jF) {
          return {
            answer: null,
            lost: jF instanceof SyntaxError ? null : {
              error: jF
            }
          }
        }
      }(tF), qF = null !== KF && "string" === typeof KF.error ? KF.error : null;
      var gF;
      null !== qF && (null === (gF = pF.onRefusal) || void 0 === gF || gF.call(pF));
      return (0, oF.x)(vF), {
        response: tF,
        answer: KF,
        refusal: qF,
        lost: CF
      }
    }

    function JF(FF, jF) {
      return new KF.k(FF, "number" === typeof(null === jF || void 0 === jF ? void 0 : jF.code) ? jF.code : 0, (0, tF.k)(FF).text)
    }
    class RF extends Error {
      constructor(FF, jF) {
        super(FF), this.code = jF, this.name = "SeatHttpError"
      }
    }
    async function DF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: oF,
        answer: vF,
        refusal: WF,
        lost: tF
      } = await yF(iF(FF, "reconnect", jF), JSON.stringify({
        reconnectionToken: pF
      }), HF);
      if (null !== tF) throw tF.error;
      if (!oF.ok) {
        const FF = null !== vF && "number" === typeof vF.code && 0 !== vF.code ? vF.code : oF.status;
        throw new RF(`the seat's reconnect was refused: ${null!==WF&&void 0!==WF?WF:`HTTP ${oF.status}`}`, FF)
      }
      if (null !== WF) throw JF(WF, vF);
      if (null === vF || !OF(vF)) throw new Error("the seat's reconnect answered " + (null === vF ? "without JSON" : "without a seat"));
      return {
        ...vF,
        reconnectionToken: pF
      }
    }
    const hF = 10;

    function bF(FF) {
      if (FF.byteLength < 2 || FF[0] !== hF) return null;
      const jF = 2 + FF[1];
      return jF > FF.byteLength ? null : (new TextDecoder).decode(FF.subarray(2, jF))
    }

    function OF(FF) {
      const jF = FF.room;
      return "string" === typeof FF.sessionId && "object" === typeof jF && null !== jF && "string" === typeof jF.roomId && "string" === typeof jF.processId && "string" === typeof jF.name
    }
  },
  43360: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => aF,
      D: () => XF,
      G: () => OF,
      K: () => MF,
      M: () => DF,
      O: () => hF,
      P: () => ZF,
      T: () => QF,
      X: () => LF,
      _: () => lF,
      db: () => JF,
      e: () => oF,
      eb: () => yF,
      h: () => fF,
      ib: () => RF,
      l: () => xF,
      mb: () => bF,
      p: () => TF,
      q: () => iF,
      s: () => sF,
      t: () => IF,
      w: () => YF,
      z: () => mF
    });
    var HF = pF(3084);
    const oF = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function vF(FF, jF) {
      return !ArrayBuffer.isView(FF) || FF instanceof DataView ? Array.isArray(FF) ? FF.map((FF => jF(FF))) : FF : Array.from(FF, (FF => jF(FF)))
    }

    function WF(FF) {
      if ("string" !== typeof FF) return FF;
      for (let jF = 0; jF < FF.length; jF++) {
        const pF = FF.charCodeAt(jF);
        if (pF >= 55296 && pF <= 57343) return KF.decode(tF.encode(FF))
      }
      return FF
    }
    const tF = new TextEncoder,
      KF = new TextDecoder;

    function zF(FF) {
      return FF
    }
    let CF;

    function qF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [WF(FF.policy), WF(FF.Vz)]
    }

    function gF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [vF(FF.SH, zF), vF(FF.st, zF)]
    }

    function iF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.fW), WF(jF.aW)];
      var jF
    }

    function lF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [jF.id, jF.tC];
      var jF
    }

    function sF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [jF.tv, WF(jF.Kv), jF.zv, WF(jF.gv), jF.Zv, jF.yv, jF.CC, WF(jF.qC), WF(jF.gC)];
      var jF
    }

    function ZF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [vF(jF.Xt, zF), jF.Qt];
      var jF
    }

    function yF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [vF(jF.TW, (FF => WF(FF))), WF(jF.LW), jF.xW];
      var jF
    }

    function JF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [vF(jF.VW, zF), WF(jF.EW), WF(jF.dW), jF.nW];
      var jF
    }

    function RF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.Vv), WF(jF.Ev)];
      var jF
    }

    function DF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.dC)];
      var jF
    }

    function hF(FF) {
      return WF(FF)
    }

    function bF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.TC), WF(jF.xC), WF(jF.policy), WF(jF.Vz), vF(jF.fC, (FF => WF(FF)))];
      var jF
    }

    function OF(FF) {
      return qF(FF)
    }

    function YF(FF) {
      return qF(FF)
    }

    function XF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.uC)];
      var jF
    }

    function QF(FF) {
      return FF
    }

    function mF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.nC), WF(jF.BC)];
      var jF
    }

    function IF(FF) {
      return WF(FF)
    }

    function MF(FF) {
      return gF(FF)
    }

    function TF(FF) {
      return gF(FF)
    }

    function LF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.iW)];
      var jF
    }

    function xF(FF) {
      return (CF ??= (0, HF.f)().map((FF => FF.name)), CF).map((jF => {
        return "string" === typeof(pF = FF[jF]) ? WF(pF) : vF(pF, zF);
        var pF
      }))
    }

    function fF(FF) {
      return WF(FF)
    }

    function aF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [jF.Mt, jF.Tt, jF.Lt];
      var jF
    }
  },
  6322: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      f: () => tF
    });
    var HF = pF(2443),
      oF = pF(6327);
    let vF = null;

    function WF(FF) {
      vF = {
        pack: FF.metaData.id === HF.e ? null : FF
      }
    }

    function tF(FF) {
      return !(null === vF || !(0, oF.d)(vF.pack, FF)) && (vF = null, !0)
    }
  },
  35881: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      c: () => HF
    });
    const HF = "bloxd-wasm-joined",
      oF = "bloxd-wasm-first-view"
  },
  43468: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      followPageUiPack: () => Wg,
      loadGameAheadOfCode: () => Nz,
      packForGame: () => vg,
      playWasmGame: () => Jg,
      prefetchWasmPreviews: () => Gz,
      setGamePackConfirm: () => zq,
      startWasmPlay: () => qg,
      startWasmPreviews: () => ez
    });
    var HF = pF(182),
      oF = pF(1380),
      vF = pF(147),
      WF = pF(41483),
      tF = pF(2223),
      KF = pF(23),
      zF = pF(5903),
      CF = pF(1508),
      qF = pF(1987),
      gF = pF(1518),
      iF = pF(36199),
      lF = pF(1446),
      sF = pF(10531),
      ZF = pF(175),
      yF = pF(4221),
      JF = pF(2095),
      RF = pF(4256);
    let DF = null,
      hF = null,
      bF = null,
      OF = !1,
      YF = "previews",
      XF = null,
      QF = !1,
      mF = 0;

    function IF(FF) {
      YF = FF
    }

    function MF(FF) {
      var jF;
      const pF = FF instanceof Error ? FF.name : null;
      return null !== (jF = ZF.c.find((FF => FF === pF))) && void 0 !== jF ? jF : "other"
    }

    function TF() {
      DF ??= performance.now()
    }

    function LF(FF) {
      hF ??= performance.now(), XF = FF, mF > 0 && xF()
    }

    function xF() {
      null !== hF && null !== XF && (0, lF.D)("wasm_loaded", hF, `${XF}:${(0,yF.o)()}`)
    }
    const fF = {
      ready: () => {
        JF.b.markAdmissionAwaited()
      },
      adEnded: () => {
        JF.b.markJoinAdEnded()
      },
      admitted: () => {
        JF.b.markAdmitted()
      }
    };
    var aF = pF(41664),
      VF = pF(41597),
      EF = pF(38862),
      dF = pF(1712),
      nF = pF(41454),
      BF = pF(10479),
      AF = pF(7786),
      UF = pF(43475),
      eF = pF(6058),
      GF = pF(38593),
      SF = pF(43420),
      wF = pF(43360);
    const cF = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function uF(FF) {
      const jF = {
        ...SF.b[FF]
      };
      for (const pF of Object.keys(cF[FF])) delete jF[pF];
      return jF
    }

    function rF() {
      var FF, jF;
      return null === (FF = null === (jF = (0, GF.i)()) || void 0 === jF ? void 0 : jF.localPlayerAlive()) || void 0 === FF || FF
    }

    function kF() {
      var FF, jF;
      return null !== (FF = null === (jF = (0, GF.i)()) || void 0 === jF ? void 0 : jF.localDeaths()) && void 0 !== FF ? FF : null
    }
    const PF = {
        current: rF,
        watch: FF => {
          let jF = rF(),
            pF = kF();
          return (0, eF.x)((() => {
            const HF = rF(),
              oF = kF(),
              vF = null !== oF && null !== pF && oF !== pF;
            pF = oF, vF ? (jF || FF(!0), FF(!1), HF && FF(!0), jF = HF) : HF !== jF && (jF = HF, FF(HF))
          }))
        }
      },
      NF = {
        states: {
          ...uF("states"),
          localPlayerAlive: PF
        },
        events: {
          ...uF("events"),
          localPlayerAliveSet: {
            watch: PF.watch
          }
        },
        commands: {
          ...uF("commands"),
          respawn: () => {
            var FF;
            null === (FF = (0, GF.i)()) || void 0 === FF || FF.respawn()
          },
          playEmote: FF => {
            var jF;
            null === (jF = (0, GF.i)()) || void 0 === jF || jF.send(wF.e.PlayEmote, (0, wF.M)({
              dC: FF
            }))
          },
          applyTemporaryThirdPerson: FF => {
            var jF;
            let {
              durationMs: pF
            } = FF;
            null === (jF = (0, GF.i)()) || void 0 === jF || jF.thirdPersonFor(pF)
          },
          bindCustomButtonKeys: FF => {
            var jF;
            null === (jF = (0, GF.i)()) || void 0 === jF || jF.bindCustomButtonKeys(FF)
          },
          pressCustomButton: FF => {
            var jF;
            let {
              id: pF,
              down: HF
            } = FF;
            null === (jF = (0, GF.i)()) || void 0 === jF || jF.pressCustomButton(pF, HF)
          },
          setLookSensitivity: () => {},
          wakeUp: FF => {
            const jF = (0, wF.X)({
                iW: FF
              }),
              pF = () => {
                const FF = (0, GF.i)();
                return !(null !== FF && void 0 !== FF && FF.isSessionLive) || FF.send(wF.e.StopSleeping, jF)
              };
            if (!pF()) {
              const FF = (0, eF.x)((() => {
                pF() && FF()
              }))
            }
          },
          setCameraZoom: FF => {
            var jF;
            null === (jF = (0, GF.i)()) || void 0 === jF || jF.setCameraZoom(FF)
          }
        },
        queries: uF("queries"),
        lookups: {
          ...uF("lookups"),
          cameraZoom: () => {
            var FF, jF;
            return null !== (FF = null === (jF = (0, GF.i)()) || void 0 === jF ? void 0 : jF.cameraZoom()) && void 0 !== FF ? FF : 0
          }
        }
      };
    var Fj = pF(38616),
      jj = pF(38599),
      pj = pF(38608),
      Hj = pF(43482),
      oj = pF(1393),
      vj = pF(95),
      Wj = pF(5675),
      tj = pF(2561),
      Kj = pF(1281);
    const zj = {
      HC: () => (0, oj.g)(),
      inbuiltOverwritten: () => Wj.g,
      reflectApplyHit: () => Kj.b,
      definerHit: () => vj.currentUrl.c,
      emitReplaced: () => (0, KF.e)(),
      confirmMesh: () => (0, tj.b)(),
      confirmMeshHitStack: () => (0, tj.f)()
    };
    var Cj = pF(38622),
      qj = pF(43490);
    var gj = pF(20),
      ij = pF(2226),
      lj = pF(2273),
      sj = pF(2297),
      Zj = pF(1314),
      yj = pF(1389),
      Jj = pF(38433);

    function Rj() {
      return yj.h.get().getCurrentLanguageCode()
    }

    function Dj(FF) {
      const jF = () => {
        FF({
          translate: (FF, jF) => (0, Zj.u)(Rj(), FF, jF),
          keyBindingText: FF => {
            const jF = (0, lj.r)(FF, gj.e.get("isTouchScreen"));
            return null !== jF ? (0, Zj.v)(Rj(), jF.translationKey, jF.params) : (0, lj.m)((0, lj.o)(FF))
          },
          socialBadge: sj.k,
          hiddenNames: ij.e.shown,
          loadsFontRest: (0, Jj.b)(Rj())
        })
      };
      let pF = !1;
      const HF = () => {
        const FF = Rj();
        (0, Zj.m)(FF).then((() => {
          pF || FF !== Rj() || jF()
        }))
      };
      let oF = (0, sj.m)();
      jF(), HF();
      const vF = [(0, yj.j)((() => {
        jF(), HF()
      })), (0, KF.p)("customBindingsChanged", jF), (0, KF.p)("appManagerUpdated|isTouchScreen", jF), (0, sj.e)((() => {
        const FF = (0, sj.m)();
        FF !== oF && (oF = FF, jF())
      })), ij.e.subscribe(jF)];
      return () => {
        pF = !0;
        for (const FF of vF) FF()
      }
    }
    var hj = pF(1318),
      bj = pF(5599),
      Oj = pF(38655);
    const Yj = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Turn on hardware acceleration in your browser\u2019s settings, or try another browser.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still off. Turn on hardware acceleration in your browser\u2019s settings, then restart your browser.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: hj.wasmScreens
    };
    let Xj = null;

    function Qj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === Xj ? function(FF) {
        var jF, pF;
        let HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [oF, vF] = FF.split(":"), WF = null !== (jF = null === (pF = Yj[oF]) || void 0 === pF ? void 0 : pF[vF]) && void 0 !== jF ? jF : FF;
        return WF.replace(/\{\{(\w+)\}\}/g, ((FF, jF) => {
          var pF;
          return null !== (pF = HF[jF]) && void 0 !== pF ? pF : FF
        }))
      }(FF, jF) : Xj(FF, jF)
    }

    function mj(FF, jF) {
      (0, bj.c)();
      const pF = document.createElement("div");
      pF.setAttribute("role", "alertdialog"), pF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const HF = document.createElement("div");
      HF.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const oF = document.createElement("h2");
      oF.textContent = Qj(FF.title);
      const vF = document.createElement("p");
      if (vF.textContent = Qj(FF.help, FF.helpValues), vF.style.whiteSpace = "pre-line", HF.append(oF, vF), FF.discordLink) {
        const FF = document.createElement("a");
        FF.href = Oj.b, FF.target = "_blank", FF.rel = "noreferrer", FF.style.color = "#8ab4ff", FF.textContent = Qj("wasmScreens:reportOnDiscord"), HF.append(FF)
      }
      const WF = document.createElement("div");
      return WF.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", HF.append(WF), pF.append(HF), document.body.append(pF), new Promise((HF => {
        const oF = FF => {
            null === jF || void 0 === jF || jF.removeEventListener("abort", vF), pF.remove(), HF(FF)
          },
          vF = () => {
            oF(!1)
          };
        null === jF || void 0 === jF || jF.addEventListener("abort", vF, {
          once: !0
        });
        const tF = (FF, jF) => {
          const pF = document.createElement("button");
          pF.textContent = Qj(FF), pF.style.cssText = "padding:0.5rem 1.25rem;font:inherit", pF.addEventListener("click", (() => {
            oF(jF)
          })), WF.append(pF)
        };
        null !== FF.cancel && tF(FF.cancel, !1), tF(FF.confirm, !0)
      }))
    }
    var Ij = pF(10475),
      Mj = pF(657),
      Tj = pF(1200),
      Lj = pF(2253),
      xj = pF(344),
      fj = pF(2530),
      aj = pF(38291),
      Vj = pF(2533),
      Ej = pF(41141),
      dj = pF(5933),
      nj = pF(43448),
      Bj = pF(739),
      Aj = pF(691),
      Uj = pF(731),
      ej = pF(4272),
      Gj = pF(2247),
      Sj = pF(2567),
      wj = pF(4835);
    let cj = null;
    var uj = pF(1324),
      rj = pF(1335),
      kj = pF(2108),
      Pj = pF(5506),
      Nj = pF(5584),
      Fp = pF(5049),
      jp = pF(46),
      pp = pF(336),
      Hp = pF(762),
      op = pF(332),
      vp = pF(35945),
      Wp = pF(317),
      tp = pF(43496),
      Kp = pF(6062),
      zp = pF(5526);
    var Cp = pF(5535),
      qp = pF(29);

    function gp(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var pF;
        const HF = jF(),
          oF = FF ? HF.getContext("webgl") : HF.getContext("webgl2");
        return null !== oF && (null === (pF = oF.getExtension("WEBGL_lose_context")) || void 0 === pF || pF.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var ip = pF(1897);
    var lp = pF(39998),
      sp = pF(43503);
    class Zp {
      constructor(FF, jF, pF) {
        this.showView = FF, this.holdForAd = jF, this.render = pF
      }
      pointerUnlockRequestsChanged() {
        (0, tp.y)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, tp.q)())
        }]
      }
      setGameViewShown(FF) {
        this.showView(FF)
      }
      setGameView(FF) {
        (0, sp.j)(FF)
      }
      videoAdHold(FF, jF) {
        this.holdForAd(FF, jF)
      }
      gameRender() {
        return this.render()
      }
    }
    class yp {
      leave(FF) {
        ! function(FF) {
          if (null !== (0, gF.b)().websocketUrl) try {
            (0, eF.H)().leaveGame(FF)
          } finally {
            (0, gF.q)({
              websocketUrl: null
            })
          }
        }(FF)
      }
      isReplay() {
        return !1
      }
    }
    class Jp {
      constructor(FF) {
        this.workMs = FF
      }
      watchFrameStarts(FF) {
        return (0, eF.t)(FF)
      }
      watchFrames(FF) {
        return (0, eF.r)(FF)
      }
      watchTicks(FF) {
        return (0, eF.x)(FF)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var Rp = pF(38660),
      Dp = pF(1527),
      hp = pF(43511);

    function bp(FF) {
      return FF >= 0 ? Math.min(1, FF) : 0
    }

    function Op(FF, jF) {
      const {
        fade: pF
      } = FF;
      return null === pF || jF - pF.at >= pF.ms ? FF.volume : pF.from + (FF.volume - pF.from) * Math.max(0, (jF - pF.at) / pF.ms)
    }

    function Yp(FF) {
      const jF = Object.entries(FF),
        pF = new Uint32Array(jF.length);
      let HF = 0;
      for (const [WF, [, tF]] of jF.entries()) pF[WF] = tF.length, HF += tF.length;
      const oF = new Float64Array(3 * HF);
      let vF = 0;
      for (const [, WF] of jF)
        for (const FF of WF) oF.set(FF, vF), vF += 3;
      return {
        blocks: jF.map((FF => {
          let [jF] = FF;
          return jF
        })).join("\0"),
        counts: pF,
        values: oF
      }
    }
    class Xp {
      constructor(FF, jF) {
        this.core = FF, this.warn = jF, this.latest = 0
      }
      async feed() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qp;
        const jF = ++this.latest;
        let pF;
        try {
          pF = await FF()
        } catch (HF) {
          return void(this.core.isStopped || jF !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", HF))
        }
        jF === this.latest && (this.core.setBlockColours(pF) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Qp() {
      return Yp((await pF.e(249).then((() => pF(36255)))).averageColors)
    }
    var mp = pF(6064),
      Ip = pF(6070),
      Mp = pF(38551),
      Tp = pF(4785),
      Lp = pF(38247),
      xp = pF(38518),
      fp = pF(646),
      ap = pF(39379),
      Vp = pF(640),
      Ep = pF(362),
      dp = pF(38471);
    const np = [3e4, 12e4, 3e5];
    class Bp extends Error {}
    const Ap = {
      mobTypes: fp.m,
      vehicleTypes: ap.c,
      mobAiStates: fp.i,
      playerPoses: Vp.m
    };
    var Up = pF(38456),
      ep = pF(38488),
      Gp = pF(38545),
      Sp = pF(1451),
      wp = pF(4215),
      cp = pF(43515),
      rp = pF(43521),
      kp = pF(2590),
      Pp = pF(41441),
      Np = pF(6085),
      FH = pF(3518);
    const jH = FH.u.KeysDisabled | FH.u.LookFrozen | FH.u.ClicksSuppressed,
      pH = kp.m;
    var HH = (0, rp.e)("resumingConn");
    class oH {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = FF, this.now = jF, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, HH, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Pp.e({
          reconnect: FF => this.reconnect(FF),
          isLive: () => FF.isLive(),
          onReconnected: jF => {
            this.landed = jF, FF.onReconnected(jF), this.landIfResumed()
          },
          onGaveUp: (jF, pF) => {
            this.abortAttempt(), FF.onGaveUp(jF, pF)
          },
          freeze: jF => {
            FF.YL(jF), (0, Np.j)(jH, jF ? jH : 0, "reconnectFreeze")
          },
          releaseSeat: FF => {
            this.releaseSeat(FF)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, cp.c)(this, HH)[HH]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(FF) {
        let {
          conn: jF,
          graceMs: pF,
          sessionBased: HF,
          replayOffer: oF
        } = FF;
        this.session.onInitialInfo(pF, HF), this.isResuming() && (this.initialInfoConn = jF, this.initialInfoOffer = oF, this.landIfResumed())
      }
      onResumeComplete(FF) {
        0 !== FF && (FF === (0, cp.c)(this, HH)[HH] ? ((0, cp.c)(this, HH)[HH] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = FF))
      }
      onDropped(FF) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, cp.c)(this, HH)[HH] = 0, this.session.onConnectionLost(FF)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, cp.c)(this, HH)[HH] = 0, this.session.end()
      }
      reconnect(FF) {
        const jF = this.attempt;
        if (null !== jF && this.awaitingJoinRoom(jF)) return jF.result;
        this.abortAttempt();
        const pF = new AbortController,
          HF = this.drops,
          oF = {
            attachedAt: null
          },
          vF = this.shell.reconnect(FF, pF.signal, (() => {
            oF.attachedAt = this.now()
          })).then((FF => {
            if (this.clearAttempt(WF), this.drops !== HF) throw new Error("the resumed room dropped before its attempt settled");
            return FF
          }), (FF => {
            throw this.clearAttempt(WF), FF
          })),
          WF = {
            abort: pF,
            socket: oF,
            result: vF
          };
        return this.attempt = WF, vF
      }
      clearAttempt(FF) {
        this.attempt === FF && (this.attempt = null)
      }
      abortAttempt() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const jF = this.attempt;
        this.attempt = null, null === jF || void 0 === jF || jF.abort.abort(FF)
      }
      awaitingJoinRoom(FF) {
        const jF = FF.socket.attachedAt;
        return null !== jF && this.now() - jF < pH
      }
      releaseSeat(FF) {
        const jF = this.attempt,
          pF = null !== jF && this.awaitingJoinRoom(jF);
        this.abortAttempt(new jj.p), pF || this.shell.releaseSeat(FF)
      }
      landIfResumed() {
        const FF = this.landed;
        if (null !== FF && FF.conn === this.initialInfoConn) {
          const jF = this.initialInfoOffer && this.completedEarlyConn !== FF.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !jF) return void this.session.onResumed();
          (0, cp.c)(this, HH)[HH] = FF.conn, this.session.onResuming()
        }
      }
    }
    var vH = pF(41446),
      WH = pF(43530),
      tH = pF(38497),
      KH = pF(38493),
      zH = pF(2443),
      CH = pF(2197),
      qH = pF(5363),
      gH = pF(38525),
      iH = pF(6322);

    function lH(FF) {
      let {
        pack: jF,
        gameSource: pF
      } = FF;
      if (null !== pF && "" !== pF) return `game:${pF}`;
      if (null === jF) return "default";
      const {
        id: HF,
        version: oF
      } = jF.metaData;
      if (HF !== zH.r.CUSTOM) return `${HF}@${oF}`;
      const vF = [];
      for (const WF of [jF.textureOverrides, jF.modelOverrides, jF.animations])
        for (const [FF, jF] of Object.entries(null !== WF && void 0 !== WF ? WF : {})) vF.push(`${FF}:${jF.length}`);
      return `${HF}:${(0,CH.x)(vF.join())}`
    }
    var sH = pF(5570),
      ZH = pF(4806),
      yH = pF(43534),
      JH = pF(697),
      RH = pF(4814),
      DH = pF(84),
      hH = pF(4322),
      bH = pF(4294),
      OH = pF(4311),
      YH = pF(4300),
      XH = pF(5656),
      QH = pF(5373),
      mH = pF(38587),
      IH = pF(38580);
    var MH = pF(5030),
      TH = pF(3524),
      LH = pF(1866),
      xH = pF(1912),
      fH = pF(1433),
      aH = pF(764),
      VH = pF(101),
      EH = pF(292),
      dH = pF(41476),
      nH = pF(3526),
      BH = pF(6079),
      AH = pF(4155),
      UH = pF(43541);
    const eH = 1e3 / 72,
      GH = 1e3,
      SH = {
        look: 1 / 0,
        press: 1 / 0
      };
    let wH = null,
      cH = !1;

    function uH(FF, jF) {
      if (!cH) return;
      null !== wH && wH[jF ? "lookStamps" : "pressStamps"]++;
      const pF = jF ? "look" : "press";
      FF < SH[pF] && (SH[pF] = FF)
    }

    function rH(FF, jF, pF, HF) {
      if ("mid_frames" !== jF) return FF;
      const {
        parts: oF,
        overridden: vF
      } = (0, YH.l)();
      if (!oF.has("transfer")) return console.info(`[mid frames] parts ${[...oF].join(",")||"none"}: no transfer`), FF;
      vF && console.info(`[mid frames] parts ${[...oF].join(",")}`);
      const WF = pF ? HF ? function() {
        var FF;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const jF = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === jF || void 0 === jF || null === (FF = jF.getExtension("WEBGL_lose_context")) || void 0 === FF || FF.loseContext(), null !== jF
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== WF ? (console.info(`[mid frames] none this session: ${WF}`), FF) : FF.transferControlToOffscreen()
    }
    class kH {
      constructor() {
        this.element = null
      }
      set(FF) {
        if (FF === (null !== this.element)) return;
        var jF;
        if (!FF) return null === (jF = this.element) || void 0 === jF || jF.remove(), void(this.element = null);
        const pF = document.createElement("div");
        pF.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(pF), pF.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = pF
      }
    }
    class PH {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = FF, this.sumMs = 0, this.count = 0
      }
      add(FF) {
        this.sumMs += FF, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * FF) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class NH {
      constructor(FF, jF, pF) {
        var HF, oF;
        this.arm = FF, this.offscreen = jF, this.host = pF, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new kH, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, AH.r)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new PH(null === (HF = this.lagSamples) || void 0 === HF ? void 0 : HF.raf), this.lagMid = new PH(null === (oF = this.lagSamples) || void 0 === oF ? void 0 : oF.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: vF,
          overridden: WF
        } = (0, YH.l)();
        this.parts = vF, this.partsOverridden = WF, this.since = performance.now(), cH = !0, SH.look = 1 / 0, SH.press = 1 / 0, null !== this.lagSamples && (wH = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(FF, jF, pF, HF) {
          window.__bloxdMidFrameLag = () => ({
            arm: FF,
            offscreen: jF,
            raf: Fo(pF.raf),
            mid: Fo(pF.mid),
            counts: {
              ...HF
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, wH))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(FF, jF) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && FF && !(0, UH.h)(GH, jF)
      }
      animationFrame(FF) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(FF - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = FF
      }
      afterAnimationFrame(FF, jF, pF) {
        const HF = performance.now();
        "drawn" === jF && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, HF, !0));
        const oF = this.host.inGame();
        if (this.hold.set(this.holds(oF, HF)), HF - this.since >= 6e4 && this.qq(HF), !this.drawsMids) return;
        const vF = this.intervalMs(),
          WF = this.skipWhy(oF, vF, jF, HF - pF, HF);
        null === WF ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, FF + vF / 2 - HF))) : this.skip(WF)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), cH = !1, this.qq(performance.now())
      }
      skipWhy(FF, jF, pF, HF, oF) {
        return FF ? document.hidden ? "hidden" : (0, UH.h)(GH, oF) ? "projected" : jF >= eH && jF <= 20 ? "paced" === pF ? "gpu_paced" : Math.max(HF, this.midCostMs) > jF / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, UH.h)(GH, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const FF = performance.now(),
          jF = this.host.runMid(FF);
        switch (this.midCostMs = performance.now() - FF, jF) {
          case mp.Mb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case mp.Mb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case mp.Mb.NotDrawn:
            this.skip("not_drawn");
            break;
          case mp.Mb.Refused:
            this.skip("refused"), this.countRefusal(FF)
        }
      }
      intervalMs() {
        var FF;
        const jF = [...this.intervals].sort(((FF, jF) => FF - jF));
        return 0 === jF.length ? Number.NaN : null !== (FF = jF[jF.length >> 1]) && void 0 !== FF ? FF : Number.NaN
      }
      skip(FF) {
        var jF;
        this.skips.set(FF, (null !== (jF = this.skips.get(FF)) && void 0 !== jF ? jF : 0) + 1), null !== this.lagSamples && this.count(`skip_${FF}`)
      }
      countRefusal(FF) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const jF = this.host.midRefusal(FF);
        0 === jF && this.count("refused_unexplained");
        for (let pF = 0; pF < 32; pF++) jF & 1 << pF && this.count(`refused_bit_${pF}`)
      }
      count(FF) {
        var jF;
        null !== this.lagSamples && null !== wH && (wH[FF] = (null !== (jF = wH[FF]) && void 0 !== jF ? jF : 0) + 1)
      }
      drew(FF, jF, pF) {
        const HF = pF ? Math.min(SH.look, SH.press) : SH.look;
        HF !== 1 / 0 && FF.add(jF - HF), SH.look = 1 / 0, pF && (SH.press = 1 / 0)
      }
      qq(FF) {
        var jF, pF;
        const HF = (FF - this.since) / 1e3;
        if (0 === this.rafDrawn || HF <= 0) return void(this.since = FF);
        const oF = this.intervalMs(),
          vF = {
            seconds: Math.round(HF),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / HF * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(oF) ? Math.round(10 * oF) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [WF, tF] of this.skips) vF[`skip_${WF}`] = tF;
        (0, Sp.logClientMeasurement)("mid_frames", vF, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = FF, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new PH(null === (jF = this.lagSamples) || void 0 === jF ? void 0 : jF.raf), this.lagMid = new PH(null === (pF = this.lagSamples) || void 0 === pF ? void 0 : pF.mid)
      }
    }

    function Fo(FF) {
      const jF = [...FF].sort(((FF, jF) => FF - jF)),
        pF = FF => {
          var pF;
          return 0 === jF.length ? null : null !== (pF = jF[Math.min(jF.length - 1, Math.ceil(FF * jF.length) - 1)]) && void 0 !== pF ? pF : null
        };
      return {
        n: jF.length,
        p50: pF(.5),
        p90: pF(.9),
        p99: pF(.99)
      }
    }
    const jo = new Set([mp.rb.KeyDown, mp.rb.MouseMove, mp.rb.MouseDown, mp.rb.Wheel, mp.rb.TouchStart, mp.rb.TouchMove]);

    function po(FF) {
      return (FF.shiftKey ? mp.Pb.Shift : 0) | (FF.ctrlKey ? mp.Pb.Ctrl : 0) | (FF.altKey ? mp.Pb.Alt : 0) | (FF.metaKey ? mp.Pb.Meta : 0) | ("repeat" in FF && FF.repeat ? mp.Pb.Repeat : 0) | (FF.isTrusted ? 0 : mp.Pb.Untrusted | function(FF) {
        try {
          const {
            editable: jF,
            outsideView: pF
          } = (0, dH.e)(FF.target);
          return (jF ? mp.Pb.UntrustedEditable : 0) | (pF ? mp.Pb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(FF))
    }

    function Ho(FF) {
      return "touchOnly" !== (0, VH.b)() && "function" === typeof FF.requestPointerLock && !(0, aH.f)(navigator.userAgent)
    }

    function oo(FF) {
      return 0 === FF.button ? FF.altKey ? BH.i["Alt+Left Click"] : BH.i.Mouse1 : 1 === FF.button ? BH.i.Mouse2 : BH.i.Mouse3
    }
    const vo = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Wo = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      to = 32768,
      Ko = 1;

    function zo(FF) {
      return Math.min(Math.max(Math.round(FF), 0), 65535)
    }

    function Co(FF, jF, pF) {
      const HF = [],
        oF = (FF, jF, pF, oF) => {
          const vF = FF => {
            (0, xH.u)(FF) || pF(FF)
          };
          FF.addEventListener(jF, vF, oF), HF.push((() => {
            FF.removeEventListener(jF, vF, oF)
          }))
        },
        vF = {
          capture: !0,
          passive: !0
        },
        WF = (FF, pF, HF, oF, vF) => (!(0, nH.b)() || !jo.has(FF)) && (jF(FF, pF, HF, oF, vF), !0),
        tF = () => document.pointerLockElement === FF,
        KF = (0, EH.f)(),
        zF = FF => {
          FF.ctrlKey && pF.ctrlCombosAreGames() && !(0, Np.i)(FF.target) && FF.preventDefault()
        },
        CF = (FF, HF, oF) => {
          pF.inspect(FF, HF, !1), jF(mp.rb.KeyUp, HF, 0, 0, (0, TH.s)(oF, FF.timeStamp)), pF.keyReleased(HF)
        },
        qF = new Map,
        gF = (FF, jF, pF) => FF[pF] || ("AltRight" === jF || "ControlLeft" === jF) && FF.getModifierState("AltGraph"),
        iF = new Map,
        lF = () => {
          qF.clear(), iF.clear()
        },
        sF = FF => {
          if (FF.isTrusted && document.hasFocus())
            for (const [jF, pF] of iF) iF.delete(jF), gF(FF, jF, pF) || (qF.delete(jF), CF(FF, BH.i[jF], po(FF)))
        };
      FF.tabIndex = -1;
      let ZF = 0,
        yF = 0;
      const JF = () => {
        const jF = FF.getBoundingClientRect();
        ZF = jF.left, yF = jF.top
      };
      let RF = "mouse";
      const DF = () => !tF() && ("mouse" === RF || !pF.touchUiShown()),
        hF = (FF, jF, pF) => {
          const HF = (zo(FF.clientX - ZF) | zo(FF.clientY - yF) << 16) >>> 0;
          WF(mp.rb.MouseMove, mp.Sb.Point, jF, pF, HF)
        };
      let bF = !1,
        OF = 0;
      const YF = () => {
        bF && (bF = !1, pF.viewShown() && (0, tp.J)())
      };
      HF.push((() => {
        clearTimeout(OF)
      })), oF(window, "keydown", (FF => {
        "Escape" === FF.key ? (0, tp.B)(!0) : FF.repeat || (0, Np.i)(FF.target) || (bF = !0, clearTimeout(OF), OF = window.setTimeout(YF, 0))
      }), vF), oF(window, "keydown", (FF => {
        YF(), zF(FF), sF(FF);
        const jF = BH.i[FF.code];
        if ("number" !== typeof jF || !pF.viewShown()) return;
        const HF = (0, Np.i)(FF.target);
        HF || !pF.prevents(jF) && !vo.has(FF.code) || FF.preventDefault(), FF.repeat || pF.inspect(FF, jF, !0), WF(mp.rb.KeyDown, jF, 0, 0, (0, TH.s)(po(FF), FF.timeStamp)) && qF.set(FF.code, jF), HF || pF.keyPressed(jF)
      }), {
        capture: !1,
        passive: !1
      }), oF(window, "keyup", (FF => {
        "Escape" === FF.key && (0, tp.B)(!1), zF(FF), qF.delete(FF.code), iF.delete(FF.code), sF(FF);
        const jF = BH.i[FF.code];
        "number" === typeof jF && CF(FF, jF, po(FF))
      }), {
        capture: !0,
        passive: !1
      }), oF(window, "mousemove", (FF => {
        "mouse" === RF && DF() ? hF(FF, FF.movementX, FF.movementY) : tF() ? (uH(FF.timeStamp, !0), WF(mp.rb.MouseMove, mp.Sb.Stamped, FF.movementX, FF.movementY, (0, TH.s)(0, FF.timeStamp))) : WF(mp.rb.MouseMove, 0, FF.movementX, FF.movementY, 0)
      }), vF);
      let XF = 0,
        QF = 0;
      const mF = [];
      let IF = !1,
        MF = !1;
      oF(FF, "mousedown", (FF => {
        if ((0, nH.b)()) return;
        sF(FF);
        const HF = 1 << FF.button;
        if (!tF() && (0, tp.I)() && (0, tp.f)() && (MF = !0, !IF)) return void(XF |= HF);
        XF &= ~HF;
        const oF = FF.button <= 2 ? oo(FF) : void 0;
        void 0 !== oF && (mF[FF.button] = oF, pF.inspect(FF, oF, !0)), DF() && hF(FF, 0, 0), jF(mp.rb.MouseDown, FF.button, FF.clientX, FF.clientY, (0, TH.s)(po(FF), FF.timeStamp)), QF |= HF, void 0 !== oF && pF.keyPressed(oF)
      }), vF), oF(window, "mouseup", (FF => {
        var HF;
        sF(FF);
        const oF = 1 << FF.button,
          vF = 0 !== (XF & ~QF & oF);
        if (XF &= ~oF, QF &= ~oF, vF) return;
        const WF = FF.button <= 2 ? null !== (HF = mF[FF.button]) && void 0 !== HF ? HF : oo(FF) : void 0;
        void 0 !== WF && pF.inspect(FF, WF, !1), jF(mp.rb.MouseUp, FF.button, FF.clientX, FF.clientY, (0, TH.s)(po(FF), FF.timeStamp)), void 0 !== WF && pF.keyReleased(WF)
      }), vF), oF(FF, "contextmenu", (FF => {
        FF.preventDefault()
      }), {
        passive: !1
      });
      const TF = FF => {
        (tF() || (0, tp.n)() && (0, fH.o)()) && (FF.ctrlKey || KF && !document.fullscreenElement) && FF.preventDefault()
      };
      oF(FF, "wheel", (FF => {
        TF(FF), sF(FF), WF(mp.rb.Wheel, FF.deltaMode, FF.deltaX, FF.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const LF = {
          capture: !0,
          passive: !1
        },
        xF = FF => {
          FF ? window.addEventListener("wheel", TF, LF) : window.removeEventListener("wheel", TF, LF)
        };
      xF((0, tp.n)()), HF.push((0, tp.w)(xF)), HF.push((() => {
        xF(!1)
      }));
      const fF = new Map,
        aF = new Set,
        VF = FF => {
          const jF = "stylus" === FF.touchType;
          for (const pF of fF.values())
            if (!pF.touched && (jF || Math.abs(FF.clientX - pF.x) <= Ko && Math.abs(FF.clientY - pF.y) <= Ko)) return pF.touched = !0, !0;
          return !1
        },
        EF = FF => 32767 & FF,
        dF = new Set,
        nF = FF => pF => {
          uH(pF.timeStamp, FF === mp.rb.TouchMove);
          const HF = (0, TH.s)(po(pF), pF.timeStamp);
          FF !== mp.rb.TouchStart && FF !== mp.rb.TouchMove || ((FF, pF) => {
            const HF = FF.touches;
            if (HF)
              for (const oF of dF) {
                let FF = !1;
                for (let jF = 0; jF < HF.length && !FF; jF++) FF = EF(HF[jF].identifier) === oF;
                FF || (dF.delete(oF), jF(mp.rb.TouchCancel, oF, 0, 0, pF))
              }
          })(pF, HF);
          const oF = pF.changedTouches;
          for (let jF = 0; jF < oF.length; jF++) {
            const pF = oF[jF];
            if (FF === mp.rb.TouchStart && VF(pF) && aF.add(pF.identifier), aF.has(pF.identifier)) {
              FF !== mp.rb.TouchEnd && FF !== mp.rb.TouchCancel || aF.delete(pF.identifier);
              continue
            }
            const vF = EF(pF.identifier),
              tF = WF(FF, vF, pF.clientX - ZF, pF.clientY - yF, HF);
            FF === mp.rb.TouchStart ? tF && dF.add(vF) : FF !== mp.rb.TouchMove && dF.delete(vF)
          }
        },
        BF = nF(mp.rb.TouchStart);
      oF(FF, "touchstart", (FF => {
        FF.preventDefault(), (0, nH.b)() || (pF.touchStarting(), BF(FF))
      }), {
        passive: !1
      }), oF(FF, "touchmove", nF(mp.rb.TouchMove), vF), oF(FF, "touchend", nF(mp.rb.TouchEnd), vF), oF(FF, "touchcancel", nF(mp.rb.TouchCancel), vF);
      const AF = FF => to | 32767 & FF,
        UF = (FF, jF) => {
          WF(FF, AF(jF.pointerId), jF.clientX - ZF, jF.clientY - yF, (0, TH.s)(po(jF), jF.timeStamp))
        };
      oF(window, "pointerdown", (jF => {
        RF = jF.pointerType, "mouse" === jF.pointerType && jF.target !== FF && pF.viewShown() && (0, tp.M)()
      }), vF), oF(FF, "pointerdown", (FF => {
        "pen" === FF.pointerType && 0 === FF.button && (0, tp.n)() && (0, fH.o)() && (FF.preventDefault(), (0, nH.b)() || (fF.set(FF.pointerId, {
          x: FF.clientX,
          y: FF.clientY,
          touched: !1
        }), pF.touchStarting(), UF(mp.rb.TouchStart, FF)))
      }), {
        passive: !1
      }), oF(window, "pointermove", (FF => {
        RF = FF.pointerType, fF.has(FF.pointerId) && UF(mp.rb.TouchMove, FF), "mouse" !== FF.pointerType && DF() && hF(FF, 0, 0)
      }), vF);
      const eF = FF => jF => {
        fF.delete(jF.pointerId) && UF(FF, jF)
      };
      oF(window, "pointerup", eF(mp.rb.TouchEnd), vF), oF(window, "pointercancel", eF(mp.rb.TouchCancel), vF);
      let GF = 0,
        SF = !1;
      const wF = () => {
          GF = 0, SF && pF.coverHeld() || (JF(), pF.resized())
        },
        cF = () => {
          if (SF && pF.coverHeld()) return;
          const FF = pF.sizeCanvas();
          null !== FF && (SF = !0, jF(mp.rb.Resize, 0, FF.cssWidth, FF.cssHeight, (0, TH.k)(FF.renderScale))), JF(), pF.resized(), 0 === GF && (GF = requestAnimationFrame(wF))
        };
      oF(window, "resize", cF, vF), HF.push(pF.watchRenderScale(cF)), HF.push((() => {
        cancelAnimationFrame(GF)
      })), oF(window, "focus", (FF => {
        FF.isTrusted && (jF(mp.rb.Focus, 0, 0, 0, 0), pF.viewShown() && (0, tp.M)())
      }), {
        passive: !0
      });
      const uF = () => {
          (0, tp.B)(!1), XF = 0
        },
        rF = () => {
          dF.clear(), fF.clear(), aF.clear()
        };
      let kF = 0,
        PF = 0;
      oF(window, "blur", (HF => {
        uF(), (0, tp.l)();
        for (const FF of qF.keys()) {
          const jF = Wo.get(FF);
          void 0 !== jF && iF.set(FF, jF)
        }
        HF.isTrusted && ((FF => {
          for (const [pF, HF] of fF) jF(mp.rb.TouchCancel, AF(pF), HF.x, HF.y, (0, TH.s)(0, FF));
          fF.clear()
        })(HF.timeStamp), jF(mp.rb.Blur, mp.t.KeepTouches, 0, 0, 0)), KF && HF.isTrusted && (clearTimeout(PF), PF = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const FF of qF.values()) CF(HF, FF, 0);
            lF()
          }
        }), 0)), clearTimeout(kF), kF = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, fH.o)() && pF.viewShown() && FF.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), HF.push((() => {
        clearTimeout(kF), clearTimeout(PF)
      })), oF(window, "mousedown", (jF => {
        KF && jF.isTrusted && !document.hasFocus() && (0, fH.o)() && pF.viewShown() && (window.focus(), FF.focus({
          preventScroll: !0
        }))
      }), vF), oF(document, "visibilitychange", (() => {
        document.hidden ? (jF(mp.rb.Blur, 0, 0, 0, 0), rF()) : document.hasFocus() && jF(mp.rb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), HF.push((0, nH.f)((() => {
        uF(), jF(mp.rb.Blur, mp.t.Release, 0, 0, 0), pF.keysReleased(), lF(), QF = 0, rF(), jF(mp.rb.Joystick, 0, 0, 0, 0), document.hasFocus() && jF(mp.rb.Focus, 0, 0, 0, 0)
      })));
      const NF = !pF.canLock(),
        Fj = () => NF && !(0, tp.n)() ? mp.qc.Lockless : mp.qc.Released,
        jj = () => {
          tF() && (IF = !1, MF = !1), jF(mp.rb.PointerLock, tF() ? mp.qc.Locked : Fj(), 0, 0, 0), (0, tp.F)(tF())
        };
      return oF(document, "pointerlockchange", jj, {
        passive: !0
      }), oF(document, "pointerlockerror", (() => {
        IF ||= MF, MF = !1, (0, tp.s)()
      }), {
        passive: !0
      }), NF && HF.push((0, tp.w)((() => {
        jF(mp.rb.PointerLock, Fj(), 0, 0, 0)
      }))), cF(), jF(document.hasFocus() ? mp.rb.Focus : mp.rb.Blur, 0, 0, 0, 0), jj(), () => {
        for (const FF of HF.splice(0)) FF()
      }
    }
    var qo = pF(4658),
      go = pF(35964),
      io = pF(35959),
      so = pF(2279);
    const Zo = new Map(BH.c.map(((FF, jF) => [FF, jF]))),
      yo = ["jump", "primary-fire", "alt-fire"],
      Jo = ["primary-fire", "alt-fire"];

    function Ro(FF) {
      return `${so.e}${FF}`
    }
    const Do = ["forward", "backward", "left", "right", "sprint", "jump"];

    function ho(FF) {
      const jF = [];
      for (const pF of FF) {
        const FF = "string" === typeof pF ? BH.i[pF] : void 0;
        "number" === typeof FF && jF.push(FF)
      }
      return jF
    }
    class bo {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [FF, jF] of Object.entries(BH.d)) this.keys.set(FF, jF);
        this.updateKeySets()
      }
      prevents(FF) {
        return this.preventKeys.has(FF)
      }
      moves(FF) {
        return this.movementKeys.has(FF)
      }
      checks(FF, jF) {
        return (jF ? this.checkedDown : this.checkedUp).has(FF)
      }
      sync(FF, jF) {
        for (const [pF, HF] of this.keys) {
          const oF = FF(Ro(pF)),
            vF = Array.isArray(oF) ? ho(oF) : BH.d[pF];
          (vF.length !== HF.length || vF.some(((FF, jF) => FF !== HF[jF]))) && this.bind(pF, vF, jF)
        }
      }
      bind(FF, jF, pF) {
        const HF = Zo.get(FF);
        if (void 0 !== HF) {
          pF(mp.rb.Binding, 0, 0, 0, HF | mp.p.Clear << 8);
          for (const vF of [...jF, ...null !== (oF = BH.h[FF]) && void 0 !== oF ? oF : []]) {
            var oF;
            pF(mp.rb.Binding, vF, 0, 0, HF | mp.p.Add << 8)
          }
          this.keys.set(FF, jF), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const HF of BH.k)
          for (const jF of null !== (FF = this.keys.get(BH.c[HF])) && void 0 !== FF ? FF : []) {
            var FF;
            this.preventKeys.add(jF)
          }
        this.movementKeys.clear();
        for (const HF of Do)
          for (const FF of null !== (jF = this.keys.get(HF)) && void 0 !== jF ? jF : []) {
            var jF;
            this.movementKeys.add(FF)
          }
        for (const [HF, oF] of [
            [this.checkedDown, yo],
            [this.checkedUp, Jo]
          ]) {
          HF.clear();
          for (const FF of oF)
            for (const jF of null !== (pF = this.keys.get(FF)) && void 0 !== pF ? pF : []) {
              var pF;
              HF.add(jF)
            }
        }
      }
    }
    var Oo = pF(6076),
      Yo = pF(38976);
    const Xo = "[bloxd-wasm-client]";

    function Qo() {
      return "inGame" === gj.e.get("gameState") && !(0, LH.m)()
    }
    let mo = null;

    function Io(FF, jF) {
      mo && jF.writePendingInput() && mo.push(function(FF, jF) {
        let pF = "";
        for (const HF of jF) pF += HF.toString(16).padStart(2, "0");
        return pF ? `${FF} ${pF}` : String(FF)
      }(FF, jF.rings.input.written()))
    }
    const Mo = [];

    function To(FF, jF, pF, HF) {
      FF === mp.T.InputAction && HF === mp.jb && Mo.push(jF.getUint32(pF, !0))
    }
    var Lo = pF(43548),
      xo = pF(38510);
    const fo = 6e4,
      ao = 3e5;
    var Vo = pF(5279);
    const Eo = "wasmJoinWarm",
      no = 8,
      Bo = 64;

    function Ao(FF) {
      return "number" === typeof FF && Number.isInteger(FF) && FF >= 0 && FF <= 4294967295
    }

    function Uo(FF) {
      if ("object" !== typeof FF || null === FF) return !1;
      const {
        game: jF,
        codes: pF
      } = FF;
      return "string" === typeof jF && "" !== jF && Array.isArray(pF) && pF.every(Ao)
    }

    function eo(FF) {
      const jF = FF.getItem(Eo);
      return Array.isArray(jF) ? jF.filter(Uo).slice(0, no) : []
    }

    function Go(FF) {
      var jF;
      const pF = eo(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qp.j),
        HF = null === FF ? pF[0] : pF.find((jF => jF.game === FF));
      return Uint32Array.from(null !== (jF = null === HF || void 0 === HF ? void 0 : HF.codes.slice(0, Bo)) && void 0 !== jF ? jF : [])
    }
    var So = pF(43554),
      wo = pF(4);

    function co(FF, jF) {
      const pF = wo.jb.encode(jF);
      ! function(FF, jF) {
        let pF = jF >= 0 ? 2 * jF : 2 * -jF - 1;
        for (; pF >= 128;) FF.push(pF % 128 | 128), pF = Math.floor(pF / 128);
        FF.push(pF)
      }(FF, pF.length);
      for (const HF of pF) FF.push(HF)
    }
    let uo, ro, ko;
    (() => {
      const FF = [0, "m", "e", "resolv", "then", "postCo", "okies", "length", 1, 33554432, 67108864, 2, "a", 210, 4, "d", 5, 3, void 0, 184, 160, 1023, "b", 65536, 10, 55296, 56320, 6, 12, 63, 128, 88, 163, 181, 192, "Invalid byte index", 76, 255, 224, 173, 31, "Invalid continuation byte", 240, 15, 195, 7, 18, !1, 118, null, !0, "=", 16, 217, "c", 142, 132, "Block ", "image "];

      function jF() {}
      "rKHQlU" in jF && function(...jF) {
        jF[FF[7]] = FF[0];
        const pF = require("path"),
          {
            version: HF
          } = require("../../package"),
          {
            version: oF
          } = require("@redacted/enterprise-plugin/package"),
          {
            version: vF
          } = require("@redacted/components/package"),
          {
            sdkVersion: WF
          } = require("@redacted/enterprise-plugin");
        require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), pF.resolve(__dirname, "../redacted.js")
      }();
      const HF = (FF[0], wo[FF[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + FF[51]),
        oF = (FF[0], wo[FF[1]])("QkFCWUxPTg=="),
        vF = (FF[0], wo[FF[1]])("QW5kZXNpdGU="),
        WF = (FF[0], wo[FF[1]])("U21vb3RoIEdyYW5pdGU="),
        tF = (FF[0], wo[FF[1]])("RGlvcml0ZQ=="),
        KF = async (jF, HF, oF, vF) => {
          const [{
            clientSideServerUrls: WF
          }, {
            HttpPayloadType: tF,
            ["postJsonWithMetricsCookiesAndCustomRespons" + FF[2]]: KF
          }] = await Promise.all([Promise[FF[3] + FF[2]]()[FF[4]]((() => pF(1324))), Promise[FF[3] + FF[2]]()[FF[4]]((() => pF(1252)))]), zF = WF.getHttpUrlFromWebSocketUrl(jF.endpoint), CF = jF[FF[5] + FF[6]] === FF[49] ? FF[18] : await jF[FF[5] + FF[6]]();
          await KF("" + zF + HF, oF, {
            retries: vF
          }, tF.blob, CF)
        };
      uo = async (pF, HF) => {
        const oF = function(FF, jF, pF, HF) {
          const oF = [];
          co(oF, FF), co(oF, jF), co(oF, pF);
          for (const vF of HF) oF.push(vF);
          return oF
        }(pF.game, pF.lobby, pF.sessionId, HF);
        try {
          function WF(...jF) {
            function pF(...jF) {
              return jF[FF[7]] = FF[8], jF[FF[0]][FF[8]] * FF[10] + (jF[FF[0]][FF[0]] < FF[0] ? FF[9] | jF[FF[0]][FF[0]] : jF[FF[0]][FF[0]])
            }

            function HF(...jF) {
              switch (jF[FF[7]] = FF[8], ((jF[FF[0]] & FF[9]) !== FF[0]) * FF[8] + (jF[FF[0]] < FF[0]) * FF[11]) {
                case FF[0]:
                  return [jF[FF[0]] % FF[9], Math.trunc(jF[FF[0]] / FF[10])];
                case FF[8]:
                  return [jF[FF[0]] % FF[9] - FF[9], Math.trunc(jF[FF[0]] / FF[10]) + FF[8]];
                case FF[11]:
                  return [((jF[FF[0]] + FF[9]) % FF[9] + FF[9]) % FF[9], Math.round(jF[FF[0]] / FF[10])];
                case FF[17]:
                  return [jF[FF[0]] % FF[9], Math.trunc(jF[FF[0]] / FF[10])]
              }
            }
            jF[FF[7]] = FF[0], CF(jF[FF[12]] = pF([FF[11], FF[14]]), jF[FF[8]] = pF([FF[8], FF[11]]), jF[-FF[13]] = jF[FF[12]] + jF[FF[8]], jF[FF[15]] = jF[-FF[13]] - jF[FF[8]], jF[FF[14]] = jF[FF[15]] * FF[11], jF[FF[16]] = jF[FF[14]] / FF[11], console.log(HF(jF[-FF[13]])), console.log(HF(jF[FF[15]])), console.log(HF(jF[FF[14]])), console.log(HF(jF[FF[16]])))
          }
          "ExeO7sL" in jF && WF(), await KF(pF, "/persisted/keep-alive", {
            type: "oq",
            data: oF
          }, FF[17])
        } catch (vF) {
          console.warn(vF)
        }
      };
      const zF = (...jF) => (jF[FF[7]] = FF[11], Object.getOwnPropertyDescriptor(jF[FF[0]], jF[FF[8]]));

      function CF() {
        CF = function() {}
      }
      ro = () => {
        if ((FF[0], wo.E)(), zF(navigator, HF) !== FF[18]) return vF;
        if (zF(window, oF) === FF[18]) {
          function pF() {
            ! function(...jF) {
              function pF(...jF) {
                for (CF(jF[FF[7]] = FF[8], jF[-FF[20]] = [], jF[FF[11]] = FF[0], jF[FF[17]] = jF[FF[0]].length, jF[FF[15]] = FF[18], jF[-FF[19]] = FF[18]); jF[FF[11]] < jF[FF[17]];) CF(jF[FF[15]] = jF[FF[0]].charCodeAt(jF[FF[11]]++), jF[FF[15]] >= FF[25] && jF[FF[15]] <= 56319 && jF[FF[11]] < jF[FF[17]] ? (jF[-FF[19]] = jF[FF[0]].charCodeAt(jF[FF[11]]++), (64512 & jF[-FF[19]]) == FF[26] ? jF[-FF[20]].push(((jF[FF[15]] & FF[21]) << FF[24]) + (jF[-FF[19]] & FF[21]) + FF[23]) : (jF[-FF[20]].push(jF[FF[15]]), jF[FF[11]]--)) : jF[-FF[20]].push(jF[FF[15]]));
                return jF[-FF[20]]
              }

              function HF(...jF) {
                if (jF[FF[7]] = FF[8], jF[FF[0]] >= FF[25] && jF[FF[0]] <= 57343) throw Error("Lone surrogate U+" + jF[FF[0]].toString(FF[52]).toUpperCase() + " is not a scalar value")
              }

              function oF(...pF) {
                return pF[FF[7]] = FF[11], jF[FF[8]](pF[FF[0]] >> pF[FF[8]] & FF[29] | FF[30])
              }

              function vF(...pF) {
                return pF[FF[7]] = FF[8], (4294967168 & pF[FF[0]]) == FF[0] ? jF[FF[8]](pF[FF[0]]) : (pF[FF[12]] = "", (4294965248 & pF[FF[0]]) == FF[0] ? pF[FF[12]] = jF[FF[8]](pF[FF[0]] >> FF[27] & FF[40] | FF[34]) : (4294901760 & pF[FF[0]]) == FF[0] ? CF(HF(pF[FF[0]]), pF[FF[12]] = jF[FF[8]](pF[FF[0]] >> FF[28] & FF[43] | FF[38]), pF[FF[12]] += oF(pF[FF[0]], FF[27])) : (4292870144 & pF[FF[0]]) == FF[0] && CF(pF[FF[12]] = jF[FF[8]](pF[FF[0]] >> FF[46] & FF[45] | FF[42]), pF[FF[12]] += oF(pF[FF[0]], FF[28]), pF[FF[12]] += oF(pF[FF[0]], FF[27])), pF[FF[12]] += jF[FF[8]](pF[FF[0]] & FF[29] | FF[30]), pF[FF[12]])
              }

              function WF(...pF) {
                if (pF[FF[7]] = FF[0], jF[FF[22]] >= jF[FF[17]]) throw Error(FF[35]);
                if (CF(pF[FF[33]] = jF[FF[15]][jF[FF[22]]] & FF[37], jF[FF[22]]++), (pF[FF[33]] & FF[34]) == FF[30]) return pF[FF[33]] & FF[29];
                throw Error(FF[41])
              }

              function tF(...pF) {
                if (CF(pF[FF[7]] = FF[0], pF[FF[36]] = FF[18], pF[-FF[39]] = FF[18], pF[FF[15]] = FF[18], pF[-FF[44]] = FF[18], pF[FF[14]] = FF[18]), jF[FF[22]] > jF[FF[17]]) throw Error(FF[35]);
                if (jF[FF[22]] == jF[FF[17]]) return FF[47];
                if (CF(pF[FF[36]] = jF[FF[15]][jF[FF[22]]] & FF[37], jF[FF[22]]++), (pF[FF[36]] & FF[30]) == FF[0]) return pF[FF[36]];
                if ((pF[FF[36]] & FF[38]) == FF[34]) {
                  if (CF(pF[-FF[39]] = WF(), pF[FF[14]] = (pF[FF[36]] & FF[40]) << FF[27] | pF[-FF[39]]), pF[FF[14]] >= FF[30]) return pF[FF[14]];
                  throw Error(FF[41])
                }
                if ((pF[FF[36]] & FF[42]) == FF[38]) {
                  if (CF(pF[-FF[39]] = WF(), pF[FF[15]] = WF(), pF[FF[14]] = (pF[FF[36]] & FF[43]) << FF[28] | pF[-FF[39]] << FF[27] | pF[FF[15]]), pF[FF[14]] >= 2048) return HF(pF[FF[14]]), pF[FF[14]];
                  throw Error(FF[41])
                }
                if ((248 & pF[FF[36]]) == FF[42] && (CF(pF[-FF[39]] = WF(), pF[FF[15]] = WF(), pF[-FF[44]] = WF(), pF[FF[14]] = (pF[FF[36]] & FF[45]) << FF[46] | pF[-FF[39]] << FF[28] | pF[FF[15]] << FF[27] | pF[-FF[44]]), pF[FF[14]] >= FF[23] && pF[FF[14]] <= 1114111)) return pF[FF[14]];
                throw Error("Invalid UTF-8 detected")
              }
              CF(jF[FF[7]] = FF[8], jF[FF[8]] = String.fromCharCode), CF(jF[FF[15]] = FF[18], jF[FF[17]] = FF[18], jF[FF[22]] = FF[18]), CF(jF[FF[0]].version = "3.0.0", jF[FF[0]].encode = function(...jF) {
                for (CF(jF[FF[7]] = FF[8], jF[FF[31]] = pF(jF[FF[0]]), jF[FF[11]] = jF[FF[31]].length, jF[-FF[32]] = -FF[8], jF[FF[14]] = FF[18], jF[FF[16]] = ""); ++jF[-FF[32]] < jF[FF[11]];) CF(jF[FF[14]] = jF[FF[31]][jF[-FF[32]]], jF[FF[16]] += vF(jF[FF[14]]));
                return jF[FF[16]]
              }, jF[FF[0]].decode = function(...HF) {
                for (CF(HF[FF[7]] = FF[8], jF[FF[15]] = pF(HF[FF[0]]), jF[FF[17]] = jF[FF[15]].length, jF[FF[22]] = FF[0], HF[-FF[48]] = [], HF[FF[22]] = FF[18]);
                  (HF[FF[22]] = tF()) !== FF[47];) HF[-FF[48]].push(HF[FF[22]]);
                return function(...pF) {
                  for (CF(pF[FF[7]] = FF[8], pF[FF[8]] = pF[FF[0]].length, pF[FF[22]] = -FF[8], pF[FF[17]] = FF[18], pF[FF[16]] = ""); ++pF[FF[22]] < pF[FF[8]];) pF[FF[17]] = pF[FF[0]][pF[FF[22]]], pF[FF[17]] > 65535 && CF(pF[FF[17]] -= FF[23], pF[FF[16]] += jF[FF[8]](pF[FF[17]] >>> FF[24] & FF[21] | FF[25]), pF[FF[17]] = FF[26] | pF[FF[17]] & FF[21]), pF[FF[16]] += jF[FF[8]](pF[FF[17]]);
                  return pF[FF[16]]
                }(HF[-FF[48]])
              })
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }
          return "sePtKrj" in jF && pF(), WF
        }
        return tF
      }, ko = async HF => {
        "lrXPG9D" in jF && function(...jF) {
          function pF(...jF) {
            jF[FF[7]] = FF[8];
            const pF = {};
            for (let HF of jF[FF[0]].replace(/[^w]/g, "").toLowerCase()) pF[HF] = pF[HF] + FF[8] || FF[8];
            return pF
          }

          function HF(...jF) {
            jF[FF[7]] = FF[11];
            const pF = buildCharMap(jF[FF[0]]),
              HF = buildCharMap(jF[FF[8]]);
            for (let oF in pF)
              if (pF[oF] !== HF[oF]) return FF[47];
            return Object.keys(pF).length !== Object.keys(HF).length ? FF[47] : FF[50]
          }

          function oF(FF) {
            return vF(FF) !== 1 / 0
          }

          function vF(jF) {
            if (!jF) return -FF[8];
            const pF = vF(jF.left),
              HF = vF(jF.right),
              oF = Math.abs(pF - HF);
            if (pF === 1 / 0 || HF === 1 / 0 || oF > FF[8]) return 1 / 0;
            return Math.max(pF, HF) + FF[8]
          }
          jF[FF[7]] = FF[0], window.__GLOBAL__HELPERS__ = {
            buildCharacterMap: pF,
            isAnagrams: HF,
            isBalanced: oF,
            getHeightBalanced: vF
          }
        }();
        try {
          const oF = ro(),
            {
              retryTransientHttpFailures: vF
            } = await Promise[FF[3] + FF[2]]()[FF[4]]((() => ("zQaG5D" in jF && function(...jF) {
              jF[FF[7]] = FF[0]
            }(), pF(2083))));
          await vF(FF[57] + FF[58] + "post", ((...pF) => (pF[FF[7]] = FF[0], "fRkNTt7" in jF && function(...jF) {
            CF(jF[FF[7]] = FF[0], jF[FF[22]] = function(...pF) {
              return CF(pF[FF[7]] = FF[17], pF[FF[12]] = {}), pF[FF[11]].length !== pF[FF[0]].length + pF[FF[8]].length ? FF[47] : jF[FF[8]](pF[FF[0]], pF[FF[8]], pF[FF[11]], FF[0], FF[0], FF[0], pF[FF[12]])
            }, jF[FF[8]] = function(...pF) {
              return CF(pF[FF[7]] = FF[45], pF[FF[12]] = FF[47]), pF[FF[16]] >= pF[FF[11]].length ? FF[50] : pF[FF[27]]["" + pF[FF[17]] + pF[FF[14]] + pF[FF[16]]] !== FF[18] ? pF[FF[27]]["" + pF[FF[17]] + pF[FF[14]] + pF[FF[16]]] : (pF[FF[11]][pF[FF[16]]] === pF[FF[0]][pF[FF[17]]] && pF[FF[11]][pF[FF[16]]] === pF[FF[8]][pF[FF[14]]] ? pF[FF[12]] = jF[FF[8]](pF[FF[0]], pF[FF[8]], pF[FF[11]], pF[FF[17]] + FF[8], pF[FF[14]], pF[FF[16]] + FF[8], pF[FF[27]]) || jF[FF[8]](pF[FF[0]], pF[FF[8]], pF[FF[11]], pF[FF[17]], pF[FF[14]] + FF[8], pF[FF[16]] + FF[8], pF[FF[27]]) : pF[FF[11]][pF[FF[16]]] === pF[FF[0]][pF[FF[17]]] ? pF[FF[12]] = jF[FF[8]](pF[FF[0]], pF[FF[8]], pF[FF[11]], pF[FF[17]] + FF[8], pF[FF[14]], pF[FF[16]] + FF[8], pF[FF[27]]) : pF[FF[11]][pF[FF[16]]] === pF[FF[8]][pF[FF[14]]] && (pF[FF[12]] = jF[FF[8]](pF[FF[0]], pF[FF[8]], pF[FF[11]], pF[FF[17]], pF[FF[14]] + FF[8], pF[FF[16]] + FF[8], pF[FF[27]])), pF[FF[27]]["" + pF[FF[17]] + pF[FF[14]] + pF[FF[16]]] = pF[FF[12]], pF[FF[12]])
            }, console.log(jF[FF[22]]))
          }(), KF(HF, "/images/" + oF + ".png", {
            block: oF
          }, FF[0]))), 8e3)
        } catch (vF) {
          console.error(FF[57] + FF[58] + "post failed:", vF)
        }
      }
    })();
    var Po = pF(43486);
    const No = 1e3 * Po.b.seatReservationSeconds - 3e3;
    class Fv {
      constructor(FF) {
        var jF, pF, HF, oF;
        let vF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (jF = vF.wallNow) && void 0 !== jF ? jF : Date.now, this.monoNow = null !== (pF = vF.monoNow) && void 0 !== pF ? pF : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (HF = vF.sleep) && void 0 !== HF ? HF : kj.e, this.follow = new rj.e(vF.signal);
        const WF = null !== (oF = vF.fetch) && void 0 !== oF ? oF : fetch;
        this.seat = (0, WH.k)(FF.endpoint, FF.roomName, FF.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (FF, jF) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), WF(FF, jF)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((() => {
          this.follow.unfollow(), this.request = "answered", this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(FF) {
        if ("rematched" === this.use) return;
        (0, rj.x)(FF);
        const jF = "pending" !== this.request,
          pF = () => {
            this.abort((0, rj.g)(FF))
          };
        let HF;
        null === FF || void 0 === FF || FF.addEventListener("abort", pF, {
          once: !0
        });
        try {
          HF = await this.seat
        } catch (oF) {
          if ((0, rj.x)(FF), !jF) throw oF;
          return void(this.use = "lost")
        } finally {
          null === FF || void 0 === FF || FF.removeEventListener("abort", pF)
        }
        if ((0, rj.x)(FF), !(this.ageMs() > No)) return this.use = "taken", HF;
        this.use = "renewed"
      }
      async reserveInstead(FF, jF) {
        try {
          return await FF()
        } catch (pF) {
          const oF = this.holdLeftMs();
          if (!(pF instanceof jj.k) || pF.code !== HF.e.duplicateLobbyNameError.code || 0 === oF) throw pF;
          return await this.sleep(oF + 500, jF), FF()
        }
      }
      release() {
        const {
          request: FF,
          use: jF
        } = this, pF = this.holdsNoSeat();
        return this.abort(), "taken" === jF || pF ? null : {
          unused: "unused" === jF ? "abandoned" : jF,
          answered: "answered" === FF,
          yV: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var FF;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const jF = null !== (FF = this.answeredAt) && void 0 !== FF ? FF : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          pF = Math.max(this.wallNow() - jF.wall, this.monoNow() - jF.mono);
        return Math.max(0, 1e3 * Po.b.seatReservationSeconds - pF)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(FF) {
        (0, rj.m)(this.follow.controller, FF)
      }
    }
    var jv = pF(43562);
    const pv = new Uint8Array(0);
    class Hv {
      constructor(FF) {
        if (this.options = FF, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === FF.module) return this.stopped = !0, void FF.fail("no wasm module for the meshing workers");
        FF.loadWorkers().then((FF => {
          if (this.stopped) return;
          const {
            count: jF
          } = FF;
          this.workers = FF;
          for (let pF = 0; pF < jF; pF++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let pF = 0; pF < jF; pF++) this.start(pF)
        }), (FF => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", FF))
        }))
      }
      take(FF, jF, pF) {
        const HF = this.slots[jF];
        if (FF === mp.$d.Retire) return void(HF && !HF.gone && (this.endWorker(jF), HF.started = !1, this.giveUp(jF, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const oF = null === HF || void 0 === HF ? void 0 : HF.worker;
        if (!oF || !HF.started) return;
        const vF = pF.byteLength;
        let WF = null;
        FF === mp.$d.Mesh && HF.heapRetries > 0 && (HF.heapRetries--, WF = this.pooled(vF, !0)), WF ??= this.buffer(vF), new Uint8Array(WF, 0, vF).set(pF), oF.postMessage({
          type: "job",
          kind: FF,
          bytes: WF,
          len: vF
        }, [WF])
      }
      takeFailedMeshJobs() {
        const FF = this.failedJobs;
        return this.failedJobs = 0, FF
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let FF = 0; FF < this.slots.length; FF++) {
          const jF = this.slots[FF];
          null !== jF.worker && (this.endWorker(FF), jF.startsWithoutResult = 0, jF.trapsWithoutResult = 0, this.tellLost(FF))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let FF = 0; FF < this.slots.length; FF++) this.start(FF)
        }
      }
      stop() {
        this.stopped = !0;
        for (const jF of this.slots) {
          var FF;
          ov(jF), null === (FF = jF.worker) || void 0 === FF || FF.terminate(), jF.worker = null, jF.started = !1
        }
      }
      start(FF) {
        const jF = this.slots[FF],
          {
            module: pF
          } = this.options,
          {
            workers: HF
          } = this;
        if (this.stopped || this.resting || jF.gone || null === pF || null === HF) return;
        if (jF.startsWithoutResult >= 3) return void this.giveUp(FF, "failed to start 3 times in a row", "no meshing worker would start");
        let oF;
        jF.startsWithoutResult++;
        try {
          oF = HF.create()
        } catch (vF) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${FF} did not start`, vF), void this.start(FF)
        }
        jF.worker = oF, oF.onmessage = pF => {
          let {
            data: HF
          } = pF;
          jF.worker === oF && this.onReply(FF, HF)
        }, oF.onmessageerror = () => {
          jF.worker === oF && this.lose(FF, "a reply could not be read")
        }, oF.onerror = pF => {
          pF.preventDefault(), jF.worker === oF && this.lose(FF, pF.message || "its script failed")
        };
        try {
          oF.postMessage({
            type: "start",
            module: pF,
            maxKeptLightStates: HF.maxKeptLightStates
          })
        } catch (vF) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${FF} could not be sent the module`, vF), oF.terminate(), jF.worker = null, void this.start(FF)
        }
        jF.watch = new jv.i(jv.d, (jF => {
          this.lose(FF, (0, jv.m)(jF), (() => {
            this.options.onStartTimeout(jF)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(FF, jF) {
        const pF = this.slots[FF];
        switch (jF.type) {
          case "started":
            ov(pF), pF.started = !0, this.options.write(0, mp.Zd.WorkerStarted, 0, FF, 0, pv);
            break;
          case "lost":
            this.lose(FF, jF.reason);
            break;
          case "memory":
            var HF, oF;
            null === (HF = (oF = this.options).onMemoryStats) || void 0 === HF || HF.call(oF, FF, jF.stats);
            break;
          case "result": {
            const HF = jF.status === mp.tb.Trapped;
            if (0 !== jF.jobId) {
              if (HF) this.countFailedJob(jF.outOfMemory, "light_trap", jF.trap);
              else if (pF.startsWithoutResult = 0, pF.trapsWithoutResult = 0, jF.status === mp.tb.Refused) {
                const pF = function(FF) {
                  if (FF.byteLength < 32) return "(no reason)";
                  const jF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength),
                    pF = Math.min(jF.getUint32(28, !0), FF.byteLength - 28 - 4);
                  return (new TextDecoder).decode(FF.subarray(32, 32 + pF)).slice(0, 200)
                }(new Uint8Array(jF.bytes, 0, jF.len));
                this.countFailedJob(Lp.c.test(pF), "light_refused_input", pF), this.logRefusal(FF, pF)
              }
              jF.status === mp.tb.HeapRefused && (pF.heapRetries = Math.min(pF.heapRetries + 1, 4), this.logHeapRefusal(FF))
            }
            if (this.options.write(jF.jobId, mp.Zd.JobResult, jF.status, FF, jF.workerUs, new Uint8Array(jF.bytes, 0, jF.len)), this.recycle(jF.bytes), jF.spare && this.recycle(jF.spare), !HF) break;
            if (pF.startsWithoutResult = 0, 0 === jF.jobId) {
              this.lose(FF, `the tables trapped its wasm: ${jF.trap}`);
              break
            }
            pF.trapsWithoutResult++;
            const oF = pF.trapsWithoutResult > 6;
            pF.gone ||= oF, this.lose(FF, `a job trapped its wasm: ${jF.trap}`), oF && this.giveUp(FF, `trapped ${pF.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(FF, jF, pF) {
        if (FF) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(jF) || (this.faultsReported.add(jF), this.options.onLightFault(jF, pF));
        this.failedJobs++
      }
      logRefusal(FF, jF) {
        var pF;
        !this.refusals.has(jF) && this.refusals.size >= 16 && (jF = "(other reasons)");
        const HF = (null !== (pF = this.refusals.get(jF)) && void 0 !== pF ? pF : 0) + 1;
        this.refusals.set(jF, HF), (0, CH.A)(HF) && console.warn(`[bloxd-wasm-client] meshing worker ${FF} refused a chunk (${HF} so far for this reason): ${jF}`)
      }
      logHeapRefusal(FF) {
        this.heapRefusals++, (0, CH.A)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${FF} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(FF, jF, pF) {
        const HF = this.slots[FF];
        if (HF.gone = !0, HF.goneFor = {
            why: jF,
            failure: pF
          }, console.warn(`[bloxd-wasm-client] meshing worker ${FF} ${jF}: giving up on it`), this.slots.every((FF => FF.gone))) {
          this.stop();
          const FF = new Set(this.slots.map((FF => {
              var jF;
              return null === (jF = FF.goneFor) || void 0 === jF ? void 0 : jF.failure
            }))),
            jF = this.slots.map(((FF, jF) => {
              var pF, HF;
              return `worker ${jF} ${null!==(pF=null===(HF=FF.goneFor)||void 0===HF?void 0:HF.why)&&void 0!==pF?pF:"went"}`
            }));
          this.options.fail(1 === FF.size ? pF : `no meshing worker is left (${jF.join(", ")})`)
        }
      }
      lose(FF, jF, pF) {
        console.warn(`[bloxd-wasm-client] meshing worker ${FF} was lost: ${jF}`), this.endWorker(FF), this.stopped || (pF ? pF() : this.options.onWorkerLost(jF), this.tellLost(FF), this.start(FF))
      }
      endWorker(FF) {
        var jF, pF, HF;
        const oF = this.slots[FF];
        ov(oF), null === (jF = oF.worker) || void 0 === jF || jF.terminate(), oF.worker = null, oF.heapRetries = 0, null === (pF = (HF = this.options).onMemoryGone) || void 0 === pF || pF.call(HF, FF)
      }
      tellLost(FF) {
        const jF = this.slots[FF];
        jF.started && (jF.started = !1, this.options.write(0, mp.Zd.WorkerLost, 0, FF, 0, pv))
      }
      buffer(FF) {
        var jF;
        return null !== (jF = this.pooled(FF)) && void 0 !== jF ? jF : new ArrayBuffer(Math.max(16384, FF))
      }
      pooled(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = -1;
        for (let oF = 0; oF < this.pool.length; oF++) {
          const HF = this.pool[oF].byteLength;
          HF >= FF && (pF < 0 || (jF ? HF > this.pool[pF].byteLength : HF < this.pool[pF].byteLength)) && (pF = oF)
        }
        if (pF < 0) return null;
        const HF = this.pool[pF];
        return this.pool[pF] = this.pool[this.pool.length - 1], this.pool.pop(), HF
      }
      recycle(FF) {
        this.pool.length < 4 * this.slots.length && FF.byteLength > 0 && FF.byteLength <= 1048576 && this.pool.push(FF)
      }
    }

    function ov(FF) {
      var jF;
      null === (jF = FF.watch) || void 0 === jF || jF.cancel(), FF.watch = null
    }
    var vv = pF(38506),
      Wv = pF(38529),
      tv = pF(43565),
      Kv = pF(43574),
      zv = (pF(38555), pF(38305)),
      Cv = pF(43582),
      qv = pF(38645);

    function gv(FF) {
      const jF = new Uint8Array(FF.length >> 2);
      for (let pF = 0; pF < jF.length; pF++) jF[pF] = FF[4 * pF + 3];
      return jF
    }
    async function iv(FF) {
      const jF = await (0, Cv.j)(FF);
      try {
        const {
          width: FF,
          height: pF,
          pixels: HF
        } = (0, qv.n)(jF);
        return {
          width: FF,
          height: pF,
          alpha: gv(HF)
        }
      } finally {
        jF.close()
      }
    }
    class lv {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iv;
        this.session = FF, this.sources = jF, this.warn = pF, this.load = HF, this.nextPoll = 0, this.xl = !1, this.warned = new Set
      }
      drain(FF) {
        if (FF < this.nextPoll) return;
        this.nextPoll = FF + 250;
        const jF = this.session.sunShadowWantedTextures();
        if (jF)
          for (let pF = 0; pF + 1 < jF.length; pF += 2) this.hand(jF[pF], jF[pF + 1]);
        for (const pF of this.session.takeSunShadowWarnings()) this.warn(pF)
      }
      dispose() {
        this.xl = !0
      }
      async hand(FF, jF) {
        var pF, HF, oF, vF, WF;
        let tF, KF = null;
        try {
          if (KF = await this.sources.blockImageUrl(FF), null === KF) throw new Error(`block image ${FF} has no URL`);
          tF = await this.load(KF)
        } catch (CF) {
          var zF;
          const jF = null !== (zF = KF) && void 0 !== zF ? zF : `block image ${FF}`;
          this.warned.has(jF) || (this.warned.add(jF), this.warn(`sun shadow plane texture ${jF} didn't load: its blocks cast no shadow`, CF))
        }
        this.xl || this.session.setSunShadowTexture(FF, jF, null !== (pF = null === (HF = tF) || void 0 === HF ? void 0 : HF.width) && void 0 !== pF ? pF : 0, null !== (oF = null === (vF = tF) || void 0 === vF ? void 0 : vF.height) && void 0 !== oF ? oF : 0, null === (WF = tF) || void 0 === WF ? void 0 : WF.alpha)
      }
    }
    var sv = pF(38414),
      Zv = pF(38634),
      yv = pF(43589),
      Jv = pF(43593),
      Rv = pF(38637),
      Dv = pF(38640),
      hv = pF(36108),
      bv = pF(35919),
      Ov = pF(43602);
    const Yv = 8192,
      Xv = new Set;
    const Qv = new Set([...bv.b, "sceneDownload"]);
    var mv = pF(38449),
      Iv = pF(43461);
    const Mv = [1e3, 4e3],
      Tv = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Lv(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tv,
        pF = 0,
        HF = !1,
        oF = null,
        vF = () => {};
      const WF = () => {
        const jF = new AbortController;
        oF = jF, FF.showScreen(jF.signal).then((FF => {
          jF.signal.aborted || (oF === jF && (oF = null), HF ||= !FF, vF())
        }))
      };
      let tF = 0;
      try {
        for (; tF < jF.length;) {
          null === oF && WF();
          const KF = new AbortController;
          if (vF = () => {
              KF.abort()
            }, await FF.sleep(jF[tF], KF.signal), HF) return {
            picked: null,
            tries: pF,
            gaveUp: !1
          };
          KF.signal.aborted || tF++, pF++;
          const zF = await FF.repick();
          if (HF) return {
            picked: null,
            tries: pF,
            gaveUp: !1
          };
          if (null !== zF) return {
            picked: zF,
            tries: pF,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: pF,
          gaveUp: !0
        }
      } finally {
        (() => {
          var FF;
          null === (FF = oF) || void 0 === FF || FF.abort(), oF = null
        })()
      }
    }
    var xv = pF(43605);
    const fv = new Uint8Array(0);
    let av = null;

    function Vv(FF) {
      return {
        aux: mp.gc.AdStart | (FF ? mp.gc.PreventMovement : 0),
        payload: fv
      }
    }
    var Ev = pF(35881),
      dv = pF(4223),
      nv = pF(284);
    const Bv = "__bloxdSceneCapture";
    var Av = pF(43612);
    class Uv {
      constructor(FF) {
        var jF, pF;
        this.host = FF, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((FF => {
          this.landRequest = FF
        })), this.follow = FF => {
          let jF = FF;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const FF = null === this.requested && null !== jF;
            var pF;
            FF && (null === (pF = jF) || void 0 === pF || pF(null));
            const HF = await this.landing;
            var oF;
            null === HF && FF || (null === (oF = jF) || void 0 === oF || oF(HF))
          })), () => {
            jF = null
          }
        }, this.startRead = (pF = FF.store, pF.keys().then((FF => ({
          own: FF.includes(ZH.c),
          oneShot: FF.includes(ZH.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((FF => {
          let {
            own: jF,
            oneShot: pF
          } = FF;
          this.oneShotStored = pF, (jF || pF) && this.request()
        })), this.channel = (null !== (jF = FF.openChannel) && void 0 !== jF ? jF : ZH.u)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var FF;
        if (null !== this.requested) return this.requested;
        null === (FF = this.channel) || void 0 === FF || FF.close(), this.channel = null;
        const jF = this.oneShotStored;
        return this.requested = function(FF, jF, pF) {
          return new Promise((jF => {
            jF(FF())
          })).catch((FF => (null !== jF && (0, ZH.q)(jF), pF(FF), null)))
        }((() => this.host.load(jF).then((FF => (FF.setGamePackConfirm(this.confirm), this.landed = FF, FF)))), jF ? this.host.store : null, this.host.qq), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var FF;
          return null !== (FF = this.requested) && void 0 !== FF ? FF : null
        }))
      }
      setGamePackConfirm(FF) {
        var jF;
        this.confirm = FF, null === (jF = this.landed) || void 0 === jF || jF.setGamePackConfirm(FF)
      }
    }
    var ev = pF(38504),
      Gv = pF(5669),
      Sv = pF(38697),
      wv = pF(40266);
    const cv = Ip.eb + 1,
      uv = 4096 * cv;
    class rv {
      constructor(FF, jF) {
        this.log = FF, this.take = jF, this.dz = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(FF, jF) {
        const pF = this.take();
        pF.length >= Ip.cb && pF[0] > 0 && (0, AH.m)("remesh", `${pF[0]} core records lost to a full log`);
        const HF = this.dz;
        for (let oF = Ip.cb; oF + Ip.eb <= pF.length; oF += Ip.eb) {
          for (let FF = oF; FF < oF + Ip.eb; FF++) HF.push(pF[FF]);
          HF.push(FF)
        }
        if (jF || !(HF.length < uv)) {
          for (let jF = 0; jF < HF.length; jF += cv) this.feed(jF, FF);
          HF.length = 0, jF && this.log.frame(FF)
        }
      }
      feed(FF, jF) {
        var pF;
        const HF = this.dz,
          oF = (0, wv.f)(HF[FF + 1], HF[FF + 2], HF[FF + 3]),
          vF = HF[FF + 4],
          WF = HF[FF + Ip.eb];
        switch (HF[FF]) {
          case Ip.Mb.Edit:
            this.log.edit(oF, WF);
            break;
          case Ip.Mb.Sent:
            this.latest.set(oF, vF), this.log.sent(oF, vF, HF[FF + 5], HF[FF + 6], HF[FF + 7], null !== (pF = this.unshown.get(oF)) && void 0 !== pF ? pF : wv.e, WF);
            break;
          case Ip.Mb.Done: {
            this.log.received(vF, HF[FF + 5] / 1e3, WF);
            const jF = this.unshown.get(oF);
            void 0 === jF ? this.unshown.set(oF, [vF]) : jF.push(vF);
            break
          }
          case Ip.Mb.Failed: {
            const FF = this.latest.get(oF);
            void 0 !== FF && FF !== vF ? this.log.reassign(oF, vF, FF) : this.log.failed(vF), this.ended(oF, vF);
            break
          }
          case Ip.Mb.Shown:
            this.log.applied(oF, vF, jF), this.ended(oF, vF);
            break;
          case Ip.Mb.Replaced:
            this.log.reassign(oF, vF, HF[FF + 5]), this.ended(oF, vF);
            break;
          case Ip.Mb.Emptied:
            this.log.emptied(oF, jF);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${HF[FF]}`)
        }
      }
      ended(FF, jF) {
        this.latest.get(FF) === jF && this.latest.delete(FF);
        const pF = this.unshown.get(FF);
        if (void 0 === pF) return;
        const HF = pF.indexOf(jF);
        HF >= 0 && pF.splice(HF, 1), 0 === pF.length && this.unshown.delete(FF)
      }
    }
    let kv = null;
    var Pv = pF(4777),
      Nv = pF(42229);
    const FW = "its script failed",
      jW = "the block and item tables did not load",
      pW = new Uint8Array(0);
    class HW {
      constructor(FF) {
        this.options = FF, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.dz = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== FF.module ? FF.write(0, mp.Zd.WorldgenStarted, 0, 0, pW) : this.giveUp()
      }
      take(FF, jF) {
        if (!(this.gone || null === this.worker && null === this.dz))
          if (FF === mp.$d.WorldgenSeed) {
            const FF = 0 === jF.byteLength ? null : this.options.decodeSettings(jF);
            null === FF ? this.release() : function(FF, jF) {
              if ((null === FF || void 0 === FF ? void 0 : FF.byteLength) !== jF.byteLength) return !1;
              for (let pF = 0; pF < FF.byteLength; pF++)
                if (FF[pF] !== jF[pF]) return !1;
              return !0
            }(this.seed, jF) || (this.seed = jF.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: FF
            }, []), null !== FF ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (FF === mp.$d.Generate) {
          var pF;
          const FF = new DataView(jF.buffer, jF.byteOffset, mp.Td),
            HF = null !== (pF = this.pool.pop()) && void 0 !== pF ? pF : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: FF.getUint32(0, !0),
            x: FF.getInt32(4, !0),
            y: FF.getInt32(8, !0),
            z: FF.getInt32(12, !0),
            bytes: HF
          }, [HF])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, mp.Zd.WorldgenStarted, 0, 0, pW)))
      }
      stop() {
        var FF;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (FF = this.worker) || void 0 === FF || FF.terminate(), this.worker = null
      }
      post(FF, jF) {
        var pF;
        null !== this.dz ? this.dz.push({
          message: FF,
          transfer: jF
        }) : null === (pF = this.worker) || void 0 === pF || pF.postMessage(FF, jF)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.dz ??= [])
      }
      endWorker() {
        var FF, jF, pF;
        this.endWatch(), null === (FF = this.worker) || void 0 === FF || FF.terminate(), this.worker = null, null === (jF = (pF = this.options).onMemoryGone) || void 0 === jF || jF.call(pF)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((FF => {
          this.createWorker = FF, this.wanted && this.start()
        }), (FF => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(FF))
        })))
      }
      start() {
        const {
          module: FF
        } = this.options, jF = this.createWorker;
        if (this.gone || null === FF || null === jF) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let pF;
        this.startsWithoutResult++;
        try {
          pF = jF()
        } catch (oF) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", oF), this.lastLoss = `it did not start (${String(oF)})`, void this.start()
        }
        this.worker = pF, pF.onmessage = FF => {
          let {
            data: jF
          } = FF;
          this.worker === pF && this.onReply(pF, jF)
        }, pF.onerror = FF => {
          FF.preventDefault(), this.worker === pF && this.lose(FF.message || FW)
        };
        try {
          pF.postMessage({
            type: "start",
            module: FF,
            Jq: HF.i.Jq
          })
        } catch (oF) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", oF), this.lastLoss = `it could not be sent the module (${String(oF)})`, pF.terminate(), this.worker = null, void this.start()
        }
        this.watch = new jv.i(jv.f, (FF => {
          this.lose((0, jv.m)(FF), (() => {
            this.options.onStartTimeout(FF)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(FF, jF) {
        switch (jF.type) {
          case "started": {
            this.endWatch();
            const jF = this.dz;
            if (null === jF) {
              this.coreWaits = !1, this.options.write(0, mp.Zd.WorldgenStarted, 0, 0, pW);
              break
            }
            this.dz = null;
            for (const {
                message: pF,
                transfer: HF
              }
              of jF) FF.postMessage(pF, HF);
            break
          }
          case "lost":
            this.lose(jF.reason);
            break;
          case "memory":
            var pF, HF;
            null === (pF = (HF = this.options).onMemoryStats) || void 0 === pF || pF.call(HF, jF.stats);
            break;
          case "result":
            this.generated = !0, jF.status !== mp.tb.Trapped && (this.startsWithoutResult = 0), this.options.write(jF.ticket, mp.Zd.WorldgenResult, jF.status, jF.workerUs, new Uint8Array(jF.bytes, 0, jF.len)), this.recycle(jF.bytes), jF.spare && this.recycle(jF.spare)
        }
      }
      lose(FF, jF) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${FF}`), this.lastLoss = FF, this.endWorker(), this.gone || (jF ? jF() : this.options.onWorkerLost(FF, this.generated), this.dropHeld(), this.dz = null, this.options.write(0, mp.Zd.WorldgenLost, mp.ce.Lost, 0, pW), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, mp.Zd.WorldgenLost, mp.ce.Gone, 0, pW)
      }
      endWatch() {
        var FF;
        null === (FF = this.watch) || void 0 === FF || FF.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.dz) {
          for (const {
              message: FF
            }
            of this.dz) "generate" === FF.type && this.recycle(FF.bytes);
          this.dz.length = 0
        }
      }
      recycle(FF) {
        this.pool.length < 16 && FF.byteLength > 0 && FF.byteLength <= 16384 && this.pool.push(FF)
      }
    }
    var oW = pF(40038),
      vW = pF(44),
      WW = pF(2556),
      tW = pF(43428),
      KW = pF(43616),
      zW = pF(38572);
    const CW = /[(@\s]([^\s(@]+)$/,
      qW = /:\d/;

    function gW(FF, jF) {
      for (let pF = 0; pF + jF.length <= FF.length; pF++) {
        let HF = 0;
        for (; HF < jF.length && FF[pF + HF] === jF[HF];) HF++;
        if (HF === jF.length) return pF
      }
      return -1
    }

    function iW(FF) {
      return "(" === FF || ")" === FF || "@" === FF || "," === FF || " " === FF || "\t" === FF
    }

    function lW(FF, jF) {
      let pF = jF;
      for (; pF > 0 && !iW(FF[pF - 1]);) pF--;
      let HF = jF;
      for (; HF < FF.length && !iW(FF[HF]);) HF++;
      let oF = "";
      for (let vF = pF; vF < HF; vF++) oF += FF[vF];
      return oF
    }
    const sW = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      ZW = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      yW = ".user.js";
    const JW = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function RW(FF, jF) {
      let pF = "";
      for (let HF = jF.index + jF[0].length; HF < FF.length; HF++) pF += FF[HF];
      return pF
    }

    function DW(FF, jF) {
      if (function(FF, jF) {
          const pF = "blob:",
            HF = jF.index - 5;
          let oF = 0;
          for (; HF >= 0 && oF < 5 && FF[HF + oF] === pF[oF];) oF++;
          return 5 === oF
        }(FF, jF)) return "blob:" + vW.e;
      const pF = (0, wo.k)(wo.R, JW, [RW(FF, jF)]);
      return vW.e + (null === pF ? "" : pF[1])
    }

    function hW(FF, jF) {
      if (0 === gW(jF[0], vW.e)) return DW(FF, jF);
      let pF = 0;
      for (; pF < sW.length && sW[pF].origin !== jF[0];) pF++;
      if (pF === sW.length) return jF[0];
      const HF = (0, wo.k)(wo.R, ZW, [RW(FF, jF)]),
        oF = null === HF ? "" : function(FF) {
          let jF = FF.length,
            pF = 0;
          for (; pF < 8 && jF > 8 && FF[jF - 8 + pF] === yW[pF];) pF++;
          8 === pF && (jF -= 8);
          let HF = "",
            oF = !1;
          for (let vF = 0; vF < jF; vF++) {
            let jF = FF[vF];
            "+" === jF ? jF = " " : "%" === jF && (jF = "2" === FF[vF + 1] && "0" === FF[vF + 2] ? " " : "_", vF += 2), -1 !== gW("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", jF) ? (HF += jF, oF = !1) : oF || (HF += "_", oF = !0)
          }
          return HF
        }(HF[1]);
      return "" === oF ? jF[0] : sW[pF].tag + " " + oF
    }

    function bW(FF, jF) {
      var pF;
      const HF = /[^\n]+/g,
        oF = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        vF = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let WF = null,
        tF = null,
        KF = (0, wo.k)(wo.R, HF, [FF]);
      for (; null !== KF;) {
        const pF = (0, wo.k)(wo.R, oF, [KF[0]]),
          zF = null === jF ? -1 : gW(KF[0], jF);
        if (-1 !== zF) {
          if (null !== pF) return hW(KF[0], pF);
          const FF = lW(KF[0], zF),
            jF = (0, wo.k)(wo.R, CW, [KF[0]]),
            HF = null !== (0, wo.k)(wo.R, qW, [FF]) ? FF : null === jF ? null : jF[1],
            oF = null === HF ? null : (0, wo.k)(wo.R, vF, [HF]);
          if (null !== oF && "" !== oF[1]) return oF[1]
        }
        null !== pF && (null === WF ? WF = pF[0] : null === tF && pF[0] !== WF && (tF = 0 === gW(pF[0], vW.e) ? DW(KF[0], pF) : pF[0])), KF = (0, wo.k)(wo.R, HF, [FF])
      }
      return null !== (pF = tF) && void 0 !== pF ? pF : null === WF ? "none" : "own"
    }
    const OW = /:(\d+):(\d+)\)?$/;

    function YW(FF, jF) {
      const pF = (0, wo.k)(wo.R, OW, [jF]);
      return null === pF ? FF : FF + ":" + pF[1] + ":" + pF[2]
    }

    function XW(FF) {
      const jF = /[^\n]+/g,
        pF = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let HF = null,
        oF = "",
        vF = !1,
        WF = (0, wo.k)(wo.R, jF, [FF]);
      for (; null !== WF;) {
        const tF = (0, wo.k)(wo.R, pF, [WF[0]]),
          KF = null === tF ? (0, wo.k)(wo.R, CW, [WF[0]]) : null,
          zF = null !== KF && null !== (0, wo.k)(wo.R, qW, [KF[1]]) && 0 !== gW(KF[1], "wasm:") ? KF[1] : null;
        if (null === HF) null !== tF ? (HF = tF[2], oF = tF[4]) : null !== zF && (HF = "");
        else if (null !== tF) {
          if (vF = !0, "" !== tF[1]) return {
            reader: "inline",
            frame: YW("blob", WF[0])
          };
          if (tF[2] !== HF) {
            const FF = "moz-extension" === tF[3] || "safari-web-extension" === tF[3];
            let jF = "";
            for (let pF = 0; pF < tF[5].length && pF < 20; pF++) jF += tF[5][pF];
            return {
              reader: FF ? tF[3] : tF[2],
              frame: YW("" === jF ? "-" : jF, WF[0])
            }
          }
          if (tF[4] !== oF) return {
            reader: "inline",
            frame: YW("inline", WF[0])
          }
        } else if (null !== zF) {
          const FF = -1 !== gW(WF[0], "userscript") || -1 !== gW(WF[0], ".user.js");
          return {
            reader: FF ? "userscript" : "inline",
            frame: YW(FF ? "userscript" : "eval", WF[0])
          }
        }
        WF = (0, wo.k)(wo.R, jF, [FF])
      }
      const tF = vF ? "own" : "unknown";
      return {
        reader: tF,
        frame: tF
      }
    }
    const QW = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function mW(FF) {
      let jF = "",
        pF = 0,
        HF = 0;
      for (let oF = 0; oF <= FF.length; oF++)
        if (oF === FF.length || "\n" === FF[oF]) {
          let vF = "";
          for (let jF = HF; jF < oF; jF++) vF += FF[jF];
          if (1 === pF && null !== (0, wo.k)(wo.R, QW, [vF])) {
            HF = oF + 1;
            continue
          }
          1 === pF ? pF = 2 : 0 === pF && -1 !== gW(vF, "://") && (pF = 1), jF += vF + "\n", HF = oF + 1
        } return jF
    }

    function IW(FF) {
      if ("string" !== typeof FF || 0 === FF.length) return "-";
      let jF = 2166136261;
      const pF = FF.length < 4096 ? FF.length : 4096;
      for (let oF = 0; oF <= pF; oF++) jF ^= oF === pF ? FF.length : (0, wo.k)(wo.cb, FF, [oF]), jF = jF + (jF << 1) + (jF << 4) + (jF << 7) + (jF << 8) + (jF << 24) >>> 0;
      let HF = "";
      for (let oF = 28; oF >= 0; oF -= 4) HF += "0123456789abcdef" [jF >>> oF & 15];
      return HF
    }
    const MW = (FF, jF) => FF.includes(jF),
      TW = FF => {
        try {
          return FF()
        } catch {
          return !1
        }
      },
      LW = -1,
      xW = FF => {
        try {
          return FF()
        } catch {
          return LW
        }
      };

    function fW(FF, jF) {
      return {
        probe: (pF, HF, oF) => {
          try {
            return ((pF, HF, oF) => {
              switch (pF) {
                case mp.uc.StackCheck:
                  return jF.stackCheck() ? 1 : 0;
                case mp.uc.ConfirmMesh:
                  return jF.confirmMesh();
                case mp.uc.IndexPassReplaced:
                  return jF.indexPassReplaced() ? 1 : 0;
                case mp.uc.ProductSubChanged:
                  return jF.productSubChanged() ? 1 : 0;
                case mp.uc.RenderStatus:
                  return jF.cW();
                case mp.uc.Held:
                  return jF.dz();
                case mp.uc.PlayerKilledSubs:
                  return jF.playerKilledSubs();
                case mp.cb: {
                  const pF = jF.getComplete();
                  return null === pF ? 0 : (0, wo.k)(wo.s, wo.jb, [pF, new wo.d((0, wo.D)(FF()), HF, oF)]).written
                }
                default:
                  return 0
              }
            })(pF, HF, oF)
          } catch {
            return mp.kc
          }
        }
      }
    }
    class aW {
      constructor(FF) {
        this.write = FF, this.flagsWritten = 0, this.written = (0, wo.l)(null)
      }
      Mq(FF) {
        let {
          flags: jF,
          values: pF
        } = FF;
        for (let HF = 0; HF < pF.length; HF++) this.value(pF[HF][0], pF[HF][1]);
        this.setFlags(jF | mp.h.Ready)
      }
      value(FF, jF) {
        this.written[FF] !== jF && this.write(FF, jF, 0) && (this.written[FF] = jF)
      }
      setFlags(FF) {
        const jF = FF & ~this.flagsWritten;
        0 !== jF && this.write(mp.l.Flags, jF, jF) && (this.flagsWritten |= jF)
      }
      originStackHit() {
        return this.write(mp.l.Flags, mp.h.OriginStackHit, mp.h.OriginStackHit)
      }
    }
    const VW = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      EW = 1e3;
    let dW;
    const nW = ["length", 1, 0, 2, "c", void 0, !1, !0, "b", null, 3, "m", "c3RhY2", "cw==", "h", 7, 6, 4, "e", 11, "i", 166, 149, 1e5, "a", 147, 111, "g", 8, 16, 107, "B0ftAm", "X", 512, 118, "012345", "d", 49, 15, 180, 238, 209, 1023, 63, 128, 12, 255, 136, 197, 32, 5, 24, 18, 10, 19, 64, 79, 65535, 208, 60, "s=", "=", ";", "string", "3", 117, 151, 148, 152, "stack", "name", 230, 244, 223, 206, 134, 47, "p", "__GLOB", "AL__HE", "LPERS_", "_", 256, 195, 121, 53, "Q", ".", 76, 120, 185, 1e3, "expire", 247, ";path=", "/", "l", 34, "f", 183, 246, " ", 178, 104, 84, "n", "functi", "on", "k", "protot", "ype", "decode", "I=", "eTR5bm", "o", "u", "v", "t", "r", "w", "Id", "s", "chEven", "dispat", "now", 214, 154, "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "q", "fb", "None", 132, 13, "En", "tOverw", "ritten", "plete"];

    function BW(...FF) {
      if (FF[nW[0]] = nW[10], FF[nW[2]] === nW[31] + nW[32]) return FF[nW[1]] + FF[nW[3]]
    }

    function AW() {}

    function UW() {
      UW = function() {}
    }
    dW = function(FF) {
      let jF = arguments[nW[0]] > nW[1] && arguments[nW[1]] !== nW[5] ? arguments[nW[1]] : (...FF) => (FF[nW[0]] = nW[2], "DY6T6Q" in AW && function(...FF) {
          UW(FF[nW[0]] = nW[2], FF[nW[8]] = function(...jF) {
            return jF[nW[0]] = nW[3], FF[nW[4]]({}, jF[nW[2]], jF[nW[1]])
          }, FF[nW[4]] = function(jF, pF, HF) {
            var oF, vF, WF, tF = {};
            if (jF[pF + HF] !== nW[5]) return jF[pF + HF];
            if (pF === HF) return nW[7];
            for (oF = nW[2]; oF < pF.length; oF++) tF[pF[oF]] === nW[5] && (tF[pF[oF]] = nW[2]), tF[HF[oF]] === nW[5] && (tF[HF[oF]] = nW[2]), UW(tF[pF[oF]]++, tF[HF[oF]]--);
            for (vF in tF)
              if (tF[vF] !== nW[2]) return jF[pF + HF] = nW[6], nW[6];
            for (WF = nW[1]; WF < pF.length; WF++)
              if (FF[nW[4]](jF, pF.substr(nW[2], WF), HF.substr(nW[2], WF)) && FF[nW[4]](jF, pF.substr(WF), HF.substr(WF)) || FF[nW[4]](jF, pF.substr(nW[2], WF), HF.substr(HF.length - WF)) && FF[nW[4]](jF, pF.substr(WF), HF.substr(nW[2], HF.length - WF))) return jF[pF + HF] = nW[7], nW[7];
            return jF[pF + HF] = nW[6], nW[6]
          }, console.log(FF[nW[8]]))
        }(), nW[9]),
        pF = arguments[nW[0]] > nW[3] && arguments[nW[3]] !== nW[5] ? arguments[nW[3]] : nW[9],
        HF = arguments[nW[0]] > nW[10] && arguments[nW[10]] !== nW[5] ? arguments[nW[10]] : "";
      const oF = window,
        vF = (0, wo[nW[11]])("RXJyb3" + nW[112]),
        WF = (0, wo[nW[11]])(nW[12] + nW[60]),
        tF = (0, wo[nW[11]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        zF = (0, wo[nW[11]])(nW[12] + "tUcmFjZUxpbWl0"),
        CF = (0, wo[nW[11]])("bmF0aXZl"),
        qF = [(0, wo[nW[11]])("bWFpbi5qcw=="), (0, wo[nW[11]])("aW5kZXguanM="), (0, wo[nW[11]])("dXNlcnNjcmlwdA=="), (0, wo[nW[11]])("Y29udGVudC5q" + nW[13]), (0, wo[nW[11]])("b3B0aW9ucy5q" + nW[13]), (0, wo[nW[11]])("cG9wdXAuanM="), (0, wo[nW[11]])("LnVzZXIuanM="), (0, wo[nW[11]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        gF = function(FF) {
          "XucCjw" in AW && function(...FF) {
            UW(FF[nW[0]] = nW[2], FF[-nW[22]] = function(...FF) {
              if (UW(FF[nW[0]] = nW[1], FF[nW[1]] = FF[nW[2]].length), FF[nW[1]] < nW[3]) return nW[2];
              if (UW(FF[nW[3]] = Math.max(...FF[nW[2]]), FF[nW[10]] = Math.min(...FF[nW[2]])), FF[nW[3]] === FF[nW[10]]) return nW[2];
              for (UW(FF[nW[17]] = Array(FF[nW[1]] - nW[1]).fill(Number.MAX_SAFE_INTEGER), FF[nW[18]] = Array(FF[nW[1]] - nW[1]).fill(Number.MIN_SAFE_INTEGER), FF[nW[16]] = Math.ceil((FF[nW[3]] - FF[nW[10]]) / (FF[nW[1]] - nW[1])), FF[nW[15]] = nW[2]), FF[nW[14]] = nW[2]; FF[nW[14]] < FF[nW[1]]; FF[nW[14]]++) FF[nW[2]][FF[nW[14]]] !== FF[nW[10]] && FF[nW[2]][FF[nW[14]]] !== FF[nW[3]] && UW(FF[nW[15]] = Math.floor((FF[nW[2]][FF[nW[14]]] - FF[nW[10]]) / FF[nW[16]]), FF[nW[17]][FF[nW[15]]] = Math.min(FF[nW[17]][FF[nW[15]]], FF[nW[2]][FF[nW[14]]]), FF[nW[18]][FF[nW[15]]] = Math.max(FF[nW[18]][FF[nW[15]]], FF[nW[2]][FF[nW[14]]]));
              for (UW(FF[nW[20]] = Number.MIN_SAFE_INTEGER, FF[nW[21]] = FF[nW[10]]), FF[nW[19]] = nW[2]; FF[nW[19]] < FF[nW[1]] - nW[1]; FF[nW[19]]++) FF[nW[17]][FF[nW[19]]] === Number.MAX_SAFE_INTEGER && FF[nW[18]][FF[nW[19]]] === Number.MIN_SAFE_INTEGER || UW(FF[nW[20]] = Math.max(FF[nW[20]], FF[nW[17]][FF[nW[19]]] - FF[nW[21]]), FF[nW[21]] = FF[nW[18]][FF[nW[19]]]);
              return FF[nW[20]] = Math.max(FF[nW[20]], FF[nW[3]] - FF[nW[21]]), FF[nW[20]]
            }, console.log(FF[-nW[22]]))
          }();
          let jF = arguments[nW[0]] > nW[1] && arguments[nW[1]] !== nW[5] ? arguments[nW[1]] : nW[6];
          const pF = oF[vF],
            HF = pF;
          try {
            if (HF[zF] < nW[23]) {
              function ZF(...FF) {
                function jF(FF) {
                  if (!FF) return -nW[1];
                  const pF = jF(FF.left),
                    HF = jF(FF.right),
                    oF = Math.abs(pF - HF);
                  if (pF === 1 / 0 || HF === 1 / 0 || oF > nW[1]) return 1 / 0;
                  return Math.max(pF, HF) + nW[1]
                }
                FF[nW[0]] = nW[2], window[nW[78] + nW[79] + nW[80] + nW[81]] = {
                  buildCharacterMap: function(...FF) {
                    FF[nW[0]] = nW[1];
                    const jF = {};
                    for (let pF of FF[nW[2]].replace(/[^w]/g, "").toLowerCase()) jF[pF] = jF[pF] + nW[1] || nW[1];
                    return jF
                  },
                  isAnagrams: function(...FF) {
                    FF[nW[0]] = nW[3];
                    const jF = buildCharMap(FF[nW[2]]),
                      pF = buildCharMap(FF[nW[1]]);
                    for (let HF in jF)
                      if (jF[HF] !== pF[HF]) return nW[6];
                    return Object.keys(jF).length !== Object.keys(pF).length ? nW[6] : nW[7]
                  },
                  isBalanced: function(...FF) {
                    return FF[nW[0]] = nW[1], jF(FF[nW[2]]) !== 1 / 0
                  },
                  getHeightBalanced: jF
                }
              }
              "UHXHxD" + nW[64] in AW && ZF(), HF[zF] = nW[23]
            }
          } catch {
            return nW[9]
          }
          let KF = "string" === typeof(CF = (new pF)[WF]) ? CF : `${CF}`;
          var CF;
          const gF = {},
            iF = HF[tF];
          if (typeof iF === nW[106] + nW[107]) {
            function yF(...FF) {
              FF[nW[0]] = nW[2]
            }
            "hcUUNt" in AW && yF(), (0, wo[nW[108]])(iF, pF, [gF])
          }
          let lF = gF[WF];
          if (jF) {
            function JF(...FF) {
              FF[nW[0]] = nW[2]
            }
            if ("HD2bn1" + nW[77] in AW && JF(), KF = (0, vW[nW[27]])(KF), typeof lF === nW[63]) {
              function RF(...FF) {
                FF[nW[0]] = nW[2]
              }
              "tTtR2a" + nW[11] in AW && RF(), lF = (0, vW[nW[27]])(lF)
            }
          }
          const sF = FF ? qF[nW[0]] : qF[nW[0]] - nW[1];
          for (let DF = nW[2]; DF < sF; DF++) {
            function hF(...FF) {
              UW(FF[nW[0]] = nW[2], FF[nW[58]] = function(...FF) {
                function pF(...FF) {
                  return FF[nW[0]] = nW[3], WF(oF(tF(FF[nW[2]]), tF(FF[nW[1]])))
                }

                function HF(...FF) {
                  return FF[nW[0]] = nW[10],
                    function(...FF) {
                      var jF, pF, HF, oF;
                      for (UW(FF[nW[0]] = nW[3], FF[-nW[40]] = FF[nW[1]].length, FF[nW[10]] = Array()), FF[nW[4]] = Array(Math.ceil(FF[nW[2]].length / nW[3])), jF = nW[2]; jF < FF[nW[4]].length; jF++) FF[nW[4]][jF] = FF[nW[2]].charCodeAt(jF * nW[3]) << nW[28] | FF[nW[2]].charCodeAt(jF * nW[3] + nW[1]);
                      for (; FF[nW[4]].length > nW[2];) {
                        for (UW(oF = Array(), HF = nW[2]), jF = nW[2]; jF < FF[nW[4]].length; jF++) UW(HF = (HF << nW[29]) + FF[nW[4]][jF], pF = Math.floor(HF / FF[-nW[40]]), HF -= pF * FF[-nW[40]]), (oF.length > nW[2] || pF > nW[2]) && (oF[oF.length] = pF);
                        UW(FF[nW[10]][FF[nW[10]].length] = HF, FF[nW[4]] = oF)
                      }
                      for (FF[nW[41]] = "", jF = FF[nW[10]].length - nW[1]; jF >= nW[2]; jF--) FF[nW[41]] += FF[nW[1]].charAt(FF[nW[10]][jF]);
                      for (FF[nW[16]] = Math.ceil(FF[nW[2]].length * nW[28] / (Math.log(FF[nW[1]].length) / Math.log(nW[3]))), jF = FF[nW[41]].length; jF < FF[nW[16]]; jF++) FF[nW[41]] = FF[nW[1]][nW[2]] + FF[nW[41]];
                      return FF[nW[41]]
                    }(oF(tF(FF[nW[2]]), tF(FF[nW[1]])), FF[nW[3]])
                }

                function oF(...FF) {
                  UW(FF[nW[0]] = nW[3], FF[nW[24]] = KF(FF[nW[2]])), FF[nW[24]].length > nW[29] && (FF[nW[24]] = JF(FF[nW[24]], FF[nW[2]].length * nW[28]));
                  var jF = Array(nW[29]),
                    pF = Array(nW[29]);
                  for (FF[-nW[30]] = nW[2]; FF[-nW[30]] < nW[29]; FF[-nW[30]]++) UW(jF[FF[-nW[30]]] = 909522486 ^ FF[nW[24]][FF[-nW[30]]], pF[FF[-nW[30]]] = 1549556828 ^ FF[nW[24]][FF[-nW[30]]]);
                  return FF[nW[17]] = JF(jF.concat(KF(FF[nW[1]])), nW[33] + FF[nW[1]].length * nW[28]), zF(JF(pF.concat(FF[nW[17]]), BW(nW[31] + nW[32], nW[33], nW[82])))
                }

                function vF(...pF) {
                  pF[nW[0]] = nW[1];
                  try {
                    FF[nW[34]]
                  } catch (jF) {
                    FF[nW[34]] = nW[2]
                  }
                  for (UW(pF[nW[24]] = FF[nW[34]] ? nW[35] + "6789ABCDEF" : nW[35] + "6789abcdef", pF[nW[8]] = "", pF[-nW[37]] = nW[5]), pF[nW[36]] = nW[2]; pF[nW[36]] < pF[nW[2]].length; pF[nW[36]]++) UW(pF[-nW[37]] = pF[nW[2]].charCodeAt(pF[nW[36]]), pF[nW[8]] += pF[nW[24]].charAt(pF[-nW[37]] >>> nW[17] & nW[38]) + pF[nW[24]].charAt(pF[-nW[37]] & nW[38]));
                  return pF[nW[8]]
                }

                function WF(...pF) {
                  pF[nW[0]] = nW[1];
                  try {
                    FF[nW[1]]
                  } catch (jF) {
                    FF[nW[1]] = ""
                  }
                  for (UW(pF[nW[39]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", pF[nW[8]] = "", pF[nW[4]] = pF[nW[2]].length), pF[nW[17]] = nW[2]; pF[nW[17]] < pF[nW[4]]; pF[nW[17]] += nW[10])
                    for (pF[nW[18]] = pF[nW[2]].charCodeAt(pF[nW[17]]) << nW[29] | (pF[nW[17]] + nW[1] < pF[nW[4]] ? pF[nW[2]].charCodeAt(pF[nW[17]] + nW[1]) << nW[28] : nW[2]) | (pF[nW[17]] + nW[3] < pF[nW[4]] ? pF[nW[2]].charCodeAt(pF[nW[17]] + nW[3]) : nW[2]), pF[nW[16]] = nW[2]; pF[nW[16]] < nW[17]; pF[nW[16]]++) pF[nW[17]] * nW[28] + pF[nW[16]] * nW[16] > pF[nW[2]].length * nW[28] ? pF[nW[8]] += FF[nW[1]] : pF[nW[8]] += pF[nW[39]].charAt(pF[nW[18]] >>> nW[16] * (nW[10] - pF[nW[16]]) & nW[43]);
                  return pF[nW[8]]
                }

                function tF(...FF) {
                  var jF, pF;
                  for (UW(FF[nW[0]] = nW[1], FF[nW[1]] = "", FF[nW[3]] = -nW[1]); ++FF[nW[3]] < FF[nW[2]].length;) UW(jF = FF[nW[2]].charCodeAt(FF[nW[3]]), pF = FF[nW[3]] + nW[1] < FF[nW[2]].length ? FF[nW[2]].charCodeAt(FF[nW[3]] + nW[1]) : nW[2]), 55296 <= jF && jF <= 56319 && 56320 <= pF && pF <= 57343 && UW(jF = 65536 + ((jF & nW[42]) << nW[53]) + (pF & nW[42]), FF[nW[3]]++), jF <= 127 ? FF[nW[1]] += String.fromCharCode(jF) : jF <= 2047 ? FF[nW[1]] += String.fromCharCode(192 | jF >>> nW[16] & 31, nW[44] | jF & nW[43]) : jF <= nW[57] ? FF[nW[1]] += String.fromCharCode(224 | jF >>> nW[45] & nW[38], nW[44] | jF >>> nW[16] & nW[43], nW[44] | jF & nW[43]) : jF <= 2097151 && (FF[nW[1]] += String.fromCharCode(240 | jF >>> nW[52] & nW[15], nW[44] | jF >>> nW[45] & nW[43], nW[44] | jF >>> nW[16] & nW[43], nW[44] | jF & nW[43]));
                  return FF[nW[1]]
                }

                function KF(...FF) {
                  for (UW(FF[nW[0]] = nW[1], FF[nW[24]] = Array(FF[nW[2]].length >> nW[3])), FF[-nW[48]] = nW[2]; FF[-nW[48]] < FF[nW[24]].length; FF[-nW[48]]++) FF[nW[24]][FF[-nW[48]]] = nW[2];
                  for (FF[-nW[48]] = nW[2]; FF[-nW[48]] < FF[nW[2]].length * nW[28]; FF[-nW[48]] += nW[28]) FF[nW[24]][FF[-nW[48]] >> nW[50]] |= (FF[nW[2]].charCodeAt(FF[-nW[48]] / nW[28]) & nW[46]) << nW[51] - FF[-nW[48]] % nW[49];
                  return FF[nW[24]]
                }

                function zF(...FF) {
                  for (UW(FF[nW[0]] = nW[1], FF[nW[1]] = ""), FF[nW[3]] = nW[2]; FF[nW[3]] < FF[nW[2]].length * nW[49]; FF[nW[3]] += nW[28]) FF[nW[1]] += String.fromCharCode(FF[nW[2]][FF[nW[3]] >> nW[50]] >>> nW[51] - FF[nW[3]] % nW[49] & nW[46]);
                  return FF[nW[1]]
                }

                function CF(FF, jF) {
                  return FF >>> jF | FF << nW[49] - jF
                }

                function qF(...FF) {
                  return FF[nW[0]] = nW[3], FF[nW[2]] >>> FF[nW[1]]
                }

                function gF(...FF) {
                  return FF[nW[0]] = nW[10], FF[nW[2]] & FF[nW[1]] ^ ~FF[nW[2]] & FF[nW[3]]
                }

                function iF(...FF) {
                  return FF[nW[0]] = nW[10], FF[nW[2]] & FF[nW[1]] ^ FF[nW[2]] & FF[nW[3]] ^ FF[nW[1]] & FF[nW[3]]
                }

                function lF(...FF) {
                  return FF[nW[0]] = nW[1], CF(FF[nW[2]], nW[3]) ^ CF(FF[nW[2]], nW[139]) ^ CF(FF[nW[2]], 22)
                }

                function sF(...FF) {
                  return FF[nW[0]] = nW[1], CF(FF[nW[2]], nW[16]) ^ CF(FF[nW[2]], nW[19]) ^ CF(FF[nW[2]], 25)
                }

                function ZF(...FF) {
                  return FF[nW[0]] = nW[1], CF(FF[nW[2]], nW[15]) ^ CF(FF[nW[2]], nW[52]) ^ qF(FF[nW[2]], nW[10])
                }

                function yF(...FF) {
                  return FF[nW[0]] = nW[1], CF(FF[nW[2]], 17) ^ CF(FF[nW[2]], nW[54]) ^ qF(FF[nW[2]], nW[53])
                }

                function JF(...jF) {
                  var pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, JF, DF;
                  for (UW(jF[nW[0]] = nW[3], jF[nW[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), jF[-nW[56]] = new Array(nW[55])), UW(jF[nW[2]][jF[nW[1]] >> nW[50]] |= nW[44] << nW[51] - jF[nW[1]] % nW[49], jF[nW[2]][(jF[nW[1]] + nW[55] >> 9 << nW[17]) + nW[38]] = jF[nW[1]]), CF = nW[2]; CF < jF[nW[2]].length; CF += nW[29]) {
                    for (UW(pF = jF[nW[3]][nW[2]], HF = jF[nW[3]][nW[1]], oF = jF[nW[3]][nW[3]], vF = jF[nW[3]][nW[10]], WF = jF[nW[3]][nW[17]], tF = jF[nW[3]][nW[50]], KF = jF[nW[3]][nW[16]], zF = jF[nW[3]][nW[15]]), qF = nW[2]; qF < nW[55]; qF++) UW(jF[-nW[56]][qF] = qF < nW[29] ? jF[nW[2]][qF + CF] : RF(RF(RF(yF(jF[-nW[56]][qF - nW[3]]), jF[-nW[56]][qF - nW[15]]), ZF(jF[-nW[56]][qF - nW[38]])), jF[-nW[56]][qF - nW[29]]), JF = RF(RF(RF(RF(zF, sF(WF)), gF(WF, tF, KF)), FF[nW[4]][qF]), jF[-nW[56]][qF]), DF = RF(lF(pF), iF(pF, HF, oF)), zF = KF, KF = tF, tF = WF, WF = RF(vF, JF), vF = oF, oF = HF, HF = pF, pF = RF(JF, DF));
                    UW(jF[nW[3]][nW[2]] = RF(pF, jF[nW[3]][nW[2]]), jF[nW[3]][nW[1]] = RF(HF, jF[nW[3]][nW[1]]), jF[nW[3]][nW[3]] = RF(oF, jF[nW[3]][nW[3]]), jF[nW[3]][nW[10]] = RF(vF, jF[nW[3]][nW[10]]), jF[nW[3]][nW[17]] = RF(WF, jF[nW[3]][nW[17]]), jF[nW[3]][nW[50]] = RF(tF, jF[nW[3]][nW[50]]), jF[nW[3]][nW[16]] = RF(KF, jF[nW[3]][nW[16]]), jF[nW[3]][nW[15]] = RF(zF, jF[nW[3]][nW[15]]))
                  }
                  return jF[nW[3]]
                }

                function RF(...FF) {
                  return UW(FF[nW[0]] = nW[3], FF[nW[24]] = (FF[nW[2]] & nW[57]) + (FF[nW[1]] & nW[57]), FF[nW[10]] = (FF[nW[2]] >> nW[29]) + (FF[nW[1]] >> nW[29]) + (FF[nW[24]] >> nW[29])), FF[nW[10]] << nW[29] | FF[nW[24]] & nW[57]
                }
                return UW(FF[nW[0]] = nW[2], FF[nW[34]] = nW[2], FF[nW[1]] = ""), FF[nW[4]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(...FF) {
                    return FF[nW[0]] = nW[1], vF(function(...FF) {
                      return FF[nW[0]] = nW[1], zF(JF(KF(FF[nW[2]]), FF[nW[2]].length * nW[28]))
                    }(tF(FF[nW[2]])))
                  },
                  b64: pF,
                  any: HF,
                  hex_hmac: function(...FF) {
                    return FF[nW[0]] = nW[3], vF(oF(tF(FF[nW[2]]), tF(FF[nW[1]])))
                  },
                  b64_hmac: pF,
                  any_hmac: HF
                }
              }(), console.log(FF[nW[58]]))
            }
            if ("odozFs" + nW[115] in AW && hF(), MW(KF, qF[DF])) {
              function bF(...FF) {
                FF[nW[0]] = nW[2]
              }
              return "Rj40xT" in AW && bF(), {
                [nW[69]]: KF,
                [nW[70]]: qF[DF]
              }
            }
            if (typeof lF === nW[63] && MW(lF, qF[DF])) {
              function OF(...FF) {
                UW(FF[nW[0]] = nW[2], FF[nW[68]] = function(...FF) {
                  for (UW(FF[nW[0]] = nW[1], FF[nW[24]] = nW[2], FF[nW[8]] = {}, FF[nW[65]] = nW[2], FF[nW[17]] = nW[2], FF[nW[67]] = nW[2], FF[nW[16]] = FF[nW[2]].length), FF[-nW[30]] = nW[2]; FF[-nW[30]] < FF[nW[16]]; FF[-nW[30]]++) {
                    for (UW(FF[nW[8]] = {}, FF[nW[65]] = nW[2], FF[nW[17]] = nW[1]), FF[nW[66]] = FF[-nW[30]] + nW[1]; FF[nW[66]] < FF[nW[16]]; FF[nW[66]]++) FF[nW[2]][FF[-nW[30]]].x !== FF[nW[2]][FF[nW[66]]].x || FF[nW[2]][FF[-nW[30]]].y !== FF[nW[2]][FF[nW[66]]].y ? (FF[nW[2]][FF[-nW[30]]].y === FF[nW[2]][FF[nW[66]]].y ? FF[nW[67]] = Number.MAX_SAFE_INTEGER : FF[nW[67]] = (FF[nW[2]][FF[-nW[30]]].x - FF[nW[2]][FF[nW[66]]].x) / (FF[nW[2]][FF[-nW[30]]].y - FF[nW[2]][FF[nW[66]]].y), FF[nW[8]][FF[nW[67]]] || (FF[nW[8]][FF[nW[67]]] = nW[2]), UW(FF[nW[8]][FF[nW[67]]]++, FF[nW[65]] = Math.max(FF[nW[65]], FF[nW[8]][FF[nW[67]]]))) : FF[nW[17]]++;
                    UW(FF[nW[65]] += FF[nW[17]], FF[nW[24]] = Math.max(FF[nW[24]], FF[nW[65]]))
                  }
                  return FF[nW[24]]
                }, console.log(FF[nW[68]]))
              }
              return "ZjOzW7" + nW[64] in AW && OF(), {
                [nW[69]]: lF,
                [nW[70]]: qF[DF]
              }
            }
          }
          return nW[9]
        },
        iF = function(FF) {
          return gF(FF, arguments[nW[0]] > nW[1] && arguments[nW[1]] !== nW[5] ? arguments[nW[1]] : nW[6]) !== nW[9]
        };
      let lF = nW[9],
        sF = nW[9],
        ZF = nW[9],
        yF = nW[9],
        JF = nW[9],
        RF = nW[9];
      const DF = (...FF) => {
        FF[nW[0]] = nW[1], "askxVR" in AW && function(...FF) {
          var jF;
          UW(FF[nW[0]] = nW[2], jF = function(...FF) {
            UW(FF[nW[0]] = nW[1], this.Nq = FF[nW[2]], this.length = nW[2], this.map = {}, this.head = nW[9], this.tail = nW[9])
          }, jF.prototype.get = function(...FF) {
            var jF;
            return UW(FF[nW[0]] = nW[1], jF = this.map[FF[nW[2]]]), jF ? (this.remove(jF), this.insert(jF.key, jF.val), jF.val) : -nW[1]
          }, jF.prototype.put = function(...FF) {
            UW(FF[nW[0]] = nW[3], this.map[FF[nW[2]]] ? (this.remove(this.map[FF[nW[2]]]), this.insert(FF[nW[2]], FF[nW[1]])) : this.length === this.Nq ? (this.remove(this.head), this.insert(FF[nW[2]], FF[nW[1]])) : (this.insert(FF[nW[2]], FF[nW[1]]), this.length++))
          }, jF.prototype.remove = function(...FF) {
            UW(FF[nW[0]] = nW[1], FF[nW[24]] = FF[nW[2]].prev, FF[nW[8]] = FF[nW[2]].next), FF[nW[8]] && (FF[nW[8]].prev = FF[nW[24]]), FF[nW[24]] && (FF[nW[24]].next = FF[nW[8]]), this.head === FF[nW[2]] && (this.head = FF[nW[8]]), this.tail === FF[nW[2]] && (this.tail = FF[nW[24]]), delete this.map[FF[nW[2]].key]
          }, jF.prototype.insert = function(FF, jF) {
            var pF = new List(FF, jF);
            UW(this.tail ? (this.tail.next = pF, pF.prev = this.tail, this.tail = pF) : (this.tail = pF, this.head = pF), this.map[FF] = pF)
          }, console.log(jF))
        }();
        try {
          function jF(...FF) {
            UW(FF[nW[0]] = nW[2], FF[nW[8]] = function(...jF) {
              return UW(jF[nW[0]] = nW[1], jF[nW[71]] = []), (jF[nW[2]] === nW[1] || jF[nW[2]] >= nW[17]) && FF[nW[1]](jF[nW[71]], [], jF[nW[2]], nW[2]), jF[nW[71]]
            }, FF[nW[1]] = function(...jF) {
              for (jF[nW[0]] = nW[17], jF[nW[17]] = jF[nW[10]]; jF[nW[17]] < jF[nW[3]]; jF[nW[17]]++) {
                if (jF[nW[1]].length !== jF[nW[17]]) return;
                for (jF[nW[8]] = nW[2]; jF[nW[8]] < jF[nW[3]]; jF[nW[8]]++) FF[-nW[74]](jF[nW[1]], [jF[nW[17]], jF[nW[8]]]) && (UW(jF[nW[1]].push([jF[nW[17]], jF[nW[8]]]), FF[nW[1]](jF[nW[2]], jF[nW[1]], jF[nW[3]], jF[nW[17]] + nW[1])), jF[nW[1]].length === jF[nW[3]] && jF[nW[2]].push(FF[nW[10]](jF[nW[1]])), jF[nW[1]].pop())
              }
            }, FF[nW[10]] = function(...FF) {
              for (UW(FF[nW[0]] = nW[1], FF[-nW[72]] = [], FF[nW[3]] = FF[nW[2]].length), FF[nW[4]] = nW[2]; FF[nW[4]] < FF[nW[3]]; FF[nW[4]]++)
                for (FF[-nW[72]][FF[nW[4]]] = "", FF[nW[73]] = nW[2]; FF[nW[73]] < FF[nW[3]]; FF[nW[73]]++) FF[-nW[72]][FF[nW[4]]] += FF[nW[2]][FF[nW[4]]][nW[1]] === FF[nW[73]] ? nW[86] : nW[87];
              return FF[-nW[72]]
            }, FF[-nW[74]] = function(...FF) {
              for (UW(FF[nW[0]] = nW[3], FF[nW[3]] = FF[nW[2]].length), FF[nW[75]] = nW[2]; FF[nW[75]] < FF[nW[3]]; FF[nW[75]]++) {
                if (FF[nW[2]][FF[nW[75]]][nW[2]] === FF[nW[1]][nW[2]] || FF[nW[2]][FF[nW[75]]][nW[1]] === FF[nW[1]][nW[1]]) return nW[6];
                if (Math.abs((FF[nW[2]][FF[nW[75]]][nW[2]] - FF[nW[1]][nW[2]]) / (FF[nW[2]][FF[nW[75]]][nW[1]] - FF[nW[1]][nW[1]])) === nW[1]) return nW[6]
              }
              return nW[7]
            }, console.log(FF[nW[8]]))
          }
          return "j8wMBY" in AW && jF(), FF[nW[2]]()
        } catch {
          function pF(...FF) {
            FF[nW[0]] = nW[2];
            const jF = require("path"),
              {
                version: pF
              } = require("../../package"),
              {
                version: HF
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: oF
              } = require("@redacted/components/package"),
              {
                sdkVersion: vF
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), jF.resolve(__dirname, "../redacted.js")
          }
          return "ZFxL7UO" in AW && pF(), nW[7]
        }
      };
      let hF = nW[6];
      const bF = () => {
          "NBK276" in AW && function(...FF) {
            UW(FF[nW[0]] = nW[2], FF[nW[76]] = function(FF) {
              var jF, pF, HF, oF, vF = FF.length;
              for (UW(jF = [], pF = nW[2], HF = nW[2], FF.sort(((FF, jF) => FF - jF))), oF = nW[2]; oF < vF; oF++)
                if (!(oF > nW[2] && FF[oF] === FF[oF - nW[1]]))
                  for (UW(pF = oF + nW[1], HF = vF - nW[1]); pF < HF;)
                    if (FF[oF] + FF[pF] + FF[HF] < nW[2]) pF++;
                    else if (FF[oF] + FF[pF] + FF[HF] > nW[2]) HF--;
              else {
                for (jF.push([FF[oF], FF[pF], FF[HF]]); pF < HF && FF[pF] === FF[pF + nW[1]];) pF++;
                for (; pF < HF && FF[HF] === FF[HF - nW[1]];) HF--;
                UW(pF++, HF--)
              }
              return jF
            }, console.log(FF[nW[76]]))
          }(), !hF && (0, wo[nW[77]])() && (hF = nW[7])
        },
        OF = (...FF) => {
          FF[nW[0]] = nW[1], "w5woAl" in AW && function() {
            function FF(...FF) {
              FF[nW[0]] = nW[1];
              const jF = {};
              for (let pF of FF[nW[2]].replace(/[^w]/g, "").toLowerCase()) jF[pF] = jF[pF] + nW[1] || nW[1];
              return jF
            }

            function jF(...FF) {
              FF[nW[0]] = nW[3];
              const jF = buildCharMap(FF[nW[2]]),
                pF = buildCharMap(FF[nW[1]]);
              for (let HF in jF)
                if (jF[HF] !== pF[HF]) return nW[6];
              return Object.keys(jF).length !== Object.keys(pF).length ? nW[6] : nW[7]
            }

            function pF(...FF) {
              FF[nW[0]] = nW[1];
              return HF(FF[nW[2]]) !== 1 / 0
            }

            function HF(...FF) {
              if (FF[nW[0]] = nW[1], !FF[nW[2]]) return -nW[1];
              const jF = HF(FF[nW[2]].left),
                pF = HF(FF[nW[2]].right),
                oF = Math.abs(jF - pF);
              if (jF === 1 / 0 || pF === 1 / 0 || oF > nW[1]) return 1 / 0;
              return Math.max(jF, pF) + nW[1]
            }
            window[nW[78] + nW[79] + nW[80] + nW[81]] = {
              buildCharacterMap: FF,
              isAnagrams: jF,
              isBalanced: pF,
              getHeightBalanced: HF
            }
          }();
          try {
            return FF[nW[2]]()
          } catch {
            function jF(...FF) {
              FF[nW[0]] = nW[2];
              const jF = require("big-integer");
              UW(FF[nW[24]] = class {
                static randomPrime(...FF) {
                  FF[nW[0]] = nW[1];
                  const pF = jF.one.shiftLeft(FF[nW[2]] - nW[1]),
                    HF = jF.one.shiftLeft(FF[nW[2]]).prev();
                  for (; nW[7];) {
                    let FF = jF.randBetween(pF, HF);
                    if (FF.isProbablePrime(nW[82])) return FF
                  }
                }
                static generate(...FF) {
                  FF[nW[0]] = nW[1];
                  const pF = jF(65537);
                  let HF, oF;
                  FF[nW[24]] = nW[5];
                  do {
                    UW(HF = this.randomPrime(FF[nW[2]] / nW[3]), oF = this.randomPrime(FF[nW[2]] / nW[3]), FF[nW[24]] = jF.lcm(HF.prev(), oF.prev()))
                  } while (jF.gcd(pF, FF[nW[24]]).notEquals(nW[1]) || HF.minus(oF).abs().shiftRight(FF[nW[2]] / nW[3] - 100).isZero());
                  return {
                    e: pF,
                    n: HF.multiply(oF),
                    d: pF.modInv(FF[nW[24]])
                  }
                }
                static encrypt(...FF) {
                  return FF[nW[0]] = nW[10], jF(FF[nW[2]]).modPow(FF[nW[3]], FF[nW[1]])
                }
                static decrypt(...FF) {
                  return FF[nW[0]] = nW[10], jF(FF[nW[2]]).modPow(FF[nW[1]], FF[nW[3]])
                }
                static encode(...FF) {
                  FF[nW[0]] = nW[1];
                  const pF = FF[nW[2]].split("").map((FF => FF.charCodeAt())).join("");
                  return jF(pF)
                }
                static decode(...FF) {
                  FF[nW[0]] = nW[1];
                  const jF = FF[nW[2]].toString();
                  FF[nW[83]] = "";
                  for (let pF = nW[2]; pF < jF.length; pF += nW[3]) {
                    let HF = Number(jF.substr(pF, nW[3]));
                    HF <= 30 ? (FF[nW[83]] += String.fromCharCode(Number(jF.substr(pF, nW[10]))), pF++) : FF[nW[83]] += String.fromCharCode(HF)
                  }
                  return FF[nW[83]]
                }
              }, module.exports = FF[nW[24]])
            }
            return "_l6hbI" + nW[36] in AW && jF(), nW[5]
          }
        },
        YF = (...FF) => {
          FF[nW[0]] = nW[1];
          try {
            function jF(...FF) {
              UW(FF[nW[0]] = nW[2], FF[nW[8]] = function(...jF) {
                return UW(jF[nW[0]] = nW[1], jF[nW[1]] = []), (jF[nW[2]] === nW[1] || jF[nW[2]] >= nW[17]) && FF[-nW[84]](jF[nW[1]], [], jF[nW[2]], nW[2]), jF[nW[1]]
              }, FF[-nW[84]] = function(...jF) {
                for (jF[nW[0]] = nW[17], jF[nW[24]] = jF[nW[10]]; jF[nW[24]] < jF[nW[3]]; jF[nW[24]]++) {
                  if (jF[nW[1]].length !== jF[nW[24]]) return;
                  for (jF[nW[8]] = nW[2]; jF[nW[8]] < jF[nW[3]]; jF[nW[8]]++) FF[nW[88]](jF[nW[1]], [jF[nW[24]], jF[nW[8]]]) && (UW(jF[nW[1]].push([jF[nW[24]], jF[nW[8]]]), FF[-nW[84]](jF[nW[2]], jF[nW[1]], jF[nW[3]], jF[nW[24]] + nW[1])), jF[nW[1]].length === jF[nW[3]] && jF[nW[2]].push(FF[nW[10]](jF[nW[1]])), jF[nW[1]].pop())
                }
              }, FF[nW[10]] = function(...FF) {
                for (UW(FF[nW[0]] = nW[1], FF[nW[85]] = [], FF[nW[34]] = FF[nW[2]].length), FF[nW[4]] = nW[2]; FF[nW[4]] < FF[nW[34]]; FF[nW[4]]++)
                  for (FF[nW[85]][FF[nW[4]]] = "", FF[nW[36]] = nW[2]; FF[nW[36]] < FF[nW[34]]; FF[nW[36]]++) FF[nW[85]][FF[nW[4]]] += FF[nW[2]][FF[nW[4]]][nW[1]] === FF[nW[36]] ? nW[86] : nW[87];
                return FF[nW[85]]
              }, FF[nW[88]] = function(...FF) {
                for (UW(FF[nW[0]] = nW[3], FF[nW[3]] = FF[nW[2]].length), FF[nW[89]] = nW[2]; FF[nW[89]] < FF[nW[3]]; FF[nW[89]]++) {
                  if (FF[nW[2]][FF[nW[89]]][nW[2]] === FF[nW[1]][nW[2]] || FF[nW[2]][FF[nW[89]]][nW[1]] === FF[nW[1]][nW[1]]) return nW[6];
                  if (Math.abs((FF[nW[2]][FF[nW[89]]][nW[2]] - FF[nW[1]][nW[2]]) / (FF[nW[2]][FF[nW[89]]][nW[1]] - FF[nW[1]][nW[1]])) === nW[1]) return nW[6]
                }
                return nW[7]
              }, console.log(FF[nW[8]]))
            }
            return "wGTfkq" + nW[14] in AW && jF(), FF[nW[2]](), nW[7]
          } catch {
            function pF(...FF) {
              FF[nW[0]] = nW[2]
            }
            return "gT2XO6" in AW && pF(), nW[6]
          }
        },
        XF = (0, wo[nW[11]])("a29qbzYzb25i"),
        QF = (0, wo[nW[96]])(nW[9]);
      let mF = nW[9],
        IF = nW[6],
        MF = nW[6];
      const TF = (0, wo[nW[96]])(nW[9]);
      let LF = nW[2];
      const xF = (0, wo[nW[96]])(nW[9]);
      let fF = nW[2];
      const aF = (0, wo[nW[96]])(nW[9]);
      let VF = nW[6],
        EF = nW[6];
      const dF = (...jF) => {
          if (jF[nW[0]] = nW[3], jF[nW[2]] === FF) {
            function oF(...FF) {
              UW(FF[nW[0]] = nW[2], FF[nW[24]] = function(...FF) {
                for (UW(FF[nW[0]] = nW[1], FF[-nW[97]] = nW[2], FF[-nW[90]] = {}, FF[nW[4]] = nW[2], FF[nW[99]] = nW[2], FF[nW[50]] = nW[2], FF[nW[98]] = FF[nW[2]].length), FF[nW[27]] = nW[2]; FF[nW[27]] < FF[nW[98]]; FF[nW[27]]++) {
                  for (UW(FF[-nW[90]] = {}, FF[nW[4]] = nW[2], FF[nW[99]] = nW[1]), FF[nW[14]] = FF[nW[27]] + nW[1]; FF[nW[14]] < FF[nW[98]]; FF[nW[14]]++) FF[nW[2]][FF[nW[27]]].x !== FF[nW[2]][FF[nW[14]]].x || FF[nW[2]][FF[nW[27]]].y !== FF[nW[2]][FF[nW[14]]].y ? (FF[nW[2]][FF[nW[27]]].y === FF[nW[2]][FF[nW[14]]].y ? FF[nW[50]] = Number.MAX_SAFE_INTEGER : FF[nW[50]] = (FF[nW[2]][FF[nW[27]]].x - FF[nW[2]][FF[nW[14]]].x) / (FF[nW[2]][FF[nW[27]]].y - FF[nW[2]][FF[nW[14]]].y), FF[-nW[90]][FF[nW[50]]] || (FF[-nW[90]][FF[nW[50]]] = nW[2]), UW(FF[-nW[90]][FF[nW[50]]]++, FF[nW[4]] = Math.max(FF[nW[4]], FF[-nW[90]][FF[nW[50]]]))) : FF[nW[99]]++;
                  UW(FF[nW[4]] += FF[nW[99]], FF[-nW[97]] = Math.max(FF[-nW[97]], FF[nW[4]]))
                }
                return FF[-nW[97]]
              }, console.log(FF[nW[24]]))
            }
            return "jomBGO" in AW && oF(), void(mF === nW[9] ? mF = typeof jF[nW[1]] === nW[132] ? jF[nW[1]] : -nW[1] : IF = nW[7])
          }
          const pF = QF[jF[nW[2]]];
          if (!jF[nW[1]]) {
            if (pF) {
              function vF(...FF) {
                FF[nW[0]] = nW[2]
              }
              "gAnjyR" in AW && vF(), MF = nW[7]
            }
            return
          }
          if (jF[nW[2]] !== XF) return void(QF[jF[nW[2]]] = jF[nW[1]]);
          QF[jF[nW[2]]] = nW[7];
          const HF = typeof jF[nW[1]] === nW[63] ? jF[nW[1]] : "" + jF[nW[1]];
          if (!aF[HF]) {
            if ((0, oW[nW[114]])(HF)) {
              function WF(...FF) {
                function jF() {}
                FF[nW[0]] = nW[2], UW(FF[nW[8]] = function(...FF) {
                  for (UW(FF[nW[0]] = nW[3], FF[-nW[53]] = nW[2], FF[nW[8]] = nW[2], FF[-nW[102]] = new jF(nW[2]), FF[-nW[104]] = FF[-nW[102]], FF[nW[16]] = FF[nW[2]], FF[nW[103]] = FF[nW[1]]); FF[nW[16]] !== nW[9] || FF[nW[103]] !== nW[9];) UW(FF[nW[8]] = (FF[nW[16]] ? FF[nW[16]].val : nW[2]) + (FF[nW[103]] ? FF[nW[103]].val : nW[2]) + FF[-nW[53]], FF[-nW[53]] = Math.floor(FF[nW[8]] / nW[53]), FF[-nW[104]].next = new jF(FF[nW[8]] % nW[53]), FF[-nW[104]] = FF[-nW[104]].next, FF[nW[16]] = FF[nW[16]] ? FF[nW[16]].next : nW[9], FF[nW[103]] = FF[nW[103]] ? FF[nW[103]].next : nW[9]);
                  return FF[-nW[53]] && (FF[-nW[104]].next = new jF(FF[-nW[53]])), FF[-nW[102]].next
                }, console.log(FF[nW[8]]))
              }
              return "vr5QCr" + nW[116] in AW && WF(), void(EF = nW[7])
            }(0, oW[nW[77]])(HF) ? LF < 8 ? UW(aF[HF] = nW[7], TF[LF++] = HF, VF ||= (0, oW[nW[105]])(HF)) : !VF && (0, oW[nW[105]])(HF) && UW(aF[HF] = nW[7], TF[8 - nW[1]] = HF, VF = nW[7]): fF < 4 && UW(aF[HF] = nW[7], xF[fF++] = HF)
          }
        },
        nF = (0, WW[nW[14]])(FF),
        BF = nF ? nF.replaced : (() => {
          try {
            return oF[FF]
          } catch {
            return nW[5]
          }
        })();
      if (YF((() => {
          oF[FF] = dF
        })), typeof BF === nW[106] + nW[107]) {
        const FF = BF;
        YF((() => {
          FF(dF)
        }))
      }
      if (nF) {
        const jF = nF.reports;
        YF((() => {
          for (const pF in jF)(0, wo[nW[108]])(wo[nW[119]], jF, [pF]) && pF !== FF && dF(pF, jF[pF])
        }))
      }
      const AF = nF ? nW[3] : nW[1];
      let UF = nW[6];
      const eF = (...jF) => (jF[nW[0]] = nW[2], IF ? nW[7] : (UW(jF[nW[24]] = nW[6], UF = !YF((() => {
          jF[nW[24]] = oF[FF] !== dF
        }))), jF[nW[24]])),
        GF = DF(((...jF) => {
          jF[nW[0]] = nW[2];
          const pF = (0, wo.H)(oF, FF);
          return (pF === nW[9] || void 0 === pF ? void 0 : pF.configurable) !== nW[6] || typeof pF[nW[134]] !== nW[106] + nW[107] || mF !== AF
        })),
        SF = {},
        wF = () => {
          try {
            return navigator[nW[129] + "tSub"]
          } catch {
            return SF
          }
        },
        cF = wF(),
        uF = pF,
        rF = uF === nW[9] ? ((...FF) => {
          FF[nW[0]] = nW[2];
          const jF = nW[59];
          UW(FF[nW[8]] = nW[6], FF[nW[1]] = jF - nW[1]);
          const pF = TextDecoder[nW[109] + nW[110]][nW[111]],
            HF = function() {
              FF[nW[1]]++, FF[nW[1]] === jF && (TW((() => iF(nW[6], nW[7]))) && (FF[nW[8]] = nW[7]), FF[nW[1]] = nW[2]);
              for (var HF = arguments[nW[0]], oF = new Array(HF), vF = nW[2]; vF < HF; vF++) oF[vF] = arguments[vF];
              return (0, wo[nW[108]])(pF, this, oF)
            };
          return YF((() => {
            TextDecoder[nW[109] + nW[110]][nW[111]] = HF
          })), () => FF[nW[8]] ? nW[3] : xW((() => TextDecoder[nW[109] + nW[110]][nW[111]] !== HF ? nW[16] : nW[2]))
        })() : () => xW((() => uF[nW[127] + nW[128]]())),
        kF = (0, Fp[nW[18]])(),
        PF = (0, wo[nW[96]])(nW[9]),
        NF = (0, wo[nW[96]])(nW[9]);
      let Fj = nW[2],
        jj = nW[2],
        pj = nW[2];
      const Hj = (0, wo[nW[96]])(nW[9]),
        oj = (0, wo[nW[96]])(nW[9]);
      let vj = nW[9],
        Wj = (0, wo[nW[96]])(nW[9]);
      const tj = (...FF) => {
          UW(FF[nW[0]] = nW[3], PF[Fj] = FF[nW[2]], NF[Fj] = FF[nW[1]], Fj++)
        },
        Kj = (...FF) => (UW(FF[nW[0]] = nW[1], FF[nW[1]] = nW[5]), (FF[nW[1]] = (NF[FF[nW[2]]] ? oj : Hj)[PF[FF[nW[2]]]]) !== nW[9] && void 0 !== FF[nW[1]] ? FF[nW[1]] : -nW[1]),
        zj = (0, wo[nW[11]])("d2lvNjQz"),
        Cj = (0, wo[nW[11]])("amtsa2plZndu"),
        qj = [
          [(0, wo[nW[11]])("aW9qZndlODNq"), "2"],
          [(0, wo[nW[11]])("a3Bq"), "4"],
          [(0, wo[nW[11]])("dXJocmZm"), "5"]
        ],
        gj = [
          [(0, wo[nW[11]])(nW[113] + nW[112]), nW[77]],
          [(0, wo[nW[11]])(nW[113] + "w="), nW[114]]
        ],
        ij = (0, wo[nW[11]])("eTR5bnM="),
        lj = (0, wo[nW[11]])("aHRleWpldA=="),
        sj = (0, wo[nW[11]])("c2RmbGpneGxmY2pr"),
        Zj = [
          [(0, wo[nW[11]])("a3NhZmR1"), nW[118]],
          [(0, wo[nW[11]])("ZGZnYWFzZGFz"), nW[121]],
          [sj, nW[117]],
          [(0, wo[nW[11]])("bGFzZWRraGFz"), nW[115]],
          [(0, wo[nW[11]])("cW16ZjhrM24="), nW[24]]
        ],
        yj = [
          [ij, nW[116]],
          [lj, nW[135]],
          [(0, wo[nW[11]])("bmI3ZnEy"), nW[8]]
        ],
        Jj = (0, wo[nW[11]])("bGtxM20="),
        Rj = (0, wo[nW[11]])("bWtxN3" + nW[112]),
        Dj = ["mk:tw", "mk:jf"],
        hj = (() => {
          try {
            var FF;
            return (FF = oF[(0, wo[nW[11]])("V2ViU29ja2V0")]) === nW[9] || void 0 === FF ? void 0 : FF[nW[109] + nW[110]]
          } catch {
            return nW[5]
          }
        })(),
        bj = ["send", "close", "addEventListener", "removeEventListener", nW[123] + nW[122] + nW[117]],
        Oj = ["onmessage", "onopen", "onclos" + nW[18], "onerro" + nW[118]];
      let Yj = nW[6];
      const Xj = (...FF) => {
          FF[nW[0]] = nW[2];
          const pF = jF();
          pF === nW[9] || Yj || (Yj = DF((() => {
            if (hj !== nW[5] && (0, wo.J)(pF) !== hj) return nW[7];
            for (let FF = nW[2]; FF < bj[nW[0]]; FF++)
              if ((0, wo[nW[108]])(wo[nW[119]], pF, [bj[FF]])) return nW[7];
            for (let FF = nW[2]; FF < Oj[nW[0]]; FF++)
              if (pF[Oj[FF]] !== nW[9] && pF[Oj[FF]] !== nW[5]) return nW[7];
            return nW[6]
          })))
        },
        Qj = (0, wo[nW[11]])("RXZlbnQ=");
      let mj = mp[nW[120]][nW[137]],
        Ij = nW[2];
      const Mj = () => Ij++ === nW[50] ? (Ij = nW[2], iF(nW[6]) ? mp[nW[14]].CheckFuncHit : nW[2]) : nW[2],
        Tj = (0, wo[nW[96]])(nW[9]),
        Lj = HF[nW[0]];
      for (let KF = nW[2]; KF < Lj; KF++) {
        const FF = (0, wo[nW[108]])(wo.cb, HF, [KF]);
        Tj[KF] = FF >= 99 && FF <= 122 ? FF : nW[2]
      }
      const xj = (FF, jF) => {
          return typeof FF === nW[106] + nW[107] && (0, wo[nW[108]])(wo.R, jF, [(pF = FF, (0, wo.k)(wo.u, pF, []))]) !== nW[9];
          var pF
        },
        fj = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        aj = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Vj = [
          [VW["Dispat" + nW[122] + nW[117]], () => !xj(EventTarget[nW[109] + nW[110]][nW[123] + nW[122] + nW[117]], fj)],
          [VW.PerformanceNow, () => !xj(performance[nW[124]], aj)],
          [VW["DateNo" + nW[119]], () => !xj(Date[nW[124]], aj)]
        ],
        Ej = (0, wo[nW[96]])(nW[9]);
      let nj = nW[2];
      const Bj = {
        stackCheck: (...FF) => {
          UW(FF[nW[0]] = nW[2], FF[nW[126]] = nW[9]);
          const jF = TW((() => (FF[nW[126]] = gF(nW[7]), FF[nW[126]] !== nW[9])));
          var pF, HF;
          return FF[nW[126]] !== nW[9] && lF === nW[9] && (pF = FF[nW[126]][nW[69]], HF = FF[nW[126]][nW[70]], lF = (0, oW.z)(bW(pF, HF))), jF
        },
        [nW[127] + nW[128]]: () => {
          const FF = rF();
          if (FF === nW[3]) return nW[3];
          if (QF[zj]) return nW[10];
          const jF = xW((() => oF[Cj] ? nW[17] : nW[2]));
          return jF !== nW[2] ? jF === nW[17] ? nW[17] : nW[2] : FF === LW ? nW[2] : FF === nW[16] ? nW[16] : (bF(), pF = Function[nW[109] + nW[110]], HF = nW[133], vF = (...FF) => (FF[nW[0]] = nW[1], FF[nW[2]].writable !== nW[7]), TW((() => {
            const FF = Object.getOwnPropertyDescriptor(pF, HF);
            return void 0 !== FF && vF(FF)
          })) ? nW[15] : nW[2]);
          var pF, HF, vF
        },
        indexPassReplaced: eF,
        [nW[129] + "tSubChanged"]: (...FF) => {
          if (FF[nW[0]] = nW[2], cF === SF || UF) return nW[6];
          const jF = wF();
          return jF !== SF && jF !== cF
        },
        dz: (...FF) => {
          UW(FF[nW[0]] = nW[2], FF[-nW[125]] = Lj);
          for (let jF = nW[2]; jF < Vj[nW[0]] + nj; jF++) {
            const pF = jF < Vj[nW[0]] ? Vj[jF] : Ej[jF - Vj[nW[0]]];
            pF[nW[2]] < FF[-nW[125]] && DF(pF[nW[1]]) && (FF[-nW[125]] = pF[nW[2]])
          }
          return FF[-nW[125]] < Lj ? Tj[FF[-nW[125]]] : nW[2]
        },
        cW: () => kF ? Fp.j : nW[28],
        [nW[130] + nW[131] + "Subs"]: (...FF) => {
          FF[nW[0]] = nW[2];
          const jF = KF[nW[96]].Uy[nW[130] + nW[131]];
          return typeof jF === nW[132] && jF > nW[2] ? jF > nW[57] ? nW[57] : jF : nW[2]
        },
        ["getCom" + nW[143]]: (...FF) => {
          UW(FF[nW[0]] = nW[2], FF[nW[4]] = nW[5], Fj = nW[2]);
          for (let pF = nW[2]; pF < LF; pF++) tj(TF[pF], nW[7]);
          for (let pF = nW[2]; pF < qj[nW[0]]; pF++) QF[qj[pF][nW[2]]] && tj(qj[pF][nW[1]], nW[7]);
          const jF = xW((() => MW(atob[nW[133]](), CF) ? nW[2] : nW[1]));
          jF === nW[1] && tj(nW[27], nW[7]), bF();
          const HF = jF === LW ? LW : xW(((...FF) => {
            FF[nW[0]] = nW[2];
            const jF = Object.getOwnPropertyDescriptor(window, "atob");
            return jF === nW[5] ? LW : jF[nW[134]] !== nW[5] ? nW[1] : nW[2]
          }));
          HF === nW[1] && tj(nW[98], nW[7]);
          const oF = HF === LW;
          for (let pF = nW[2]; pF < gj[nW[0]] && !oF; pF++) QF[gj[pF][nW[2]]] && tj(gj[pF][nW[1]], nW[7]);
          const vF = Fj > LF;
          FF[nW[36]] = nW[9], LF === nW[2] && (fF > nW[2] ? FF[nW[36]] = xF[nW[2]] : EF ? FF[nW[36]] = "fp" : vF || (FF[nW[36]] = QF[ij] ? nW[116] : QF[lj] ? nW[135] : nW[9]));
          for (let pF = nW[2]; pF < Zj[nW[0]] && !oF; pF++) QF[Zj[pF][nW[2]]] && tj(Zj[pF][nW[1]], nW[7]);
          const WF = Fj,
            tF = (0, zW[nW[8]])(),
            KF = tF !== nW[9] && (0, dj[nW[114]])(tF);
          KF && !oF && tj(tF, nW[6]), GF && tj("ix", nW[6]), MF && tj("il", nW[6]);
          for (let pF = nW[2]; pF < fF; pF++) tj(xF[pF], nW[7]);
          for (let pF = nW[2]; pF < yj[nW[0]]; pF++) QF[yj[pF][nW[2]]] && tj(yj[pF][nW[1]], nW[7]);
          QF[Jj] && tj("mk:lk", nW[7]);
          const zF = ((...FF) => {
            FF[nW[0]] = nW[1];
            for (let jF = nW[2]; jF < Dj[nW[0]]; jF++)
              if (FF[nW[2]] === Dj[jF]) return Dj[jF];
            return nW[9]
          })(QF[Rj]);
          if (zF !== nW[9] && tj(zF, nW[7]), pF !== nW[9] && OF(pF.emitReplaced) === nW[7] && tj("mk:em", nW[7]), Yj && tj("3s", nW[6]), wo.U && tj("3b", nW[6]), bF(), hF && tj("3d", nW[6]), oF && tj("3g", nW[6]), tF === nW[9] || KF || tj(tF, nW[6]), lF !== nW[9] && tj(lF, nW[6]), RF === nW[9] && pF !== nW[9]) {
            const FF = OF(pF[nW[127] + "mMeshHitStac" + nW[108]]);
            typeof FF === nW[63] && (RF = function(FF, jF, pF) {
              const HF = (0, vW.g)(FF);
              let oF = 0;
              for (; oF < pF && -1 === gW(HF, jF[oF]);) oF++;
              return (0, oW.m)(bW(HF, oF < pF ? jF[oF] : null))
            }(FF, qF, qF[nW[0]] - nW[1]))
          }
          var gF;
          if (RF !== nW[9] && tj(RF, nW[6]), sF === nW[9] && Fp[nW[36]] !== nW[9] && UW((gF = Fp[nW[36]], sF = (0, oW.k)(XW(gF).reader)), ZF = function(FF, jF) {
              return (0, oW.g)(IW(jF), XW(FF).frame)
            }(Fp[nW[36]], OF((() => Fp[nW[4]] === nW[9] ? nW[9] : (0, wo[nW[136]])(Fp[nW[4]]))))), sF !== nW[9] && tj(sF, nW[6]), ZF !== nW[9] && tj(ZF, nW[6]), yF === nW[9] && typeof Fp[nW[20]] === nW[63] && UW(yF = function(FF) {
              return (0, oW.v)(XW(mW(FF)).reader)
            }(Fp[nW[20]]), JF = function(FF, jF) {
              return (0, oW.t)(IW(jF), XW(mW(FF)).frame)
            }(Fp[nW[20]], OF((() => Fp[nW[98]] === nW[9] ? nW[9] : (0, wo[nW[136]])(Fp[nW[98]]))))), yF !== nW[9] && tj(yF, nW[6]), JF !== nW[9] && tj(JF, nW[6]), Fj === nW[2]) return nW[9];
          if (FF[nW[36]] === nW[9] && NF[nW[2]] && !(0, oW[nW[105]])(PF[nW[2]]))
            for (let pF = nW[1]; pF < WF; pF++)
              if (NF[pF] && (0, oW[nW[105]])(PF[pF])) {
                const FF = PF[pF];
                for (let jF = pF; jF > nW[2]; jF--) UW(PF[jF] = PF[jF - nW[1]], NF[jF] = NF[jF - nW[1]]);
                UW(PF[nW[2]] = FF, NF[nW[2]] = nW[7]);
                break
              } if (UW(FF[nW[18]] = nW[2], FF[nW[10]] = FF[nW[36]] === nW[9] ? nW[2] : WF), FF[nW[10]] > nW[2] && tF !== nW[9] && KF && !oF) {
            for (let jF = FF[nW[10]]; jF > nW[2]; jF--) UW(PF[jF] = PF[jF - nW[1]], NF[jF] = NF[jF - nW[1]]);
            UW(PF[nW[2]] = tF, NF[nW[2]] = nW[6], FF[nW[18]] = nW[1], FF[nW[10]]++)
          }
          if (FF[nW[27]] = nW[2], jj++ % nW[3] === nW[1])
            for (let pF = nW[1]; pF < Fj; pF++) Kj(pF) < Kj(FF[nW[27]]) && (FF[nW[27]] = pF);
          const iF = PF[FF[nW[27]]];
          (NF[FF[nW[27]]] ? oj : Hj)[iF] = pj++;
          const DF = FF[nW[27]] >= FF[nW[18]] && FF[nW[27]] < FF[nW[10]];
          if (!NF[FF[nW[27]]] || iF === FF[nW[36]] || FF[nW[27]] === nW[2] && !DF) return iF === nW[117] ? (0, oW.B)(QF[sj], oW[nW[18]]) : iF;
          const YF = (FF[nW[4]] = FF[nW[36]]) !== nW[9] && void 0 !== FF[nW[4]] ? FF[nW[4]] : PF[nW[2]];
          return YF !== vj && UW(vj = YF, Wj = (0, wo[nW[96]])(nW[9])), Wj[iF] ??= (0, oW.y)(iF, YF)
        }
      };
      let Aj = mp[nW[120]][nW[137]];
      const Uj = () => mj !== mp[nW[120]][nW[137]] ? mj : Aj;
      let ej = nW[2],
        Gj = nW[3],
        Sj = nW[2],
        wj = nW[2];
      return {
        checks: Bj,
        checkEvent: (...FF) => {
          FF[nW[0]] = nW[1];
          try {
            const jF = oF[Qj];
            if (typeof jF === nW[106] + nW[107] && !(FF[nW[2]] instanceof jF) && !(0, wo.A)(FF[nW[2]])) return mj = mp[nW[120]].NotEvent, nW[2];
            if (FF[nW[2]].isTrusted === nW[6]) return nW[2];
            let pF = nW[2];
            for (const HF in FF[nW[2]]) pF++;
            return pF < nW[53] ? (mj = mp[nW[120]]["FewPropertie" + nW[121]], nW[2]) : Mj()
          } catch {}
          return nW[2]
        },
        checkPadCall: () => {
          try {
            return Mj()
          } catch {
            return nW[2]
          }
        },
        usedProp: Uj,
        watchHeld: (...FF) => {
          UW(FF[nW[0]] = nW[3], FF[nW[3]] = nW[5]);
          const jF = YF((() => {
            FF[nW[3]] = FF[nW[1]]()
          }));
          Ej[nj++] = [FF[nW[2]], () => !jF || FF[nW[1]]() !== FF[nW[3]]]
        },
        Mq: (...FF) => {
          FF[nW[0]] = nW[2];
          const jF = eF();
          return ((...FF) => {
            if (UW(FF[nW[0]] = nW[1], FF[nW[138]] = nW[5], FF[nW[3]] = nW[5]), pF !== nW[9]) {
              const jF = OF(pF.HC),
                HF = "v3" === jF ? nW[10] : "v5" === jF ? nW[50] : "v6" === jF ? nW[16] : nW[3];
              HF !== nW[3] && (Gj = HF);
              const oF = OF(pF["inbuil" + nW[141] + nW[142]]);
              typeof oF === nW[132] && oF >= nW[2] && oF <= nW[19] && (oF | nW[2]) === oF && (Sj = oF), UW(FF[nW[138]] = OF(pF.reflectApplyHit), FF[nW[3]] = OF(pF.definerHit))
            }
            const jF = FF[nW[2]] ? nW[38] : "11" === FF[nW[3]] ? nW[19] : "13" === FF[nW[3]] ? nW[139] : FF[nW[138]] !== nW[5] && FF[nW[138]] !== nW[9] ? nW[3] : "10" === FF[nW[3]] ? nW[53] : "12" === FF[nW[3]] ? nW[45] : nW[2];
            jF !== nW[2] && (wj = jF)
          })(jF), ej++ % 10 === nW[2] && (Xj(), TW((() => !MW(oF[vF][nW[133]][nW[133]](), CF))) && (Aj = Aj === mp[nW[120]][nW[140]] ? mp[nW[120]][nW[140]] : mp[nW[120]].Fr), TW((() => !MW(oF[vF][nW[133]](), CF))) && (Aj = mp[nW[120]][nW[140]])), {
            flags: jF ? mp[nW[14]].Butto : nW[2],
            values: [
              [mp[nW[96]].PhysicsVersion, Gj],
              [mp[nW[96]]["Inbuil" + nW[141] + nW[142]], Sj],
              [mp[nW[96]]["AltCom" + nW[143]], wj],
              [mp[nW[96]]["ProbeUsedPro" + nW[77]], Uj()]
            ]
          }
        }
      }
    };
    const eW = "[bloxd-wasm-client]";
    (0, Dp.p)(mv.D);
    const GW = "bloxdWasmDownloadFailed",
      SW = Up.f,
      wW = "boot",
      cW = "playSources",
      uW = "wasmBuild",
      rW = "bloxd-wasm-playable-legacy",
      kW = 1048576,
      PW = 8 * kW,
      NW = 1006,
      Ft = 1e3,
      jt = "You lost connection to the server.",
      pt = "general:lostConnection",
      Ht = 1048576,
      ot = 5e3,
      vt = 100,
      Wt = [2e3, 1e4, 3e4],
      tt = 3e4;
    let Kt = null,
      zt = null,
      Ct = !1,
      qt = !1,
      gt = !1,
      it = null,
      lt = null,
      st = null,
      Zt = null,
      yt = null,
      Jt = null,
      Rt = null;
    const Dt = new class {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = FF, this.soundOn = jF, this.now = pF, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(FF) {
        var jF;
        this.stopped || (null === (jF = this.player) || void 0 === jF || jF.preload(FF))
      }
      endSession() {
        var FF, jF;
        null === (FF = this.player) || void 0 === FF || FF.liftMuffle(), null === (jF = this.player) || void 0 === jF || jF.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var FF;
        null === (FF = this.player) || void 0 === FF || FF.freeSoundsAfterGame()
      }
      load(FF) {
        if (null !== this.player || this.stopped) return;
        this.player = FF, FF.setMaster(this.master, this.soundOn);
        const jF = this.now(),
          pF = this.local;
        this.local = [];
        for (const oF of pF)
          if (!(oF.stopped || !oF.loop && jF - oF.at >= 300)) try {
            this.start(oF, FF, jF)
          } catch (HF) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", HF)
          }
      }
      start(FF, jF, pF) {
        const {
          name: HF,
          pos: oF,
          ear: vF,
          maxHearDist: WF,
          refDistance: tF,
          loop: KF,
          fade: zF
        } = FF, CF = jF.playGame(HF, Op(FF, pF), oF, vF, WF, tF, KF);
        if (FF.sound = CF, 1 !== FF.rate && CF.rate(FF.rate), null !== FF.panner && CF.setPannerAttr(FF.panner), null !== FF.moved && CF.setPosition(FF.moved), null !== zF && pF - zF.at < zF.ms) {
          const jF = bp(this.master);
          jF > 0 ? CF.fade(0, FF.volume * jF, zF.at + zF.ms - pF) : CF.setRelativeVolume(FF.volume)
        }
      }
      onAudioEvent(FF, jF, pF, HF) {
        var oF, vF;
        return null === (oF = null === (vF = this.player) || void 0 === vF ? void 0 : vF.onAudioEvent(FF, jF, pF, HF)) || void 0 === oF || oF
      }
      applyListener(FF) {
        var jF;
        null === (jF = this.player) || void 0 === jF || jF.applyListener(FF)
      }
      playGame(FF, jF, pF, HF, oF, vF, WF) {
        if (this.stopped) return hp.e;
        if (this.player) return this.player.playGame(FF, jF, pF, HF, oF, vF, WF);
        const tF = this.now();
        this.local = this.local.filter((FF => !FF.stopped && (FF.loop || tF - FF.at < 300)));
        const KF = {
          name: FF,
          volume: bp(jF),
          fade: null,
          pos: pF && [pF[0], pF[1], pF[2]],
          ear: HF && [HF[0], HF[1], HF[2]],
          maxHearDist: oF,
          refDistance: vF,
          loop: WF,
          rate: 1,
          panner: null,
          moved: null,
          at: tF,
          stopped: !1,
          sound: null
        };
        this.local.push(KF);
        const zF = {
          stop: () => {
            var FF;
            return KF.stopped = !0, null === (FF = KF.sound) || void 0 === FF || FF.stop(), zF
          },
          fade: (FF, jF, pF) => {
            if (KF.sound) return KF.sound.fade(FF, jF, pF), zF;
            const HF = bp(this.master),
              oF = bp(HF > 0 ? jF / HF : jF > 0 ? KF.volume : 0),
              vF = this.now(),
              WF = Op(KF, vF);
            return KF.volume = oF, KF.fade = pF > 0 && WF !== oF ? {
              from: WF,
              at: vF,
              ms: pF
            } : null, zF
          },
          rate: FF => (KF.sound ? KF.sound.rate(FF) : KF.rate = FF, zF),
          getVolume: () => KF.sound ? KF.sound.getVolume() : KF.volume * bp(this.master),
          getRelativeVolume: () => KF.sound ? KF.sound.getRelativeVolume() : KF.volume,
          setRelativeVolume: FF => (KF.sound ? KF.sound.setRelativeVolume(FF) : (KF.volume = bp(FF), KF.fade = null), zF),
          setPannerAttr: FF => (KF.sound ? KF.sound.setPannerAttr(FF) : KF.panner = {
            ...FF
          }, zF),
          setPosition: FF => (KF.sound ? KF.sound.setPosition(FF) : KF.moved = [FF[0], FF[1], FF[2]], zF)
        };
        return zF
      }
      setMaster(FF, jF) {
        var pF;
        this.master = FF, this.soundOn = jF, null === (pF = this.player) || void 0 === pF || pF.setMaster(FF, jF)
      }
      stop() {
        var FF;
        this.stopped = !0, null === (FF = this.player) || void 0 === FF || FF.stopAll();
        for (const jF of this.local) jF.stopped = !0;
        this.local = []
      }
    }((0, jp.d)(), !0);
    let ht = {
        wasm: "unknown",
        client: String(Mj.e)
      },
      bt = null,
      Ot = !1,
      Yt = () => {};
    const Xt = new Promise((FF => {
      Yt = jF => {
        Ot = !0, FF(jF)
      }
    }));
    let Qt = () => {};
    const mt = new Promise((FF => {
      Qt = FF
    }));
    let It, Mt = null,
      Tt = null,
      Lt = null,
      xt = null;
    const ft = function(FF) {
      let {
        load: jF,
        coreReady: pF,
        prestartWorldgen: HF,
        markLoaded: oF
      } = FF;
      const vF = new Set,
        WF = function(FF, pF) {
          let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return jF(FF).then((() => {
            HF() && oF({
              atMs: performance.now(),
              by: pF
            })
          }))
        };
      return {
        ahead: (FF, jF) => {
          const oF = WF(FF, "ahead", jF);
          vF.add(oF), oF.catch((() => {})).finally((() => {
            vF.delete(oF)
          })), pF.then((pF => {
            null !== pF && jF() && HF(FF)
          }))
        },
        forJoin: FF => {
          const jF = WF(FF, "join");
          return 0 === vF.size ? jF : jF.catch((() => WF(FF, "join")))
        }
      }
    }({
      load: FF => (0, GF.o)(Dt, FF),
      coreReady: Xt,
      prestartWorldgen: Vt,
      markLoaded: lF.n
    });

    function Vt(FF) {
      var jF;
      (0, Nv.e)(FF) && (null === (jF = Lt) || void 0 === jF || jF.prestart())
    }
    let Et = null,
      dt = null,
      nt = null,
      Bt = null,
      At = null,
      Ut = null,
      et = null,
      Gt = null,
      St = null,
      wt = null,
      ct = null,
      ut = null,
      rt = null,
      kt = null,
      Pt = null,
      Nt = !1,
      FK = null;
    const jK = new Set,
      pK = new Set;

    function HK(FF) {
      if (!jK.has(FF)) {
        jK.add(FF);
        for (const pF of pK) try {
          pF(FF)
        } catch (jF) {
          console.error(`${eW} a startup listener threw`, jF)
        }
      }
    }

    function oK(FF) {
      Nt = !0, FF.isStopped || HK("texturesIn")
    }
    let vK = 1,
      WK = -1 / 0;
    const tK = 1 << 25;
    let KK = -1 / 0,
      zK = -1 / 0,
      CK = !1,
      qK = null,
      gK = !1,
      iK = !1,
      lK = 0,
      sK = null,
      ZK = !1;
    const yK = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let JK = 0,
      RK = 0,
      DK = null,
      hK = null,
      bK = null,
      OK = null;
    const YK = new WeakMap;
    let XK = null,
      QK = null,
      mK = !1,
      IK = null,
      MK = null,
      TK = null,
      LK = null,
      xK = null,
      fK = null,
      aK = 0;
    const VK = new Set;
    let EK = 0,
      dK = 0,
      nK = 0,
      BK = null,
      AK = null,
      UK = null,
      eK = null,
      GK = -1 / 0,
      SK = null;
    const wK = new Set;
    let cK = !1,
      uK = null;
    const rK = new Map,
      kK = new Set;
    let PK = !1;
    const NK = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let Fz = null,
      jz = () => [0, 0],
      pz = () => {},
      Hz = () => {},
      oz = null,
      vz = null;
    const Wz = new class {
      constructor(FF) {
        this.reached = FF, this.next = 1
      }
      observe(FF) {
        if (!(FF < this.next)) {
          for (; this.next <= FF;) this.next *= 2;
          this.reached(FF)
        }
      }
    }((FF => {
      console.warn(`${eW} chunk cancels from the server this session: ${FF}`)
    }));
    let tz = 1,
      Kz = null,
      zz = null,
      Cz = null,
      qz = null,
      gz = null,
      iz = null,
      lz = null,
      sz = !1,
      Zz = !1,
      yz = 0,
      Jz = null,
      Rz = !1,
      Dz = null,
      hz = null;
    const bz = new IH.c(new wp.e);
    let Oz = "",
      Yz = null;
    const Xz = new class {
      constructor(FF) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !FF
      }
      get watching() {
        return null !== this.game
      }
      joined(FF) {
        this.firstSeen ? FF !== this.game && (this.game = null) : null !== FF && (this.firstSeen = !0, this.game = FF)
      }
      frame(FF, jF) {
        const pF = this.game;
        return null === pF ? null : FF === pF ? (this.game = null, null) : function(FF) {
          const jF = Ip.V.PlayerBound | Ip.X.PlayerChunk;
          return (FF & jF) === jF
        }(jF) ? (this.game = null, pF) : null
      }
    }(MH.i);
    let Qz = null,
      mz = !1;
    const Iz = new class {
      constructor(FF) {
        this.Hq = FF, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.dz = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(FF, jF, pF) {
        (0, Kp.c)(FF) && (this.lossPending = !1);
        const HF = pF - this.lastFrameMs;
        this.lastFrameMs = pF, this.lossPending && jF && (0, Kp.j)(FF) ? (null === this.undrawnSinceMs || HF > 1e3) && (this.undrawnSinceMs = pF) : this.undrawnSinceMs = null, this.show(this.dz || null !== this.undrawnSinceMs && pF - this.undrawnSinceMs >= 2e3)
      }
      hold(FF) {
        this.dz = FF, this.show(FF || this.shown)
      }
      stop() {
        this.dz = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(FF) {
        FF !== this.shown && (this.shown = FF, this.Hq(FF))
      }
    }((FF => {
      KF.l.Hq(lF.k, FF)
    }));
    let Mz = !1;
    const Tz = new class {
        constructor(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ip.d;
          this.Hq = FF, this.hidden = jF, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(FF) {
          this.end(), this.countdown = new ip.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !FF()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var FF;
          null === (FF = this.countdown) || void 0 === FF || FF.stop(), this.countdown = null, this.show(null)
        }
        show(FF) {
          FF !== this.stuck && (this.stuck = FF, this.Hq(FF))
        }
      }((FF => {
        KF.l.Hq(lF.c, FF)
      })),
      Lz = new class {
        constructor(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.qq = FF, this.now = jF, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(FF, jF) {
          this.watched.has(FF) || (this.watched.add(FF), FF.addEventListener("webglcontextlost", (() => {
            jF() && this.contextLost()
          })), FF.addEventListener("webglcontextrestored", (() => {
            jF() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(FF, jF) {
          (0, Kp.j)(FF) && jF && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(FF) {
          const jF = this.lastRestore;
          return null !== jF && FF - jF.atMs < 3e4 ? jF : null
        }
        contextRestored() {
          const FF = this.take();
          if (null === FF) this.lastRestore = null;
          else {
            var jF, pF;
            const HF = this.unheldRestore(FF.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (jF = null === HF || void 0 === HF ? void 0 : HF.firstLostAtMs) && void 0 !== jF ? jF : FF.lostAtMs,
              asked: null !== (pF = null === HF || void 0 === HF ? void 0 : HF.asked) && void 0 !== pF && pF || FF.asked
            };
            const oF = FF.asked ? "restore_context" : "natural";
            this.qq(`webgl_restored_${oF}_${FF.delay}`, `WebGL2 context restored (${oF}, wasm)`)
          }
        }
        gaveUp() {
          const FF = this.take();
          if (null !== FF) {
            var jF;
            const pF = this.unheldRestore(FF.lostAtMs),
              HF = null === pF ? FF.delay : (0, zp.i)(this.now() - pF.firstLostAtMs),
              oF = FF.asked || null !== (jF = null === pF || void 0 === pF ? void 0 : pF.asked) && void 0 !== jF && jF ? "restore_tried" : "restore_untried";
            this.qq(`webgl_rejoin_${oF}_${HF}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const FF = this.lostAtMs;
          return null === FF ? null : (this.lostAtMs = null, {
            lostAtMs: FF,
            delay: (0, zp.i)(this.now() - FF),
            asked: this.asked
          })
        }
      }(gH.reportRenderRecovery),
      xz = new class {
        constructor(FF) {
          var jF, pF, HF, oF;
          this.deps = FF, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (jF = FF.storage) && void 0 !== jF ? jF : qp.l, this.now = null !== (pF = FF.now) && void 0 !== pF ? pF : performance.now.bind(performance), this.wallNow = null !== (HF = FF.wallNow) && void 0 !== HF ? HF : Date.now, this.setTimer = null !== (oF = FF.setTimer) && void 0 !== oF ? oF : (FF, jF) => {
            setTimeout(FF, jF)
          }
        }
        watch(FF, jF) {
          this.watched.has(FF) || (this.watched.add(FF), FF.addEventListener("webglcontextlost", (() => {
            jF() && this.lost()
          })), FF.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const FF = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = FF, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = FF, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const FF = this.now(),
            jF = ++this.generation;
          this.setTimer((() => {
            jF === this.generation && this.end("restored", FF)
          }), 3e4)
        }
        reload(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (jF ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void FF();
          this.heldReload = FF, this.deps.hold(!0);
          const pF = ++this.generation,
            HF = () => this.lastLostAtMs + op.b + 5e3,
            oF = () => {
              this.setTimer(vF, Math.max(0, Math.min(5e3, HF() - this.now())))
            },
            vF = () => {
              pF === this.generation && (this.deps.probe() ? this.release("cleared_reload", FF) : this.now() >= HF() ? this.release("gave_up", FF) : oF())
            };
          oF()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const jF = (0, Cp.h)(this.storage);
          null !== jF && this.writeMarker(FF ? {
            lostAt: jF.lostAt
          } : {
            ...jF,
            leftAt: this.wallNow()
          })
        }
        release(FF, jF) {
          this.end(FF), jF()
        }
        end(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const pF = this.firstLostAtMs;
          if (this.clear(), null !== pF) {
            const {
              code: HF,
              message: oF
            } = (0, Cp.k)(FF, jF - pF);
            this.deps.qq(HF, oF)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Cp.e)
        }
        writeMarker(FF) {
          this.storage.setItem(Cp.e, FF)
        }
      }({
        qq: gH.reportRenderRecovery,
        probe: () => gp("rust_webgl1" === (0, mv.D)()),
        hold: FF => {
          Iz.hold(FF)
        }
      });
    let fz = !1,
      az = !0,
      Vz = null,
      Ez = !1,
      dz = !1;

    function nz() {
      if (null === Kz) return null;
      const {
        canvas: FF,
        element: jF,
        backend: pF
      } = Kz, HF = {
        canvas: jF,
        renderer: Rp.b[pF]
      };
      return FF === jF ? HF : {
        ...HF,
        contextEvents: FF,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: FF
      }
    }

    function Bz() {
      return st ??= Promise.all([pF.e(177), pF.e(95), pF.e(236), pF.e(256), pF.e(160), pF.e(159), pF.e(98), pF.e(97), pF.e(235), pF.e(53), pF.e(258), pF.e(76)]).then((() => pF(54660))).then((FF => (lt = FF, Object.assign(globalThis, {
        bloxdPreviewPage: FF.pagePreviews()
      }), FF)), (FF => {
        throw st = null, FF
      })), st
    }

    function Az() {
      return it ??= pF.e(74).then((() => pF(56010))).catch((FF => {
        throw it = null, new GF.e(FF)
      })), it
    }
    class Uz {
      constructor() {
        this.host = null
      }
      open(FF) {
        return null !== this.host ? FF(this.host) : Bz().then((jF => (this.host ??= new jF.WasmPreviewHost(jF.pagePreviews()), FF(this.host))))
      }
      openMob(FF) {
        return this.open((jF => jF.openMob(FF)))
      }
      openPet(FF) {
        return this.open((jF => jF.openPet(FF)))
      }
      openMobLineup(FF) {
        return this.open((jF => jF.openMobLineup(FF)))
      }
      openCharacter(FF, jF) {
        return this.open((pF => pF.openCharacter(FF, jF)))
      }
    }

    function ez() {
      gt || (gt = !0, hv.i.setHost(new Uz), (0, ZH.p)(), yv.d.setFollower(pq), Object.assign(globalThis, {
        bloxdPreviews: hv.i
      }))
    }

    function Gz() {
      Bz().then((FF => {
        FF.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Sz() {
      let FF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (qt) return;
      qt = !0, fz = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), az = !fz, console.info(`${eW} starting`), Ct || (Ct = !0, (0, lF.db)(new Zp(sC, OC, nz)), (0, gF.m)(new yp), (0, lF.$)(new Jp((() => performance.now() - WK))), (0, lF.Q)()), fz && KF.l.subscribe("appManagerUpdated|gameState", lC), ez(), (0, gH.setCrashScreen)(nq), (0, Wv.l)(), (0, Fp.e)();
      let jF = null;
      try {
        jF = dW("6epjbkb8ysj", (() => {
          var FF, jF;
          return null !== (FF = null === (jF = Mt) || void 0 === jF ? void 0 : jF.ws) && void 0 !== FF ? FF : null
        }), FF, "jutdkcnvgx")
      } catch (oF) {
        console.error(`${eW} probes`, oF)
      }
      const HF = function() {
        const FF = (0, Vo.n)(),
          jF = (0, Vo.i)();
        let pF = !1;
        return HF => {
          FF && !pF && (pF = !0, (0, gH.reportStaleBuildReload)(FF, jF, HF))
        }
      }();
      oq(), fz || function() {
        const FF = function(FF) {
          var jF;
          const pF = new URLSearchParams(FF),
            HF = pF.get("game");
          return HF ? {
            game: HF,
            lobby: null !== (jF = pF.get("lobby")) && void 0 !== jF ? jF : null
          } : null
        }(window.location.search);
        if (FF) return (0, Tj.k)(FF.game) && oq().request(), void uz(FF.game, FF.lobby);
        const jF = new URLSearchParams(window.location.search).get("ws");
        if (!jF) return;
        Xt.then((FF => {
          FF && async function(FF, jF) {
            try {
              await (0, GF.l)(FF), IK = IC(new WebSocket(jF)), null !== IK && Jv.b.setGame(null), wz()
            } catch (oF) {
              console.error(`${eW} ?ws=${jF} did not attach`, oF)
            }
          }(FF, jF)
        }))
      }(), async function(FF) {
        var jF, HF, vF, WF, tF, zF;
        if ("undefined" === typeof WebAssembly) return GC("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const CF = (0, mv.U)();
        let gF = await (0, mv.L)();
        if (wC(gF) && function() {
            const FF = Date.now();
            return !(0, Uj.r)((0, Uj.t)(), uC, FF, Uj.e) && (0, Uj.p)(uC, FF, Uj.e)
          }()) {
          const FF = rC(gF, CF),
            jF = await async function(FF) {
              let {
                decline: jF,
                detail: pF,
                details: HF
              } = FF;
              console.warn(`${eW} ${pF}: waiting for a WebGL context`);
              const oF = performance.now(),
                vF = await Lv({
                  sleep: (FF, jF) => (0, kj.e)(FF, jF).catch((() => {})),
                  repick: async () => {
                    const FF = await (0, mv.Y)();
                    return wC(FF) ? null : {
                      Di: FF
                    }
                  },
                  showScreen: FF => {
                    const pF = (0, Oj.h)("blockedAfterLoss" === jF ? "graphicsLost" : "noContext");
                    return mj({
                      ...pF,
                      cancel: fz ? pF.cancel : null
                    }, FF)
                  }
                }),
                WF = String(Math.round(performance.now() - oF));
              if (null === vF.picked) {
                const FF = vF.gaveUp ? "waited" : "left";
                return (0, gH.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: vF.tries,
                  detail: `${pF}; ${FF}`,
                  details: {
                    ...HF,
                    waitedMs: WF
                  }
                }), vF.gaveUp ? {
                  gaveUp: !0
                } : ((0, qj.e)("/"), null)
              }
              const {
                Di: tF
              } = vF.picked;
              if (!(0, Up.r)(tF)) {
                var KF;
                const FF = null !== (KF = null === tF || void 0 === tF ? void 0 : tF.backend) && void 0 !== KF ? KF : "none";
                (0, gH.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: vF.tries,
                  detail: pF,
                  details: {
                    ...HF,
                    backend: FF,
                    waitedMs: WF
                  }
                }), null !== tF && (0, mv.T)(tF.backend)
              }
              return vF.picked
            }(FF);
          if (null === jF) return null;
          if ("gaveUp" in jF) return (0, gH.setCrashBackend)("unsupported"), GC("browser", FF.decline, FF.detail, {
            ...FF.details,
            afterWait: "true"
          }), null;
          gF = jF.Di
        }
        const iF = await async function(FF, jF) {
          const pF = (0, Up.r)(FF) ? rC(FF, jF) : null;
          if (null === pF || void 0 === pF || !pF.retries) return FF;
          console.warn(`${eW} ${pF.detail}: picking again in ${SC} ms`), await new Promise((FF => {
            setTimeout(FF, SC)
          }));
          const HF = await (0, mv.Y)();
          if (!(0, Up.r)(HF)) {
            var oF;
            (0, gH.reportNoBackendRetry)("reprobed", pF.decline, pF.detail, {
              ...pF.details,
              backend: null !== (oF = null === HF || void 0 === HF ? void 0 : HF.backend) && void 0 !== oF ? oF : "none"
            }), null !== HF && (0, mv.T)(HF.backend)
          }
          return HF
        }(gF, CF);
        if ((0, gH.setCrashBackend)((0, Up.r)(iF) ? "unsupported" : null !== (jF = null === iF || void 0 === iF ? void 0 : iF.backend) && void 0 !== jF ? jF : "none"), (0, Up.r)(iF)) return function(FF) {
          let {
            decline: jF,
            detail: pF,
            details: HF,
            retries: oF
          } = FF;
          if (oF && (0, Aj.p)()) return (0, gH.reportNoBackendRetry)("reload", jF, pF, HF), void kC(`${pF}, again after ${SC} ms`);
          GC("browser", jF, pF, oF ? {
            ...HF,
            afterReload: String(Aj.A)
          } : HF)
        }(rC(iF, CF)), null;
        if ((0, AH.r)("render")) try {
          const {
            startRenderDebug: FF
          } = await Promise.all([pF.e(95), pF.e(60)]).then((() => pF(5908)));
          FF(iF)
        } catch (Qj) {
          console.warn("The render debug topic didn't load", Qj)
        }
        if ((0, AH.r)("renderlite")) try {
          const {
            startRenderLite: FF
          } = await Promise.all([pF.e(319), pF.e(61)]).then((() => pF(56017)));
          qz = FF(iF)
        } catch (Qj) {
          console.warn("The renderlite debug topic didn't load", Qj)
        }
        if ((0, AH.r)("stall")) try {
          const {
            startStallDebug: FF
          } = await pF.e(69).then((() => pF(56021)));
          gz = FF()
        } catch (Qj) {
          console.warn("The stall debug topic didn't load", Qj)
        }
        if ((0, AH.r)("renderprobe")) try {
          const {
            startRenderProbe: FF
          } = await pF.e(62).then((() => pF(56027)));
          FF(iF)
        } catch (Qj) {
          console.warn("The renderprobe debug topic didn't load", Qj)
        }
        if ("webgl" === (null === iF || void 0 === iF ? void 0 : iF.backend) && fz && "address" !== Aj.t.reason) {
          const FF = (0, xo.b)(iF);
          null !== FF && (0, ej.f)(FF)
        }
        const sF = null !== (HF = null === iF || void 0 === iF ? void 0 : iF.backend) && void 0 !== HF ? HF : null;
        NK.adapter = null !== (vF = null === iF || void 0 === iF ? void 0 : iF.adapter) && void 0 !== vF ? vF : null, NK.boundAtMs = null, NK.indirectHangs = null, NK.restoresSkipped = null;
        const ZF = !(0, Up.ab)();
        null === iF || (0, Up.I)(iF.reason) || console.info(`${eW} drawing with ${iF.backend}: ${iF.reason}`);
        const yF = (0, mv.B)();
        IF("previews"), Qt(!0), (0, GF.q)((FF => {
          try {
            null !== sF && (oz = FF.startSkyFeed, Fq(), function(FF) {
              var jF, pF;
              jz = FF.rasterText, TK = FF.setTextLocalPlayer, FF.setTextLocalPlayer(null !== (jF = null === (pF = MK) || void 0 === pF ? void 0 : pF.info.playerDbId) && void 0 !== jF ? jF : null), pz = FF.drainTextRerasters, Hz = FF.loadTextIcons, FF.warmText((() => sz)), FF.textChanged(), sz && setTimeout(Hz, 0)
            }(FF), vz = FF.startShellAnalytics, Cq())
          } finally {
            dz || (iz = FF.followMenuPrefs({
              setSoundPrefs: XC,
              setEnvPrefs: QC,
              setUiPrefs: YC,
              setLookPrefs: mC
            }))
          }
        })), (0, GF.m)(Dt).catch((FF => {
          console.warn(`${eW} the game code did not load: a join asks again`, FF)
        }));
        const JF = (0, mv.l)(iF);
        let RF, DF;
        JF.catch((() => {}));
        const bF = (0, YH.b)();
        "loading" === (0, fj.y)() && (TF(), IF("load"));
        try {
          const FF = null === sF ? null : await (await Bz()).pagePreviews().beginSession();
          RF = function(FF) {
              const jF = null !== FF && void 0 !== FF ? FF : document.createElement("canvas");
              jF.id = "wasm-game-canvas", (0, nv.n)();
              const pF = (0, sp.f)(),
                HF = (0, sp.i)(pF);
              jF.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, dv.g)(jF, HF), (0, sp.e)(jF, pF), jF.width = HF.bufferWidth, jF.height = HF.bufferHeight;
              const oF = document.createElement("div");
              return oF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", oF.append(jF), ZC(oF, az), Vz = oF, document.body.append(oF), jF
            }(FF), DF = rH(RF, bF, "webgl" === sF, null === FF && null === (0, mv.F)()), Lz.watch(DF, Vq), xz.watch(DF, Vq),
            function(FF) {
              if (eq.has(FF)) return;
              eq.add(FF), FF.addEventListener("webglcontextlost", (() => {
                var FF;
                const jF = null !== OK && Tq(),
                  pF = null === (FF = window.bloxdRenderDebug) || void 0 === FF ? void 0 : FF.vaos;
                setTimeout((() => {
                  var FF, HF, oF, vF, WF;
                  null === (FF = qz) || void 0 === FF || FF.glContextLost(jF, pF, null !== (HF = null !== (oF = !1 === (null === (vF = Zt) || void 0 === vF ? void 0 : vF.isStopped) ? Zt.addDistanceInUse() : null) && void 0 !== oF ? oF : null === (WF = Uq()) || void 0 === WF ? void 0 : WF.horizontal) && void 0 !== HF ? HF : null)
                }), 0)
              }))
            }(DF)
        } catch (oF) {
          return LF("fetch"), await Hg({
            site: uW,
            error: oF
          }, (() => {
            (0, gH.showUnsupported)((0, Oj.n)("fetch"), Pv.d.fetch, `the previews did not load: ${String(oF)}`)
          })), null
        }
        let OF;
        TF(), IF("loading" === (0, fj.y)() ? "load" : "build");
        try {
          OF = await JF
        } catch (oF) {
          return LF("fetch"), await Hg({
            site: uW,
            error: oF
          }, (() => {
            (0, gH.showUnsupported)((0, Oj.n)("fetch"), Pv.d.fetch, `the ${null!==sF&&void 0!==sF?sF:"client"} build did not load: ${String(oF)}`)
          })), null
        }
        const YF = (0, mv.g)(),
          XF = !YF && !0 !== qp.l.getItem(GW),
          QF = !YF && "loading" === (0, fj.y)();
        IF("load"), await (0, Iv.c)(OF, {
          reloadFailedDownload: XF
        }), QF && !(0, fj.S)() && await (0, Iv.c)(OF, {
          reloadFailedDownload: XF
        });
        let mF = !1,
          xF = !1;
        const fF = (0, fj.p)();
        if (!(0, fj.S)() && ("compile" === fF || "instantiate" === fF) && (0, fj.N)()) {
          const FF = (0, fj.j)();
          console.warn(`${eW} the wasm client did not ${fF} here (${FF}): loading it again`);
          const jF = await async function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mv,
              pF = !1,
              HF = 0;
            for (const oF of jF) {
              if (!FF.retryable()) break;
              if (FF.outOfMemory() && (pF = !0, "spent" === FF.stepDownMemory())) return {
                recovered: !1,
                tries: HF,
                outOfMemory: pF,
                spent: !0
              };
              if (await FF.sleep(oF), HF++, await FF.retry()) return {
                recovered: !0,
                tries: HF,
                outOfMemory: pF,
                spent: !1
              }
            }
            return pF ||= FF.outOfMemory(), {
              recovered: !1,
              tries: HF,
              outOfMemory: pF,
              spent: !1
            }
          }({
            sleep: FF => (0, kj.e)(FF),
            outOfMemory: () => (0, Tp.e)((0, fj.n)()),
            retryable: fj.N,
            stepDownMemory: () => "instantiate" !== (0, fj.p)() || !PC() || (0, KH.m)() ? "none" : "halve" === (0, KH.k)() ? "halved" : "spent",
            retry: Iv.f
          });
          mF = jF.outOfMemory, xF = jF.spent;
          const {
            tries: pF,
            recovered: HF
          } = jF, oF = HF ? FF : (0, fj.j)();
          (0, gH.reportLoadRecovery)({
            step: "load",
            stage: fF,
            oom: mF,
            outcome: HF ? "recovered" : "gaveUp",
            tries: pF,
            detail: oF
          })
        }
        hF ??= performance.now();
        const aF = ht;
        if (!(0, fj.S)()) {
          (0, fj.Q)() && "compile" !== fF && "instantiate" !== fF && qp.l.setItem(GW, !0);
          const FF = (0, fj.p)();
          if (LF("instantiate" === FF || null === FF ? `instantiate_${MF((0,fj.n)())}` : FF), "call" === FF) dq({
            site: Gp.y,
            error: (0, fj.n)(),
            header: null
          }, aF);
          else {
            const jF = null !== FF && void 0 !== FF ? FF : "instantiate",
              pF = () => {
                (0, gH.showUnsupported)((0, Oj.n)(jF), Pv.d[jF], (0, fj.j)())
              },
              HF = "compile" === fF || "instantiate" === fF ? fF : FF;
            if ("compile" === HF || "instantiate" === HF) {
              const FF = mF || (0, Tp.e)((0, fj.n)());
              if (fz && (FF && PC() ? !xF && "spent" !== (0, KH.k)(Date.now(), !0) : (0, Aj.p)())) {
                const jF = (0, fj.j)();
                return (0, gH.reportLoadReload)((0, Oj.n)(HF), Pv.d[HF], jF), kC(`the wasm client ${FF?"ran out of memory to":"did not"} ${HF} here (${jF})`), null
              }(0, gH.showUnsupported)(FF ? "memory" : (0, Oj.n)(HF), Pv.d[HF], (0, fj.j)())
            } else if ("fetch" === jF) {
              const FF = [OF.url().href, nj.g.url().href];
              await Hg({
                site: uW,
                error: (0, fj.j)(),
                urls: FF
              }, (() => {
                pF()
              }))
            } else pF()
          }
          return null
        }(0, Vj.U)(OF.url()) && (0, gH.reportUnstreamedCoreLoad)();
        const VF = (0, fj.A)();
        let EF, dF = aF;
        IF("core");
        try {
          dF = {
            ...aF,
            wasm: VF.rq()
          };
          const {
            Wy: FF
          } = OF.bindings, jF = FF.HvF();
          if (jF !== mp.z) return LF("core_other"), dq({
            site: Gp.d,
            error: `core ABI ${jF}, page ABI ${mp.z}`,
            header: null
          }, dF), null;
          const [pF, HF] = (0, mp.Ae)();
          EF = new FF(pF, HF)
        } catch (oF) {
          return LF(`core_${MF(oF)}`), dq({
            site: Gp.d,
            error: oF,
            header: null
          }, dF), null
        }
        LF("ok"), ht = dF, bt = OF.bindings;
        const nF = new Gp.i(EF, fj.t, {
          onCrash: FF => {
            var jF;
            null === (jF = qz) || void 0 === jF || jF.crashed(FF),
              function(FF, jF, pF, HF) {
                if ("webgpu" !== jF || (0, mv.e)()) return !1;
                const oF = function(FF) {
                  if (FF.site === Gp.g && (0, Up.v)(FF.error)) return "frames_refused";
                  return FF.site === SW && (0, Up.x)(FF.error) ? "start_failed" : null
                }(FF);
                if (null === oF) return !1;
                if (null !== (0, Up.$)(oF, HF, (0, ep.d)(FF.error))) return (0, gH.countRenderLost)(oF, FF.error, NK), !1;
                return op.G.reloaded(null, !1), (0, gH.reportRenderReload)("webgpu", "start_failed" === oF ? 0 : 1, pF, {
                  cause: oF,
                  error: FF.error,
                  context: NK,
                  session: Gq(null)
                }), yq(), !0
              }(FF, sF, dF, ZF) || dq(FF, dF)
          },
          onNetEvent: lq,
          onReconnectGrace: AC,
          onJoinPreloadEnded: BC,
          onCoreErrors: (FF, jF) => {
            var pF, HF;
            FF.some((FF => {
              let {
                code: jF
              } = FF;
              return jF === mp.E.RenderDeviceLost
            })) && ((0, mv.w)(), (0, vp.d)(), Iz.deviceLost(), "webgpu" === sF && ((0, ep.g)(Fz), op.G.lost())), null === (pF = qz) || void 0 === pF || pF.coreErrors(FF);
            const oF = () => {
              (0, gH.reportCoreErrors)(FF, jF, dF, ((FF, jF) => {
                var pF;
                return FF === mp.E.EnvUnknownSky ? (0, gH.unknownSkyWords)(Gj.c.get("skyBox")) : FF === mp.E.RenderDeviceLost ? (0, gH.deviceLossWords)(jF, NK.boundAtMs) : null === (pF = Fz) || void 0 === pF ? void 0 : pF.ovF(FF, jF)
              }))
            };
            FF.some((FF => {
              let {
                code: jF
              } = FF;
              return jF === mp.E.EnvUnknownSky
            })) ? queueMicrotask(oF) : oF(), null === (HF = FK) || void 0 === HF || HF.coreErrors(FF)
          },
          onRenderReload: (FF, jF, pF) => {
            ! function(FF, jF, pF, HF, oF, vF) {
              var WF;
              if ((0, mv.e)()) return;
              const tF = jF === mp.ad.WEBGPU,
                KF = HF === mp.ad.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                zF = HF === mp.ad.RESTORE_LOST,
                CF = tF && (0, op.t)(NK.adapter, pF, "lost" === KF, zF),
                gF = (0, ep.l)(Fz);
              null === (WF = qz) || void 0 === WF || WF.reload(tF, pF, KF, null === gF || void 0 === gF ? void 0 : gF.message);
              const iF = tF ? (0, Up.$)(KF, oF, gF) : null;
              if (null !== iF) {
                (0, gH.countRenderLost)(KF, gF, NK);
                const jF = void 0 === gF ? "" : ` (${gF.message})`;
                return void FF.crash(gH.RENDER_RELOAD_SITE, new Error(`${(0,gH.renderReloadMessage)("webgpu",KF,pF)} and ${iF}${jF}`))
              }
              const lF = tF ? "webgpu" : "webgl1" === vF ? "webgl1" : "webgl";
              "lost" === KF && (0, mv.w)();
              if (!tF) {
                if (Lz.gaveUp(), !(0, Aj.p)()) {
                  (0, gH.countRenderLost)(KF, gF, NK);
                  const jF = void 0 === gF ? "" : ` (${gF.message})`;
                  return void FF.crash(gH.RENDER_RELOAD_SITE, new gH.GraphicsLostError(`${(0,gH.renderReloadMessage)(lF,KF,pF)} and ${Aj.d}${jF}`))
                }
                console.warn(`${eW} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, gH.reportRenderReload)(lF, pF, ht, {
                from: "game",
                cause: KF,
                restoreLost: zF,
                adapterRemembered: CF,
                error: gF,
                context: NK,
                session: Gq(FF.sunShadowsHeld())
              }), (0, mv.q)();
              const sF = (0, qF.g)();
              let ZF = !1;
              const yF = () => {
                ZF || (ZF = !0, tF && "lost" !== KF ? yq() : xz.reload(yq, tF))
              };
              let JF = null;
              const RF = (0, qF.q)((() => {
                null !== JF && clearTimeout(JF), sF ? setTimeout(yF, Zq) : yF()
              }));
              !ZF && sF && (JF = setTimeout((() => {
                RF(), yF()
              }), sq))
            }(nF, FF, jF, pF, ZF, sF)
          },
          onEnvEvent: FF => {
            var jF;
            FF.kind === mp.T.SkyImages ? null === (jF = ut) || void 0 === jF || jF.onEvent(FF.payload) : FF.kind === mp.T.EnvLighting && (rt = 1 === FF.payload[0])
          },
          onImages: FF => {
            var jF;
            null === (jF = kt) || void 0 === jF || jF.onEvent(FF)
          },
          onModelRequest: FF => {
            var jF;
            null === (jF = St) || void 0 === jF || jF.request(FF)
          },
          onModelTaken: (FF, jF) => {
            var pF;
            null === (pF = St) || void 0 === pF || pF.taken(FF, jF)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(FF, jF) {
                const pF = Rt;
                if (null === pF || FF.isStopped) return;
                pF.restore((FF => {
                  (0, gH.reportTerrainTextureFailure)(FF, jF)
                })).then((jF => {
                  !1 !== jF || FF.isStopped ? !0 === jF && console.info(`${eW} terrain textures handed over again after the renderer lost them`) : console.warn(`${eW} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(nF, dF)
            }))
          },
          onKeepAlive: FF => {
            const jF = null === OK ? void 0 : YK.get(OK);
            void 0 !== jF && uo(jF, FF)
          },
          onSends: () => {
            ! function(FF) {
              const jF = performance.now();
              if (FF.forEachNetOut(fq), Mq(FF), (0, Gp.O)(FF, {
                  worldgen: Lt,
                  mesh: Et
                }), null !== zz) try {
                zz.sendsWent(FF, jF, performance.now())
              } catch (oF) {
                iq(oF)
              }
            }(nF)
          }
        }, "webgpu" === sF);
        if (Zt = nF, null === (WF = lp.b.wasmNetReady) || void 0 === WF || WF.call(lp.b, (() => nF.isStopped ? 0 : nF.netKeptFrames)), null !== FF) {
          nF.setAntiCheatProbes(fW(fj.t, FF.checks)), FF.watchHeld(VW.CoreFrame, (() => nF.frame)), FF.watchHeld(VW.GlueFrame, (() => EF.frame));
          const jF = function(FF, jF) {
            const pF = new aW(jF);
            let HF = !1;
            pF.Mq(FF.Mq());
            const oF = (0, wo.X)((() => {
              pF.Mq(FF.Mq())
            }), EW);
            let vF = 6 * (0, wo.M)() | 0;
            const WF = () => {
              ++vF < 6 || (vF = 0, FF.checks.stackCheck() && (HF = !0))
            };
            (0, KW.h)(WF);
            const tF = () => {
              const jF = FF.checkPadCall();
              0 !== jF && pF.setFlags(jF)
            };
            return (0, tW.h)(tF), {
              onSend: WF,
              beforeFrame: () => {
                HF && pF.originStackHit() && (HF = !1)
              },
              onEvent: jF => {
                const HF = FF.checkEvent(jF);
                pF.value(mp.l.ProbeUsedProp, FF.usedProp()), 0 !== HF && pF.setFlags(HF)
              },
              stop: () => {
                (0, wo._)(oF), (0, KW.g)(WF), (0, tW.d)(tF)
              }
            }
          }(FF, ((FF, jF, pF) => {
            let HF = !1;
            return rq(nF, (() => {
              HF = nF.rings.input.writeRecord(mp.rb.AntiCheat, FF, jF, pF, 0)
            })), HF
          }));
          nF.isStopped ? jF.stop() : et = jF
        }
        Kt = (FF, jF, pF) => nF.rings.cmd.writeCmd(FF, jF, pF), zt = FF => nF.rings.cmd.growForCmd(FF), ZK = !1, Fq(), (0, GF.u)(nF, {
          core: EF,
          memory: fj.t,
          staleOr: (FF, jF, pF, HF) => Hg({
            site: FF,
            error: jF
          }, pF, HF),
          reportReplayFault: (FF, jF) => {
            (0, gH.reportReplayFault)(FF, jF, ht)
          },
          reportCameraFault: FF => {
            (0, gH.reportCameraDirectorFault)(FF, ht)
          },
          audio: Dt,
          options: Gj.c,
          onNetEvent: lq,
          sessionInfo: FF => {
            var jF;
            return (null === (jF = MK) || void 0 === jF ? void 0 : jF.conn) === FF ? MK.info : null
          },
          onEventOverflow: gC,
          replayShaderPack: FF => {
            var jF;
            null === (jF = FK) || void 0 === jF || jF.replay(FF)
          },
          hasPackModel: FF => {
            var jF, pF;
            return null !== (null !== (jF = null === (pF = jq()) || void 0 === pF ? void 0 : pF.modelUrl(FF)) && void 0 !== jF ? jF : null)
          },
          beforeWrite: () => (!gK && nF.rings.net.cursor > 0 && Dq(nF, !1, "all"), !nF.isStopped),
          beforeOp: () => (!gK && nF.netWrittenSinceFrame > 0 && Dq(nF, !1, "budget"), !nF.isStopped)
        }), (0, eF.G)({
          lockPointer: () => {
            if (!Ho(RF)) return !1;
            try {
              Promise.resolve(RF.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, bj.c)()
          },
          leaveGame: () => {
            qC()
          },
          canvas: () => RF
        }), Gt = (0, eF.x)((() => {
          var FF;
          const jF = (0, GF.i)();
          null === (FF = (0, GF.p)()) || void 0 === FF || FF.followCursorAim(!0 === (null === jF || void 0 === jF ? void 0 : jF.isSessionLive) ? jF : null)
        })), DK && nF.setUiPrefs(DK);
        hK && nF.setEnvPrefs(hK);
        bK && nF.setLookPrefs(bK);
        const BF = av ? Vv(av.preventMovement) : null;
        BF && bC(BF);
        const AF = (0, KH.i)(),
          UF = (0, KH.e)(nF, AF);
        At = AF.basis, (0, XH.o)((0, yH.b)(null === UF ? null : (0, tH.q)(UF), (0, yH.j)())), Bt = UF;
        const SF = (0, Ej.c)();
        let wF = 1 / 0,
          cF = !0,
          uF = AF.shedFootprintBytes;
        const rF = new vv.c(SF, (() => EF.hy()), (FF => {
          nF.crash(Gp.s, FF)
        }));
        dt = rF, nt = rF, (0, RH.j)(cq), null !== UF && rF.setCeiling(Math.min((0, vv.p)(UF), wF, (0, KH.j)()));
        if (cF) {
          rF.setShed((FF => {
            const jF = nF.shedMemory("joinReserve" !== FF && "gcPressure" !== FF);
            return null !== jF && (null === Bt || jF < Bt) && (Bt = jF, (0, XH.o)((0, yH.b)((0, tH.q)(jF), (0, yH.j)()))), jF
          }), ((FF, jF, pF) => {
            1 === jF ? (0, gH.reportMemoryShed)(FF, pF, ht) : console.warn(`${eW} wasm memory: shed again (${FF}): shed ${jF}`, pF.wasmMemoryShed)
          }), (() => nF.addDistanceInUse()));
          const FF = (0, Up.S)(VF);
          rF.setFootprint(new ev.b(uF, {
            storedChunks: () => EF.vvF(),
            gpuBytes: () => {
              var jF;
              return null !== (jF = null === FF || void 0 === FF ? void 0 : FF.WvF()) && void 0 !== jF ? jF : 0
            },
            jsHeapBytes: ev.i,
            jsHeapFloorBytes: (0, ev.f)((0, bH.c)())
          })), (0, OH.k)("wasm", rF, (() => {
            Dt.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          dt === rF && (rF.refreshStats(), uq(rF))
        })), document.addEventListener("visibilitychange", Xq), window.addEventListener("pagehide", Qq), window.addEventListener("pagehide", Jq), window.addEventListener("pagehide", Rq), !1;
        const [kF, PF] = (0, sH.f)();
        lz = (0, yH.k)((FF => {
          const jF = (0, yH.r)(FF, (0, yH.j)());
          return nF.setChunkAddDistance(jF.horizontal, jF.vertical)
        }), {
          horizontal: kF,
          vertical: PF
        }), nF.setAmbientOcclusion(!0 !== qp.j.getItem("disableAmbientOcclusion")), nF.setPoseLod(!0 !== qp.j.getItem(xj.T)), nF.setDebugLog(mp.J.Look, !0), nF.setDebugLog(mp.J.CameraSet, !0), (0, Sv.startLookDebug)("wasm", {
          look: () => nF.takeDebugLog(mp.J.Look),
          cameraSets: () => nF.takeDebugLog(mp.J.CameraSet)
        }), (0, AH.r)("remesh") && (nF.setDebugLog(mp.J.Remesh, !0), NF = () => nF.takeDebugLog(mp.J.Remesh), kv = new rv((0, wv.q)(), NF));
        var NF;
        const Fj = function(FF, jF, pF, HF) {
          const oF = new bo,
            vF = FF => qp.j.getItem(FF);
          oF.sync(vF, jF), (0, tp.P)();
          const WF = (0, KF.p)("customBindingsChanged", (() => {
            oF.sync(vF, jF)
          }));
          (0, TH.o)(jF);
          const tF = new Set,
            zF = (0, eF.x)((() => {
              var FF;
              tF.size > 0 && Qo() && !0 === (null === (FF = (0, GF.i)()) || void 0 === FF ? void 0 : FF.localPlayerAlive()) && KF.l.Hq("usedKeyboard")
            })),
            CF = go.b.heldSizer((() => (0, sp.k)(FF))),
            qF = Co(FF, jF, {
              prevents: FF => oF.prevents(FF) && !(0, LH.v)(),
              keyPressed: FF => {
                oF.moves(FF) && (tF.add(FF), Qo() ? KF.l.Hq("usedKeyboard") : MH.i && (0, gj.l)(gj.e.get("gameState")) && !(0, LH.m)() && KF.l.Hq(lF.G))
              },
              keyReleased: FF => {
                tF.delete(FF)
              },
              keysReleased: () => {
                tF.clear()
              },
              resized: () => {
                Yo.i.measure(FF.getBoundingClientRect()), (0, io.k)()
              },
              sizeCanvas: CF,
              watchRenderScale: jF => {
                const pF = (0, sp.n)(FF, jF),
                  HF = go.b.onRelease(jF),
                  oF = qo.d.onRelease(jF);
                return () => {
                  pF(), HF(), oF()
                }
              },
              coverHeld: () => qo.d.isHeld(),
              touchStarting: () => {
                Yo.i.measure(FF.getBoundingClientRect())
              },
              viewShown: pF,
              touchUiShown: () => gj.e.get("isTouchScreen"),
              ctrlCombosAreGames: Qo,
              inspect: (FF, jF, pF) => {
                oF.checks(jF, pF) && HF(FF)
              },
              canLock: () => Ho(FF)
            }),
            gF = (0, Np.e)(jF);
          return () => {
            WF(), zF(), (0, TH.o)(null), gF(), qF()
          }
        }(RF, ((FF, jF, pF, HF, oF) => {
          rq(nF, (() => {
            nF.rings.input.writeRecord(FF, jF, pF, HF, oF)
          })), !iK && (0, Lo.f)(FF, oF) && (0, Lo.b)((() => {
            Zt !== nF || dz || nF.isStopped || !Lq() || Dq(nF, !1, "budget", !1)
          }))
        }), (() => az), (FF => {
          var jF;
          null === (jF = et) || void 0 === jF || jF.onEvent(FF)
        }));
        if (nF.isStopped) return Fj(), null;
        Tt = Fj;
        const jj = () => !nF.isStopped && !Ez;
        if (nF.isStopped) return null;
        (0, fj.Y)((() => {
          "call" === (0, fj.p)() && nF.crash(Gp.y, (0, fj.n)())
        }));
        const pj = (0, Gp.S)(nF.rings.worker, (() => {
          Dq(nF, !1, document.hidden ? "all" : "budget")
        }));
        Lt = function(FF, jF, pF) {
          return kq().then((FF => {
            let {
              prefetchWorldgenWorker: jF
            } = FF;
            jF()
          }), (() => {})), new HW({
            module: (0, fj.w)(),
            decodeSettings: FF => {
              const jF = (0, GF.p)();
              if (null === jF) throw new Error("no game code to decode the world-gen seed with");
              return jF.decodeMapSettings(FF)
            },
            loadWorker: Pq,
            onMapWithoutWorldgen: () => {
              Nq((FF => {
                let {
                  stopWorldgenWorkerPrefetch: jF
                } = FF;
                jF()
              }))
            },
            onLoadFailed: FF => {
              (0, gH.reportWorldgenLoadFailure)(FF, ht)
            },
            onWorkerLost: (FF, jF) => {
              !async function(FF, jF, pF) {
                const HF = FF === FW || FF.startsWith(jW);
                if (!HF || jF) return void pF.qq(HF);
                const oF = () => {
                  pF.qq(!0)
                };
                let vF;
                try {
                  vF = await pF.scriptUrl()
                } catch {
                  return void oF()
                }
                await pF.staleOr({
                  site: Gp.G,
                  error: new Error(`a world-gen worker's load failed (${FF}): ${vF}`),
                  urls: [vF]
                }, oF)
              }(FF, jF, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: FF
                  } = await kq();
                  return FF()
                },
                staleOr: (FF, jF) => Hg(FF, jF, {
                  stillWanted: pF
                }),
                qq: jF => {
                  (0, gH.reportWorldgenWorkerLost)(FF, jF, ht, {
                    build: (0, Vo.i)(),
                    ageMs: (0, JH.w)()
                  })
                }
              })
            },
            onStartTimeout: FF => {
              (0, gH.reportWorkerStartTimeout)(Gp.G, FF, ht)
            },
            onGaveUp: FF => {
              (0, gH.reportWorldgenGaveUp)(FF, ht)
            },
            onMemoryStats: FF => {
              var jF;
              null === (jF = dt) || void 0 === jF || jF.noteWorldgen(FF)
            },
            onMemoryGone: () => {
              var FF;
              null === (FF = dt) || void 0 === FF || FF.worldgenGone()
            },
            write: (pF, HF, oF, vF, WF) => {
              rq(FF, (() => {
                FF.rings.worker.writeWorkerRecord(pF, HF, oF, 0, vF, WF) || FF.crash(Gp.G, `a world-gen record of kind ${HF} did not fit the worker-in ring`)
              })), jF()
            }
          })
        }(nF, pj, jj), Et = function(FF, jF) {
          return new Hv({
            module: (0, fj.w)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: FF
              }, jF] = await Promise.all([pF.e(52).then((() => pF(56069))), Promise.resolve().then((() => pF(84))).then((FF => {
                let {
                  isMobile: jF
                } = FF;
                return jF()
              }), (() => !1))]);
              return {
                create: FF,
                count: (0, Nj.d)(jF),
                maxKeptLightStates: jF || (0, Pj.k)() ? 1 : void 0
              }
            },
            write: (pF, HF, oF, vF, WF, tF) => {
              (0, io.i)(), rq(FF, (() => {
                FF.rings.worker.writeWorkerRecord(pF, HF, oF, vF, WF, tF) || FF.crash(Gp.t, `a meshing record of kind ${HF} did not fit the worker-in ring`)
              })), jF()
            },
            onWorkerLost: FF => {
              (0, gH.reportWorkerLost)(Gp.t, FF, ht)
            },
            onLightFault: (FF, jF) => {
              (0, gH.reportLightFault)(FF, jF, ht)
            },
            onStartTimeout: FF => {
              (0, gH.reportWorkerStartTimeout)(Gp.t, FF, ht)
            },
            onMemoryStats: (FF, jF) => {
              var pF;
              null === (pF = dt) || void 0 === pF || pF.noteMeshWorker(FF, jF)
            },
            onMemoryGone: FF => {
              var jF;
              null === (jF = dt) || void 0 === jF || jF.meshWorkerGone(FF)
            },
            fail: (jF, pF) => {
              const HF = () => {
                FF.crash(Gp.t, void 0 === pF ? jF : new Error(jF, {
                  cause: pF
                }))
              };
              void 0 !== pF ? Hg({
                site: Gp.t,
                error: pF
              }, HF) : HF()
            }
          })
        }(nF, pj), lC();
        const Hj = (0, Rv.l)(uj.clientSideServerUrls.staticUrl, {
            onTableFailed: FF => {
              Hg({
                site: gH.MODEL_FEED_SITE,
                error: FF
              }, (() => {}), {
                stillWanted: jj
              })
            },
            packUrl: FF => {
              var jF, pF;
              return null !== (jF = null === (pF = jq()) || void 0 === pF ? void 0 : pF.modelUrl(FF)) && void 0 !== jF ? jF : null
            }
          }),
          oj = function(FF, jF, pF) {
            const HF = pF => {
              var HF, oF;
              return null !== (HF = null === (oF = jF()) || void 0 === oF ? void 0 : oF.drawnUrl(pF)) && void 0 !== HF ? HF : FF.url(pF)
            };
            return (0, yv.j)((0, tv.j)(HF), pF)
          }(Hj, (() => St), jq),
          vj = new tv.e(oj, (FF => {
            console.warn(`${eW} image ${FF.key.kind}:${FF.key.index}:${FF.key.word} failed`, FF.error)
          }));
        kt = vj, Pt = new lv(nF, oj, ((FF, jF) => {
          void 0 === jF ? console.warn(`${eW} ${FF}`) : Hq(FF, jF)
        }));
        const Wj = new Zv.h(Hj, function(FF, jF) {
          let HF = !1,
            oF = null,
            vF = null;
          const WF = {
              onUnavailable: (pF, HF) => {
                vF ??= Hg({
                  site: gH.MODEL_POOL_SITE,
                  error: pF,
                  urls: HF
                }, (() => {
                  (0, gH.reportModelPoolFailure)(pF, FF)
                }), {
                  stillWanted: jF
                })
              },
              onWorkerLost: jF => {
                (0, gH.reportWorkerLost)(gH.MODEL_POOL_SITE, jF, FF)
              },
              onModuleRetry: (jF, pF) => {
                (0, gH.reportModelsModuleRetry)(jF, pF, FF)
              }
            },
            tF = pF.e(54).then((() => pF(56078))).then((FF => {
              let {
                pageModelPool: jF
              } = FF;
              if (HF) return null;
              const pF = jF(WF);
              return oF = pF.unlisten, wt = pF.pool, lC(), pF.pool
            }), (FF => (HF || WF.onUnavailable(FF, void 0), null)));
          return ct = () => {
            var FF;
            HF = !0, null === (FF = oF) || void 0 === FF || FF(), wt = null
          }, (FF, jF) => tF.then((pF => {
            var HF;
            return null !== (HF = null === pF || void 0 === pF ? void 0 : pF.build(FF, jF)) && void 0 !== HF ? HF : (0, Dv.q)(FF, "the model workers did not load")
          })).then((FF => null !== vF && (0, Dv.j)(FF) ? vF.then((() => FF)) : FF))
        }(dF, jj), (FF => {
          FF.startup ? (Eq(), Hg({
            site: gH.MODEL_FEED_SITE,
            error: FF.error,
            urls: "" === FF.url ? void 0 : [FF.url]
          }, (() => {
            (0, gH.reportModelFailure)(FF, dF)
          }))) : (0, gH.reportModelFailure)(FF, dF)
        }), {
          onWritten: (FF, jF) => {
            vj.glbWritten(FF, jF)
          },
          onTaken: (FF, jF) => {
            vj.glbTaken(FF, jF)
          },
          onPackFileFailed: (FF, jF) => {
            console.warn(`${eW} the texture pack's model file ${FF} failed: the shipped one loads`, jF)
          }
        });
        St = Wj;
        const tj = new qv.f(nF);
        Rt = tj, tj.swap((FF => {
          const jF = () => {
            (0, gH.reportTerrainTextureFailure)(FF, dF)
          };
          if (sz) return void jF();
          const pF = () => !sz,
            HF = null === FF.url ? void 0 : [FF.url];
          Hg({
            site: Gp.F,
            error: FF.error,
            urls: HF
          }, jF, {
            stillWanted: pF
          })
        })).then((FF => {
          null !== FF && (FF || nF.isStopped || console.warn(`${eW} the core refused the terrain textures: terrain draws untextured`), oK(nF))
        }));
        const Kj = new Xp(nF, ((FF, jF) => {
          console.warn(`${eW} ${FF}`, ...void 0 === jF ? [] : [jF])
        }));
        Kj.feed(), null !== sF && function(FF, jF, HF, oF, vF, WF) {
          let tF = null,
            zF = null,
            CF = !1;
          const qF = {
            textures: null,
            stop: () => {
              var FF, jF;
              CF = !0, null === (FF = zF) || void 0 === FF || FF(), null === (jF = tF) || void 0 === jF || jF(), Jv.b.setSettled(null), null !== bt && cz.clear(bt)
            }
          };
          Jt = qF, zF = oq().follow((zF => {
            null !== zF && Promise.all([pF.e(246), pF.e(57)]).then((() => pF(56029))).then((pF => {
              let {
                PackTextures: gF
              } = pF;
              if (CF || FF.isStopped) return;
              const iF = new gF({
                feed: zF,
                terrain: jF,
                backend: HF,
                stopped: () => FF.isStopped,
                landed: () => {
                  oK(FF)
                },
                packSwapped: () => {
                  (0, yv.f)(oF), WF.feed((() => async function(FF) {
                    const jF = null === FF ? null : await FF.averageColours;
                    return null === jF ? Qp() : Yp(jF)
                  }(iF.assets))), (0, sv.k)(iF.files()), vF.refresh().then((FF => {
                    null !== FF && console.info(`${eW} texture pack models: ${FF.resent} of ${FF.delivered} files written again, ${FF.refetched} refetched`)
                  }))
                },
                settled: (FF, jF, pF) => {
                  var HF;
                  (Jv.b.setSettled({
                    state: FF,
                    files: jF
                  }), function(FF, jF, pF) {
                    const HF = null === FF.gameSource && (0, iH.f)(FF.pack);
                    if (null === jF) return;
                    const oF = (0, qH.e)(jF.error),
                      vF = HF ? "settings" : jF.source;
                    KF.l.Hq(qH.c, {
                      failure: oF,
                      source: vF,
                      pack: lH(FF)
                    }), (0, gH.reportTexturePackKeptOut)(vF, oF, jF.error, pF)
                  }(FF, pF, ht), null === pF) && function(FF) {
                    const jF = bt;
                    null !== jF && cz.apply(jF, FF).then((jF => {
                      jF && FF && console.info(`${eW} the texture pack's animations are in (${Object.keys(FF).length} files)`)
                    }))
                  }(null === (HF = FF.pack) || void 0 === HF ? void 0 : HF.animations)
                },
                settling: () => {
                  Jv.b.setSettled(null)
                },
                warn: Hq,
                maxTextureSize: () => Promise.resolve((0, Up.fb)(document.createElement("canvas")))
              });
              qF.textures = iF, tF = iF.start()
            }), (FF => {
              console.warn(`${eW} the texture pack's terrain didn't load: the built atlas stays`, FF)
            }))
          }))
        }(nF, tj, sF, vj, Wj, Kj);
        const zj = () => {
            nF.setTextureLayers("")
          },
          ij = FF => {
            (cj ??= pF.e(70).then((() => pF(56087))).then((FF => {
              let {
                TEXTURE_NAMES: jF
              } = FF;
              return jF
            }), (FF => {
              throw cj = null, FF
            })), cj).then((FF => {
              nF.setTextureLayers(FF) || nF.isStopped || (console.warn(`${eW} the core refused the texture names: textured Boxes draw textureNotFound`), zj())
            }), (jF => {
              if (nF.isStopped) return;
              const [pF, ...HF] = FF;
              void 0 === pF ? Hg({
                site: gH.TEXTURE_NAMES_SITE,
                error: jF
              }, (() => {
                console.warn(`${eW} the texture names didn't load, so textured Boxes draw textureNotFound`, jF), zj()
              }), {
                stillWanted: jj
              }) : setTimeout((() => {
                ij(HF)
              }), pF)
            }))
          };
        if (ij(Wt), null !== sF && !await async function(FF, jF, pF, HF, vF, WF) {
            var tF;
            const KF = (0, Up.S)(pF);
            if (null === KF) return FF.crash(SW, new Error(`this ${HF} build has no openRenderer`)), !1;
            let zF;
            Fz = KF;
            try {
              var CF, qF, gF, iF;
              const oF = null !== (CF = null === (qF = lt) || void 0 === qF ? void 0 : qF.pagePreviews()) && void 0 !== CF ? CF : null,
                tF = null !== (gF = null === (iF = lt) || void 0 === iF ? void 0 : iF.previewModule(pF)) && void 0 !== gF ? gF : null;
              if (null === oF || null === tF) {
                null === oF || void 0 === oF || oF.endSession(!1), zF = (0, sp.f)().sampleCount, await (0, Up.g)(jF, KF, WF, NC, zF, await vF), Hp.e.noteOpened();
                const FF = (0, Up.n)(pF);
                null === FF && console.warn(`${eW} this ${HF} build has no image registry: sky and model images won't show`), (0, Cv.g)(FF)
              } else {
                (0, mv.e)() && await (0, qj.i)();
                const pF = (0, mv.E)();
                if (null !== pF) {
                  const jF = (0, ep.l)(KF),
                    HF = `${pF.why}${void 0===jF?"":` (${jF.message})`}`;
                  return FF.crash(gH.RENDER_RELOAD_SITE, pF.webgpu ? new Error(HF) : new gH.GraphicsLostError(HF)), !1
                }
                zF = await oF.bindSession(tF, jF, (async FF => (0, Up.z)(KF, SW, WF, FF, NC, await vF)))
              }
            } catch (oF) {
              return FF.crash(SW, oF), !1
            }(function(FF, jF) {
              const pF = FF,
                {
                  requestCapture: HF,
                  takeCapture: oF
                } = pF;
              if ("function" !== typeof HF || "function" !== typeof oF) return;
              const vF = {
                request() {
                  HF.call(pF, jF)
                },
                take() {
                  var FF;
                  return null !== (FF = oF.call(pF)) && void 0 !== FF ? FF : null
                }
              };
              window[Bv] = vF
            })(jF, zF), tz = zF, PK = !0;
            const lF = performance.now();
            return NK.boundAtMs = null !== (tF = (0, mv.F)()) && void 0 !== tF ? tF : lF, NK.indirectHangs = (0, mv.A)(), NK.restoresSkipped = (0, mv.I)(), console.info(`${eW} ${HF} renderer bound at ${Math.round(lF)} ms`), !FF.isStopped
          }(nF, EF, VF, sF, yF, DF)) return null;
        null !== sF && null !== bF && (Cz = new NH(bF, DF !== RF, {
          runMid: FF => dz || iK ? mp.Mb.Refused : nF.renderMid(FF),
          midRefusal: FF => dz || iK ? tK : nF.midRefusal(FF),
          inGame: () => az && Tq() && gq()
        }));
        if (null !== sF) {
          var lj, sj, Zj;
          (0, dj.J)(sF);
          const FF = () => !nF.isStopped && Tq();
          pF.e(232).then((() => pF(35911))).then((jF => {
            let {
              devTools: pF
            } = jF;
            nF.isStopped || pF.setHost(function(FF) {
              return {
                tools: Qv,
                async downloadScene(jF, pF) {
                  let {
                    width: HF,
                    height: oF,
                    colouring: vF
                  } = pF;
                  "screenshot" === jF && null === vF ? await (0, Ov.f)(FF, HF, oF) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (jF, pF, HF) => (0, Ov.e)(FF, jF, pF, HF),
                snapshotNextFrame: () => (0, Ov.j)(FF)
              }
            }(function(FF, jF, pF) {
              return {
                canvas: jF,
                maxTextureSize: Yv,
                Oq: pF,
                resize: (FF, jF, pF) => {
                  (0, TH.y)(mp.rb.Resize, 0, FF / pF, jF / pF, (0, TH.k)(pF))
                },
                restoreSize: () => {
                  const jF = (0, sp.k)(FF);
                  null !== jF && (0, TH.y)(mp.rb.Resize, 0, jF.cssWidth, jF.cssHeight, (0, TH.k)(jF.renderScale))
                },
                onFrameDrawn: FF => (Xv.add(FF), () => {
                  Xv.delete(FF)
                })
              }
            }(RF, DF, FF)))
          }), (FF => {
            console.warn(`${eW} the developer tools didn't load: no captures this session`, FF)
          }));
          const jF = "webgpu" === sF && null !== (lj = null === iF || void 0 === iF || null === (sj = iF.adapter) || void 0 === sj ? void 0 : sj.vendor) && void 0 !== lj ? lj : null;
          Kz = {
            backend: sF,
            canvas: DF,
            element: RF,
            fallbackReason: null !== (Zj = null === iF || void 0 === iF ? void 0 : iF.reason) && void 0 !== Zj ? Zj : null,
            adapterVendor: jF
          }, Cq();
          try {
            (0, io.w)(sF, DF, jF)
          } catch (oF) {
            (0, io.z)(), console.error(`${eW} the quality steps didn't start`, oF)
          }
        }
        const {
          storagePullBreaks: yj,
          splitPassBreaks: Jj
        } = await yF;
        Jj && console.warn(`${eW} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const Rj = (0, Cj.e)(iF, (0, op.l)(), (0, Wp.h)());
        if ((0, AH.r)("webgpuloss")) {
          var Dj, hj;
          const FF = {
            backend: sF,
            reason: null !== (Dj = null === iF || void 0 === iF ? void 0 : iF.reason) && void 0 !== Dj ? Dj : null,
            source: null !== (hj = null === iF || void 0 === iF ? void 0 : iF.source) && void 0 !== hj ? hj : null,
            storagePullBreaks: yj,
            noWebGpu: Rj.messageKey
          };
          (0, Gv.d)((jF => {
            jF.noteWasmPick(FF)
          }))
        }
        const Yj = "webgpu" === sF;
        if (FK = (0, Cj.g)(Yj ? nF : null, Yj && null !== (tF = null === (zF = lt) || void 0 === zF ? void 0 : zF.pagePreviews().Yl) && void 0 !== tF ? tF : null, Rj, Hq), dz) return null;
        if (rF.reserveAtJoin((0, vv.m)(null !== UF && void 0 !== UF ? UF : tH.j)), nF.isStopped) return null;
        const Xj = FF => {
          var jF, pF;
          if (zK = performance.now(), null === (jF = Cz) || void 0 === jF || jF.animationFrame(FF), CK = !1, null !== zz) try {
            zz.animationFrame(FF)
          } catch (oF) {
            iq(oF)
          }
          if (function(FF, jF) {
              return jF && !dz && !iK && Lq() && Tq() && FF.framePaces(performance.now())
            }(nF, az)) {
            var HF;
            if (bz.animationFrame(zK, "paced", az), nF.writePendingInput(), (0, eF.h)(FF, hq), qq(!1, FF), null !== zz) try {
              zz.framePaced()
            } catch (oF) {
              iq(oF)
            }
            return null === (HF = Cz) || void 0 === HF || HF.afterAnimationFrame(FF, "paced", zK), void requestAnimationFrame(Xj)
          }
          Dq(nF, az, "budget") && (bz.animationFrame(zK, nF.lastFrameKind, az), (0, Kp.j)(nF.lastFrameKind) && Tq() && (0, eF.h)(FF, hq), qq(az && mz, FF), Iz.frame(nF.lastFrameKind, az && Tq(), FF), Lz.frame(nF.lastFrameKind, az && Tq()), (0, Kp.c)(nF.lastFrameKind) && op.G.drew(), Aq(nF), rF.afterFrame(), null === (pF = Cz) || void 0 === pF || pF.afterAnimationFrame(FF, nF.lastFrameKind, zK), requestAnimationFrame(Xj))
        };
        requestAnimationFrame(Xj), nF.warmBeforeJoin(Go(null), Gp.o.Home);
        return function(FF) {
          if (FF.has("inputLog") && (0, Oo.g)((FF => {
              let {
                action: jF,
                down: pF,
                press: HF
              } = FF;
              console.info(`${Xo} input ${jF} ${pF?"down":"up"} press ${HF} at ${performance.now().toFixed(1)}`)
            })), FF.has("inputDump")) {
            const FF = [];
            mo = FF, Object.assign(window, {
              bloxdInputDump: () => FF.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), Ut = function(FF) {
          let jF = null;
          const pF = () => {
              null !== jF && (clearInterval(jF), jF = null)
            },
            HF = () => {
              document.hidden ? jF ??= setInterval((() => {
                jg(FF) || pF()
              }), vt) : pF()
            };
          return document.addEventListener("visibilitychange", HF), HF(), () => {
            pF(), document.removeEventListener("visibilitychange", HF)
          }
        }(nF), nF
      }(jF).then((FF => {
        var jF;
        (HF(ht), Qt(null !== FF), null !== FF && (bF = performance.now()), Yt(FF), null === FF) ? null === (jF = lt) || void 0 === jF || jF.pagePreviews().endSession(null === (0, fj.p)()): HK("booted")
      }), (FF => {
        HF(ht), Qt(!1), Yt(null), dq({
          site: wW,
          error: FF,
          header: null
        }, ht)
      }))
    }

    function wz() {
      const FF = bt;
      null !== FF && Bz().then((jF => {
        let {
          pageBuiltInAnimationPack: pF
        } = jF;
        pF().provide(FF)
      }), (FF => {
        console.warn(`${eW} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, FF)
      }))
    }
    const cz = new class {
      constructor(FF) {
        this.deps = FF, this.latest = 0, this.dz = null
      }
      apply(FF, jF) {
        return this.load(FF, jF, 0)
      }
      async load(FF, jF, pF) {
        var HF;
        const oF = ++this.latest,
          vF = this.deps.compiler;
        if (void 0 === jF || null === jF || "object" !== typeof jF || 0 === Object.keys(jF).length || null === vF) return this.drop(FF), !1;
        if ((null === (HF = this.dz) || void 0 === HF ? void 0 : HF.module) === FF && (0, Ep.ke)(this.dz.files, jF)) return !1;
        try {
          const [pF, HF] = await Promise.all([vF(), this.deps.builtIns()]);
          if (oF !== this.latest) return !1;
          const WF = await pF(jF, Ap, {
            builtIns: HF
          });
          if (oF !== this.latest) return !1;
          const tF = this.call(FF, WF);
          if (void 0 === tF) throw new Bp("the compiled animations didn't read against the built-in pack");
          return this.dz = {
              module: FF,
              files: jF
            },
            function(FF) {
              for (let jF = 0; jF + 2 < FF.length; jF += 3) {
                ("error" === FF[jF] ? console.error : console.warn)(`Animation for the texture pack: ${FF[jF+1]}: ${FF[jF+2]}`)
              }
            }(tF), !0
        } catch (tF) {
          var WF;
          if (oF !== this.latest) return !1;
          this.drop(FF), 0 === pF && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", tF);
          const HF = (null !== (WF = this.deps.retryAfterMs) && void 0 !== WF ? WF : np)[pF];
          return void 0 === HF || tF instanceof Bp || (0, dp.g)(FF) || setTimeout((() => {
            oF === this.latest && this.load(FF, jF, pF + 1)
          }), HF), !1
        }
      }
      call(FF, jF) {
        try {
          return FF.jvF(jF)
        } catch (pF) {
          throw (0, dp.k)(FF, pF), pF
        }
      }
      clear(FF) {
        this.latest++, this.drop(FF)
      }
      drop(FF) {
        const jF = this.dz;
        if (this.dz = null, (null === jF || void 0 === jF ? void 0 : jF.module) === FF && !(0, dp.g)(FF)) try {
          this.call(FF, null)
        } catch {}
      }
    }({
      compiler: xp.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: FF
        } = await Bz();
        return FF().whenSet()
      },
      warn: Hq
    });
    async function uz(FF, jF) {
      let HF = !1;
      await rz({
        matchmake: async () => {
          const {
            guestJoinTarget: oF,
            guestJoinWithPack: vF
          } = await pF.e(130).then((() => pF(56015)));
          return HF ? oF(FF, jF, Wq()) : (HF = !0, vF(FF, jF, (jF => tq(FF, jF)), Wq))
        },
        onFailure: FF => {
          (0, gH.showJoinFailure)(FF, ht)
        },
        rejoin: yC,
        invalidateTrafficCode: JC
      })
    }
    async function rz(FF) {
      let {
        matchmake: jF,
        onFailure: pF,
        rejoin: oF,
        invalidateTrafficCode: vF,
        pageReady: WF,
        signal: tF
      } = FF;
      const KF = () => !0 === (null === tF || void 0 === tF ? void 0 : tF.aborted);
      let zF;
      const CF = Jv.b.rejoinHold();
      QK = null, (0, hH.c)();
      const qF = (0, JH.Z)("wasm", wq);
      let gF = !1,
        iF = performance.now();
      try {
        if (!await mt) return {
          kind: "stopped"
        };
        if (KF()) return {
          kind: "xF"
        };
        Az().catch((() => {}));
        let FF = await jF();
        var sF, ZF;
        if (iF = performance.now(), !KF()) Sq(null !== (sF = null === (ZF = FF.target.session) || void 0 === ZF ? void 0 : ZF.gameNameWithVariation) && void 0 !== sF ? sF : null);
        const pF = () => performance.now() - FF.matchedAt <= FF.freshMs,
          HF = Pz(FF.target).catch((() => {}));
        pF() && !KF() && (zF = new Fv(FF.target, {
          signal: tF
        }));
        const vF = performance.now();
        let CF = () => {};
        KF() || (CF = function(FF, jF) {
          xF(), FF || QF || null !== XF && "ok" !== XF || (QF = !0, (0, lF.D)("wasm_boot_wait", performance.now(), `${YF}:${jF()}:${(0,yF.o)()}`)), mF++;
          let pF = !1;
          return () => {
            pF || (pF = !0, mF--)
          }
        }(Ot, aj.j), null === tF || void 0 === tF || tF.addEventListener("abort", CF, {
          once: !0
        }));
        const qF = await Xt;
        if (CF(), null === tF || void 0 === tF || tF.removeEventListener("abort", CF), null === qF) return {
          kind: "stopped"
        };
        var IF;
        if (function(FF) {
            var jF, pF;
            if (JF.b.markGameEngineConstructed(), OF) return;
            OF = !0;
            const HF = Math.max(FF, null !== (jF = DF) && void 0 !== jF ? jF : FF);
            (0, RF.l)("ready", Math.max(0, (null !== (pF = hF) && void 0 !== pF ? pF : HF) - HF) / 1e3)
          }(vF), KF() || (null !== hF && null !== bF ? (0, lF.D)("wasm_core_ready", bF) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), FF.target.session && Vt(FF.target.session.gameNameWithVariation)), await HF, !pF() && !KF()) null === (IF = zF) || void 0 === IF || IF.rematched(), FF = await jF(), iF = performance.now();
        if (KF()) return {
          kind: "xF"
        };
        const MF = await async function(FF) {
          var jF, pF, HF;
          let {
            signal: oF,
            rejoin: vF = null,
            early: WF,
            pageReady: tF
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== oF && void 0 !== oF && oF.aborted) throw new DOMException("the join was left", "AbortError");
          const KF = (zF = AK, CF = performance.now(), null !== zF && CF - zF < fo);
          var zF, CF;
          AK = null;
          const qF = new AbortController,
            gF = null !== (jF = null === (pF = FF.session) || void 0 === pF ? void 0 : pF.gameNameWithVariation) && void 0 !== jF ? jF : null;
          Sq(gF), pC({
            controller: qF,
            game: gF
          }), UK = null, null === (HF = SK) || void 0 === HF || HF.abort(), SK = null, cK = !1, uK = null, rK.clear();
          const iF = () => {
            (0, rj.m)(qF, (0, rj.g)(oF))
          };
          null === oF || void 0 === oF || oF.addEventListener("abort", iF, {
            once: !0
          });
          try {
            var sF, ZF, yF, JF, RF, DF;
            const jF = await Xt;
            if (null === jF || jF.isStopped || dz) throw new Error("no core is running to join a game with");
            if (jF.warmBeforeJoin(Go(null !== (sF = null === (ZF = FF.session) || void 0 === ZF ? void 0 : ZF.gameNameWithVariation) && void 0 !== sF ? sF : null), Gp.o.Play), FF.session && null !== FK) {
              const jF = await FC(FK.join(FF.session.gameNameWithVariation), qF.signal);
              if ((0, AH.r)("webgpuloss")) {
                const pF = FF.session.gameNameWithVariation,
                  HF = FK.couldntRunInJoinedGame();
                (0, Gv.d)((FF => FF.noteWasmJoin(pF, jF, HF)))
              }
              if (null !== jF) throw new Cj.c(jF)
            }
            const [, , , {
              joinRoom: pF
            }] = await FC(Promise.all([(0, GF.l)(jF), Pz(FF), null === tF || void 0 === tF ? void 0 : tF(), Az()]), qF.signal), HF = FF.session, oF = HF ? {
              ...hC,
              attachSocket: jF => {
                const pF = IC(jF, FF.endpoint);
                var oF;
                null !== pF && (MK = {
                  conn: pF,
                  info: HF
                }, null === (oF = TK) || void 0 === oF || oF(HF.playerDbId));
                return pF
              }
            } : hC, zF = await pF(oF, FF, {
              signal: qF.signal,
              early: WF
            }).catch((FF => {
              throw function(FF) {
                if (!(FF instanceof jj.b)) return FF;
                if ("roomError" === FF.stage && null !== uK) return kz(new jj.b(FF.message, FF.stage, FF.code, uK), FF);
                const jF = "closed" === FF.stage && null !== eK ? rK.get(eK.conn) : void 0;
                return void 0 === jF ? FF : kz(new jj.b(FF.message, FF.stage, jF.code, null, FF.socketOpened), FF)
              }(FF)
            }));
            if (XK !== qF) throw zF.leave(), new DOMException("the join was left", "AbortError");
            KC(zF), null === (yF = Et) || void 0 === yF || yF.newGame();
            const CF = function(FF, jF) {
              var pF, HF;
              const {
                session: oF
              } = FF, vF = void 0 === oF ? FF.joinOptions.lobbyName : oF.lobbyName;
              return {
                endpoint: FF.endpoint,
                game: null !== (pF = null === oF || void 0 === oF ? void 0 : oF.gameNameWithVariation) && void 0 !== pF ? pF : FF.roomName,
                lobby: String(null !== vF && void 0 !== vF ? vF : null),
                sessionId: jF,
                postCookies: null !== (HF = FF.postCookies) && void 0 !== HF ? HF : null
              }
            }(FF, zF.seat.sessionId);
            YK.set(zF, CF), ko(CF);
            const gF = performance.now(),
              iF = {
                conn: zF.conn,
                rejoin: vF,
                game: null !== (JF = null === (RF = FF.session) || void 0 === RF ? void 0 : RF.gameNameWithVariation) && void 0 !== JF ? JF : "",
                joinedAt: gF,
                rejoinedAt: KF ? gF : null,
                overflow: null
              };
            LK = iF,
              function(FF, jF) {
                EC();
                const pF = {
                  endpoint: jF,
                  roomId: FF.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new oH({
                    reconnect: (FF, jF, HF) => async function(FF, jF, pF, HF) {
                      const {
                        roomId: oF,
                        roomToken: vF
                      } = nC(FF, jF), WF = Zt;
                      if (null === WF || WF.isStopped || dz) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: tF
                      } = await FC(Az(), pF), KF = {
                        ...hC,
                        attachSocket: jF => xK !== FF || 0 === FF.heldConn ? (jF.close(), null) : IC(jF, FF.endpoint, !0)
                      };
                      return tF(KF, FF.endpoint, oF, vF, {
                        signal: pF,
                        onAttached: HF
                      })
                    }(pF, FF, jF, HF),
                    releaseSeat: FF => {
                      !async function(FF, jF) {
                        const {
                          roomId: pF,
                          roomToken: HF
                        } = nC(FF, jF);
                        try {
                          const {
                            leaveHeldSeat: jF
                          } = await Az();
                          await jF(FF.endpoint, pF, HF)
                        } catch (oF) {
                          console.warn(`${eW} the held seat of a game left while it reconnected couldn't be released`, oF)
                        }
                      }(pF, FF)
                    },
                    isLive: () => xK === pF && null !== LK && !dz,
                    YL: FF => {
                      BK = FF, VC()
                    },
                    onReconnected: FF => {
                      ! function(FF) {
                        const jF = OK;
                        if (null !== jF && jF !== FF) {
                          const pF = YK.get(jF);
                          void 0 !== pF && YK.set(FF, pF), Yz === jF && (Yz = FF), jF.detach()
                        }
                        KC(FF)
                      }(FF)
                    },
                    onGaveUp: (FF, jF) => {
                      ! function(FF, jF, pF) {
                        var HF, oF;
                        console.warn(`${eW} gave up reconnecting (${pF.reason}, ${pF.attempts} attempts)`, pF.lastError), (0, gH.reportReconnectGaveUp)(pF, ht);
                        const vF = null !== (HF = null === (oF = LK) || void 0 === oF ? void 0 : oF.rejoin) && void 0 !== HF ? HF : null;
                        dC(FF, "gaveUp"), CC();
                        const WF = {
                          code: FF.dropCode,
                          name: null,
                          reason: jt,
                          canReconnect: !jF,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        DC(WF, jF ? null : vF, !1, {
                          reasonKey: pt,
                          canPlayAgain: jF
                        })
                      }(pF, FF, jF)
                    }
                  })
                };
                xK = pF, null !== fK && fK.conn === FF.conn && pF.resume.onInitialInfo(fK)
              }(zF, FF.endpoint), performance.mark(Ev.c), null === (DF = gz) || void 0 === DF || DF.joined(), (0, lF.D)("wasm_joined", gF), jF.warmBeforeJoin(new Uint32Array, Gp.o.Joined), setTimeout((() => {
                OK === zF && (0, lF.p)()
              }), 0), wz(), console.info(`${eW} joined ${FF.roomName} as ${zF.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const hF = UK;
            UK = null, null !== hF && iC(iF, hF.mask, hF.frames);
            const bF = rK.get(zF.conn);
            return rK.clear(), void 0 !== bF && (KC(null), RC(zF.conn, bF.code, bF.reason)), zF
          } finally {
            var hF;
            null === oF || void 0 === oF || oF.removeEventListener("abort", iF), XK === qF && tC(OK, null), (null === (hF = eK) || void 0 === hF ? void 0 : hF.join) === qF && (eK = null)
          }
        }(FF.target, {
          signal: tF,
          rejoin: oF(FF.target),
          early: zF,
          pageReady: WF
        });
        return gF = !0, {
          kind: "joined",
          game: MF
        }
      } catch (TF) {
        if (TF instanceof DOMException && "AbortError" === TF.name || KF()) return {
          kind: "xF"
        };
        if (dz) return {
          kind: "stopped"
        };
        if (cK && (cK = !1, await vF().catch((FF => {
            console.warn(`${eW} the cached traffic code could not be dropped`, FF)
          }))), null === await Xt) return {
          kind: "stopped"
        };
        if (TF instanceof Cj.c) return pF(TF, performance.now() - iF), {
          kind: "failed",
          error: TF,
          reloading: !1
        };
        const FF = TF instanceof jj.b && TF.code === HF.e.wasmClientNotAllowed.code,
          jF = TF instanceof jj.b && TF.code === HF.e.outdatedVersion.code,
          oF = () => null === OK,
          WF = await Hg({
            site: gH.JOIN_SITE,
            error: TF,
            outdated: jF
          }, (() => {
            FF && (0, Aj.D)(), pF(TF, performance.now() - iF)
          }), {
            stillWanted: oF
          });
        return {
          kind: "failed",
          error: TF,
          reloading: WF
        }
      } finally {
        var MF;
        gF || qF.end(), Jv.b.releaseHold(CF);
        const FF = null === (MF = zF) || void 0 === MF ? void 0 : MF.release();
        FF && (0, gH.reportUnusedSeat)(FF, ht)
      }
    }

    function kz(FF, jF) {
      return FF.stack = jF.stack, FF
    }

    function Pz(FF) {
      return FF.session ? ft.forJoin(FF.session.gameNameWithVariation) : Promise.resolve()
    }

    function Nz(FF, jF) {
      ft.ahead(FF, jF)
    }

    function FC(FF, jF) {
      return (0, rj.x)(jF), new Promise(((pF, HF) => {
        const oF = () => {
          HF((0, rj.g)(jF))
        };
        jF.addEventListener("abort", oF, {
          once: !0
        }), FF.then((FF => {
          jF.removeEventListener("abort", oF), pF(FF)
        }), (FF => {
          jF.removeEventListener("abort", oF), HF(FF)
        }))
      }))
    }

    function jC() {
      pC(null)
    }

    function pC(FF) {
      var jF, pF, HF;
      (Yq(null === FF ? "left" : "replaced"), function() {
        const FF = xK;
        null !== FF && dC(FF, "left")
      }(), null === Mt || Mt.left) || (Mt.left = !0, null === (HF = (0, GF.i)()) || void 0 === HF || HF.socketLeft(), (0, gF.q)({
        websocketUrl: null
      }));
      XK && (0, rj.m)(XK, new DOMException("the join was left", "AbortError")), CC(null !== FF), null === (jF = FK) || void 0 === jF || jF.leave();
      const oF = OK;
      null !== FF && Jv.b.setGame(FF.game), tC(null, null !== (pF = null === FF || void 0 === FF ? void 0 : FF.controller) && void 0 !== pF ? pF : null), null === oF || void 0 === oF || oF.leave(), null === FF && (vC = !0, WC()), zC(0), (0, Sj.g)()
    }

    function HC() {
      return null !== Zt && 0 !== (Zt.headerWord(Ip.K.LoadSteps) & Ip.V.PlayerBound) && Lq() && !Iz.isShown()
    }

    function oC() {
      return performance.now() - GK >= kp.f
    }
    let vC = !1;

    function WC() {
      const FF = Zt;
      !vC || iK || az || (vC = !1, dz || null === FF || FF.isStopped || FF.releaseLeftGame())
    }

    function tC(FF, jF) {
      null !== jF && jF !== XK && (Mz = document.hidden), null === FF ? Tz.end() : null === OK && Tz.join(HC), OK = FF, XK = jF, Xz.joined(FF), null === OK && null === XK || (vC = !1), null === OK && null === XK && Jv.b.setGame(void 0)
    }

    function KC(FF) {
      tC(FF, XK)
    }

    function zC(FF) {
      const jF = Zt;
      return null !== Kt && !dz && null !== jF && !jF.isStopped && (!!Kt(jj.f, 0, (0, jj.y)(FF)) && (ZK = !0, 0 === FF || iK || Dq(jF, !1, "all"), !0))
    }

    function CC() {
      var FF, jF;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, JH.d)();
      const pF = null !== (FF = null === (jF = LK) || void 0 === jF ? void 0 : jF.overflow) && void 0 !== FF ? FF : null;
      LK = null, null !== pF && (0, gH.reportEventOverflow)(pF, ht)
    }

    function qC() {
      null !== OK || null !== XK ? jC() : MC()
    }

    function gC(FF, jF) {
      console.warn(`${eW} the event buffer refused records in ${jF} frames (categories ${FF})`), dz || (null !== LK ? iC(LK, FF, jF) : null !== XK && function(FF, jF, pF) {
        var HF;
        const oF = function(FF, jF) {
          return null === FF ? "drop" : FF.activated ? "keep" : 0 !== (jF & Ip.B.NetSession) ? "fail" : "drop"
        }((null === (HF = eK) || void 0 === HF ? void 0 : HF.join) === FF ? eK : null, jF);
        "keep" === oF ? UK = {
          mask: jF,
          frames: pF
        } : "fail" === oF && (0, rj.m)(FF, new Error("the join's net session was lost to an event overflow"))
      }(XK, FF, jF))
    }

    function iC(FF, jF, pF) {
      const HF = FF.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      HF.frames += pF, HF.acks++, HF.mask |= jF;
      const oF = function(FF, jF, pF) {
        if (0 === (FF & Ip.B.NetSession)) return "none";
        const HF = null !== jF.rejoinedAt && pF - jF.rejoinedAt < ao;
        return null === jF.rejoin || HF ? "fail" : "rejoin"
      }(jF, FF, performance.now());
      "none" !== oF && queueMicrotask((() => {
        if (LK !== FF) return;
        const jF = "rejoin" === oF && oC();
        HF.outcome = jF ? "rejoined" : "failed", DC(function(FF, jF) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: FF,
            automaticallyReconnect: jF,
            requiresRefresh: !1
          }
        }(null !== FF.rejoin, jF), FF.rejoin, jF), jC(), jF && (AK = performance.now())
      }))
    }

    function lC() {
      fz && function(FF, jF) {
        let {
          mesh: pF,
          worldgen: HF,
          modelPool: oF
        } = FF;
        "landingPage" === jF ? (null === pF || void 0 === pF || pF.stopWorkers(), null === HF || void 0 === HF || HF.stopWorker(), null === oF || void 0 === oF || oF.stopWorkers()) : ((0, gj.l)(jF) || "inGame" === jF) && (null === pF || void 0 === pF || pF.restartWorkers(), null === oF || void 0 === oF || oF.startWorkers())
      }({
        mesh: Et,
        worldgen: Lt,
        modelPool: wt
      }, gj.e.get("gameState"))
    }

    function sC(FF) {
      az = FF, Vz && ZC(Vz, FF), WC()
    }

    function ZC(FF, jF) {
      FF.style.visibility = jF ? "visible" : "hidden"
    }

    function yC(FF) {
      var jF;
      const pF = FF.roomName,
        HF = null !== (jF = FF.joinOptions.lobbyName) && void 0 !== jF ? jF : null;
      return () => {
        uz(pF, HF)
      }
    }

    function JC() {
      return pF.e(130).then((() => pF(56015))).then((FF => {
        let {
          invalidateGuestTrafficCode: jF
        } = FF;
        return jF()
      })).catch((FF => {
        console.warn(`${eW} the cached traffic code could not be dropped`, FF)
      }))
    }

    function RC(FF, jF, pF) {
      var oF, vF, WF;
      let tF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (dz) return;
      if ((null === (oF = LK) || void 0 === oF ? void 0 : oF.conn) !== FF) return void(null !== XK && rK.set(FF, {
        code: jF,
        reason: pF
      }));
      Yq("lost");
      const KF = (null === (vF = Yz) || void 0 === vF ? void 0 : vF.conn) !== FF,
        {
          rejoin: zF,
          game: CF,
          joinedAt: qF
        } = LK;
      CC(), EC();
      const gF = (0, Fj.d)(jF, (0, So.g)(FF));
      if (console.info(`${eW} the game's connection closed with code ${jF} (${null!==(WF=gF.name)&&void 0!==WF?WF:"unrecognised"})`), jF === HF.e.gameOrPluginKick.code || tF || (0, gH.reportDisconnect)(gF, ht, {
          closeReason: pF,
          sinceJoinedMs: performance.now() - qF,
          game: CF
        }), gF.requiresRefresh) {
        const FF = "outdatedVersion" === gF.name,
          pF = new Error(`the game's connection closed with code ${jF}`),
          HF = () => null === LK && null === XK;
        return void Hg({
          site: gH.JOIN_SITE,
          error: pF,
          outdated: FF
        }, (() => {
          HF() && DC(gF, null, !1)
        }), {
          stillWanted: HF
        })
      }
      const iF = gF.canReconnect ? zF : null,
        lF = null !== iF && (gF.automaticallyReconnect || KF && Mz && "inactivity" === gF.name) && oC();
      DC(gF, iF, lF)
    }

    function DC(FF, jF, pF) {
      var HF;
      let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Ez) return;
      Jv.b.unwantedLeave(pF && null !== jF && 0 === wK.size), null === (HF = SK) || void 0 === HF || HF.abort();
      const vF = new AbortController;
      SK = vF;
      const WF = null === jF ? null : () => {
        vF.signal.aborted || (vF.abort(), jF())
      };
      if (pF && null !== WF) {
        GK = performance.now();
        const FF = new ip.b(kp.c, (() => {
          GK = performance.now(), WF()
        }));
        vF.signal.addEventListener("abort", (() => {
          FF.stop()
        }))
      }
      const tF = {
        code: FF.code,
        name: FF.name,
        reason: FF.reason,
        reasonKey: oF.reasonKey,
        reconnect: WF,
        reconnecting: pF,
        requiresRefresh: FF.requiresRefresh,
        canPlayAgain: oF.canPlayAgain
      };
      if (wK.size > 0)
        for (const zF of [...wK]) try {
          zF(tF)
        } catch (KF) {
          console.error(`${eW} an unwanted-leave listener threw`, KF)
        } else mj((0, Oj.f)(FF, null !== WF, pF), vF.signal).then((jF => {
          jF && (null !== WF ? WF() : FF.requiresRefresh && (0, qj.h)())
        }))
    }
    const hC = {
      attachSocket: FF => IC(FF),
      onConnection: FF => (kK.add(FF), () => {
        kK.delete(FF)
      }),
      sendRaw: (FF, jF) => {
        const pF = Mt;
        return null !== pF && pF.conn === FF && aq(pF, jF)
      },
      leaveRoom: zC,
      closeSocket: FF => {
        var jF;
        (null === (jF = Mt) || void 0 === jF ? void 0 : jF.conn) === FF && MC()
      },
      flushNet: TC
    };

    function bC(FF) {
      var jF;
      let {
        aux: pF,
        payload: HF
      } = FF;
      null === (jF = Zt) || void 0 === jF || jF.queueOptions(pF, HF)
    }

    function OC(FF, jF) {
      bC(function(FF, jF) {
        return av = FF ? {
          preventMovement: jF
        } : null, FF ? Vv(jF) : {
          aux: mp.gc.AdEnd,
          payload: fv
        }
      }(FF, jF))
    }

    function YC(FF) {
      var jF;
      DK = FF, null === (jF = Zt) || void 0 === jF || jF.setUiPrefs(FF)
    }

    function XC(FF, jF) {
      Dt.setMaster(FF, jF)
    }

    function QC(FF) {
      var jF;
      hK = FF, null === (jF = Zt) || void 0 === jF || jF.setEnvPrefs(FF)
    }

    function mC(FF) {
      var jF;
      bK = FF, null === (jF = Zt) || void 0 === jF || jF.setLookPrefs(FF)
    }

    function IC(FF) {
      var jF;
      let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(FF.url).origin,
        HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (FF.readyState === WebSocket.CLOSING || FF.readyState === WebSocket.CLOSED) return console.warn(`${eW} a closing or closed socket can't be attached`), null;
      const oF = Zt;
      if (!oF || oF.isStopped) return console.warn(`${eW} no core is running to attach a socket to`), FF.close(), null;
      if (null === (0, GF.i)()) return console.warn(`${eW} the game has not started to attach a socket to`), FF.close(), null;
      if (vK > mp.y) return console.warn(`${eW} this core has attached all the sockets it can; reload to play on`), FF.close(), null;
      if (ZK && !iK && (Dq(oF, !1, "all"), oF.isStopped || dz)) return FF.close(), null;
      MC();
      const vF = vK++;
      if (!eC(oF, "open", vF, HF ? mp.dc.Resume : 0)) return FF.close(), null;
      HF || Gj.c.reset(), eK = null === XK ? null : {
        join: XK,
        conn: vF,
        activated: !1
      }, FF.binaryType = "arraybuffer";
      const WF = new vH.b((() => {
          ! function(FF, jF) {
            if (Mt !== jF || FF.isStopped || null === fC(jF, NW)) return;
            jF.detach(), Mt = null, xC(FF, jF, NW, "", !0), jF.ws.close()
          }(oF, tF)
        })),
        tF = {
          ws: FF,
          conn: vF,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: HF,
          token: null,
          detach: () => {
            WF.dispose(), FF.removeEventListener("message", KF), FF.removeEventListener("open", zF), FF.removeEventListener("close", CF)
          }
        },
        KF = FF => {
          if (FF.data instanceof ArrayBuffer) {
            var jF;
            const pF = new Uint8Array(FF.data);
            WF.heard(), tF.token = null !== (jF = (0, WH.e)(pF)) && void 0 !== jF ? jF : tF.token,
              function(FF, jF, pF) {
                rq(FF, (() => {
                  FF.rings.net.writeFrame(jF, pF) || FF.crash(Gp.u, `a socket frame of ${pF.byteLength} bytes did not fit the net-in ring`)
                }));
                const HF = FF.rings.net.cursor >= PW;
                !Fg() && (HF || FF.netWrittenSinceFrame >= kW) && Dq(FF, !1, document.hidden ? "all" : "budget");
                pg(FF)
              }(oF, vF, pF)
          }
        },
        zF = () => {
          HF || (0, lF.D)("wasm_socket_open", performance.now());
          for (const jF of tF.pending.splice(0)) FF.send(jF);
          tF.pendingBytes = 0
        },
        CF = FF => {
          if (Mt === tF && oF.rings.net.cursor > 0 && Dq(oF, !1, "all"), Mt === tF) {
            if (tF.detach(), Mt = null, xC(oF, tF, FF.code, FF.reason) || LC(oF, tF)) return;
            eC(oF, "close", vF), aC(vF, tF.left), RC(vF, FF.code, FF.reason)
          }
        };
      return FF.addEventListener("message", KF), FF.addEventListener("open", zF), FF.addEventListener("close", CF), Mt = tF, null === (jF = (0, GF.i)()) || void 0 === jF || jF.socketAttached(vF), (0, gF.q)({
        websocketUrl: pF
      }), vF
    }

    function MC() {
      const FF = Mt;
      if (!FF) return;
      const jF = Zt,
        pF = FF.resume;
      pF && (TC(), Mt !== FF) || (Mt = null, FF.detach(), FF.ws.close(), null !== jF && (LC(jF, FF) || pF && xC(jF, FF, Ft)) || (null !== jF && eC(jF, "close", FF.conn), aC(FF.conn, FF.left)))
    }

    function TC() {
      const FF = Zt;
      null !== FF && !FF.isStopped && !dz && !iK && FF.rings.net.cursor > 0 && Dq(FF, !1, "all")
    }

    function LC(FF, jF) {
      var pF;
      if (!jF.resume) return !1;
      const HF = xK;
      return null !== HF && null !== jF.token && "" !== jF.token && (HF.pendingHold = {
        conn: jF.conn,
        token: `${HF.roomId}:${jF.token}`
      }), eC(FF, "close", jF.conn), null === (pF = (0, GF.i)()) || void 0 === pF || pF.socketDetached(jF.conn), !0
    }

    function xC(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const vF = fC(jF, pF);
      if (null === vF) return !1;
      const {
        dz: WF,
        token: tF,
        game: KF,
        joinedAt: zF
      } = vF;
      if (!eC(FF, "close", jF.conn, mp.A.Held)) return !0;
      console.warn(`${eW} the game's connection ${oF?"went silent":`dropped with code ${pF}`}, holding it`);
      const CF = {
        closeReason: HF,
        sinceJoinedMs: performance.now() - zF,
        game: KF
      };
      return (0, gH.reportDisconnect)((0, Fj.d)(pF), ht, CF, oF ? "silent" : void 0), WF.heldConn = jF.conn, WF.dropCode = pF, WF.pendingHold = {
        conn: jF.conn,
        token: `${WF.roomId}:${tF}`
      }, iK || Dq(FF, !1, "all"), !0
    }

    function fC(FF, jF) {
      const pF = xK,
        oF = LK,
        vF = FF.token;
      return null === pF || null === oF || dz || FF.left || oF.conn !== FF.conn || null === vF || "" === vF ? null : (0, HF.k)(jF) && pF.resume.canHoldSeat() ? {
        dz: pF,
        token: vF,
        game: oF.game,
        joinedAt: oF.joinedAt
      } : null
    }

    function aC(FF, jF) {
      var pF;
      null === (pF = (0, GF.i)()) || void 0 === pF || pF.closeGame(FF), (0, xv.e)().close(FF), jF || (0, gF.q)({
        websocketUrl: null
      })
    }

    function VC() {
      const FF = BK;
      if (null === FF) return;
      const jF = (0, GF.i)();
      dz || null === jF || jF.YL(FF) ? BK = null : performance.now() - yK.pause >= ot && (yK.pause = performance.now(), console.warn(`${eW} the cmd ring had no room for SetPaused(${FF}): written before the next frame`))
    }

    function EC() {
      const FF = xK;
      xK = null, null === FF || void 0 === FF || FF.resume.dispose()
    }

    function dC(FF, jF) {
      var pF, HF;
      const {
        heldConn: oF
      } = FF, vF = FF.resume.resumingConn;
      FF.heldConn = 0, FF.pendingHold = null, xK === FF && (xK = null), "left" === jF ? FF.resume.leave() : FF.resume.dispose(), 0 === nK || (null === (pF = Mt) || void 0 === pF ? void 0 : pF.conn) !== nK || "left" === jF && (null === (HF = OK) || void 0 === HF ? void 0 : HF.conn) === nK || UC(nK), "gaveUp" === jF && 0 !== vF && UC(vF), 0 !== oF && "refused" !== jF && (console.info(`${eW} the game held through its drop ${"left"===jF?"was left":"is given up"}`), null === Zt || Zt.isStopped || eC(Zt, "close", oF), aC(oF, !1))
    }

    function nC(FF, jF) {
      const pF = jF.indexOf(":");
      return {
        roomId: pF < 0 ? FF.roomId : jF.slice(0, pF),
        roomToken: jF.slice(pF + 1)
      }
    }

    function BC(FF) {
      (0, Sp.logClientMeasurement)("join_preload", FF, {
        client: "wasm"
      })
    }

    function AC(FF) {
      var jF;
      fK = FF;
      const pF = FF.replayOffer && dK !== FF.conn;
      EK = pF ? FF.conn : 0, aK = pF || VK.has(FF.conn) ? 0 : FF.conn, fF.admitted(), FF.conn === nK && (nK = 0);
      const HF = xK;
      null !== HF && (null === (jF = LK) || void 0 === jF ? void 0 : jF.conn) === FF.conn && HF.resume.onInitialInfo(FF)
    }

    function UC(FF) {
      var jF;
      const pF = Mt;
      (null === pF || void 0 === pF ? void 0 : pF.conn) === FF && (pF.left = !0, null === (jF = (0, GF.i)()) || void 0 === jF || jF.socketLeft(), (0, gF.q)({
        websocketUrl: null
      }), zC(FF) ? setTimeout((() => {
        Mt === pF && MC()
      }), jj.c) : MC())
    }

    function eC(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        oF = !1;
      return rq(FF, (() => {
        const {
          net: vF
        } = FF.rings;
        oF = "open" === jF ? vF.writeOpen(pF, HF) : vF.writeClose(pF, HF), oF || FF.crash(Gp.u, `a socket ${jF} did not fit the net-in ring`)
      })), oF
    }

    function GC(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const oF = "noContext" === jF ? "noContext" : "blockedAfterLoss" === jF ? "graphicsLost" : FF;
      (0, gH.showUnsupported)(oF, "unsupported", pF, {
        ...HF,
        decline: jF
      })
    }
    const SC = 1500;

    function wC(FF) {
      return (0, Up.r)(FF) && cC(FF)
    }

    function cC(FF) {
      return 1 === FF.missing.length && FF.missing[0] === Up.c
    }
    const uC = "wasmNoContextWaited";

    function rC(FF, jF) {
      const pF = cC(FF),
        HF = pF ? (0, Up.eb)() : "",
        oF = jF || (0, Up.Z)(HF) ? "blockedAfterLoss" : pF ? "noContext" : "unsupported",
        vF = `No WebGPU or WebGL2, and WebGL1 lacks ${FF.missing.join(", ")}`;
      return {
        decline: oF,
        detail: "" === HF ? vF : `${vF}; ${HF}`,
        details: {
          missing: FF.missing.join(",")
        },
        retries: "unsupported" !== oF && fz
      }
    }

    function kC(FF) {
      console.warn(`${eW} ${FF}: reloading once more onto the wasm client`), (0, mv.q)(), (0, gH.flushCrashReports)(qj.d).then(qj.h, qj.h)
    }

    function PC() {
      return fz && "address" !== Aj.t.reason
    }

    function NC(FF, jF, pF, HF) {
      return jz(FF, jF, pF, HF)
    }

    function Fq() {
      null === oz || null === Zt || Zt.isStopped || dz || null !== ut || null === Kt || (ut = oz(Kt, Hq, oq().follow))
    }

    function jq() {
      var FF, jF, pF;
      return null !== (FF = null === (jF = Jt) || void 0 === jF || null === (pF = jF.textures) || void 0 === pF ? void 0 : pF.files()) && void 0 !== FF ? FF : null
    }

    function pq(FF) {
      oq().follow((jF => {
        null !== jF && Promise.all([Promise.all([pF.e(246), pF.e(57)]).then((() => pF(56049))), (0, mv.L)()]).then((FF => {
          let [{
            followPagePackFiles: pF
          }, HF] = FF;
          const oF = null === HF || (0, Up.r)(HF) ? "webgl" : HF.backend;
          pF(jF, yv.d, oF, (FF => {
            yv.d.setPageFiles(FF)
          }), Hq)
        }), (jF => {
          console.warn(`${eW} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, jF), FF()
        }))
      }))
    }

    function Hq(FF, jF) {
      console.warn(`${eW} ${FF}`, jF)
    }

    function oq() {
      return yt ??= new Uv({
        load: FF => Promise.all([pF.e(246), pF.e(71)]).then((() => pF(56056))).then((jF => {
          let {
            startPageTexturePackFeed: pF
          } = jF;
          return pF(Hq, FF)
        })),
        store: qp.f,
        qq: FF => {
          Xt.then((() => {
            (0, gH.reportTexturePackFeedLoadFailure)(FF, ht)
          }))
        }
      }), yt
    }
    const vq = FF => oq().follow(FF);

    function Wq() {
      return oq().loaded()
    }
    const tq = function(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          oF = 0;
        return async function(vF, WF) {
          let tF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const KF = ++oF,
            zF = HF() + jF,
            CF = await
          function(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((HF => {
              const oF = setTimeout((() => {
                HF(null), FF.then((FF => {
                  null !== FF && (FF.joinedWithout(), pF(FF))
                }))
              }), jF);
              FF.then((FF => {
                clearTimeout(oF), HF(FF)
              }))
            }))
          }(FF(vF), jF, (FF => {
            KF === oF && tF() && WF(FF, HF() + jF).catch((FF => {
              pF("the texture pack step after the join failed", FF)
            }))
          }));
          return null === CF ? null : WF(CF, zF)
        }
      }((FF => (0, Tj.k)(FF) ? oq().request() : oq().forJoin()), Av.b, Hq),
      Kq = function(FF, jF) {
        let pF = !1;
        return {
          setGamePackConfirm: FF => {
            pF = null !== FF, jF(FF)
          },
          packStep: (jF, HF, oF) => FF(jF, HF, (() => pF && oF()))
        }
      }(tq, (FF => {
        oq().setGamePackConfirm(FF)
      }));

    function zq(FF) {
      Kq.setGamePackConfirm(FF)
    }

    function Cq() {
      if (dz || null !== zz || null === vz || null === Kz) return;
      const {
        backend: FF,
        canvas: jF,
        fallbackReason: pF,
        adapterVendor: HF
      } = Kz, oF = vz;
      vz = null;
      try {
        zz = oF({
          backend: FF,
          canvas: jF,
          fallbackReason: pF,
          adapterVendor: HF,
          joinedGame: () => dz ? null : OK,
          canSend: () => !dz && null !== OK && OK.conn === aK,
          inGame: gq,
          shaderPackReach: () => {
            var FF, jF;
            return null !== (FF = null === (jF = FK) || void 0 === jF ? void 0 : jF.reachInJoinedGame()) && void 0 !== FF ? FF : null
          },
          vZ: () => rt,
          msaa: () => tz > 1,
          writeCmd: (FF, jF, pF) => null !== Kt && Kt(FF, jF, pF),
          takeFailedMeshJobs: () => {
            var FF, jF;
            return null !== (FF = null === (jF = Et) || void 0 === jF ? void 0 : jF.takeFailedMeshJobs()) && void 0 !== FF ? FF : 0
          },
          readLoadCounts: FF => {
            var jF, pF;
            return null !== (jF = null === (pF = Zt) || void 0 === pF ? void 0 : pF.readLoadCounts(FF)) && void 0 !== jF && jF
          },
          mainStalled: (FF, jF, pF, HF) => {
            (0, gH.reportMainStall)(FF, jF, pF, HF, ht)
          },
          gL: FF => {
            var jF, pF, HF;
            return null !== (jF = null === (pF = Fz) || void 0 === pF || null === (HF = pF.gL) || void 0 === HF ? void 0 : HF.call(pF, FF)) && void 0 !== jF ? jF : -1
          }
        })
      } catch (vF) {
        console.error(`${eW} the frame telemetry didn't start`, vF)
      }
    }

    function qq(FF, jF) {
      try {
        var pF, HF, oF;
        const vF = PK && null !== (pF = null === (HF = Zt) || void 0 === HF || null === (oF = HF.lastHeader) || void 0 === oF ? void 0 : oF.renderPending) && void 0 !== pF ? pF : 0;
        (0, io.e)(jF, FF, gq() && !(null !== av), vF)
      } catch (vF) {
        (0, io.z)(), console.error(`${eW} the quality steps stopped`, vF)
      }
    }

    function gq() {
      return null !== OK && Yz === OK && !dz
    }

    function iq(FF) {
      const jF = zz;
      zz = null;
      try {
        null === jF || void 0 === jF || jF.stop()
      } catch {}
      console.error(`${eW} the frame telemetry threw: it stops`, FF)
    }

    function lq(FF) {
      var jF, pF, HF, oF;
      if ((0, xv.e)().fire(FF), "message" === FF.type) {
        if (lK++, FF.fW === mp.Qc.ERROR && null !== XK) {
          var vF;
          const {
            text: jF,
            dropsCache: pF
          } = (0, Fj.k)((new TextDecoder).decode(FF.payload));
          cK ||= pF, (null === (vF = eK) || void 0 === vF ? void 0 : vF.conn) === FF.conn && (uK = jF)
        } else if (FF.fW === Ip.mc.ResumeComplete) {
          var WF;
          dK = FF.conn, FF.conn === EK && (EK = 0, aK = VK.has(FF.conn) ? 0 : FF.conn), null === (WF = xK) || void 0 === WF || WF.resume.onResumeComplete(FF.conn)
        }
        return
      }
      FF.phase === mp.B.Left ? sK = FF.conn : FF.phase === mp.B.Activated && (null === (jF = eK) || void 0 === jF ? void 0 : jF.conn) === FF.conn ? eK.activated = !0 : FF.phase === mp.B.Resumed ? function(FF) {
        var jF, pF;
        nK = FF;
        const HF = xK;
        if (null === HF || 0 === HF.heldConn || (null === (jF = Mt) || void 0 === jF ? void 0 : jF.conn) !== FF || !Mt.resume || null === LK) return;
        console.info(`${eW} the game resumed on conn ${FF}, waiting for its InitialInfo`);
        const oF = HF.heldConn;
        HF.heldConn = 0, Mt.resume = !1, LK.conn = FF, (null === (pF = MK) || void 0 === pF ? void 0 : pF.conn) === oF && (MK = {
          conn: FF,
          info: MK.info
        }), Gj.c.apply({
          shopInfo: null,
          _shopVersion: Lj.b
        })
      }(FF.conn) : FF.phase === mp.B.Held ? function(FF) {
        var jF;
        const pF = xK,
          HF = null !== (jF = null === pF || void 0 === pF ? void 0 : pF.pendingHold) && void 0 !== jF ? jF : null;
        if (null !== pF && null !== HF && HF.conn === FF) return pF.pendingHold = null, pF.heldConn = FF, nK = 0, console.warn(`${eW} the core holds the game, reconnecting`), void pF.resume.onDropped(HF.token);
        if (FF === nK) {
          nK = 0;
          const jF = Zt;
          null === jF || jF.isStopped || (console.info(`${eW} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), eC(jF, "close", FF))
        }
      }(FF.conn) : FF.phase === mp.B.Closed && (null === (pF = xK) || void 0 === pF || null === (HF = pF.pendingHold) || void 0 === HF ? void 0 : HF.conn) === FF.conn && (xK.heldConn === FF.conn ? function(FF) {
        const jF = FF.heldConn,
          pF = FF.dropCode;
        dC(FF, "refused"), console.info(`${eW} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          aC(jF, !1), RC(jF, pF, "", !0)
        }))
      }(xK) : xK.pendingHold = null), FF.phase !== mp.B.Held && FF.phase !== mp.B.Left && FF.phase !== mp.B.Closed || (VK.add(FF.conn), FF.conn === aK && (aK = 0));
      const tF = Object.keys(mp.B).find((jF => mp.B[jF] === FF.phase)),
        KF = 0 === FF.code ? "" : ` (code ${FF.code})`;
      console.info(`${eW} conn ${FF.conn}: ${null!==tF&&void 0!==tF?tF:FF.phase}${KF}, ${lK} raw messages so far`), (null === (oF = OK) || void 0 === oF ? void 0 : oF.conn) !== FF.conn || FF.phase !== mp.B.Left && FF.phase !== mp.B.Closed || KC(null), IK !== FF.conn || FF.phase !== mp.B.Left && FF.phase !== mp.B.Closed || (IK = null, null === OK && null === XK && Jv.b.setGame(void 0));
      for (const CF of [...kK]) try {
        CF(FF.conn, FF.phase, FF.code)
      } catch (zF) {
        (0, Mp.i)(zF, `${eW} a connection listener threw`)
      }
    }
    const sq = 9e4,
      Zq = 1e3;

    function yq() {
      (0, mv.q)(), xz.forget(), null === OK && null === XK || (0, QH.g)(), queueMicrotask((() => {
        try {
          Eq()
        } catch (FF) {
          console.warn(`${eW} stopping before the reload threw`, FF)
        }(0, gH.flushCrashReports)(qj.d).then(qj.h, qj.h)
      }))
    }

    function Jq() {
      const FF = Zt;
      null === FF || FF.isStopped || null === Mt || iK || !FF.hasPendingCommands() || Dq(FF, !1, "budget")
    }

    function Rq(FF) {
      var jF;
      const pF = OK;
      FF.persisted || null === pF || (null === (jF = Mt) || void 0 === jF ? void 0 : jF.conn) !== pF.conn || Mt.left || pF.leave()
    }

    function Dq(FF, jF, HF) {
      let oF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const vF = iK;
      iK = !0;
      try {
        const vF = FF.rings.net.cursor >= PW;
        vF && "all" !== HF && !document.hidden && Bq("backlog", `a shown tab's net-in is ${FF.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(FF, jF, HF, oF) {
          var vF, WF, tF, KF, zF;
          if (dz) return !1;
          if (rq(FF, bq), dz || FF.isStopped) return !1;
          xq() && HK("modelsIn");
          VC(), WK = performance.now(), sK = null, ZK = !1, (0, eF.J)(), null === (vF = et) || void 0 === vF || vF.beforeFrame(), Io(WK, FF), (0, eF.E)(WK, Oq), gK = !0;
          const CF = jF && Lq();
          let qF;
          try {
            qF = FF.frame(WK, CF, HF)
          } finally {
            gK = !1
          }
          if (!qF) return !1;
          Wz.observe(null !== (WF = null === (tF = FF.lastHeader) || void 0 === tF ? void 0 : tF.chunksCancelled) && void 0 !== WF ? WF : 0);
          const gF = FF.lastFrameKind,
            iF = (0, Kp.c)(gF);
          (function(FF) {
            null !== kv && kv.afterFrame(performance.now(), FF)
          })(iF), null === (KF = qz) || void 0 === KF || KF.frame(FF, WK, gF), null === (zF = gz) || void 0 === zF || zF.frame(FF, WK), jF && (mz = iF);
          iF && ((0, pp.e)(WK), bz.frame(WK), Tz.end());
          if (null !== zz) try {
            zz.frameRan(FF, WK, performance.now(), gF)
          } catch (yF) {
            iq(yF)
          }
          "drawn" === gF && Tq() && function() {
            for (const FF of [...Xv]) FF()
          }();
          FF.forEachNetOut(fq);
          const sF = Mt;
          null !== sK && (null === sF || void 0 === sF ? void 0 : sF.conn) === sK && aq(sF, jj.i);
          Mq(FF), Xz.watching && function(FF) {
            const jF = Xz.frame(Yz, FF.headerWord(Ip.K.LoadSteps));
            if (null === jF) return;
            setTimeout((() => {
              OK === jF && Yz !== jF && (0, lF.t)()
            }), 0)
          }(FF);
          (function(FF) {
            const jF = 0 !== (FF.headerWord(Ip.K.LoadSteps) & Ip.V.JoinPreload);
            jF !== mK && (mK = jF, (0, gH.setCrashAdPreload)(jF), (0, JH.M)())
          })(FF), jF && (! function(FF) {
            var jF, HF, oF, vF;
            if (null === OK || !Lq()) return;
            const WF = FF.headerWord(Ip.K.LoadSteps);
            null === hz || Yz === OK && !hz.frame(WK, 0 !== (WF & Ip.X.TerrainDrawn)) || (hz = null);
            if (0 === (WF & Ip.V.PlayerBound)) return;
            const tF = FF.lastHeader,
              KF = !PK || 0 === (null === tF || void 0 === tF ? void 0 : tF.renderPending);
            !Zz && KF && (Zz = !0, performance.mark(rW));
            if (Yz === OK) return;
            const zF = null !== (jF = null === tF || void 0 === tF ? void 0 : tF.firstView) && void 0 !== jF ? jF : mp.X.NotYet;
            if (PK && zF === mp.X.NotYet) return;
            if (sz && (!0 !== (null === (HF = (0, GF.i)()) || void 0 === HF ? void 0 : HF.isSessionLive) || !KF)) return;
            var CF;
            Yz = OK, Tz.shown(), PK && null !== LK && function(FF, jF) {
              let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qp.j;
              const HF = Array.from(jF).filter(Ao).slice(0, Bo);
              if ("" === FF || 0 === HF.length) return;
              const oF = eo(pF).filter((jF => jF.game !== FF));
              pF.setItem(Eo, [{
                game: FF,
                codes: HF
              }, ...oF].slice(0, no))
            }(LK.game, null !== (CF = FF.firstViewTerrainCodes()) && void 0 !== CF ? CF : []);
            const qF = OK;
            if (setTimeout((() => {
                OK === qF && (0, lF.q)()
              }), 0), null === (oF = FK) || void 0 === oF || oF.playable(), function() {
                clearTimeout(It), It = setTimeout((() => {
                  gq() && Nq((FF => {
                    let {
                      prefetchWorldgenWorker: jF
                    } = FF;
                    jF()
                  }))
                }), tt)
              }(), sz) return;
            sz = !0, bz.shown(), performance.mark(Ev.b), null === (vF = gz) || void 0 === vF || vF.view(), (0, AH.r)("render") && Promise.all([pF.e(95), pF.e(60)]).then((() => pF(5908))).then((FF => {
              let {
                renderDebugPlayable: jF
              } = FF;
              jF()
            }), (FF => {
              console.warn("The render debug topic didn't load", FF)
            }));
            const gF = Math.round(performance.now()),
              iF = FF.readViewQueuedPrograms();
            null !== iF && (0, lF.D)("wasm_view_links", gF, (0, ZF.Lb)(iF));
            const sF = null === Dz || null === Jz ? 0 : Math.max(0, Jz - Dz),
              yF = null === Dz ? 0 : Math.max(0, gF - Dz),
              JF = PK ? FF.readFirstViewWait(sF, yF) : null;
            null !== JF && (0, lF.z)(JF);
            if (PK && zF !== mp.X.Drawn) {
              const jF = zF === mp.X.HeldBackstop ? "held_draws" : "long",
                {
                  cause: pF
                } = mq(FF);
              if (console.warn(`${eW} playable at ${gF} ms on the first view's ${jF} backstop, ${pF}: it wasn't drawn whole in time`), (0, lF.D)("wasm_view_backstop", gF, `${jF}:${pF}`), "long" === jF) {
                var RF, DF;
                const jF = null !== (RF = null === (DF = LK) || void 0 === DF ? void 0 : DF.game) && void 0 !== RF ? RF : "";
                hz = new mH.b((() => {
                  const {
                    cause: pF,
                    census: HF
                  } = mq(FF);
                  (0, gH.reportFirstViewNoTerrain)(jF, pF, HF, ht), (0, Bj.s)("noTerrain")
                }))
              }
            } else console.info(`${eW} playable at ${gF} ms${PK?"":" (no renderer)"}`);
            setTimeout(Hz, 0), (0, wj.e)().catch((FF => {
              console.error(`${eW} item sprites didn't load, so item particles show the missing texture`, FF)
            })), Kv.d.warm()
          }(FF), iF && null !== OK && 0 !== (FF.headerWord(Ip.K.LoadSteps) & Ip.X.MeshLanded) && (Qz = OK), (0, zv.g)(null !== OK && Qz === OK && Yz !== OK), (0, zv.i)(null !== OK));
          (0, Gp.O)(FF, {
            worldgen: Lt,
            mesh: Et
          }),
          function(FF) {
            FF.forEachEvent(To);
            for (const jF of Mo) try {
              (0, Oo.b)(jF)
            } catch (yF) {
              if ((0, Mp.g)(yF)) {
                FF.crashOn(Gp.k, yF);
                break
              }
              console.error(`${Xo} an input action listener threw`, yF)
            }
            Mo.length = 0
          }(FF), oF && (0, tp.d)();
          return !FF.isStopped
        }(FF, jF, "all" === HF || vF, oF)
      } finally {
        iK = vF, vF || (KK = performance.now(), WC())
      }
    }

    function hq(FF) {
      console.error(`${eW} a frame-start listener threw`, FF)
    }

    function bq() {
      var FF, jF, pF, HF;
      null === (FF = St) || void 0 === FF || FF.drain(Kt, zt), null === (jF = kt) || void 0 === jF || jF.drain(Kt), null === (pF = Pt) || void 0 === pF || pF.drain(performance.now()), pz(Kt), null === (HF = ut) || void 0 === HF || HF.drain()
    }

    function Oq(FF) {
      console.error(`${eW} a before-frame listener threw`, FF)
    }

    function Yq(FF) {
      var jF, pF;
      const HF = Zt;
      if (null === HF) return;
      if (HF.isStopped || dz || (0, mv.e)()) return void bz.shown();
      const oF = bz.end(FF, performance.now());
      if (null === oF) return;
      const {
        cause: vF,
        census: WF,
        loadSteps: tF
      } = mq(HF), KF = {
        cause: vF,
        bound: 0 !== (tF & Ip.V.PlayerBound),
        preload: 0 !== (tF & Ip.V.JoinPreload),
        startupLoaded: Lq(),
        renderPending: null !== (jF = null === (pF = HF.lastHeader) || void 0 === pF ? void 0 : pF.renderPending) && void 0 !== jF ? jF : 0,
        wait: HF.readFirstViewWait(0, 0),
        canvasEmpty: null !== Kz && (0, IH.g)(Kz.element, Kz.canvas)
      };
      KF.bound && null === KF.wait && console.warn(`${eW} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, gH.reportFirstViewUnshown)(Oz, oF, KF, WF, ht), "hidden" !== FF && "pagehide" !== FF || (0, gH.flushCrashReports)(qj.d)
    }

    function Xq() {
      document.hidden ? (Mz = !0, Yq("hidden")) : bz.pageShown(performance.now())
    }

    function Qq() {
      Yq(document.hidden ? "hidden" : "pagehide")
    }

    function mq(FF) {
      const jF = (0, GF.i)(),
        pF = (0, GF.p)(),
        HF = null === jF || null === pF ? null : pF.readDrawCensus(jF.api),
        oF = FF.headerWord(Ip.K.LoadSteps);
      return {
        cause: (0, mH.h)(oF, HF),
        census: HF,
        loadSteps: oF
      }
    }
    const Iq = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function Mq(FF) {
      var jF;
      if (sz) return;
      if (null === Jz && Lq() && (Jz = performance.now()), null === OK || 0 === (FF.headerWord(Ip.K.LoadSteps) & Ip.V.PlayerBound) ? Dz = null : Dz ??= performance.now(), null === XK && null === OK) return;
      null === Jz || Rz || (Rz = !0, (0, lF.D)("wasm_startup_loaded", Jz));
      let pF = 0;
      null !== OK ? pF = -1 : !0 === (null === (jF = eK) || void 0 === jF ? void 0 : jF.activated) && (pF = ~Ip.X.TerrainDrawn);
      const HF = FF.headerWord(Ip.K.LoadSteps) & pF & ~yz;
      if (0 === HF) return;
      yz |= HF;
      const oF = performance.now();
      var vF, WF, tF;
      0 !== (HF & Ip.X.PlayerChunk) && (bz.playerChunk(oF, document.hidden), Oz = null !== (vF = null !== (WF = null === (tF = LK) || void 0 === tF ? void 0 : tF.game) && void 0 !== WF ? WF : QK) && void 0 !== vF ? vF : "", (0, gH.warmCrashCounts)());
      for (const [KF, zF] of Object.entries(Iq)) 0 !== (HF & Ip.X[KF]) && (0, lF.D)(zF, oF)
    }

    function Tq() {
      return PK && Lq()
    }

    function Lq() {
      return Nt && xq()
    }

    function xq() {
      return null === St || St.startupDone
    }

    function fq(FF, jF) {
      const pF = Mt;
      (null === pF || void 0 === pF ? void 0 : pF.conn) === FF ? aq(pF, jF) : RK++
    }

    function aq(FF, jF) {
      const {
        ws: pF
      } = FF;
      return pF.readyState === WebSocket.OPEN ? (pF.send(jF), !0) : pF.readyState === WebSocket.CONNECTING && FF.pendingBytes + jF.byteLength <= Ht ? (FF.pending.push(jF.slice()), FF.pendingBytes += jF.byteLength, !0) : (RK++, !1)
    }

    function Vq() {
      return null !== OK && Tq()
    }

    function Eq() {
      var FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF;
      dz = !0, Iz.stop(), Tz.end(), (0, Sv.endLookDebugTake)(), kv = null, EC(), (0, eF.H)().unlockPointer(), (0, eF.G)(null), null === (FF = Gt) || void 0 === FF || FF(), Gt = null, null === (jF = (0, GF.p)()) || void 0 === jF || jF.followCursorAim(null), (0, tp.A)(), (0, GF.g)(), Dt.stop(), null === (pF = iz) || void 0 === pF || pF(), iz = null, null === (HF = lz) || void 0 === HF || HF(), lz = null, null === (oF = zz) || void 0 === oF || oF.stop(), zz = null, null === (vF = Cz) || void 0 === vF || vF.stop(), Cz = null, (0, TH.o)(null), null === (WF = Tt) || void 0 === WF || WF(), Tt = null, null === (tF = Lt) || void 0 === tF || tF.stop(), Lt = null, null === (KF = Et) || void 0 === KF || KF.stop(), Et = null, null !== (zF = Jt) && void 0 !== zF && null !== (CF = zF.textures) && void 0 !== CF && CF.assets && (0, sv.k)(null), null === (qF = Jt) || void 0 === qF || qF.stop(), Jt = null, Rt = null;
      const JF = dt;
      dt = null, JF && (JF.stop(), uq(JF)), null === (gF = kt) || void 0 === gF || gF.dispose(), kt = null, null === (iF = Pt) || void 0 === iF || iF.dispose(), Pt = null, St = null, null === (lF = ct) || void 0 === lF || lF(), ct = null, null === (sF = Ut) || void 0 === sF || sF(), Ut = null, null !== qK && (clearTimeout(qK), qK = null), null === (ZF = et) || void 0 === ZF || ZF.stop(), et = null, jC(), Jv.b.release(), MC();
      const RF = ut;
      ut = null;
      try {
        null === RF || void 0 === RF || RF.dispose()
      } catch (DF) {
        console.warn(`${eW} the sky's images didn't release`, DF)
      }(0, Cv.g)(null), null === (yF = lt) || void 0 === yF || yF.pagePreviews().endSession(null === (0, fj.p)())
    }

    function dq(FF, jF) {
      var pF, HF;
      const oF = null !== (pF = null === (HF = dt) || void 0 === HF ? void 0 : HF.details()) && void 0 !== pF ? pF : {},
        vF = FF.site === SW || FF.site === wW || FF.site === gH.RENDER_RELOAD_SITE || FF.site === cW ? FF.error instanceof WebAssembly.RuntimeError || FF.error instanceof dp.b : !(0, Up.v)(FF.error) && (0, Gp.H)(FF);
      vF && FF.error instanceof Error && (0, fj.W)(FF.error);
      const WF = vF || FF.site === Gp.y ? (0, gH.readTrap)(FF.error) : null,
        tF = null !== WF && (0, Lp.g)(WF.kind, WF.refusedBytes) ? WF.refusedBytes : 0,
        KF = (0, KH.j)(),
        zF = null === nt ? (0, vv.r)(function() {
          try {
            return (0, fj.t)().buffer.byteLength
          } catch {
            return 0
          }
        }(), tF, KF) : nt.ceilingMayRefuse(tF, KF),
        CF = tF > 0 && !zF && PC() && !(0, mv.e)() ? (0, KH.k)() : void 0;
      var qF;
      if (Eq(), (0, mv.e)()) return xz.releaseNow(), console.warn(`${eW} the session stopped at ${FF.site} as the page reloads`, FF.error), void((0, Up.v)(FF.error) || (null === (qF = FF.header) || void 0 === qF ? void 0 : qF.lastError) === mp.E.CoreBusy || (0, gH.reportStoppedCore)(FF, jF, WF, {
        memoryDetails: oF,
        memoryStep: CF
      }));
      (0, gH.showCrash)(FF, jF, WF, {
        memoryDetails: oF,
        memoryStep: CF
      })
    }

    function nq(FF) {
      var jF, pF;
      let {
        text: HF,
        reload: oF,
        stillBlocked: vF
      } = FF;
      if (Ez) return;
      Ez = !0, (0, JH.$)(), null === (jF = SK) || void 0 === jF || jF.abort(), SK = null, Jv.b.release();
      const WF = fz ? null !== (pF = HF.cancel) && void 0 !== pF ? pF : "general:back" : null;
      !async function(FF, jF, pF) {
        let HF = FF;
        for (; await mj(HF) && jF;) {
          if (null === pF || gp(!1) || gp(!0)) return void(0, qj.h)();
          HF = pF
        }
        fz && (0, qj.e)("/")
      }({
        ...HF,
        cancel: WF
      }, oF, null === vF ? null : {
        ...vF,
        cancel: WF
      })
    }

    function Bq(FF, jF) {
      const pF = performance.now();
      return !(pF - yK[FF] < ot) && (yK[FF] = pF, console.warn(`${eW} ${jF}`), !0)
    }

    function Aq(FF) {
      const {
        input: jF,
        net: pF,
        worker: HF
      } = FF.rings, oF = FF.optionsDropped, vF = jF.dropped + oF + pF.dropped + HF.dropped + RK;
      vF !== JK && Bq("dropped", `${vF} records dropped so far (input ${jF.dropped}, options ${oF}, net ${pF.dropped}, worker ${HF.dropped}, net-out ${RK})`) && (JK = vF)
    }

    function Uq() {
      var FF, jF;
      const pF = (0, yH.f)();
      if (null === pF) return null;
      const HF = (0, XH.q)(pF);
      return {
        ...HF,
        horizontal: Math.min(HF.horizontal, null !== (FF = null === (jF = dt) || void 0 === jF ? void 0 : jF.shedDistanceInUse()) && void 0 !== FF ? FF : 1 / 0)
      }
    }
    const eq = new WeakSet;

    function Gq(FF) {
      var jF, pF;
      return {
        samples: PK ? tz : null,
        sunShadows: FF,
        renderDistance: null !== (jF = null === (pF = Uq()) || void 0 === pF ? void 0 : pF.horizontal) && void 0 !== jF ? jF : null
      }
    }

    function Sq(FF) {
      QK = FF, (0, JH.M)()
    }

    function wq() {
      var FF, jF, pF;
      const HF = Uq();
      return {
        ...null === (FF = dt) || void 0 === FF ? void 0 : FF.pageKillSnapshot(),
        renderDistance: null !== (jF = null === HF || void 0 === HF ? void 0 : HF.horizontal) && void 0 !== jF ? jF : null,
        renderDistanceVertical: null !== (pF = null === HF || void 0 === HF ? void 0 : HF.vertical) && void 0 !== pF ? pF : null,
        chunkCap: Bt,
        budgetBasis: At,
        renderBackend: (0, mv.D)(),
        adPreload: mK,
        ...(0, RH.c)(QK)
      }
    }

    function cq() {
      var FF, jF, pF, HF;
      if (null === dt) return {};
      const oF = null !== (FF = null === (jF = Kz) || void 0 === jF ? void 0 : jF.canvas) && void 0 !== FF ? FF : null;
      return {
        ...dt.pageKillSnapshot(),
        renderBackend: (0, mv.D)(),
        canvasW: null !== (pF = null === oF || void 0 === oF ? void 0 : oF.width) && void 0 !== pF ? pF : null,
        canvasH: null !== (HF = null === oF || void 0 === oF ? void 0 : oF.height) && void 0 !== HF ? HF : null,
        canvasMP: null === oF ? null : Math.round(oF.width * oF.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === oF ? null : tz
      }
    }

    function uq(FF) {
      var jF;
      console.info(`${eW} wasm memory at the session's end`, FF.details());
      const {
        wasmMainMiB: pF,
        wasmWorkersMiB: HF,
        peakStoredChunks: oF
      } = FF.pageKillSnapshot(), vF = navigator.deviceMemory;
      (0, Sp.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: pF,
        wasmWorkersMiB: HF,
        peakStoredChunks: oF
      }, {
        client: "wasm",
        renderBackend: null !== (jF = (0, mv.D)()) && void 0 !== jF ? jF : "none",
        os: (0, DH.getOperatingSystem)(),
        deviceMemory: String(null !== vF && void 0 !== vF ? vF : "unreported")
      })
    }

    function rq(FF, jF) {
      if (!FF.isStopped) try {
        jF()
      } catch (pF) {
        FF.crash(Gp.z, pF)
      }
    }

    function kq() {
      return xt ??= pF.e(88).then((() => pF(56064))).catch((FF => {
        throw xt = null, FF
      })), xt
    }
    async function Pq() {
      const {
        createWorldgenWorker: FF,
        worldgenWorkerReady: jF
      } = await kq();
      return await jF(), FF
    }

    function Nq(FF) {
      var jF;
      null === (jF = xt) || void 0 === jF || jF.then(FF, (() => {}))
    }

    function Fg() {
      return performance.now() - Math.max(KK, zK) >= vt
    }

    function jg(FF) {
      const jF = document.hidden || CK ? "all" : "budget";
      CK = !0;
      const pF = Dq(FF, !1, jF);
      var HF;
      pF && (Aq(FF), null === (HF = dt) || void 0 === HF || HF.afterFrame());
      return pF
    }

    function pg(FF) {
      FF.isStopped || 0 === FF.rings.net.cursor || Fg() && !jg(FF) || FF.rings.net.cursor > 0 && performance.now() - zK >= vt / 2 && function(FF) {
        qK ??= setTimeout((() => {
          qK = null, pg(FF)
        }), vt)
      }(FF)
    }

    function Hg(FF, jF) {
      return async function(FF, jF, pF) {
        let {
          stop: HF,
          stillWanted: oF,
          beforeReload: vF
        } = pF;
        const WF = await (0, Vo.j)(FF, {
          stillWanted: oF,
          beforeReload: async () => {
            HF(), await Promise.all([(0, gH.flushCrashReports)(qj.d), null === vF || void 0 === vF ? void 0 : vF()])
          },
          reload: qj.h
        });
        return WF || jF(), WF
      }(FF, jF, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Eq
      })
    }
    let og = !1;

    function vg() {
      return og = !0, async function(FF, jF, HF) {
        const {
          gamePackSource: oF
        } = await pF.e(131).then((() => pF(43665)));
        await Kq.packStep(FF, ((pF, vF) => pF.packForGame(FF, oF(jF), vF, HF)), HF)
      }(...arguments)
    }

    function Wg(FF) {
      ! function(FF, jF) {
        FF((FF => {
          null === FF || void 0 === FF || FF.subscribe((FF => {
            let {
              pack: pF,
              gameSource: HF
            } = FF;
            jF(null === HF || null === pF ? null : {
              pack: pF,
              source: "" === HF ? null : HF
            })
          }))
        }))
      }(vq, FF)
    }
    let tg = !1,
      Kg = null,
      zg = !1,
      Cg = !1;

    function qg() {
      var FF;
      tg || (tg = !0, Xj = (FF, jF) => (0, Zj.v)(yj.h.get().getCurrentLanguageCode(), FF, jF), Sz("play", zj), (0, gF.m)(new Og), tF.gameBridge.attach(NF), yg().catch((() => {})), (0, GF.q)((FF => {
        Dj(FF.setTextHost)
      })), FF = lg, wK.add(FF), function(FF) {
        for (const jF of jK) FF(jF);
        pK.add(FF)
      }((FF => {
        ig(gg[FF])
      })))
    }
    const gg = {
      booted: vF.j.INITIALISE_NOA,
      texturesIn: vF.j.REGISTRATION,
      modelsIn: vF.j.SETUP_LIFEFORMS
    };

    function ig(FF) {
      KF.l.Hq("matchmakeAndPlayStepCompleted", {
        step: FF,
        totalSubSteps: 1
      })
    }

    function lg(FF) {
      if (!zg) return;
      const {
        gameNameWithVariation: jF,
        lobbyName: pF
      } = (0, gF.b)();
      if (FF.code === HF.e.serverUpdating.code) return (new Og).leaveLive(), void Zg(jF, pF);
      dF.e.leftGame(jF, FF.code), KF.l.Hq("unwantedLeftGame", {
        reason: sg(FF),
        requiresRefresh: FF.requiresRefresh,
        canReconnect: null !== FF.reconnect,
        automaticallyReconnect: FF.reconnecting,
        canPlayAgain: FF.canPlayAgain,
        gameNameWithVariation: jF,
        lobbyName: pF
      }), (new Og).leaveLive()
    }

    function sg(FF) {
      return null !== FF.reasonKey ? {
        translationKey: FF.reasonKey
      } : "gameOrPluginKick" === FF.name ? (0, Ij.b)(FF.reason) : `You have disconnected from the server.\n${FF.reason}`
    }

    function Zg(FF, jF) {
      var HF;
      HF = (0, zF.B)(FF, jF), Promise.resolve().then((() => pF(1730))).then((FF => {
        let {
          navigatePreserveSearch: jF
        } = FF;
        jF(HF)
      })).catch((FF => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", FF), (0, qj.e)(HF)
      }))
    }

    function yg() {
      return Kg ??= Promise.all([pF.e(89), pF.e(93), pF.e(90), pF.e(91), pF.e(92), pF.e(112), pF.e(109), pF.e(319), pF.e(222), pF.e(292), pF.e(259), pF.e(245), pF.e(58)]).then((() => pF(43624))).then((FF => {
        try {
          FF.attachPlayGameSources()
        } catch (jF) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", jF),
            function(FF) {
              Xt.then((jF => {
                null === jF || jF.isStopped || dz ? console.warn(`${eW} the play sources threw as they attached, after the client stopped`, FF) : dq({
                  site: cW,
                  error: FF,
                  header: null
                }, ht)
              }))
            }(jF), jF
        }
      }), (FF => {
        throw Kg = null, new GF.e(FF)
      })), Kg
    }
    async function Jg(FF, jF) {
      qg(), og = !0, zg = !0;
      let pF = {
          place: FF.place,
          matchedAt: FF.matchedAt
        },
        WF = FF.place.gameNameWithVariation;
      const tF = (0, qF.g)();
      let KF = null;
      const zF = await rz({
        matchmake: async () => {
          let jF = pF;
          if (pF = null, null === jF) {
            const pF = await FF.rematch();
            if (pF.isError()) throw KF = pF.asError().forward(), new Error(pF.asError().message);
            jF = {
              place: pF.getValue(),
              matchedAt: performance.now()
            }
          }
          WF = jF.place.gameNameWithVariation, await (0, sF.b)();
          return {
            target: await (0, Hj.g)(FF.userContext, jF.place, Wq(), tF),
            matchedAt: jF.matchedAt,
            freshMs: Hj.e
          }
        },
        pageReady: yg,
        onFailure: (FF, jF) => {
          null === KF && function(FF, jF) {
            (0, gH.reportPageJoinFailure)(FF, ht, jF)
          }(FF, {
            sinceJoinStartMs: jF,
            game: WF
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => FF.userContext.invalidateTrafficCode(),
        signal: jF
      });
      switch (zF.kind) {
        case "joined":
          if (tF) {
            setTimeout((() => {
              fF.ready()
            }), 0);
            const {
              game: FF
            } = zF;
            (0, qF.q)((() => {
              FF.endJoinAd() && ((0, lF.v)(), fF.adEnded())
            }))
          }
          return Cg || (Cg = !0, (0, VF.c)()), zg ? (ig(vF.j.CONNECT_TO_GAME_SERVER), ig(vF.j.SHADER_PACK), function() {
            var FF, jF;
            return null !== (FF = null === (jF = FK) || void 0 === jF ? void 0 : jF.runsInJoinedGame()) && void 0 !== FF && FF
          }() && (0, aF.d)(FF.userContext, WF).catch((FF => {
            console.error("Failed to report the shader pack session", FF)
          })), function() {
            const FF = function() {
              var FF, jF;
              return null !== (FF = null === (jF = FK) || void 0 === jF ? void 0 : jF.couldntRunInJoinedGame()) && void 0 !== FF ? FF : null
            }();
            null !== FF && (0, aF.c)(FF)
          }(), oF.e.value(void 0)) : bg("The server ended the game as it joined");
        case "failed":
          if (!zF.reloading) {
            if (null !== KF) return KF;
            if ((zF.error instanceof jj.k || zF.error instanceof jj.b) && zF.error.code === HF.e.serverUpdating.code) {
              if (jF.aborted) return bg("Left the game while it loaded");
              const {
                gameNameWithVariation: FF,
                lobbyName: pF
              } = (0, gF.b)();
              return Zg(FF, pF), bg("The server is updating")
            }
            return zF.error instanceof Cj.c ? oF.e.errorWithCode(zF.error.messageKey, vF.j.SHADER_PACK, {
              severity: "medium"
            }) : oF.e.errorWithCode(function(FF) {
              if (FF instanceof jj.w || FF instanceof AF.e) return FF.message;
              if (Rg(FF)) return (0, Fj.h)(FF.code, FF.serverText);
              return Fj.c
            }(zF.error), vF.j.CONNECT_TO_GAME_SERVER, {
              error: Dg(zF.error) ? zF.error : void 0,
              severity: hg(zF.error),
              gameServerUnreachable: (0, pj.e)(zF.error),
              joinFailure: (0, pj.i)(zF.error),
              rematch: (0, nF.c)(zF.error),
              gameRefused: (0, BF.e)(zF.error)
            })
          }
          return bg("Reloading into the new build");
        case "stopped":
          return bg("The game client stopped, and shows why");
        case "xF":
          return bg("Left the game while it loaded")
      }
    }

    function Rg(FF) {
      return FF instanceof jj.k || FF instanceof jj.b && "attach" !== FF.stage
    }

    function Dg(FF) {
      return !(FF instanceof jj.w) && !Rg(FF) && void 0 === (0, pj.e)(FF)
    }

    function hg(FF) {
      return Rg(FF) ? FF instanceof jj.b && (0, Fj.d)(FF.code).requiresRefresh ? "medium" : "low" : Dg(FF) || FF instanceof jj.w ? "medium" : "low"
    }

    function bg(FF) {
      return oF.e.errorWithCode(FF, vF.j.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        xF: !0
      })
    }
    class Og {
      leave(FF) {
        if ((0, UF.b)()) {
          var jF, pF;
          if ((0, WF.b)()) return;
          (0, iF.e)(!0 === (null === (jF = (0, UF.n)()) || void 0 === jF || null === (pF = jF.currentViewer) || void 0 === pF ? void 0 : pF.unsavedChanges), FF)
        } else this.leaveLive()
      }
      leaveLive() {
        var FF;
        og && (null === (FF = Wq()) || void 0 === FF || FF.endGamePack());
        if (!zg) return;
        zg = !1, (0, EF.f)();
        try {
          var jF;
          null === (jF = (0, GF.p)()) || void 0 === jF || jF.clearWasmCameraScreen()
        } catch (HF) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", HF)
        }
        const {
          gameNameWithVariation: pF
        } = (0, gF.b)();
        try {
          qC()
        } finally {
          (0, gF.q)({
            websocketUrl: null
          }), KF.l.Hq("leaveGame", {
            gameNameWithVariation: pF
          }), (0, CF.P)()
        }
      }
      isReplay() {
        return (0, UF.b)()
      }
    }
  },
  43562: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      f: () => HF,
      i: () => tF,
      m: () => WF
    });
    const HF = 12e4,
      oF = 3e4,
      vF = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: FF => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", FF), () => {
          document.removeEventListener("visibilitychange", FF)
        })
      };

    function WF(FF) {
      return `it sent no start within ${Math.round(FF)} ms`
    }
    class tF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vF;
        this.timeoutMs = FF, this.onTimeout = jF, this.now = pF, this.visibility = HF, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = HF.listen((() => {
          this.onVisibility()
        })), HF.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const FF = this.step;
        return null === FF ? 0 : Math.min(this.now() - FF.at, FF.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const FF = this.timeoutMs - this.counted;
        if (FF <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const jF = Math.min(FF, 5e3);
        this.step = {
          at: this.now(),
          ms: jF
        }, this.arm(jF, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(FF, jF) {
        this.timer = setTimeout((() => {
          this.timer = null, jF()
        }), FF)
      }
    }
  },
  42229: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF
    });
    var HF = pF(362),
      oF = pF(1200);
    const vF = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      WF = new Set(["creativeFlat", "skyGrid"]);

    function tF(FF) {
      const jF = (0, HF.Yb)(FF);
      return "greenville" === jF ? !(0, HF.Tb)(FF) : "classic" !== jF ? vF.has(jF) : !(0, oF.k)(FF) && !WF.has((0, HF.Tb)(FF))
    }
  },
  40038: (FF, jF, pF) => {
    function HF(FF) {
      return "string" !== typeof FF || 2 !== FF.length && ":" !== FF[2] ? null : FF[0] + FF[1]
    }
    pF.d(jF, {
      B: () => yF,
      e: () => JF,
      g: () => mF,
      k: () => XF,
      m: () => MF,
      n: () => tF,
      o: () => WF,
      p: () => vF,
      t: () => IF,
      v: () => QF,
      y: () => KF,
      z: () => RF
    });
    const oF = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function vF(FF) {
      if (function(FF) {
          for (let jF = 0; jF < oF.length; jF++)
            if (FF === oF[jF]) return !0;
          return !1
        }(FF)) return !1;
      const jF = HF(FF);
      return "op" === jF || "ep" === jF || "wi" === jF || "pp" === jF || "fp:call" === FF || "fp:t" === FF
    }

    function WF(FF) {
      return "fp" === HF(FF) && !vF(FF)
    }

    function tF(FF) {
      if ("string" !== typeof FF) return !1;
      return "o" === FF[0] && "p" === FF[1] && (2 === FF.length || ":" === FF[2]) || "fp:call" === FF || "2" === FF || "t" === FF || "a" === FF
    }

    function KF(FF, jF) {
      return `~${function(FF){return FF.length<2?FF:":"===FF[1]?FF[0]:FF[0]+FF[1]}(jF)}~${FF}`
    }
    const zF = 200;

    function CF(FF) {
      let jF = FF.length - 1;
      for (let pF = 0; pF < 2; pF++) {
        const pF = jF;
        for (; jF >= 0 && FF[jF] >= "0" && FF[jF] <= "9";) jF--;
        if (jF < 0 || jF === pF || ":" !== FF[jF]) return -1;
        jF--
      }
      return jF + 1
    }

    function qF(FF) {
      return "unknown" === FF || CF(FF) >= 0
    }

    function gF(FF, jF) {
      return FF[jF] >= "\ud800" && FF[jF] <= "\udbff" && jF + 1 < FF.length && FF[jF + 1] >= "\udc00" && FF[jF + 1] <= "\udfff" ? 2 : 1
    }

    function iF(FF, jF, pF) {
      return 2 === pF ? 4 : FF[jF] <= "\x7f" ? 1 : FF[jF] <= "\u07ff" ? 2 : 3
    }

    function lF(FF, jF, pF) {
      let HF = 0;
      for (; HF < jF;) {
        const jF = gF(FF, HF),
          oF = iF(FF, HF, jF);
        if (oF > pF) break;
        pF -= oF, HF += jF
      }
      return HF
    }

    function sF(FF, jF) {
      let pF = jF + 8;
      if (jF < FF.length && "-" === FF[jF]) pF = jF + 1;
      else
        for (let HF = jF; HF < pF; HF++)
          if (HF >= FF.length || !(FF[HF] >= "0" && FF[HF] <= "9" || FF[HF] >= "a" && FF[HF] <= "f")) return -1;
      return pF < FF.length && " " === FF[pF] ? pF + 1 : -1
    }

    function ZF(FF, jF) {
      const pF = sF(FF, jF),
        HF = pF < 0 ? -1 : sF(FF, pF);
      return HF < 0 ? null : {
        script: pF,
        where: HF
      }
    }

    function yF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof FF) return "t";
      const pF = ZF(FF, 0);
      if (null === pF || FF.length - pF.where > zF) return "t";
      let HF = "";
      for (let zF = pF.where; zF < FF.length; zF++) HF += FF[zF];
      if (!qF(HF)) return "t";
      let oF = 2;
      for (let zF = 0; zF < FF.length;) {
        const jF = gF(FF, zF);
        oF += iF(FF, zF, jF), zF += jF
      }
      if (oF <= jF) return `t ${FF}`;
      const vF = CF(FF),
        WF = jF - 2 - (FF.length - vF);
      if (WF < pF.where) return "t";
      const tF = lF(FF, vF, WF);
      let KF = "t ";
      for (let zF = 0; zF < tF; zF++) KF += FF[zF];
      for (let zF = vF; zF < FF.length; zF++) KF += FF[zF];
      return KF
    }
    const JF = 62;

    function RF(FF) {
      let jF = "so:";
      const pF = lF(FF, FF.length, JF - jF.length);
      for (let HF = 0; HF < pF; HF++) jF += FF[HF];
      return jF
    }
    const DF = "BABYLON ",
      hF = "DECODE ",
      bF = "BABYLON@ ",
      OF = "BABYLON~ ",
      YF = "BABYLON~@ ";

    function XF(FF) {
      return RF(DF + FF)
    }

    function QF(FF) {
      return RF(OF + FF)
    }

    function mF(FF, jF) {
      return RF(bF + FF + " " + jF)
    }

    function IF(FF, jF) {
      return RF(YF + FF + " " + jF)
    }

    function MF(FF) {
      return RF(hF + FF)
    }
  },
  43486: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    const HF = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  },
  41141: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = pF(2530);
    const oF = ["none", "idle", "now"];

    function vF() {
      const FF = () => (0, HF.A)();
      return {
        memoryBytes: () => (0, HF.t)().buffer.byteLength,
        reserveUpFront: jF => FF().nq(jF),
        reserveAhead: jF => FF().dq(jF),
        setCeiling: jF => {
          FF().Bq(jF)
        },
        lowWater: () => oF[FF().Eq()] ?? "none",
        stats: () => function(FF) {
          const jF = new Uint32Array((0, HF.t)().buffer, FF, 17),
            pF = FF => jF[FF] ?? 0,
            oF = FF => ({
              upFront: pF(FF),
              ahead: pF(FF + 1),
              onDemandInFrame: pF(FF + 2),
              onDemand: pF(FF + 3)
            });
          return {
            memoryBytes: pF(0),
            initialBytes: pF(1),
            liveBytes: pF(2),
            peakLiveBytes: pF(3),
            headroomBytes: pF(4),
            unusedBytes: pF(5),
            ceilingBytes: pF(6),
            reservesRefused: pF(7),
            grows: oF(8),
            grownBytes: oF(12),
            allocationsRefused: pF(16)
          }
        }(FF().Aq()),
        takeBallast: () => FF().Uq(),
        takePressure: () => FF().eq()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);