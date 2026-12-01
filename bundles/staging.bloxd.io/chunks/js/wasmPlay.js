export const id = 80;
export const ids = [80];
export const modules = {
  42214: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      e: () => sr
    });
    const pr = "The world isn't loaded, so no blocks can be seen.",
      sr = "The world isn't loaded, so nothing in it can be seen."
  },
  5927: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr
    });
    var pr = tr(26),
      sr = tr(33),
      Kr = tr(1429),
      Cr = tr(4217);
    const br = 3e4,
      kr = 1e3;

    function Sr() {
      return "visible" === document.visibilityState && "inGame" === pr.d.get("gameState") && (0, Kr.y)()
    }

    function Rr(rr, Lr) {
      (0, Cr.u)() || function(rr, Lr, tr) {
        let pr = 0;
        const sr = setInterval((() => {
          Lr() && (pr += kr, pr >= rr && (clearInterval(sr), tr()))
        }), kr)
      }(br, Sr, (() => {
        Lr().then((() => {
          rr(`saved for the player after ${br/1e3} s of play`), (0, Cr.H)(), sr.l.qN("chat", {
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
  35785: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return 0 === rr.length ? 0 : rr[Math.min(rr.length - 1, Math.floor(Lr * rr.length))]
    }

    function sr(rr) {
      return rr.toFixed(1)
    }
    tr.d(Lr, {
      b: () => sr,
      e: () => pr
    })
  },
  40184: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      d: () => Rr,
      e: () => xr,
      i: () => wr,
      m: () => vr
    });
    var pr = tr(5927),
      sr = tr(35785),
      Kr = tr(4217);
    const Cr = 20,
      br = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "Ky", "jobMs"];

    function kr(rr) {
      return [...rr].sort(((rr, Lr) => rr - Lr))
    }
    const Sr = [];

    function Rr(rr, Lr, tr) {
      return `${rr},${Lr},${tr}`
    }
    class Nr {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(rr, Lr) {
        var tr;
        const pr = null !== (tr = this.pending.get(rr)) && void 0 !== tr ? tr : [];
        pr.push({
          editAt: Lr,
          meshJobId: 0
        }), this.pending.set(rr, pr)
      }
      frame(rr) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, rr - this.lastFrameAt)), this.lastFrameAt = rr, this.frames++, rr - this.windowStart >= 1e3 && this.summarise(rr)
      }
      sent(rr, Lr, tr, pr, sr, Kr, Cr) {
        this.jobs.set(Lr, {
          sentAt: Cr,
          receivedAt: 0,
          ahead: tr,
          inFlight: pr,
          Ky: sr,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, tr), this.maxCapacity = Math.max(this.maxCapacity, sr);
        for (const kr of null !== (br = this.pending.get(rr)) && void 0 !== br ? br : []) {
          var br;
          Kr.includes(kr.meshJobId) || (kr.meshJobId = Lr)
        }
      }
      received(rr, Lr, tr) {
        const pr = this.jobs.get(rr);
        void 0 !== pr && (this.roundTrips.push(tr - pr.sentAt), pr.receivedAt = tr, pr.jobMs = Lr)
      }
      failed(rr) {
        this.jobs.delete(rr)
      }
      reassign(rr, Lr, tr) {
        this.jobs.delete(Lr);
        for (const sr of null !== (pr = this.pending.get(rr)) && void 0 !== pr ? pr : []) {
          var pr;
          sr.meshJobId === Lr && (sr.meshJobId = tr)
        }
      }
      applied(rr, Lr, tr) {
        const pr = this.jobs.get(Lr);
        this.jobs.delete(Lr), void 0 !== pr && this.show(rr, pr, tr, (rr => rr.meshJobId === Lr))
      }
      emptied(rr, Lr) {
        const tr = {
          sentAt: Lr,
          receivedAt: Lr,
          ahead: 0,
          inFlight: 0,
          Ky: 0,
          jobMs: 0
        };
        this.show(rr, tr, Lr, (() => !0))
      }
      show(rr, Lr, tr, pr) {
        const sr = this.pending.get(rr);
        if (!sr) return;
        const Kr = sr.filter((sr => !pr(sr) || (this.record(rr, sr.editAt, Lr, tr), !1)));
        Kr.length > 0 ? this.pending.set(rr, Kr) : this.pending.delete(rr)
      }
      jN(rr) {
        this.reported += rr, this === qr && this.reported >= Cr && null !== Br && (Br(), Br = null)
      }
      record(rr, Lr, tr, pr) {
        const sr = {
          totalMs: pr - Lr,
          slotMs: tr.sentAt - Lr,
          workerMs: tr.receivedAt - tr.sentAt,
          applyMs: pr - tr.receivedAt,
          ahead: tr.ahead,
          inFlight: tr.inFlight,
          Ky: tr.Ky,
          jobMs: tr.jobMs
        };
        if (this.edits[this.nextEdit] = sr, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(sr.totalMs), this.jN(1), sr.totalMs < 100 || ++this.outliers > 5) return;
        const Cr = rr => Math.round(rr);
        (0, Kr.o)("remesh", `slow edit (${rr}) shown in ${Cr(sr.totalMs)} ms: slot ${Cr(sr.slotMs)}, worker ${Cr(sr.workerMs)} (${sr.ahead} ahead, ${sr.inFlight}/${sr.Ky} in flight; job ${Cr(sr.jobMs)}), apply ${Cr(sr.applyMs)}`)
      }
      summarise(rr) {
        const Lr = (rr - this.windowStart) / 1e3;
        for (const [tr, pr] of this.pending) {
          const Lr = pr.filter((Lr => rr - Lr.editAt <= 1e4));
          this.gaveUp += pr.length - Lr.length, this.jN(pr.length - Lr.length), Lr.length > 0 ? this.pending.set(tr, Lr) : this.pending.delete(tr)
        }
        for (const [tr, pr] of this.jobs) rr - pr.sentAt > (pr.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(tr);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const rr = kr(this.roundTrips),
            tr = kr(this.windowEdits),
            pr = Math.max(0, this.outliers - 5);
          (0, Kr.o)("remesh", `${Math.round(this.frames/Lr)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,sr.e)(rr,.5))} max ${Math.round((0,sr.e)(rr,1))} ms | ${tr.length} edits shown, p50 ${Math.round((0,sr.e)(tr,.5))} max ${Math.round((0,sr.e)(tr,1))} ms${pr>0?`, ${pr} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = rr, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const rr = br.map((rr => {
          const Lr = kr(this.edits.map((Lr => Lr[rr])));
          return `${rr}: p50 ${Math.round((0,sr.e)(Lr,.5))} p90 ${Math.round((0,sr.e)(Lr,.9))} max ${Math.round((0,sr.e)(Lr,1))}`
        }));
        return [`${this.edits.length} edits`, ...rr].join("\n")
      }
      dump() {
        const rr = this.edits.map((rr => br.map((Lr => Math.round(10 * rr[Lr]) / 10)).join(",")));
        return [this.stats(), br.join(","), ...rr].join("\n")
      }
    }
    class yr {
      constructor(rr, Lr) {
        this.log = rr, this.My = Lr
      }
      edit(rr, Lr, tr) {
        const [pr, sr, Kr] = this.My.hN.YKr(rr, Lr, tr), Cr = this.My.hN.oa.Oa(pr, sr, Kr);
        Cr && Cr.Wa && this.log.edit(Rr(pr, sr, Kr), performance.now())
      }
      sent(rr, Lr, tr, pr, sr) {
        this.log.sent(Rr(rr.i, rr.j, rr.k), Lr, tr, pr, sr, Sr, performance.now())
      }
      received(rr) {
        this.log.received(rr.meshJobId, rr.jobMs, performance.now())
      }
      failed(rr) {
        this.log.failed(rr)
      }
      applied(rr, Lr) {
        this.log.applied(Rr(rr.i, rr.j, rr.k), Lr, performance.now())
      }
    }
    let qr = null,
      Br = null,
      ar = !1,
      er = null;

    function Zr() {
      return new Promise((rr => {
        null !== qr && qr.reported >= Cr ? rr() : Br = rr
      }))
    }

    function vr() {
      const rr = new Nr;
      return qr = rr, (0, Kr.l)("remesh", (() => rr.dump())), (0, Kr.e)("remeshStats", (() => {
        console.log(rr.stats())
      })), ar || (ar = !0, (0, pr.e)((rr => {
        (0, Kr.o)("remesh", rr)
      }), Zr)), rr
    }

    function wr(rr) {
      const Lr = vr();
      er = new yr(Lr, rr), rr.FY.meshProbe = er, rr.on("beforeRender", (() => {
        Lr.frame(performance.now())
      }))
    }

    function xr(rr, Lr, tr) {
      var pr;
      null === (pr = er) || void 0 === pr || pr.edit(rr, Lr, tr)
    }
  },
  35811: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    const pr = new Set(["chunkBorders"])
  },
  38957: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      c: () => pr
    });
    const pr = 3,
      sr = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  36017: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => sr,
      k: () => Nr
    });
    var pr = tr(1781);

    function sr(rr) {
      var Lr;
      return {
        ...br.store,
        yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
      }
    }
    const Kr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Cr = {
        ...Kr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      br = {
        player: Kr,
        store: Cr,
        showcase: {
          ...Cr,
          target: [0, 1.9, 0]
        }
      };

    function kr(rr, Lr) {
      rr instanceof Promise ? rr.then(Lr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Lr(rr)
    }
    class Sr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Lr;
        this.view = rr, null === (Lr = this.opened) || void 0 === Lr || Lr.show(rr)
      }
      resize(rr, Lr) {
        var tr;
        this.size = {
          width: rr,
          height: Lr
        }, null === (tr = this.opened) || void 0 === tr || tr.resize(rr, Lr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Lr) {
        var tr;
        null === (tr = this.opened) || void 0 === tr || tr.setCosmetic(rr, Lr)
      }
      setNametag(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setNametag(rr)
      }
      playEmote(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.playEmote(rr)
      }
      setOrbit(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Lr;
        await this.ready, await (null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        this.size = tr, null === (rr = this.opened) || void 0 === rr || rr.resize(...tr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const Nr = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(rr) {
        this.host = rr
      }
      setDefaultHost(rr) {
        this.makeDefault = rr
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(rr) {
        return new Sr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new Sr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new Sr(this.current().openMobLineup(rr))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Lr) {
        return new Rr(this.current().openCharacter(rr, Lr))
      }
    }
  },
  41630: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Nr,
      h: () => yr
    });
    var pr = tr(160),
      sr = tr(183),
      Kr = tr(1707),
      Cr = tr(2039),
      br = tr(1716),
      kr = tr(38690),
      Sr = tr(713),
      Rr = tr(4158);

    function Nr(rr) {
      (0, Cr.reportClientError)("matchmake_failed", rr, pr.n[pr.n.SHADER_PACK])
    }
    async function yr(rr, Lr) {
      var tr;
      const pr = null === (tr = await Rr.shaderPackPage.preload()) || void 0 === tr ? void 0 : tr.listing,
        Cr = (0, kr.c)();
      pr && null !== Cr && await br.c.reportShaderPackSession(rr, {
        packId: pr.packId,
        sourceHash: pr.sourceHash,
        game: (0, Kr.g)(Lr, sr.x, "other"),
        playSessionId: Cr,
        visitSessionId: (0, Sr.getVisitSessionId)()
      })
    }
  },
  35871: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr
    });
    var pr = tr(1446);

    function sr() {
      var rr, Lr;
      return null !== (rr = null === (Lr = screen.orientation) || void 0 === Lr ? void 0 : Lr.type) && void 0 !== rr ? rr : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Kr = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && sr() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = sr(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, pr.Xa)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const rr of this.resizers) rr()
          }
        }), 1e3)
      }
      heldSizer(rr) {
        let Lr = !1;
        return () => {
          if (Lr && this.isHeld()) return null;
          const tr = rr();
          return Lr ||= null !== tr, tr
        }
      }
      onRelease(rr) {
        return this.resizers.add(rr), () => {
          this.resizers.delete(rr)
        }
      }
    }
  },
  10402: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      e: () => sr
    });
    let pr = Promise.resolve();

    function sr(rr) {
      pr = rr
    }

    function Kr() {
      return pr
    }
  },
  43582: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => Sr,
      i: () => kr
    });
    var pr = tr(2017);
    const sr = 33177600,
      Kr = 3e4;
    let Cr = !1;

    function br(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: br = 1,
        type: kr = "image/png",
        quality: Sr
      } = pr;
      return rr.DN() ? Cr ? Promise.reject(new Error("A screenshot is already being taken")) : (Cr = !0, new Promise(((pr, Rr) => {
        let Nr, yr = 2,
          qr = null;
        const Br = () => {
          var Lr;
          Cr = !1, null === (Lr = qr) || void 0 === Lr || Lr(), clearTimeout(Nr);
          try {
            rr.restoreSize()
          } catch (tr) {
            console.error("A screenshot couldn't size the canvas back", tr)
          }
        };
        Nr = setTimeout((() => {
          Br(), Rr(new Error("No frame was drawn to capture"))
        }), Kr);
        try {
          const pr = function(rr, Lr, tr) {
            const pr = Math.max(1, rr),
              Kr = Math.max(1, Lr),
              Cr = Math.min(1, tr / Math.max(pr, Kr), Math.sqrt(sr / (pr * Kr)));
            return {
              width: Math.max(1, Math.floor(pr * Cr)),
              height: Math.max(1, Math.floor(Kr * Cr))
            }
          }(Lr, tr, rr.maxTextureSize);
          rr.resize(pr.width, pr.height, br * pr.width / Math.max(1, Lr))
        } catch (ar) {
          return Br(), void Rr(ar)
        }
        qr = rr.onFrameDrawn((() => {
          if (yr--, yr > 0) return;
          const {
            canvas: Lr
          } = rr, tr = {
            width: Lr.width,
            height: Lr.height
          };
          try {
            "toBlob" in Lr ? Lr.toBlob((rr => {
              rr ? pr({
                blob: rr,
                ...tr
              }) : Rr(new Error("The canvas gave no image"))
            }), kr, Sr) : Lr.convertToBlob({
              type: kr,
              quality: Sr
            }).then((rr => {
              pr({
                blob: rr,
                ...tr
              })
            }), Rr)
          } catch (ar) {
            Rr(ar)
          } finally {
            Br()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function kr(rr) {
      return rr.DN() ? new Promise(((Lr, tr) => {
        let pr;
        const sr = rr.onFrameDrawn((() => {
          sr(), clearTimeout(pr), createImageBitmap(rr.canvas).then(Lr, tr)
        }));
        pr = setTimeout((() => {
          sr(), tr(new Error("No frame was drawn to take"))
        }), Kr)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Sr(rr, Lr, tr) {
      try {
        const sr = await br(rr, Lr, tr);
        (0, pr.b)(sr.blob, `bloxd-screenshot-${sr.width}x${sr.height}-${Date.now()}.png`)
      } catch (sr) {
        console.error("Error taking screenshot:", sr)
      }
    }
  },
  39917: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr
    });
    const pr = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  41543: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(375),
      sr = tr(144),
      Kr = tr(50);

    function Cr() {
      Kr.h.setItem(pr.Fb, Kr.h.getItem(pr.Fb) + 1), (0, sr.is99NightsCrazyGamesBundle)() && Kr.h.setItem(pr.Eb, Kr.h.getItem(pr.Eb) + 1)
    }
  },
  35840: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      g: () => sr
    });
    let pr = null;

    function sr() {
      pr = performance.now()
    }

    function Kr() {
      return pr
    }
  },
  43493: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => Tr,
      D: () => Dr,
      F: () => Qr,
      G: () => Wr,
      J: () => Fr,
      M: () => Jr,
      P: () => Yr,
      T: () => Xr,
      W: () => Ir,
      Y: () => nr,
      d: () => Mr,
      f: () => or,
      j: () => Hr,
      l: () => hr,
      m: () => Er,
      q: () => ur,
      u: () => Pr,
      x: () => ir
    });
    var pr = tr(1622),
      sr = tr(33),
      Kr = tr(1429),
      Cr = tr(3609),
      br = tr(6096),
      kr = tr(6067),
      Sr = tr(5012);
    let Rr, Nr = !1,
      yr = !1,
      qr = !1,
      Br = !1;
    const ar = 1300,
      er = 3e3;
    let Zr = 0,
      vr = !1,
      wr = !1,
      xr = 0;
    const jr = 2;
    let gr = !1,
      cr = !1;
    const lr = new Set,
      fr = new Set;

    function ur() {
      return Nr
    }

    function Hr() {
      return wr
    }

    function Er() {
      return cr
    }

    function Yr() {
      return (0, Kr.y)() && !cr
    }

    function Fr(rr) {
      let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (rr !== cr) {
        cr = rr;
        for (const rr of [...fr]) rr(cr);
        Lr && Ir()
      }
    }

    function ir(rr) {
      return fr.add(rr), () => {
        fr.delete(rr)
      }
    }

    function nr() {
      (0, br.i)(Cr.v.Menu, (0, Kr.y)() ? 0 : Cr.v.Menu)
    }

    function Dr() {
      wr = !1, xr = 0, nr(), Ir()
    }

    function Tr(rr) {
      return lr.add(rr), () => {
        lr.delete(rr)
      }
    }

    function Jr(rr) {
      yr = !1, rr !== Nr && (Nr = rr, Br = !1, clearTimeout(Rr), qr = !Nr && gr, Nr ? (vr = !1, wr = !1, xr = 0) : Yr() && !gr && (wr = !0), gr = !1, Nr && !Yr() && Gr(), Vr(), qr && Ir())
    }

    function Wr(rr) {
      rr !== vr && (vr = rr, rr || Ir())
    }

    function Pr() {
      yr = !1, Br || !0 !== (0, Sr.h)() || (Br = !0, clearTimeout(Rr), Rr = setTimeout(Or, ar))
    }

    function or() {
      return (!yr || performance.now() - Zr > er) && (yr = (0, kr.H)().lockPointer(), Zr = performance.now()), yr
    }

    function Or() {
      Ar() && dr() && or()
    }

    function Ar() {
      return Yr() && !Nr && !vr && !(0, pr.j)()
    }

    function dr() {
      return qr && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, Sr.b)()
    }

    function Ir() {
      Yr() ? Ar() && !wr && dr() && or() : Nr && !gr && Gr()
    }

    function Xr() {
      wr ? (0, Sr.d)() ? mr() : xr = jr : Ir()
    }

    function Mr() {
      xr > 0 && 0 === --xr && mr()
    }

    function hr() {
      xr = 0
    }

    function mr() {
      Ar() && !0 === (0, Sr.h)() && or()
    }

    function Gr() {
      gr = !0, (0, kr.H)().unlockPointer()
    }

    function Qr() {
      yr = !1, qr = !1, Br = !1, clearTimeout(Rr), vr = !1, wr = !1, xr = 0, gr = !1;
      const rr = Nr;
      Nr = !1, rr && Vr()
    }

    function Vr() {
      for (const rr of [...lr]) rr(Nr);
      sr.l.qN("pointerLockUpdate", Nr)
    }
  },
  43476: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      c: () => br,
      f: () => Nr,
      h: () => Sr,
      i: () => Cr,
      j: () => Rr,
      k: () => kr
    });
    let pr = null,
      sr = null,
      Kr = null;

    function Cr(rr) {
      pr = rr
    }

    function br() {
      return pr
    }

    function kr(rr) {
      sr = rr
    }

    function Sr() {
      return sr
    }

    function Rr(rr) {
      Kr = rr
    }

    function Nr() {
      return Kr
    }

    function yr() {
      var rr, Lr;
      return !0 === (null === (rr = sr) || void 0 === rr || null === (Lr = rr.currentViewer) || void 0 === Lr ? void 0 : Lr.inPlayback)
    }
  },
  43418: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr
    });
    var pr = tr(42214),
      sr = tr(38957);

    function Kr(rr) {
      return {
        current: () => rr,
        watch: () => () => {}
      }
    }

    function Cr() {}
    const br = Object.freeze([0, 0, 0]),
      kr = {
        states: {
          health: Kr({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Kr({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Kr({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Kr({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Kr({}),
          creativeVisibility: Kr({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Kr(null),
          heldItemAim: Kr({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Kr(!1),
          gliderBoostFuel: Kr(0),
          flight: Kr({
            canFly: !1,
            flying: !1
          }),
          crafting: Kr({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Kr({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Kr({}),
          fullInventory: Kr(!1),
          crosshairTarget: Kr({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Kr(!0),
          freeCamera: Kr({
            allowed: !1,
            movesFly: !1
          }),
          replay: Kr(null),
          replayEdits: Kr(null),
          replayRecorder: Kr(sr.b),
          replayVideoExporting: Kr(!1)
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
          selectHotbarSlot: Cr,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Cr,
          setInventoryOpen: Cr,
          changeIronChestPasskey: Cr,
          dragReplayCamera: Cr,
          applyTemporaryThirdPerson: Cr,
          holdEmoteWheel: Cr,
          recordFlyingMiddleText: Cr,
          focusCrafting: Cr,
          craftRecipe: () => ({
            Xb: 0,
            lC: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Cr,
          setShopOpen: Cr,
          buyShopItem: Cr,
          lobbyManage: Cr,
          sendChatMessage: () => !1,
          ignorePlayer: Cr,
          reportPlayer: Cr,
          reportWorldCodeChat: Cr,
          requestDiscordReportKey: Cr,
          reportLobbyOrGame: Cr,
          playEmote: Cr,
          updateMyCosmetic: Cr,
          writeOnBoard: Cr,
          writeBook: Cr,
          writeNameTag: Cr,
          setCustomLobbyBlock: Cr,
          openIronChest: Cr,
          sendCodeCollab: Cr,
          clickCodeBlock: Cr,
          bindCustomButtonKeys: Cr,
          pressCustomButton: Cr,
          moveReplayFreecam: Cr,
          holdReplayFreecamVertical: Cr,
          respawn: Cr,
          wakeUp: Cr,
          requestLeaderboard: Cr,
          completeTask: Cr,
          setServerCookie: Cr,
          achievementRequest: Cr,
          answerUiRequest: Cr,
          chooseRewardedAd: Cr,
          setCameraZoom: Cr,
          setFreeCameraMovesFly: Cr,
          setBlockHighlight: Cr,
          setCrosshairInteractPrompt: Cr,
          setLookSensitivity: Cr,
          replayAction: Cr,
          setReplayPlaying: Cr,
          seekReplay: Cr,
          setReplayCameraMode: Cr,
          syncReplayCameraMode: Cr,
          setReplayCameraKeyframe: Cr,
          moveReplayCameraKeyframe: Cr,
          deleteReplayCameraKeyframes: Cr,
          setReplayPlaybackMark: Cr,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Cr,
          exportReplayVideo: Cr,
          toggleRecording: Cr,
          saveClip: Cr,
          setRecorderPrefs: Cr,
          setReplayViewerOpen: Cr
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => pr.b,
          worldCodeAiGameState: () => pr.e
        },
        lookups: {
          localPos: () => br,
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
  43427: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      f: () => Kr,
      i: () => sr
    });
    let pr = null;

    function sr(rr) {
      pr = rr
    }

    function Kr(rr) {
      pr === rr && (pr = null)
    }

    function Cr() {
      var rr;
      null === (rr = pr) || void 0 === rr || rr()
    }
  },
  38835: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr,
      f: () => yr,
      h: () => Zr,
      l: () => Sr
    });
    var pr = tr(26),
      sr = tr(3609),
      Kr = tr(3617),
      Cr = tr(3625),
      br = tr(3754),
      kr = tr(33);

    function Sr(rr, Lr) {
      return (!(0, Cr.d)() || 0 === rr && 0 === Lr) && (0, Kr.y)(sr.f.Joystick, 0, rr, Lr, 0)
    }
    const Rr = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Nr(rr) {
      return rr.classList.contains("TouchKeyHit") && qr() ? null : rr.firstElementChild
    }

    function yr(rr) {
      return rr.classList.contains("TouchKeyHit") && !rr.classList.contains("CanvasZone") ? {
        whole: !qr(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: Br(Nr(rr))
      }
    }

    function qr() {
      return document.documentElement.classList.contains(br.l)
    }

    function Br(rr) {
      return !(rr instanceof HTMLElement) || rr.offsetWidth <= 0 || rr.offsetHeight <= 0 ? null : {
        width: rr.offsetWidth,
        height: rr.offsetHeight
      }
    }

    function ar(rr, Lr) {
      const tr = rr => Math.min(65535, Math.round(4 * rr));
      return (tr(rr) | tr(Lr) << 16) >>> 0
    }

    function er(rr) {
      return {
        x: rr.left + rr.width / 2,
        y: rr.top + rr.height / 2,
        radius: Math.min(rr.width, rr.height) / 2
      }
    }
    const Zr = new class {
      constructor(rr) {
        this.write = rr, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Lr ? this.elements.set(rr, {
          element: Lr,
          hidden: tr
        }) : this.elements.delete(rr), this.measureOne(rr)
      }
      measure() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = rr.left, this.canvasTop = rr.top;
        for (const Lr of this.elements.keys()) this.measureOne(Lr)
      }
      hitZone(rr, Lr) {
        let tr = null,
          pr = 1;
        for (const sr of this.elements.keys()) {
          const Kr = this.shown(sr);
          if (!Kr) continue;
          const {
            rect: Cr,
            element: br
          } = Kr, kr = er(Cr), Sr = Math.max(0, Cr.width / 2 - kr.radius), Rr = Math.max(0, Cr.height / 2 - kr.radius), yr = Math.max(0, Math.abs(rr - kr.x) - Sr), qr = Math.max(0, Math.abs(Lr - kr.y) - Rr), ar = br.firstElementChild;
          let Zr = Math.hypot(yr, qr) / kr.radius;
          const vr = Br(Nr(br));
          vr && (Zr = Math.min(Zr, Math.max(2 * Math.abs(rr - kr.x) / vr.width, 2 * Math.abs(Lr - kr.y) / vr.height))), Zr < pr && (tr = {
            code: sr,
            element: br,
            key: ar,
            ...kr
          }, pr = Zr)
        }
        return tr
      }
      measureOne(rr) {
        const Lr = this.shown(rr);
        if (!Lr) return void this.write(sr.f.TouchZone, rr, 0, 0, 0);
        const {
          rect: tr,
          element: pr
        } = Lr, Kr = er(tr);
        this.write(sr.f.TouchZone, rr, Kr.x - this.canvasLeft, Kr.y - this.canvasTop, ar(tr.width, tr.height));
        const Cr = Br(Nr(pr));
        this.write(sr.f.TouchZone, 256 | rr, 0, 0, Cr ? ar(Cr.width, Cr.height) : 0)
      }
      shown(rr) {
        const Lr = this.elements.get(rr),
          tr = pr.d.get("worldPanelHud");
        if (!Lr || Lr.hidden || "none" === tr) return null;
        const sr = Lr.element.getBoundingClientRect();
        return sr.width <= 0 || sr.height <= 0 ? null : {
          rect: sr,
          element: Lr.element
        }
      }
    }(Kr.y);
    (0, kr.o)(br.g, (() => {
      Zr.measure()
    }))
  },
  43484: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => kr,
      c: () => Sr
    });
    var pr = tr(43488),
      sr = tr(41407),
      Kr = tr(38686),
      Cr = tr(38271),
      br = tr(38425);
    const kr = pr.c.timeForPlayerToConnect - 1e4;
    async function Sr(rr, Lr, tr, pr) {
      let kr;
      try {
        kr = await rr.getTrafficCode()
      } catch (Br) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", Br), new br.v(Br)
      }
      const {
        gameNameWithVariation: Sr,
        lobbyName: Rr
      } = Lr, Nr = () => {
        const Lr = (0, Kr.e)(rr, Sr, Rr, kr, (rr => {
          var Lr;
          return null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.isUsingCustomGameTexturePack(rr)) && void 0 !== Lr && Lr
        }));
        Lr.joinOptions.wasmClient = !0;
        const sr = (0, Cr.z)();
        return null !== sr && (Lr.joinOptions.renderBackend = sr), Lr.joinOptions.joinAdHold = pr, Lr
      }, {
        roomName: yr,
        joinOptions: qr
      } = Nr();
      return {
        endpoint: Lr.endpoint,
        roomName: yr,
        joinOptions: qr,
        session: {
          gameNameWithVariation: Sr,
          lobbyName: Rr,
          playerDbId: rr.whamm
        },
        optionsAfterRefusal: async Lr => await (0, sr.b)(rr, Lr) ? Nr().joinOptions : null
      }
    }
  },
  6316: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return Cr(rr, Lr)
    }

    function sr(rr, Lr) {
      return Cr(Kr(rr), Kr(Lr))
    }

    function Kr(rr) {
      var Lr, tr, pr, sr, Kr;
      return {
        textureOverrides: null !== (Lr = rr.textureOverrides) && void 0 !== Lr ? Lr : {},
        modelOverrides: null !== (tr = rr.modelOverrides) && void 0 !== tr ? tr : {},
        skyBoxes: null !== (pr = rr.skyBoxes) && void 0 !== pr ? pr : {},
        customCss: null !== (sr = rr.customCss) && void 0 !== sr ? sr : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Kr = rr.animations) && void 0 !== Kr ? Kr : {}
      }
    }

    function Cr(rr, Lr) {
      if (rr === Lr) return !0;
      if ("object" !== typeof rr || "object" !== typeof Lr || null === rr || null === Lr || Array.isArray(rr) !== Array.isArray(Lr)) return !1;
      const tr = rr,
        pr = Lr,
        sr = Object.keys(tr);
      return sr.length === Object.keys(pr).length && sr.every((rr => Object.prototype.hasOwnProperty.call(pr, rr) && Cr(tr[rr], pr[rr])))
    }
    tr.d(Lr, {
      b: () => sr,
      c: () => pr
    })
  },
  43515: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => gr,
      h: () => xr,
      i: () => ar,
      l: () => Br
    });
    var pr = tr(2114),
      sr = tr(1344),
      Kr = tr(41405),
      Cr = tr(7747),
      br = tr(38439),
      kr = tr(38425);
    const Sr = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Rr = 3,
      Nr = [500, 1500];

    function yr(rr) {
      const Lr = new URL(rr);
      return {
        secure: "https:" === Lr.protocol || "wss:" === Lr.protocol,
        host: Lr.host,
        pathname: Lr.pathname.replace(/\/+$/, ""),
        search: Lr.searchParams.toString()
      }
    }

    function qr(rr, Lr, tr) {
      const {
        secure: pr,
        host: sr,
        pathname: Kr,
        search: Cr
      } = yr(rr);
      return `${pr?"https":"http"}://${sr}${Kr}/matchmake/${Lr}/${encodeURIComponent(tr)}${Cr?`?${Cr}`:""}`
    }

    function Br(rr, Lr) {
      var tr;
      const pr = null !== (tr = Lr.protocol) && void 0 !== tr ? tr : "ws";
      if ("ws" !== pr) throw new Error(`seat reservation asks for the ${pr} transport`);
      const {
        secure: sr,
        host: Kr,
        pathname: Cr,
        search: br
      } = yr(rr), kr = new URLSearchParams(br);
      kr.append("sessionId", Lr.sessionId), Lr.reconnectionToken && kr.append("reconnectionToken", Lr.reconnectionToken);
      return `${sr?"wss":"ws"}://${Lr.room.publicAddress||`${Kr}${Cr}`}/${Lr.room.processId}/${Lr.room.roomId}?${kr.toString()}`
    }
    async function ar(rr, Lr, tr) {
      var br;
      let Sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const yr = null !== (br = Sr.sleep) && void 0 !== br ? br : pr.c,
        Br = new sr.d(Sr.signal),
        ar = new Cr.e((() => {
          (0, sr.l)(Br.controller, new Cr.i("seat"))
        })),
        {
          signal: wr
        } = Br;
      try {
        const pr = await (0, Kr.f)((() => async function(rr, Lr, tr, pr) {
          var Kr;
          const {
            signal: Cr,
            sleep: br
          } = pr, Sr = qr(rr, "joinOrCreate", Lr), yr = JSON.stringify(tr);
          let Br = null;
          for (let qr = 0; qr < Rr; qr++) {
            var ar;
            if (qr > 0) await br(null !== (ar = Nr[qr - 1]) && void 0 !== ar ? ar : 1500, Cr);
            let rr;
            (0, sr.s)(Cr);
            try {
              rr = await Zr(Sr, yr, pr)
            } catch (wr) {
              (0, sr.s)(Cr), Br = er(wr);
              continue
            }
            const {
              response: Lr,
              answer: tr,
              refusal: Kr,
              lost: Rr
            } = rr;
            if (null === Rr) {
              if (null !== Kr) throw vr(Kr, tr);
              if (Lr.ok && null !== tr && cr(tr)) return tr;
              Br = new kr.s(`seat request answered HTTP ${Lr.status}${null===tr?" without JSON":" without a seat"}`, !1, void 0, Lr.status)
            } else Br = er(Rr.error)
          }
          throw null !== (Kr = Br) && void 0 !== Kr ? Kr : new kr.s("seat request made no attempt", !1)
        }(rr, Lr, tr, {
          ...Sr,
          signal: wr,
          sleep: yr
        })), wr, yr);
        return ar.answered(), pr
      } finally {
        ar.stop(), Br.unfollow()
      }
    }

    function er(rr) {
      return new kr.s(rr instanceof Error ? rr.message : String(rr), !0, rr)
    }
    async function Zr(rr, Lr, tr) {
      var pr;
      const {
        signal: Kr
      } = tr, Cr = null !== (pr = tr.fetch) && void 0 !== pr ? pr : fetch, br = await Cr(rr, {
        method: "POST",
        headers: {
          ...Sr,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Lr,
        credentials: "include",
        signal: Kr
      }), {
        answer: kr,
        lost: Rr
      } = await async function(rr) {
        try {
          const Lr = await rr.json();
          return {
            answer: "object" === typeof Lr && null !== Lr ? Lr : null,
            lost: null
          }
        } catch (Lr) {
          return {
            answer: null,
            lost: Lr instanceof SyntaxError ? null : {
              error: Lr
            }
          }
        }
      }(br), Nr = null !== kr && "string" === typeof kr.error ? kr.error : null;
      var yr;
      null !== Nr && (null === (yr = tr.onRefusal) || void 0 === yr || yr.call(tr));
      return (0, sr.s)(Kr), {
        response: br,
        answer: kr,
        refusal: Nr,
        lost: Rr
      }
    }

    function vr(rr, Lr) {
      return new kr.j(rr, "number" === typeof(null === Lr || void 0 === Lr ? void 0 : Lr.code) ? Lr.code : 0, (0, br.j)(rr).text)
    }
    class wr extends Error {
      constructor(rr, Lr) {
        super(rr), this.code = Lr, this.name = "SeatHttpError"
      }
    }
    async function xr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: sr,
        answer: Kr,
        refusal: Cr,
        lost: br
      } = await Zr(qr(rr, "reconnect", Lr), JSON.stringify({
        reconnectionToken: tr
      }), pr);
      if (null !== br) throw br.error;
      if (!sr.ok) {
        const rr = null !== Kr && "number" === typeof Kr.code && 0 !== Kr.code ? Kr.code : sr.status;
        throw new wr(`the seat's reconnect was refused: ${null!==Cr&&void 0!==Cr?Cr:`HTTP ${sr.status}`}`, rr)
      }
      if (null !== Cr) throw vr(Cr, Kr);
      if (null === Kr || !cr(Kr)) throw new Error("the seat's reconnect answered " + (null === Kr ? "without JSON" : "without a seat"));
      return {
        ...Kr,
        reconnectionToken: tr
      }
    }
    const jr = 10;

    function gr(rr) {
      if (rr.byteLength < 2 || rr[0] !== jr) return null;
      const Lr = 2 + rr[1];
      return Lr > rr.byteLength ? null : (new TextDecoder).decode(rr.subarray(2, Lr))
    }

    function cr(rr) {
      const Lr = rr.room;
      return "string" === typeof rr.sessionId && "object" === typeof Lr && null !== Lr && "string" === typeof Lr.roomId && "string" === typeof Lr.processId && "string" === typeof Lr.name
    }
  },
  43366: (rr, Lr, tr) => {
    tr.d(Lr, {
      $: () => Tr,
      B: () => fr,
      F: () => cr,
      J: () => Yr,
      K: () => xr,
      O: () => jr,
      S: () => er,
      V: () => ur,
      W: () => ir,
      Z: () => Br,
      cb: () => vr,
      d: () => sr,
      fb: () => Zr,
      g: () => Dr,
      gb: () => wr,
      hb: () => gr,
      k: () => nr,
      l: () => Fr,
      o: () => qr,
      r: () => ar,
      u: () => Er,
      v: () => lr,
      z: () => Hr
    });
    var pr = tr(3159);
    const sr = {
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

    function Kr(rr, Lr) {
      return !ArrayBuffer.isView(rr) || rr instanceof DataView ? Array.isArray(rr) ? rr.map((rr => Lr(rr))) : rr : Array.from(rr, (rr => Lr(rr)))
    }

    function Cr(rr) {
      if ("string" !== typeof rr) return rr;
      for (let Lr = 0; Lr < rr.length; Lr++) {
        const tr = rr.charCodeAt(Lr);
        if (tr >= 55296 && tr <= 57343) return kr.decode(br.encode(rr))
      }
      return rr
    }
    const br = new TextEncoder,
      kr = new TextDecoder;

    function Sr(rr) {
      return rr
    }
    let Rr;

    function Nr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Cr(rr.policy), Cr(rr.mS)]
    }

    function yr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Kr(rr.Ls, Sr), Kr(rr.lb, Sr)]
    }

    function qr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.XC), Cr(Lr.MC)];
      var Lr
    }

    function Br(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Lr.id, Lr.xR];
      var Lr
    }

    function ar(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Lr.BK, Cr(Lr.aK), Lr.eK, Cr(Lr.wK), Lr.cK, Lr.lK, Lr.cR, Cr(Lr.lR), Cr(Lr.fR)];
      var Lr
    }

    function er(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Kr(Lr.Tb, Sr), Lr.Jb];
      var Lr
    }

    function Zr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Kr(Lr.OC, (rr => Cr(rr))), Cr(Lr.dC), Lr.IC];
      var Lr
    }

    function vr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Kr(Lr.hC, Sr), Cr(Lr.mC), Cr(Lr.QC), Lr.VC];
      var Lr
    }

    function wr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.XK), Cr(Lr.MK)];
      var Lr
    }

    function xr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.zR)];
      var Lr
    }

    function jr(rr) {
      return Cr(rr)
    }

    function gr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.hR), Cr(Lr.mR), Cr(Lr.policy), Cr(Lr.mS), Kr(Lr.GR, (rr => Cr(rr)))];
      var Lr
    }

    function cr(rr) {
      return Nr(rr)
    }

    function lr(rr) {
      return Nr(rr)
    }

    function fr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.CN)];
      var Lr
    }

    function ur(rr) {
      return rr
    }

    function Hr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.UR), Cr(Lr.rN)];
      var Lr
    }

    function Er(rr) {
      return Cr(rr)
    }

    function Yr(rr) {
      return yr(rr)
    }

    function Fr(rr) {
      return yr(rr)
    }

    function ir(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.jC)];
      var Lr
    }

    function nr(rr) {
      return (Rr ??= (0, pr.c)().map((rr => rr.name)), Rr).map((Lr => {
        return "string" === typeof(tr = rr[Lr]) ? Cr(tr) : Kr(tr, Sr);
        var tr
      }))
    }

    function Dr(rr) {
      return Cr(rr)
    }

    function Tr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Lr.Wb, Lr.Pb, Lr.ob];
      var Lr
    }
  },
  6307: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      i: () => br
    });
    var pr = tr(2531),
      sr = tr(6316);
    let Kr = null;

    function Cr(rr) {
      Kr = {
        pack: rr.metaData.id === pr.e ? null : rr
      }
    }

    function br(rr) {
      return !(null === Kr || !(0, sr.c)(Kr.pack, rr)) && (Kr = null, !0)
    }
  },
  35792: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => pr
    });
    const pr = "bloxd-wasm-joined",
      sr = "bloxd-wasm-first-view"
  },
  43469: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      followPageUiPack: () => Cy,
      loadGameAheadOfCode: () => US,
      packForGame: () => Ky,
      playWasmGame: () => vy,
      prefetchWasmPreviews: () => XS,
      setGamePackConfirm: () => SN,
      startWasmPlay: () => Ny,
      startWasmPreviews: () => IS
    });
    var pr = tr(192),
      sr = tr(1387),
      Kr = tr(160),
      Cr = tr(41420),
      br = tr(2237),
      kr = tr(33),
      Sr = tr(5922),
      Rr = tr(1504),
      Nr = tr(1972),
      yr = tr(1516),
      qr = tr(36086),
      Br = tr(1437),
      ar = tr(10402),
      er = tr(183),
      Zr = tr(4289),
      vr = tr(2103),
      wr = tr(4329);
    let xr = null,
      jr = null,
      gr = null,
      cr = !1,
      lr = "previews",
      fr = null,
      ur = !1,
      Hr = 0;

    function Er(rr) {
      lr = rr
    }

    function Yr(rr) {
      var Lr;
      const tr = rr instanceof Error ? rr.name : null;
      return null !== (Lr = er.c.find((rr => rr === tr))) && void 0 !== Lr ? Lr : "other"
    }

    function Fr() {
      xr ??= performance.now()
    }

    function ir(rr) {
      jr ??= performance.now(), fr = rr, Hr > 0 && nr()
    }

    function nr() {
      null !== jr && null !== fr && (0, Br.G)("wasm_loaded", jr, `${fr}:${(0,Zr.m)()}`)
    }
    const Dr = {
      ready: () => {
        vr.d.markAdmissionAwaited()
      },
      adEnded: () => {
        vr.d.markJoinAdEnded()
      },
      admitted: () => {
        vr.d.markAdmitted()
      }
    };
    var Tr = tr(41630),
      Jr = tr(41543),
      Wr = tr(38690),
      Pr = tr(1716),
      or = tr(41405),
      Or = tr(10360),
      Ar = tr(7747),
      dr = tr(43476),
      Ir = tr(6067),
      Xr = tr(38416),
      Mr = tr(43418),
      hr = tr(43366);
    const mr = {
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

    function Gr(rr) {
      const Lr = {
        ...Mr.e[rr]
      };
      for (const tr of Object.keys(mr[rr])) delete Lr[tr];
      return Lr
    }

    function Qr() {
      var rr, Lr;
      return null === (rr = null === (Lr = (0, Xr.g)()) || void 0 === Lr ? void 0 : Lr.localPlayerAlive()) || void 0 === rr || rr
    }

    function Vr() {
      var rr, Lr;
      return null !== (rr = null === (Lr = (0, Xr.g)()) || void 0 === Lr ? void 0 : Lr.localDeaths()) && void 0 !== rr ? rr : null
    }
    const zr = {
        current: Qr,
        watch: rr => {
          let Lr = Qr(),
            tr = Vr();
          return (0, Ir.y)((() => {
            const pr = Qr(),
              sr = Vr(),
              Kr = null !== sr && null !== tr && sr !== tr;
            tr = sr, Kr ? (Lr || rr(!0), rr(!1), pr && rr(!0), Lr = pr) : pr !== Lr && (Lr = pr, rr(pr))
          }))
        }
      },
      Ur = {
        states: {
          ...Gr("states"),
          localPlayerAlive: zr
        },
        events: {
          ...Gr("events"),
          localPlayerAliveSet: {
            watch: zr.watch
          }
        },
        commands: {
          ...Gr("commands"),
          respawn: () => {
            var rr;
            null === (rr = (0, Xr.g)()) || void 0 === rr || rr.respawn()
          },
          playEmote: rr => {
            var Lr;
            null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.send(hr.d.PlayEmote, (0, hr.K)({
              zR: rr
            }))
          },
          applyTemporaryThirdPerson: rr => {
            var Lr;
            let {
              durationMs: tr
            } = rr;
            null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.thirdPersonFor(tr)
          },
          bindCustomButtonKeys: rr => {
            var Lr;
            null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.bindCustomButtonKeys(rr)
          },
          pressCustomButton: rr => {
            var Lr;
            let {
              id: tr,
              down: pr
            } = rr;
            null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.pressCustomButton(tr, pr)
          },
          setLookSensitivity: () => {},
          wakeUp: rr => {
            const Lr = (0, hr.W)({
                jC: rr
              }),
              tr = () => {
                const rr = (0, Xr.g)();
                return !(null !== rr && void 0 !== rr && rr.isSessionLive) || rr.send(hr.d.StopSleeping, Lr)
              };
            if (!tr()) {
              const rr = (0, Ir.y)((() => {
                tr() && rr()
              }))
            }
          },
          setCameraZoom: rr => {
            var Lr;
            null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.setCameraZoom(rr)
          }
        },
        queries: Gr("queries"),
        lookups: {
          ...Gr("lookups"),
          cameraZoom: () => {
            var rr, Lr;
            return null !== (rr = null === (Lr = (0, Xr.g)()) || void 0 === Lr ? void 0 : Lr.cameraZoom()) && void 0 !== rr ? rr : 0
          }
        }
      };
    var rL = tr(38439),
      LL = tr(38425),
      tL = tr(38429),
      pL = tr(43484),
      sL = tr(1392),
      KL = tr(120),
      CL = tr(5653),
      bL = tr(2656),
      kL = tr(1282);
    const SL = {
      eR: () => (0, sL.e)(),
      inbuiltOverwritten: () => CL.g,
      reflectApplyHit: () => kL.b,
      definerHit: () => KL.currentUrl.c,
      emitReplaced: () => (0, kr.e)(),
      confirmMesh: () => (0, bL.b)(),
      confirmMeshHitStack: () => (0, bL.f)()
    };
    var RL = tr(38446),
      NL = tr(43490);
    var yL = tr(26),
      qL = tr(2246),
      BL = tr(2309),
      aL = tr(2356),
      eL = tr(1317),
      ZL = tr(1389),
      vL = tr(38250);

    function wL() {
      return ZL.d.get().getCurrentLanguageCode()
    }

    function xL(rr) {
      const Lr = () => {
        rr({
          translate: (rr, Lr) => (0, eL.t)(wL(), rr, Lr),
          keyBindingText: rr => {
            const Lr = (0, BL.t)(rr, yL.d.get("isTouchScreen"));
            return null !== Lr ? (0, eL.v)(wL(), Lr.translationKey, Lr.params) : (0, BL.m)((0, BL.q)(rr))
          },
          socialBadge: aL.k,
          hiddenNames: qL.e.shown,
          loadsFontRest: (0, vL.b)(wL())
        })
      };
      let tr = !1;
      const pr = () => {
        const rr = wL();
        (0, eL.k)(rr).then((() => {
          tr || rr !== wL() || Lr()
        }))
      };
      let sr = (0, aL.m)();
      Lr(), pr();
      const Kr = [(0, ZL.f)((() => {
        Lr(), pr()
      })), (0, kr.o)("customBindingsChanged", Lr), (0, kr.o)("appManagerUpdated|isTouchScreen", Lr), (0, aL.e)((() => {
        const rr = (0, aL.m)();
        rr !== sr && (sr = rr, Lr())
      })), qL.e.subscribe(Lr)];
      return () => {
        tr = !0;
        for (const rr of Kr) rr()
      }
    }
    var jL = tr(1322),
      gL = tr(5573),
      cL = tr(38487);
    const lL = {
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
      wasmScreens: jL.wasmScreens
    };
    let fL = null;

    function uL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === fL ? function(rr) {
        var Lr, tr;
        let pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [sr, Kr] = rr.split(":"), Cr = null !== (Lr = null === (tr = lL[sr]) || void 0 === tr ? void 0 : tr[Kr]) && void 0 !== Lr ? Lr : rr;
        return Cr.replace(/\{\{(\w+)\}\}/g, ((rr, Lr) => {
          var tr;
          return null !== (tr = pr[Lr]) && void 0 !== tr ? tr : rr
        }))
      }(rr, Lr) : fL(rr, Lr)
    }

    function HL(rr, Lr) {
      (0, gL.e)();
      const tr = document.createElement("div");
      tr.setAttribute("role", "alertdialog"), tr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const pr = document.createElement("div");
      pr.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const sr = document.createElement("h2");
      sr.textContent = uL(rr.title);
      const Kr = document.createElement("p");
      if (Kr.textContent = uL(rr.help, rr.helpValues), Kr.style.whiteSpace = "pre-line", pr.append(sr, Kr), rr.discordLink) {
        const rr = document.createElement("a");
        rr.href = cL.e, rr.target = "_blank", rr.rel = "noreferrer", rr.style.color = "#8ab4ff", rr.textContent = uL("wasmScreens:reportOnDiscord"), pr.append(rr)
      }
      const Cr = document.createElement("div");
      return Cr.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", pr.append(Cr), tr.append(pr), document.body.append(tr), new Promise((pr => {
        const sr = rr => {
            null === Lr || void 0 === Lr || Lr.removeEventListener("abort", Kr), tr.remove(), pr(rr)
          },
          Kr = () => {
            sr(!1)
          };
        null === Lr || void 0 === Lr || Lr.addEventListener("abort", Kr, {
          once: !0
        });
        const br = (rr, Lr) => {
          const tr = document.createElement("button");
          tr.textContent = uL(rr), tr.style.cssText = "padding:0.5rem 1.25rem;font:inherit", tr.addEventListener("click", (() => {
            sr(Lr)
          })), Cr.append(tr)
        };
        null !== rr.cancel && br(rr.cancel, !1), br(rr.confirm, !0)
      }))
    }
    var EL = tr(10351),
      YL = tr(677),
      FL = tr(1190),
      iL = tr(2270),
      nL = tr(375),
      DL = tr(2622),
      TL = tr(38103),
      JL = tr(2627),
      WL = tr(41076),
      PL = tr(5943),
      oL = tr(43447),
      OL = tr(733),
      AL = tr(693),
      dL = tr(728),
      IL = tr(4347),
      XL = tr(2266),
      ML = tr(2660),
      hL = tr(4839);
    let mL = null;
    var GL = tr(1330),
      QL = tr(1344),
      VL = tr(2114),
      zL = tr(5473),
      UL = tr(5558),
      rt = tr(5022),
      Lt = tr(69),
      tt = tr(367),
      pt = tr(754),
      st = tr(359),
      Kt = tr(35840),
      Ct = tr(346),
      bt = tr(43493),
      kt = tr(6074),
      St = tr(5502);
    var Rt = tr(5513),
      Nt = tr(50);

    function yt(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var tr;
        const pr = Lr(),
          sr = rr ? pr.getContext("webgl") : pr.getContext("webgl2");
        return null !== sr && (null === (tr = sr.getExtension("WEBGL_lose_context")) || void 0 === tr || tr.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var qt = tr(1894);
    var Bt = tr(39917),
      et = tr(43496);
    class Zt {
      constructor(rr, Lr, tr) {
        this.showView = rr, this.holdForAd = Lr, this.render = tr
      }
      pointerUnlockRequestsChanged() {
        (0, bt.D)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, bt.q)())
        }]
      }
      setGameViewShown(rr) {
        this.showView(rr)
      }
      setGameView(rr) {
        (0, et.k)(rr)
      }
      videoAdHold(rr, Lr) {
        this.holdForAd(rr, Lr)
      }
      gameRender() {
        return this.render()
      }
    }
    class vt {
      leave(rr) {
        ! function(rr) {
          if (null !== (0, yr.b)().websocketUrl) try {
            (0, Ir.H)().leaveGame(rr)
          } finally {
            (0, yr.o)({
              websocketUrl: null
            })
          }
        }(rr)
      }
      isReplay() {
        return !1
      }
    }
    class wt {
      constructor(rr) {
        this.workMs = rr
      }
      watchFrameStarts(rr) {
        return (0, Ir.v)(rr)
      }
      watchFrames(rr) {
        return (0, Ir.t)(rr)
      }
      watchTicks(rr) {
        return (0, Ir.y)(rr)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var xt = tr(38490),
      jt = tr(1518),
      gt = tr(43501);

    function ct(rr) {
      return rr >= 0 ? Math.min(1, rr) : 0
    }

    function lt(rr, Lr) {
      const {
        fade: tr
      } = rr;
      return null === tr || Lr - tr.at >= tr.ms ? rr.volume : tr.from + (rr.volume - tr.from) * Math.max(0, (Lr - tr.at) / tr.ms)
    }

    function ft(rr) {
      const Lr = Object.entries(rr),
        tr = new Uint32Array(Lr.length);
      let pr = 0;
      for (const [Cr, [, br]] of Lr.entries()) tr[Cr] = br.length, pr += br.length;
      const sr = new Float64Array(3 * pr);
      let Kr = 0;
      for (const [, Cr] of Lr)
        for (const rr of Cr) sr.set(rr, Kr), Kr += 3;
      return {
        blocks: Lr.map((rr => {
          let [Lr] = rr;
          return Lr
        })).join("\0"),
        counts: tr,
        values: sr
      }
    }
    class ut {
      constructor(rr, Lr) {
        this.core = rr, this.warn = Lr, this.latest = 0
      }
      async feed() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ht;
        const Lr = ++this.latest;
        let tr;
        try {
          tr = await rr()
        } catch (pr) {
          return void(this.core.isStopped || Lr !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", pr))
        }
        Lr === this.latest && (this.core.setBlockColours(tr) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Ht() {
      return ft((await tr.e(250).then((() => tr(36146)))).averageColors)
    }
    var Et = tr(6077),
      Yt = tr(6082),
      Ft = tr(38376),
      it = tr(4797),
      nt = tr(38057),
      Dt = tr(38338),
      Tt = tr(667),
      Jt = tr(39235),
      Wt = tr(663),
      Pt = tr(388),
      ot = tr(38277);
    const Ot = [3e4, 12e4, 3e5];
    class At extends Error {}
    const dt = {
      mobTypes: Tt.m,
      vehicleTypes: Jt.e,
      mobAiStates: Tt.k,
      playerPoses: Wt.t
    };
    var It = tr(38273),
      Xt = tr(38299),
      Mt = tr(38370),
      ht = tr(1446),
      mt = tr(4284),
      Gt = tr(43505),
      Qt = tr(43509),
      Vt = tr(2683),
      zt = tr(41391),
      Ut = tr(6096),
      rp = tr(3609);
    const Lp = rp.v.KeysDisabled | rp.v.LookFrozen | rp.v.ClicksSuppressed,
      tp = Vt.k;
    var pp = (0, Qt.c)("resumingConn");
    class sp {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = rr, this.now = Lr, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, pp, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new zt.e({
          reconnect: rr => this.reconnect(rr),
          isLive: () => rr.isLive(),
          onReconnected: Lr => {
            this.landed = Lr, rr.onReconnected(Lr), this.landIfResumed()
          },
          onGaveUp: (Lr, tr) => {
            this.abortAttempt(), rr.onGaveUp(Lr, tr)
          },
          freeze: Lr => {
            rr.MJ(Lr), (0, Ut.i)(Lp, Lr ? Lp : 0, "reconnectFreeze")
          },
          releaseSeat: rr => {
            this.releaseSeat(rr)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Gt.e)(this, pp)[pp]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(rr) {
        let {
          conn: Lr,
          graceMs: tr,
          sessionBased: pr,
          replayOffer: sr
        } = rr;
        this.session.onInitialInfo(tr, pr), this.isResuming() && (this.initialInfoConn = Lr, this.initialInfoOffer = sr, this.landIfResumed())
      }
      onResumeComplete(rr) {
        0 !== rr && (rr === (0, Gt.e)(this, pp)[pp] ? ((0, Gt.e)(this, pp)[pp] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = rr))
      }
      onDropped(rr) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Gt.e)(this, pp)[pp] = 0, this.session.onConnectionLost(rr)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Gt.e)(this, pp)[pp] = 0, this.session.end()
      }
      reconnect(rr) {
        const Lr = this.attempt;
        if (null !== Lr && this.awaitingJoinRoom(Lr)) return Lr.result;
        this.abortAttempt();
        const tr = new AbortController,
          pr = this.drops,
          sr = {
            attachedAt: null
          },
          Kr = this.shell.reconnect(rr, tr.signal, (() => {
            sr.attachedAt = this.now()
          })).then((rr => {
            if (this.clearAttempt(Cr), this.drops !== pr) throw new Error("the resumed room dropped before its attempt settled");
            return rr
          }), (rr => {
            throw this.clearAttempt(Cr), rr
          })),
          Cr = {
            abort: tr,
            socket: sr,
            result: Kr
          };
        return this.attempt = Cr, Kr
      }
      clearAttempt(rr) {
        this.attempt === rr && (this.attempt = null)
      }
      abortAttempt() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Lr = this.attempt;
        this.attempt = null, null === Lr || void 0 === Lr || Lr.abort.abort(rr)
      }
      awaitingJoinRoom(rr) {
        const Lr = rr.socket.attachedAt;
        return null !== Lr && this.now() - Lr < tp
      }
      releaseSeat(rr) {
        const Lr = this.attempt,
          tr = null !== Lr && this.awaitingJoinRoom(Lr);
        this.abortAttempt(new LL.p), tr || this.shell.releaseSeat(rr)
      }
      landIfResumed() {
        const rr = this.landed;
        if (null !== rr && rr.conn === this.initialInfoConn) {
          const Lr = this.initialInfoOffer && this.completedEarlyConn !== rr.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Lr) return void this.session.onResumed();
          (0, Gt.e)(this, pp)[pp] = rr.conn, this.session.onResuming()
        }
      }
    }
    var Kp = tr(41398),
      Cp = tr(43515),
      bp = tr(38312),
      kp = tr(38308),
      Sp = tr(2531),
      Rp = tr(2203),
      Np = tr(5340),
      yp = tr(38343),
      qp = tr(6307);

    function Bp(rr) {
      let {
        pack: Lr,
        gameSource: tr
      } = rr;
      if (null !== tr && "" !== tr) return `game:${tr}`;
      if (null === Lr) return "default";
      const {
        id: pr,
        version: sr
      } = Lr.metaData;
      if (pr !== Sp.n.CUSTOM) return `${pr}@${sr}`;
      const Kr = [];
      for (const Cr of [Lr.textureOverrides, Lr.modelOverrides, Lr.animations])
        for (const [rr, Lr] of Object.entries(null !== Cr && void 0 !== Cr ? Cr : {})) Kr.push(`${rr}:${Lr.length}`);
      return `${pr}:${(0,Rp.u)(Kr.join())}`
    }
    var ap = tr(5545),
      ep = tr(4815),
      Zp = tr(43523),
      vp = tr(702),
      wp = tr(4818),
      xp = tr(107),
      jp = tr(4401),
      gp = tr(4368),
      cp = tr(4392),
      lp = tr(4374),
      fp = tr(5626),
      Hp = tr(5351),
      Ep = tr(38412),
      Yp = tr(38404);
    var Fp = tr(5007),
      ip = tr(3617),
      np = tr(1864),
      Dp = tr(1914),
      Tp = tr(1429),
      Jp = tr(763),
      Wp = tr(122),
      Pp = tr(323),
      op = tr(41417),
      Op = tr(3625),
      Ap = tr(6093),
      dp = tr(4217),
      Ip = tr(43525);
    const Xp = 1e3 / 72,
      Mp = 1e3,
      hp = {
        look: 1 / 0,
        press: 1 / 0
      };
    let mp = null,
      Gp = !1;

    function Qp(rr, Lr) {
      if (!Gp) return;
      null !== mp && mp[Lr ? "lookStamps" : "pressStamps"]++;
      const tr = Lr ? "look" : "press";
      rr < hp[tr] && (hp[tr] = rr)
    }

    function Vp(rr, Lr, tr, pr) {
      if ("mid_frames" !== Lr) return rr;
      const {
        parts: sr,
        overridden: Kr
      } = (0, lp.n)();
      if (!sr.has("transfer")) return console.info(`[mid frames] parts ${[...sr].join(",")||"none"}: no transfer`), rr;
      Kr && console.info(`[mid frames] parts ${[...sr].join(",")}`);
      const Cr = tr ? pr ? function() {
        var rr;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Lr = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Lr || void 0 === Lr || null === (rr = Lr.getExtension("WEBGL_lose_context")) || void 0 === rr || rr.loseContext(), null !== Lr
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Cr ? (console.info(`[mid frames] none this session: ${Cr}`), rr) : rr.transferControlToOffscreen()
    }
    class zp {
      constructor() {
        this.element = null
      }
      set(rr) {
        if (rr === (null !== this.element)) return;
        var Lr;
        if (!rr) return null === (Lr = this.element) || void 0 === Lr || Lr.remove(), void(this.element = null);
        const tr = document.createElement("div");
        tr.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(tr), tr.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = tr
      }
    }
    class Up {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = rr, this.sumMs = 0, this.count = 0
      }
      add(rr) {
        this.sumMs += rr, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * rr) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class rs {
      constructor(rr, Lr, tr) {
        var pr, sr;
        this.arm = rr, this.offscreen = Lr, this.host = tr, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new zp, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, dp.t)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Up(null === (pr = this.lagSamples) || void 0 === pr ? void 0 : pr.raf), this.lagMid = new Up(null === (sr = this.lagSamples) || void 0 === sr ? void 0 : sr.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: Kr,
          overridden: Cr
        } = (0, lp.n)();
        this.parts = Kr, this.partsOverridden = Cr, this.since = performance.now(), Gp = !0, hp.look = 1 / 0, hp.press = 1 / 0, null !== this.lagSamples && (mp = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(rr, Lr, tr, pr) {
          window.__bloxdMidFrameLag = () => ({
            arm: rr,
            offscreen: Lr,
            raf: Ls(tr.raf),
            mid: Ls(tr.mid),
            counts: {
              ...pr
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, mp))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(rr, Lr) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && rr && !(0, Ip.h)(Mp, Lr)
      }
      animationFrame(rr) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(rr - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = rr
      }
      afterAnimationFrame(rr, Lr, tr) {
        const pr = performance.now();
        "drawn" === Lr && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, pr, !0));
        const sr = this.host.inGame();
        if (this.hold.set(this.holds(sr, pr)), pr - this.since >= 6e4 && this.jN(pr), !this.drawsMids) return;
        const Kr = this.intervalMs(),
          Cr = this.skipWhy(sr, Kr, Lr, pr - tr, pr);
        null === Cr ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, rr + Kr / 2 - pr))) : this.skip(Cr)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), Gp = !1, this.jN(performance.now())
      }
      skipWhy(rr, Lr, tr, pr, sr) {
        return rr ? document.hidden ? "hidden" : (0, Ip.h)(Mp, sr) ? "projected" : Lr >= Xp && Lr <= 20 ? "paced" === tr ? "gpu_paced" : Math.max(pr, this.midCostMs) > Lr / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Ip.h)(Mp, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const rr = performance.now(),
          Lr = this.host.runMid(rr);
        switch (this.midCostMs = performance.now() - rr, Lr) {
          case Et.$b.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case Et.$b.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case Et.$b.NotDrawn:
            this.skip("not_drawn");
            break;
          case Et.$b.Refused:
            this.skip("refused"), this.countRefusal(rr)
        }
      }
      intervalMs() {
        var rr;
        const Lr = [...this.intervals].sort(((rr, Lr) => rr - Lr));
        return 0 === Lr.length ? Number.NaN : null !== (rr = Lr[Lr.length >> 1]) && void 0 !== rr ? rr : Number.NaN
      }
      skip(rr) {
        var Lr;
        this.skips.set(rr, (null !== (Lr = this.skips.get(rr)) && void 0 !== Lr ? Lr : 0) + 1), null !== this.lagSamples && this.count(`skip_${rr}`)
      }
      countRefusal(rr) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Lr = this.host.midRefusal(rr);
        0 === Lr && this.count("refused_unexplained");
        for (let tr = 0; tr < 32; tr++) Lr & 1 << tr && this.count(`refused_bit_${tr}`)
      }
      count(rr) {
        var Lr;
        null !== this.lagSamples && null !== mp && (mp[rr] = (null !== (Lr = mp[rr]) && void 0 !== Lr ? Lr : 0) + 1)
      }
      drew(rr, Lr, tr) {
        const pr = tr ? Math.min(hp.look, hp.press) : hp.look;
        pr !== 1 / 0 && rr.add(Lr - pr), hp.look = 1 / 0, tr && (hp.press = 1 / 0)
      }
      jN(rr) {
        var Lr, tr;
        const pr = (rr - this.since) / 1e3;
        if (0 === this.rafDrawn || pr <= 0) return void(this.since = rr);
        const sr = this.intervalMs(),
          Kr = {
            seconds: Math.round(pr),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / pr * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(sr) ? Math.round(10 * sr) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [Cr, br] of this.skips) Kr[`skip_${Cr}`] = br;
        (0, ht.logClientMeasurement)("mid_frames", Kr, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = rr, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Up(null === (Lr = this.lagSamples) || void 0 === Lr ? void 0 : Lr.raf), this.lagMid = new Up(null === (tr = this.lagSamples) || void 0 === tr ? void 0 : tr.mid)
      }
    }

    function Ls(rr) {
      const Lr = [...rr].sort(((rr, Lr) => rr - Lr)),
        tr = rr => {
          var tr;
          return 0 === Lr.length ? null : null !== (tr = Lr[Math.min(Lr.length - 1, Math.ceil(rr * Lr.length) - 1)]) && void 0 !== tr ? tr : null
        };
      return {
        n: Lr.length,
        p50: tr(.5),
        p90: tr(.9),
        p99: tr(.99)
      }
    }
    const ts = new Set([Et.Gb.KeyDown, Et.Gb.MouseMove, Et.Gb.MouseDown, Et.Gb.Wheel, Et.Gb.TouchStart, Et.Gb.TouchMove]);

    function ps(rr) {
      return (rr.shiftKey ? Et.ac.Shift : 0) | (rr.ctrlKey ? Et.ac.Ctrl : 0) | (rr.altKey ? Et.ac.Alt : 0) | (rr.metaKey ? Et.ac.Meta : 0) | ("repeat" in rr && rr.repeat ? Et.ac.Repeat : 0) | (rr.isTrusted ? 0 : Et.ac.Untrusted | function(rr) {
        try {
          const {
            editable: Lr,
            outsideView: tr
          } = (0, op.f)(rr.target);
          return (Lr ? Et.ac.UntrustedEditable : 0) | (tr ? Et.ac.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(rr))
    }

    function ss(rr) {
      return "touchOnly" !== (0, Wp.c)() && "function" === typeof rr.requestPointerLock && !(0, Jp.f)(navigator.userAgent)
    }

    function Ks(rr) {
      return 0 === rr.button ? rr.altKey ? Ap.l["Alt+Left Click"] : Ap.l.Mouse1 : 1 === rr.button ? Ap.l.Mouse2 : Ap.l.Mouse3
    }
    const Cs = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      bs = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      ks = 32768,
      Ss = 1;

    function Rs(rr) {
      return Math.min(Math.max(Math.round(rr), 0), 65535)
    }

    function Ns(rr, Lr, tr) {
      const pr = [],
        sr = (rr, Lr, tr, sr) => {
          const Kr = rr => {
            (0, Dp.y)(rr) || tr(rr)
          };
          rr.addEventListener(Lr, Kr, sr), pr.push((() => {
            rr.removeEventListener(Lr, Kr, sr)
          }))
        },
        Kr = {
          capture: !0,
          passive: !0
        },
        Cr = (rr, tr, pr, sr, Kr) => (!(0, Op.d)() || !ts.has(rr)) && (Lr(rr, tr, pr, sr, Kr), !0),
        br = () => document.pointerLockElement === rr,
        kr = (0, Pp.h)(),
        Sr = rr => {
          rr.ctrlKey && tr.ctrlCombosAreGames() && !(0, Ut.g)(rr.target) && rr.preventDefault()
        },
        Rr = (rr, pr, sr) => {
          tr.inspect(rr, pr, !1), Lr(Et.Gb.KeyUp, pr, 0, 0, (0, ip.r)(sr, rr.timeStamp)), tr.keyReleased(pr)
        },
        Nr = new Map,
        yr = (rr, Lr, tr) => rr[tr] || ("AltRight" === Lr || "ControlLeft" === Lr) && rr.getModifierState("AltGraph"),
        qr = new Map,
        Br = () => {
          Nr.clear(), qr.clear()
        },
        ar = rr => {
          if (rr.isTrusted && document.hasFocus())
            for (const [Lr, tr] of qr) qr.delete(Lr), yr(rr, Lr, tr) || (Nr.delete(Lr), Rr(rr, Ap.l[Lr], ps(rr)))
        };
      rr.tabIndex = -1;
      let er = 0,
        Zr = 0;
      const vr = () => {
        const Lr = rr.getBoundingClientRect();
        er = Lr.left, Zr = Lr.top
      };
      let wr = "mouse";
      const xr = () => !br() && ("mouse" === wr || !tr.touchUiShown()),
        jr = (rr, Lr, tr) => {
          const pr = (Rs(rr.clientX - er) | Rs(rr.clientY - Zr) << 16) >>> 0;
          Cr(Et.Gb.MouseMove, Et.ec.Point, Lr, tr, pr)
        };
      let gr = !1,
        cr = 0;
      const lr = () => {
        gr && (gr = !1, tr.viewShown() && (0, bt.T)())
      };
      pr.push((() => {
        clearTimeout(cr)
      })), sr(window, "keydown", (rr => {
        "Escape" === rr.key ? (0, bt.G)(!0) : rr.repeat || (0, Ut.g)(rr.target) || (gr = !0, clearTimeout(cr), cr = window.setTimeout(lr, 0))
      }), Kr), sr(window, "keydown", (rr => {
        lr(), Sr(rr), ar(rr);
        const Lr = Ap.l[rr.code];
        if ("number" !== typeof Lr || !tr.viewShown()) return;
        const pr = (0, Ut.g)(rr.target);
        pr || !tr.prevents(Lr) && !Cs.has(rr.code) || rr.preventDefault(), rr.repeat || tr.inspect(rr, Lr, !0), Cr(Et.Gb.KeyDown, Lr, 0, 0, (0, ip.r)(ps(rr), rr.timeStamp)) && Nr.set(rr.code, Lr), pr || tr.keyPressed(Lr)
      }), {
        capture: !1,
        passive: !1
      }), sr(window, "keyup", (rr => {
        "Escape" === rr.key && (0, bt.G)(!1), Sr(rr), Nr.delete(rr.code), qr.delete(rr.code), ar(rr);
        const Lr = Ap.l[rr.code];
        "number" === typeof Lr && Rr(rr, Lr, ps(rr))
      }), {
        capture: !0,
        passive: !1
      }), sr(window, "mousemove", (rr => {
        "mouse" === wr && xr() ? jr(rr, rr.movementX, rr.movementY) : br() ? (Qp(rr.timeStamp, !0), Cr(Et.Gb.MouseMove, Et.ec.Stamped, rr.movementX, rr.movementY, (0, ip.r)(0, rr.timeStamp))) : Cr(Et.Gb.MouseMove, 0, rr.movementX, rr.movementY, 0)
      }), Kr);
      let fr = 0,
        ur = 0;
      const Hr = [];
      let Er = !1,
        Yr = !1;
      sr(rr, "mousedown", (rr => {
        if ((0, Op.d)()) return;
        ar(rr);
        const pr = 1 << rr.button;
        if (!br() && (0, bt.P)() && (0, bt.f)() && (Yr = !0, !Er)) return void(fr |= pr);
        fr &= ~pr;
        const sr = rr.button <= 2 ? Ks(rr) : void 0;
        void 0 !== sr && (Hr[rr.button] = sr, tr.inspect(rr, sr, !0)), xr() && jr(rr, 0, 0), Lr(Et.Gb.MouseDown, rr.button, rr.clientX, rr.clientY, (0, ip.r)(ps(rr), rr.timeStamp)), ur |= pr, void 0 !== sr && tr.keyPressed(sr)
      }), Kr), sr(window, "mouseup", (rr => {
        var pr;
        ar(rr);
        const sr = 1 << rr.button,
          Kr = 0 !== (fr & ~ur & sr);
        if (fr &= ~sr, ur &= ~sr, Kr) return;
        const Cr = rr.button <= 2 ? null !== (pr = Hr[rr.button]) && void 0 !== pr ? pr : Ks(rr) : void 0;
        void 0 !== Cr && tr.inspect(rr, Cr, !1), Lr(Et.Gb.MouseUp, rr.button, rr.clientX, rr.clientY, (0, ip.r)(ps(rr), rr.timeStamp)), void 0 !== Cr && tr.keyReleased(Cr)
      }), Kr), sr(rr, "contextmenu", (rr => {
        rr.preventDefault()
      }), {
        passive: !1
      });
      const Fr = rr => {
        (br() || (0, bt.m)() && (0, Tp.y)()) && (rr.ctrlKey || kr && !document.fullscreenElement) && rr.preventDefault()
      };
      sr(rr, "wheel", (rr => {
        Fr(rr), ar(rr), Cr(Et.Gb.Wheel, rr.deltaMode, rr.deltaX, rr.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const ir = {
          capture: !0,
          passive: !1
        },
        nr = rr => {
          rr ? window.addEventListener("wheel", Fr, ir) : window.removeEventListener("wheel", Fr, ir)
        };
      nr((0, bt.m)()), pr.push((0, bt.x)(nr)), pr.push((() => {
        nr(!1)
      }));
      const Dr = new Map,
        Tr = new Set,
        Jr = rr => {
          const Lr = "stylus" === rr.touchType;
          for (const tr of Dr.values())
            if (!tr.touched && (Lr || Math.abs(rr.clientX - tr.x) <= Ss && Math.abs(rr.clientY - tr.y) <= Ss)) return tr.touched = !0, !0;
          return !1
        },
        Wr = rr => 32767 & rr,
        Pr = new Set,
        or = rr => tr => {
          Qp(tr.timeStamp, rr === Et.Gb.TouchMove);
          const pr = (0, ip.r)(ps(tr), tr.timeStamp);
          rr !== Et.Gb.TouchStart && rr !== Et.Gb.TouchMove || ((rr, tr) => {
            const pr = rr.touches;
            if (pr)
              for (const sr of Pr) {
                let rr = !1;
                for (let Lr = 0; Lr < pr.length && !rr; Lr++) rr = Wr(pr[Lr].identifier) === sr;
                rr || (Pr.delete(sr), Lr(Et.Gb.TouchCancel, sr, 0, 0, tr))
              }
          })(tr, pr);
          const sr = tr.changedTouches;
          for (let Lr = 0; Lr < sr.length; Lr++) {
            const tr = sr[Lr];
            if (rr === Et.Gb.TouchStart && Jr(tr) && Tr.add(tr.identifier), Tr.has(tr.identifier)) {
              rr !== Et.Gb.TouchEnd && rr !== Et.Gb.TouchCancel || Tr.delete(tr.identifier);
              continue
            }
            const Kr = Wr(tr.identifier),
              br = Cr(rr, Kr, tr.clientX - er, tr.clientY - Zr, pr);
            rr === Et.Gb.TouchStart ? br && Pr.add(Kr) : rr !== Et.Gb.TouchMove && Pr.delete(Kr)
          }
        },
        Or = or(Et.Gb.TouchStart);
      sr(rr, "touchstart", (rr => {
        rr.preventDefault(), (0, Op.d)() || (tr.touchStarting(), Or(rr))
      }), {
        passive: !1
      }), sr(rr, "touchmove", or(Et.Gb.TouchMove), Kr), sr(rr, "touchend", or(Et.Gb.TouchEnd), Kr), sr(rr, "touchcancel", or(Et.Gb.TouchCancel), Kr);
      const Ar = rr => ks | 32767 & rr,
        dr = (rr, Lr) => {
          Cr(rr, Ar(Lr.pointerId), Lr.clientX - er, Lr.clientY - Zr, (0, ip.r)(ps(Lr), Lr.timeStamp))
        };
      sr(window, "pointerdown", (Lr => {
        wr = Lr.pointerType, "mouse" === Lr.pointerType && Lr.target !== rr && tr.viewShown() && (0, bt.W)()
      }), Kr), sr(rr, "pointerdown", (rr => {
        "pen" === rr.pointerType && 0 === rr.button && (0, bt.m)() && (0, Tp.y)() && (rr.preventDefault(), (0, Op.d)() || (Dr.set(rr.pointerId, {
          x: rr.clientX,
          y: rr.clientY,
          touched: !1
        }), tr.touchStarting(), dr(Et.Gb.TouchStart, rr)))
      }), {
        passive: !1
      }), sr(window, "pointermove", (rr => {
        wr = rr.pointerType, Dr.has(rr.pointerId) && dr(Et.Gb.TouchMove, rr), "mouse" !== rr.pointerType && xr() && jr(rr, 0, 0)
      }), Kr);
      const Ir = rr => Lr => {
        Dr.delete(Lr.pointerId) && dr(rr, Lr)
      };
      sr(window, "pointerup", Ir(Et.Gb.TouchEnd), Kr), sr(window, "pointercancel", Ir(Et.Gb.TouchCancel), Kr);
      let Xr = 0,
        Mr = !1;
      const hr = () => {
          Xr = 0, Mr && tr.coverHeld() || (vr(), tr.resized())
        },
        mr = () => {
          if (Mr && tr.coverHeld()) return;
          const rr = tr.sizeCanvas();
          null !== rr && (Mr = !0, Lr(Et.Gb.Resize, 0, rr.cssWidth, rr.cssHeight, (0, ip.i)(rr.renderScale))), vr(), tr.resized(), 0 === Xr && (Xr = requestAnimationFrame(hr))
        };
      sr(window, "resize", mr, Kr), pr.push(tr.watchRenderScale(mr)), pr.push((() => {
        cancelAnimationFrame(Xr)
      })), sr(window, "focus", (rr => {
        rr.isTrusted && (Lr(Et.Gb.Focus, 0, 0, 0, 0), tr.viewShown() && (0, bt.W)())
      }), {
        passive: !0
      });
      const Gr = () => {
          (0, bt.G)(!1), fr = 0
        },
        Qr = () => {
          Pr.clear(), Dr.clear(), Tr.clear()
        };
      let Vr = 0,
        zr = 0;
      sr(window, "blur", (pr => {
        Gr(), (0, bt.l)();
        for (const rr of Nr.keys()) {
          const Lr = bs.get(rr);
          void 0 !== Lr && qr.set(rr, Lr)
        }
        pr.isTrusted && ((rr => {
          for (const [tr, pr] of Dr) Lr(Et.Gb.TouchCancel, Ar(tr), pr.x, pr.y, (0, ip.r)(0, rr));
          Dr.clear()
        })(pr.timeStamp), Lr(Et.Gb.Blur, Et.q.KeepTouches, 0, 0, 0)), kr && pr.isTrusted && (clearTimeout(zr), zr = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const rr of Nr.values()) Rr(pr, rr, 0);
            Br()
          }
        }), 0)), clearTimeout(Vr), Vr = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, Tp.y)() && tr.viewShown() && rr.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), pr.push((() => {
        clearTimeout(Vr), clearTimeout(zr)
      })), sr(window, "mousedown", (Lr => {
        kr && Lr.isTrusted && !document.hasFocus() && (0, Tp.y)() && tr.viewShown() && (window.focus(), rr.focus({
          preventScroll: !0
        }))
      }), Kr), sr(document, "visibilitychange", (() => {
        document.hidden ? (Lr(Et.Gb.Blur, 0, 0, 0, 0), Qr()) : document.hasFocus() && Lr(Et.Gb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), pr.push((0, Op.j)((() => {
        Gr(), Lr(Et.Gb.Blur, Et.q.Release, 0, 0, 0), tr.keysReleased(), Br(), ur = 0, Qr(), Lr(Et.Gb.Joystick, 0, 0, 0, 0), document.hasFocus() && Lr(Et.Gb.Focus, 0, 0, 0, 0)
      })));
      const Ur = !tr.canLock(),
        rL = () => Ur && !(0, bt.m)() ? Et.Cc.Lockless : Et.Cc.Released,
        LL = () => {
          br() && (Er = !1, Yr = !1), Lr(Et.Gb.PointerLock, br() ? Et.Cc.Locked : rL(), 0, 0, 0), (0, bt.M)(br())
        };
      return sr(document, "pointerlockchange", LL, {
        passive: !0
      }), sr(document, "pointerlockerror", (() => {
        Er ||= Yr, Yr = !1, (0, bt.u)()
      }), {
        passive: !0
      }), Ur && pr.push((0, bt.x)((() => {
        Lr(Et.Gb.PointerLock, rL(), 0, 0, 0)
      }))), mr(), Lr(document.hasFocus() ? Et.Gb.Focus : Et.Gb.Blur, 0, 0, 0, 0), LL(), () => {
        for (const rr of pr.splice(0)) rr()
      }
    }
    var ys = tr(4697),
      qs = tr(35871),
      Bs = tr(35855),
      as = tr(2313);
    const es = new Map(Ap.e.map(((rr, Lr) => [rr, Lr]))),
      Zs = ["jump", "primary-fire", "alt-fire"],
      vs = ["primary-fire", "alt-fire"];

    function ws(rr) {
      return `${as.c}${rr}`
    }
    const xs = ["forward", "backward", "left", "right", "sprint", "jump"];

    function gs(rr) {
      const Lr = [];
      for (const tr of rr) {
        const rr = "string" === typeof tr ? Ap.l[tr] : void 0;
        "number" === typeof rr && Lr.push(rr)
      }
      return Lr
    }
    class cs {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [rr, Lr] of Object.entries(Ap.f)) this.keys.set(rr, Lr);
        this.updateKeySets()
      }
      prevents(rr) {
        return this.preventKeys.has(rr)
      }
      moves(rr) {
        return this.movementKeys.has(rr)
      }
      checks(rr, Lr) {
        return (Lr ? this.checkedDown : this.checkedUp).has(rr)
      }
      sync(rr, Lr) {
        for (const [tr, pr] of this.keys) {
          const sr = rr(ws(tr)),
            Kr = Array.isArray(sr) ? gs(sr) : Ap.f[tr];
          (Kr.length !== pr.length || Kr.some(((rr, Lr) => rr !== pr[Lr]))) && this.bind(tr, Kr, Lr)
        }
      }
      bind(rr, Lr, tr) {
        const pr = es.get(rr);
        if (void 0 !== pr) {
          tr(Et.Gb.Binding, 0, 0, 0, pr | Et.o.Clear << 8);
          for (const Kr of [...Lr, ...null !== (sr = Ap.i[rr]) && void 0 !== sr ? sr : []]) {
            var sr;
            tr(Et.Gb.Binding, Kr, 0, 0, pr | Et.o.Add << 8)
          }
          this.keys.set(rr, Lr), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const pr of Ap.o)
          for (const Lr of null !== (rr = this.keys.get(Ap.e[pr])) && void 0 !== rr ? rr : []) {
            var rr;
            this.preventKeys.add(Lr)
          }
        this.movementKeys.clear();
        for (const pr of xs)
          for (const rr of null !== (Lr = this.keys.get(pr)) && void 0 !== Lr ? Lr : []) {
            var Lr;
            this.movementKeys.add(rr)
          }
        for (const [pr, sr] of [
            [this.checkedDown, Zs],
            [this.checkedUp, vs]
          ]) {
          pr.clear();
          for (const rr of sr)
            for (const Lr of null !== (tr = this.keys.get(rr)) && void 0 !== tr ? tr : []) {
              var tr;
              pr.add(Lr)
            }
        }
      }
    }
    var ls = tr(6089),
      fs = tr(38835);
    const us = "[bloxd-wasm-client]";

    function Hs() {
      return "inGame" === yL.d.get("gameState") && !(0, np.v)()
    }
    let Es = null;

    function Ys(rr, Lr) {
      Es && Lr.writePendingInput() && Es.push(function(rr, Lr) {
        let tr = "";
        for (const pr of Lr) tr += pr.toString(16).padStart(2, "0");
        return tr ? `${rr} ${tr}` : String(rr)
      }(rr, Lr.rings.input.written()))
    }
    const Fs = [];

    function is(rr, Lr, tr, pr) {
      rr === Et.gb.InputAction && pr === Et.Bb && Fs.push(Lr.getUint32(tr, !0))
    }
    var ns = tr(43530),
      Ds = tr(38329);
    const Ts = 6e4,
      Ws = 3e5;
    var Ps = tr(5249);
    const os = "wasmJoinWarm",
      Os = 8,
      As = 64;

    function ds(rr) {
      return "number" === typeof rr && Number.isInteger(rr) && rr >= 0 && rr <= 4294967295
    }

    function Is(rr) {
      if ("object" !== typeof rr || null === rr) return !1;
      const {
        game: Lr,
        codes: tr
      } = rr;
      return "string" === typeof Lr && "" !== Lr && Array.isArray(tr) && tr.every(ds)
    }

    function Xs(rr) {
      const Lr = rr.getItem(os);
      return Array.isArray(Lr) ? Lr.filter(Is).slice(0, Os) : []
    }

    function Ms(rr) {
      var Lr;
      const tr = Xs(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt.h),
        pr = null === rr ? tr[0] : tr.find((Lr => Lr.game === rr));
      return Uint32Array.from(null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.codes.slice(0, As)) && void 0 !== Lr ? Lr : [])
    }
    var hs = tr(43534),
      ms = tr(12);

    function Gs(rr, Lr) {
      const tr = ms.nb.encode(Lr);
      ! function(rr, Lr) {
        let tr = Lr >= 0 ? 2 * Lr : 2 * -Lr - 1;
        for (; tr >= 128;) rr.push(tr % 128 | 128), tr = Math.floor(tr / 128);
        rr.push(tr)
      }(rr, tr.length);
      for (const pr of tr) rr.push(pr)
    }
    let Qs, Vs, zs;
    (() => {
      const rr = [0, "s", 1, 33554432, 67108864, 2, "e", "length", "a", 3, 4, void 0, 163, 191, 1023, 134, "c", 65536, 171, 10, 55296, 56320, 6, 12, 63, 128, 179, "d", 58, 192, "Invalid byte index", "b", 255, 224, 91, "f", 31, "Invalid continuation byte", 240, 64, 15, 84, 7, 18, !1, "resolv", "then", 56319, 64512, 65535, 57343, "Lone s", "urroga", "te U+", 16, 4294967168, 4294965248, 4294901760, 4292870144, 208, 212, 2048, 248, 1114111, "Invalid UTF-8 detected", 165, 71, "3.0.0", "undefi", "ned", "postCo", "okies", 202, null, 5];

      function Lr() {}
      const pr = (rr[0], ms[rr[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        sr = (rr[0], ms[rr[1]])("QkFCWUxPTg=="),
        Kr = (rr[0], ms[rr[1]])("QW5kZXNpdGU="),
        Cr = (rr[0], ms[rr[1]])("U21vb3RoIEdyYW5pdGU="),
        br = (rr[0], ms[rr[1]])("RGlvcml0ZQ=="),
        kr = async (pr, sr, Kr, Cr) => {
          "TAKbEJ" in Lr && function() {
            function Lr(Lr) {
              return Lr[rr[2]] * rr[4] + (Lr[rr[0]] < rr[0] ? rr[3] | Lr[rr[0]] : Lr[rr[0]])
            }

            function tr(...Lr) {
              switch (Lr[rr[7]] = rr[2], ((Lr[rr[0]] & rr[3]) !== rr[0]) * rr[2] + (Lr[rr[0]] < rr[0]) * rr[5]) {
                case rr[0]:
                  return [Lr[rr[0]] % rr[3], Math.trunc(Lr[rr[0]] / rr[4])];
                case rr[2]:
                  return [Lr[rr[0]] % rr[3] - rr[3], Math.trunc(Lr[rr[0]] / rr[4]) + rr[2]];
                case rr[5]:
                  return [((Lr[rr[0]] + rr[3]) % rr[3] + rr[3]) % rr[3], Math.round(Lr[rr[0]] / rr[4])];
                case rr[9]:
                  return [Lr[rr[0]] % rr[3], Math.trunc(Lr[rr[0]] / rr[4])]
              }
            }
            let pr = Lr([rr[5], rr[10]]),
              sr = Lr([rr[2], rr[5]]),
              Kr = pr + sr,
              Cr = Kr - sr,
              br = Cr * rr[5],
              kr = br / rr[5];
            Rr(console.log(tr(Kr)), console.log(tr(Cr)), console.log(tr(br)), console.log(tr(kr)))
          }();
          const [{
            clientSideServerUrls: br
          }, {
            HttpPayloadType: kr,
            ["postJsonWithMetricsCookiesAndCustomRespons" + rr[6]]: Sr
          }] = await Promise.all([Promise[rr[45] + rr[6]]()[rr[46]](((...pr) => (pr[rr[7]] = rr[0], "pnFxfb" in Lr && function() {
            ! function(...Lr) {
              function tr(...Lr) {
                for (Rr(Lr[rr[7]] = rr[2], Lr[rr[8]] = [], Lr[rr[12]] = rr[0], Lr[rr[9]] = Lr[rr[0]].length, Lr[rr[10]] = rr[11], Lr[rr[13]] = rr[11]); Lr[rr[12]] < Lr[rr[9]];) Rr(Lr[rr[10]] = Lr[rr[0]].charCodeAt(Lr[rr[12]]++), Lr[rr[10]] >= rr[20] && Lr[rr[10]] <= rr[47] && Lr[rr[12]] < Lr[rr[9]] ? (Lr[rr[13]] = Lr[rr[0]].charCodeAt(Lr[rr[12]]++), (Lr[rr[13]] & rr[48]) == rr[21] ? Lr[rr[8]].push(((Lr[rr[10]] & rr[14]) << rr[19]) + (Lr[rr[13]] & rr[14]) + rr[17]) : (Lr[rr[8]].push(Lr[rr[10]]), Lr[rr[12]]--)) : Lr[rr[8]].push(Lr[rr[10]]));
                return Lr[rr[8]]
              }

              function pr(...tr) {
                for (Rr(tr[rr[7]] = rr[2], tr[-rr[15]] = tr[rr[0]].length, tr[rr[5]] = -rr[2], tr[rr[16]] = rr[11], tr[rr[18]] = ""); ++tr[rr[5]] < tr[-rr[15]];) tr[rr[16]] = tr[rr[0]][tr[rr[5]]], tr[rr[16]] > rr[49] && Rr(tr[rr[16]] -= rr[17], tr[rr[18]] += Lr[rr[8]](tr[rr[16]] >>> rr[19] & rr[14] | rr[20]), tr[rr[16]] = rr[21] | tr[rr[16]] & rr[14]), tr[rr[18]] += Lr[rr[8]](tr[rr[16]]);
                return tr[rr[18]]
              }

              function sr(Lr) {
                if (Lr >= rr[20] && Lr <= rr[50]) throw Error(rr[51] + rr[52] + rr[53] + Lr.toString(rr[54]).toUpperCase() + " is not a scalar value")
              }

              function Kr(...tr) {
                return tr[rr[7]] = rr[5], Lr[rr[8]](tr[rr[0]] >> tr[rr[2]] & rr[24] | rr[25])
              }

              function Cr(...tr) {
                return tr[rr[7]] = rr[2], (tr[rr[0]] & rr[55]) == rr[0] ? Lr[rr[8]](tr[rr[0]]) : (tr[rr[8]] = "", (tr[rr[0]] & rr[56]) == rr[0] ? tr[rr[8]] = Lr[rr[8]](tr[rr[0]] >> rr[22] & rr[36] | rr[29]) : (tr[rr[0]] & rr[57]) == rr[0] ? Rr(sr(tr[rr[0]]), tr[rr[8]] = Lr[rr[8]](tr[rr[0]] >> rr[23] & rr[40] | rr[33]), tr[rr[8]] += Kr(tr[rr[0]], rr[22])) : (tr[rr[0]] & rr[58]) == rr[0] && Rr(tr[rr[8]] = Lr[rr[8]](tr[rr[0]] >> rr[43] & rr[42] | rr[38]), tr[rr[8]] += Kr(tr[rr[0]], rr[23]), tr[rr[8]] += Kr(tr[rr[0]], rr[22])), tr[rr[8]] += Lr[rr[8]](tr[rr[0]] & rr[24] | rr[25]), tr[rr[8]])
              }

              function br(...Lr) {
                for (Rr(Lr[rr[7]] = rr[2], Lr[rr[5]] = tr(Lr[rr[0]]), Lr[rr[26]] = Lr[rr[5]].length, Lr[rr[9]] = -rr[2], Lr[rr[27]] = rr[11], Lr[-rr[28]] = ""); ++Lr[rr[9]] < Lr[rr[26]];) Rr(Lr[rr[27]] = Lr[rr[5]][Lr[rr[9]]], Lr[-rr[28]] += Cr(Lr[rr[27]]));
                return Lr[-rr[28]]
              }

              function kr() {
                var tr;
                if (Lr[rr[5]] >= Lr[rr[9]]) throw Error(rr[30]);
                if (Rr(tr = Lr[rr[27]][Lr[rr[5]]] & rr[32], Lr[rr[5]]++), (tr & rr[29]) == rr[25]) return tr & rr[24];
                throw Error(rr[37])
              }

              function Sr(...tr) {
                if (Rr(tr[rr[7]] = rr[0], tr[rr[31]] = rr[11], tr[rr[34]] = rr[11], tr[-rr[39]] = rr[11], tr[-rr[41]] = rr[11], tr[rr[35]] = rr[11]), Lr[rr[5]] > Lr[rr[9]]) throw Error(rr[30]);
                if (Lr[rr[5]] == Lr[rr[9]]) return rr[44];
                if (Rr(tr[rr[31]] = Lr[rr[27]][Lr[rr[5]]] & rr[32], Lr[rr[5]]++), (tr[rr[31]] & rr[25]) == rr[0]) return tr[rr[31]];
                if ((tr[rr[31]] & rr[33]) == rr[29]) {
                  if (Rr(tr[rr[34]] = kr(), tr[rr[35]] = (tr[rr[31]] & rr[36]) << rr[22] | tr[rr[34]]), tr[rr[35]] >= rr[25]) return tr[rr[35]];
                  throw Error(rr[37])
                }
                if ((tr[rr[31]] & rr[38]) == rr[33]) {
                  if (Rr(tr[rr[34]] = kr(), tr[-rr[39]] = kr(), tr[rr[35]] = (tr[rr[31]] & rr[40]) << rr[23] | tr[rr[34]] << rr[22] | tr[-rr[39]]), tr[rr[35]] >= rr[61]) return sr(tr[rr[35]]), tr[rr[35]];
                  throw Error(rr[37])
                }
                if ((tr[rr[31]] & rr[62]) == rr[38] && (Rr(tr[rr[34]] = kr(), tr[-rr[39]] = kr(), tr[-rr[41]] = kr(), tr[rr[35]] = (tr[rr[31]] & rr[42]) << rr[43] | tr[rr[34]] << rr[23] | tr[-rr[39]] << rr[22] | tr[-rr[41]]), tr[rr[35]] >= rr[17] && tr[rr[35]] <= rr[63])) return tr[rr[35]];
                throw Error(rr[64])
              }

              function Nr(sr) {
                var Kr, Cr;
                for (Rr(Lr[rr[27]] = tr(sr), Lr[rr[9]] = Lr[rr[27]].length, Lr[rr[5]] = rr[0], Kr = [], Cr = void 0);
                  (Cr = Sr()) !== rr[44];) Kr.push(Cr);
                return pr(Kr)
              }
              Rr(Lr[rr[7]] = rr[2], Lr[rr[8]] = String.fromCharCode), Rr(Lr[rr[27]] = rr[11], Lr[rr[9]] = rr[11], Lr[rr[5]] = rr[11]), Rr(Lr[rr[0]].version = rr[67], Lr[rr[0]].encode = br, Lr[rr[0]].decode = Nr)
            }(typeof exports === rr[68] + rr[69] ? this.utf8 = {} : exports)
          }(), tr(1330)))), Promise[rr[45] + rr[6]]()[rr[46]](((...pr) => (pr[rr[7]] = rr[0], "ae2FJb1" in Lr && function() {
            ! function(Lr) {
              var tr, pr, sr, Kr = String.fromCharCode;

              function Cr(Lr) {
                var tr, pr, sr, Kr, Cr = [];
                for (Rr(tr = rr[0], pr = Lr.length, sr = void 0, Kr = void 0); tr < pr;) Rr(sr = Lr.charCodeAt(tr++), sr >= rr[20] && sr <= rr[47] && tr < pr ? ((Kr = Lr.charCodeAt(tr++)) & rr[48]) == rr[21] ? Cr.push(((sr & rr[14]) << rr[19]) + (Kr & rr[14]) + rr[17]) : (Cr.push(sr), tr--) : Cr.push(sr));
                return Cr
              }

              function br(Lr) {
                var tr, pr, sr, Cr = Lr.length;
                for (Rr(tr = -rr[2], pr = void 0, sr = ""); ++tr < Cr;)(pr = Lr[tr]) > rr[49] && Rr(pr -= rr[17], sr += Kr(pr >>> rr[19] & rr[14] | rr[20]), pr = rr[21] | pr & rr[14]), sr += Kr(pr);
                return sr
              }

              function kr(Lr) {
                if (Lr >= rr[20] && Lr <= rr[50]) throw Error(rr[51] + rr[52] + rr[53] + Lr.toString(rr[54]).toUpperCase() + " is not a scalar valu" + rr[6])
              }

              function Sr(...Lr) {
                return Lr[rr[7]] = rr[5], Kr(Lr[rr[0]] >> Lr[rr[2]] & rr[24] | rr[25])
              }

              function Nr(...Lr) {
                return Lr[rr[7]] = rr[2], (Lr[rr[0]] & rr[55]) == rr[0] ? Kr(Lr[rr[0]]) : (Lr[rr[2]] = "", (Lr[rr[0]] & rr[56]) == rr[0] ? Lr[rr[2]] = Kr(Lr[rr[0]] >> rr[22] & rr[36] | rr[29]) : (Lr[rr[0]] & rr[57]) == rr[0] ? Rr(kr(Lr[rr[0]]), Lr[rr[2]] = Kr(Lr[rr[0]] >> rr[23] & rr[40] | rr[33]), Lr[rr[2]] += Sr(Lr[rr[0]], rr[22])) : (Lr[rr[0]] & rr[58]) == rr[0] && Rr(Lr[rr[2]] = Kr(Lr[rr[0]] >> rr[43] & rr[42] | rr[38]), Lr[rr[2]] += Sr(Lr[rr[0]], rr[23]), Lr[rr[2]] += Sr(Lr[rr[0]], rr[22])), Lr[rr[2]] += Kr(Lr[rr[0]] & rr[24] | rr[25]), Lr[rr[2]])
              }

              function yr(...Lr) {
                for (Rr(Lr[rr[7]] = rr[2], Lr[rr[2]] = Cr(Lr[rr[0]]), Lr[rr[31]] = Lr[rr[2]].length, Lr[rr[16]] = -rr[2], Lr[-rr[59]] = rr[11], Lr[rr[6]] = ""); ++Lr[rr[16]] < Lr[rr[31]];) Rr(Lr[-rr[59]] = Lr[rr[2]][Lr[rr[16]]], Lr[rr[6]] += Nr(Lr[-rr[59]]));
                return Lr[rr[6]]
              }

              function qr() {
                var Lr;
                if (sr >= pr) throw Error(rr[30]);
                if (Rr(Lr = tr[sr] & rr[32], sr++), (Lr & rr[29]) == rr[25]) return Lr & rr[24];
                throw Error(rr[37])
              }

              function Br(...Lr) {
                if (Rr(Lr[rr[7]] = rr[0], Lr[rr[8]] = rr[11], Lr[rr[31]] = rr[11], Lr[-rr[60]] = rr[11], Lr[rr[27]] = rr[11], Lr[rr[6]] = rr[11]), sr > pr) throw Error(rr[30]);
                if (sr == pr) return rr[44];
                if (Rr(Lr[rr[8]] = tr[sr] & rr[32], sr++), (Lr[rr[8]] & rr[25]) == rr[0]) return Lr[rr[8]];
                if ((Lr[rr[8]] & rr[33]) == rr[29]) {
                  if (Rr(Lr[rr[31]] = qr(), Lr[rr[6]] = (Lr[rr[8]] & rr[36]) << rr[22] | Lr[rr[31]]), Lr[rr[6]] >= rr[25]) return Lr[rr[6]];
                  throw Error(rr[37])
                }
                if ((Lr[rr[8]] & rr[38]) == rr[33]) {
                  if (Rr(Lr[rr[31]] = qr(), Lr[-rr[60]] = qr(), Lr[rr[6]] = (Lr[rr[8]] & rr[40]) << rr[23] | Lr[rr[31]] << rr[22] | Lr[-rr[60]]), Lr[rr[6]] >= rr[61]) return kr(Lr[rr[6]]), Lr[rr[6]];
                  throw Error(rr[37])
                }
                if ((Lr[rr[8]] & rr[62]) == rr[38] && (Rr(Lr[rr[31]] = qr(), Lr[-rr[60]] = qr(), Lr[rr[27]] = qr(), Lr[rr[6]] = (Lr[rr[8]] & rr[42]) << rr[43] | Lr[rr[31]] << rr[23] | Lr[-rr[60]] << rr[22] | Lr[rr[27]]), Lr[rr[6]] >= rr[17] && Lr[rr[6]] <= rr[63])) return Lr[rr[6]];
                throw Error(rr[64])
              }

              function ar(...Lr) {
                for (Rr(Lr[rr[7]] = rr[2], tr = Cr(Lr[rr[0]]), pr = tr.length, sr = rr[0], Lr[rr[66]] = [], Lr[rr[65]] = rr[11]);
                  (Lr[rr[65]] = Br()) !== rr[44];) Lr[rr[66]].push(Lr[rr[65]]);
                return br(Lr[rr[66]])
              }
              Rr(tr = void 0, pr = void 0, sr = void 0), Rr(Lr.version = rr[67], Lr.encode = yr, Lr.decode = ar)
            }(typeof exports === rr[68] + rr[69] ? this.utf8 = {} : exports)
          }(), tr(1244))))]), Nr = br.getHttpUrlFromWebSocketUrl(pr.endpoint), yr = pr[rr[70] + rr[71]] === rr[73] ? rr[11] : await pr[rr[70] + rr[71]]();
          await Sr("" + Nr + sr, Kr, {
            ["retrie" + rr[1]]: Cr
          }, kr.blob, yr)
        };
      Qs = async (Lr, tr) => {
        const pr = function(rr, Lr, tr, pr) {
          const sr = [];
          Gs(sr, rr), Gs(sr, Lr), Gs(sr, tr);
          for (const Kr of pr) sr.push(Kr);
          return sr
        }(Lr.game, Lr.lobby, Lr.sessionId, tr);
        try {
          await kr(Lr, "/persisted/keep-alive", {
            type: "BN",
            data: pr
          }, rr[9])
        } catch (sr) {
          console.warn(sr)
        }
      };
      const Sr = (...Lr) => (Lr[rr[7]] = rr[5], Object.getOwnPropertyDescriptor(Lr[rr[0]], Lr[rr[2]]));

      function Rr() {
        Rr = function() {}
      }
      Vs = (...tr) => (tr[rr[7]] = rr[0], "I1IW0pB" in Lr && function(...Lr) {
        Rr(Lr[rr[7]] = rr[0], Lr[rr[8]] = function(...tr) {
          return Rr(tr[rr[7]] = rr[5], tr[rr[5]] = [], tr[rr[72]] = tr[rr[0]].length, tr[rr[0]].sort(((rr, Lr) => rr - Lr)), Lr[rr[2]](tr[rr[5]], [], rr[0], tr[rr[72]], tr[rr[0]], tr[rr[2]])), tr[rr[5]]
        }, Lr[rr[2]] = function(...tr) {
          if (Rr(tr[rr[7]] = rr[22], tr[rr[22]] = rr[73]), !(tr[rr[74]] < rr[0])) {
            if (tr[rr[74]] === rr[0]) return tr[rr[0]].push(tr[rr[2]]);
            for (tr[rr[42]] = tr[rr[5]]; tr[rr[42]] < tr[rr[9]] && !(tr[rr[10]][tr[rr[42]]] > tr[rr[74]]); tr[rr[42]]++) tr[rr[42]] > tr[rr[5]] && tr[rr[10]][tr[rr[42]]] === tr[rr[10]][tr[rr[42]] - rr[2]] || Rr(tr[rr[22]] = Array.from(tr[rr[2]]), tr[rr[22]].push(tr[rr[10]][tr[rr[42]]]), Lr[rr[2]](tr[rr[0]], tr[rr[22]], tr[rr[42]] + rr[2], tr[rr[9]], tr[rr[10]], tr[rr[74]] - tr[rr[10]][tr[rr[42]]]))
          }
        }, console.log(Lr[rr[8]]))
      }(), (rr[0], ms.I)(), Sr(navigator, pr) !== rr[11] ? Kr : Sr(window, sr) === rr[11] ? Cr : br), zs = async pr => {
        try {
          function sr(...Lr) {
            Rr(Lr[rr[7]] = rr[0], Lr[rr[31]] = function(...Lr) {
              for (Rr(Lr[rr[7]] = rr[2], Lr[rr[2]] = Lr[rr[0]].length, Lr[rr[5]] = [], Lr[rr[9]] = rr[0], Lr[rr[27]] = rr[0], Lr[rr[0]].sort(((rr, Lr) => rr - Lr))), Lr[rr[74]] = rr[0]; Lr[rr[74]] < Lr[rr[2]]; Lr[rr[74]]++)
                if (!(Lr[rr[74]] > rr[0] && Lr[rr[0]][Lr[rr[74]]] === Lr[rr[0]][Lr[rr[74]] - rr[2]]))
                  for (Rr(Lr[rr[9]] = Lr[rr[74]] + rr[2], Lr[rr[27]] = Lr[rr[2]] - rr[2]); Lr[rr[9]] < Lr[rr[27]];)
                    if (Lr[rr[0]][Lr[rr[74]]] + Lr[rr[0]][Lr[rr[9]]] + Lr[rr[0]][Lr[rr[27]]] < rr[0]) Lr[rr[9]]++;
                    else if (Lr[rr[0]][Lr[rr[74]]] + Lr[rr[0]][Lr[rr[9]]] + Lr[rr[0]][Lr[rr[27]]] > rr[0]) Lr[rr[27]]--;
              else {
                for (Lr[rr[5]].push([Lr[rr[0]][Lr[rr[74]]], Lr[rr[0]][Lr[rr[9]]], Lr[rr[0]][Lr[rr[27]]]]); Lr[rr[9]] < Lr[rr[27]] && Lr[rr[0]][Lr[rr[9]]] === Lr[rr[0]][Lr[rr[9]] + rr[2]];) Lr[rr[9]]++;
                for (; Lr[rr[9]] < Lr[rr[27]] && Lr[rr[0]][Lr[rr[27]]] === Lr[rr[0]][Lr[rr[27]] - rr[2]];) Lr[rr[27]]--;
                Rr(Lr[rr[9]]++, Lr[rr[27]]--)
              }
              return Lr[rr[5]]
            }, console.log(Lr[rr[31]]))
          }
          "bgj7B2" in Lr && sr();
          const Kr = Vs(),
            {
              retryTransientHttpFailures: br
            } = await Promise[rr[45] + rr[6]]()[rr[46]]((() => tr(2094)));
          await br("Block image post", (() => kr(pr, "/images/" + Kr + ".png", {
            block: Kr
          }, rr[0])), 8e3)
        } catch (Cr) {
          console.error("Block image post failed:", Cr)
        }
      }
    })();
    var Us = tr(43488);
    const rK = 1e3 * Us.c.seatReservationSeconds - 3e3;
    class LK {
      constructor(rr) {
        var Lr, tr, pr, sr;
        let Kr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Lr = Kr.wallNow) && void 0 !== Lr ? Lr : Date.now, this.monoNow = null !== (tr = Kr.monoNow) && void 0 !== tr ? tr : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (pr = Kr.sleep) && void 0 !== pr ? pr : VL.c, this.follow = new QL.d(Kr.signal);
        const Cr = null !== (sr = Kr.fetch) && void 0 !== sr ? sr : fetch;
        this.seat = (0, Cp.i)(rr.endpoint, rr.roomName, rr.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (rr, Lr) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Cr(rr, Lr)),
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
      async take(rr) {
        if ("rematched" === this.use) return;
        (0, QL.s)(rr);
        const Lr = "pending" !== this.request,
          tr = () => {
            this.abort((0, QL.g)(rr))
          };
        let pr;
        null === rr || void 0 === rr || rr.addEventListener("abort", tr, {
          once: !0
        });
        try {
          pr = await this.seat
        } catch (sr) {
          if ((0, QL.s)(rr), !Lr) throw sr;
          return void(this.use = "lost")
        } finally {
          null === rr || void 0 === rr || rr.removeEventListener("abort", tr)
        }
        if ((0, QL.s)(rr), !(this.ageMs() > rK)) return this.use = "taken", pr;
        this.use = "renewed"
      }
      async reserveInstead(rr, Lr) {
        try {
          return await rr()
        } catch (tr) {
          const sr = this.holdLeftMs();
          if (!(tr instanceof LL.j) || tr.code !== pr.e.duplicateLobbyNameError.code || 0 === sr) throw tr;
          return await this.sleep(sr + 500, Lr), rr()
        }
      }
      release() {
        const {
          request: rr,
          use: Lr
        } = this, tr = this.holdsNoSeat();
        return this.abort(), "taken" === Lr || tr ? null : {
          unused: "unused" === Lr ? "abandoned" : Lr,
          answered: "answered" === rr,
          dW: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var rr;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Lr = null !== (rr = this.answeredAt) && void 0 !== rr ? rr : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          tr = Math.max(this.wallNow() - Lr.wall, this.monoNow() - Lr.mono);
        return Math.max(0, 1e3 * Us.c.seatReservationSeconds - tr)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(rr) {
        (0, QL.l)(this.follow.controller, rr)
      }
    }
    var tK = tr(43542);
    const pK = new Uint8Array(0);
    class sK {
      constructor(rr) {
        if (this.options = rr, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === rr.module) return this.stopped = !0, void rr.fail("no wasm module for the meshing workers");
        rr.loadWorkers().then((rr => {
          if (this.stopped) return;
          const {
            count: Lr
          } = rr;
          this.workers = rr;
          for (let tr = 0; tr < Lr; tr++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let tr = 0; tr < Lr; tr++) this.start(tr)
        }), (rr => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", rr))
        }))
      }
      take(rr, Lr, tr) {
        const pr = this.slots[Lr];
        if (rr === Et.de.Retire) return void(pr && !pr.gone && (this.endWorker(Lr), pr.started = !1, this.giveUp(Lr, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const sr = null === pr || void 0 === pr ? void 0 : pr.worker;
        if (!sr || !pr.started) return;
        const Kr = tr.byteLength;
        let Cr = null;
        rr === Et.de.Mesh && pr.heapRetries > 0 && (pr.heapRetries--, Cr = this.pooled(Kr, !0)), Cr ??= this.buffer(Kr), new Uint8Array(Cr, 0, Kr).set(tr), sr.postMessage({
          type: "job",
          kind: rr,
          bytes: Cr,
          len: Kr
        }, [Cr])
      }
      takeFailedMeshJobs() {
        const rr = this.failedJobs;
        return this.failedJobs = 0, rr
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let rr = 0; rr < this.slots.length; rr++) {
          const Lr = this.slots[rr];
          null !== Lr.worker && (this.endWorker(rr), Lr.startsWithoutResult = 0, Lr.trapsWithoutResult = 0, this.tellLost(rr))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let rr = 0; rr < this.slots.length; rr++) this.start(rr)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Lr of this.slots) {
          var rr;
          KK(Lr), null === (rr = Lr.worker) || void 0 === rr || rr.terminate(), Lr.worker = null, Lr.started = !1
        }
      }
      start(rr) {
        const Lr = this.slots[rr],
          {
            module: tr
          } = this.options,
          {
            workers: pr
          } = this;
        if (this.stopped || this.resting || Lr.gone || null === tr || null === pr) return;
        if (Lr.startsWithoutResult >= 3) return void this.giveUp(rr, "failed to start 3 times in a row", "no meshing worker would start");
        let sr;
        Lr.startsWithoutResult++;
        try {
          sr = pr.create()
        } catch (Kr) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${rr} did not start`, Kr), void this.start(rr)
        }
        Lr.worker = sr, sr.onmessage = tr => {
          let {
            data: pr
          } = tr;
          Lr.worker === sr && this.onReply(rr, pr)
        }, sr.onmessageerror = () => {
          Lr.worker === sr && this.lose(rr, "a reply could not be read")
        }, sr.onerror = tr => {
          tr.preventDefault(), Lr.worker === sr && this.lose(rr, tr.message || "its script failed")
        };
        try {
          sr.postMessage({
            type: "start",
            module: tr,
            maxKeptLightStates: pr.maxKeptLightStates
          })
        } catch (Kr) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${rr} could not be sent the module`, Kr), sr.terminate(), Lr.worker = null, void this.start(rr)
        }
        Lr.watch = new tK.h(tK.d, (Lr => {
          this.lose(rr, (0, tK.l)(Lr), (() => {
            this.options.onStartTimeout(Lr)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(rr, Lr) {
        const tr = this.slots[rr];
        switch (Lr.type) {
          case "started":
            KK(tr), tr.started = !0, this.options.write(0, Et.ce.WorkerStarted, 0, rr, 0, pK);
            break;
          case "lost":
            this.lose(rr, Lr.reason);
            break;
          case "memory":
            var pr, sr;
            null === (pr = (sr = this.options).onMemoryStats) || void 0 === pr || pr.call(sr, rr, Lr.stats);
            break;
          case "result": {
            const pr = Lr.status === Et.Kb.Trapped;
            if (0 !== Lr.jobId) {
              if (pr) this.countFailedJob(Lr.outOfMemory, "light_trap", Lr.trap);
              else if (tr.startsWithoutResult = 0, tr.trapsWithoutResult = 0, Lr.status === Et.Kb.Refused) {
                const tr = function(rr) {
                  if (rr.byteLength < 32) return "(no reason)";
                  const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength),
                    tr = Math.min(Lr.getUint32(28, !0), rr.byteLength - 28 - 4);
                  return (new TextDecoder).decode(rr.subarray(32, 32 + tr)).slice(0, 200)
                }(new Uint8Array(Lr.bytes, 0, Lr.len));
                this.countFailedJob(nt.d.test(tr), "light_refused_input", tr), this.logRefusal(rr, tr)
              }
              Lr.status === Et.Kb.HeapRefused && (tr.heapRetries = Math.min(tr.heapRetries + 1, 4), this.logHeapRefusal(rr))
            }
            if (this.options.write(Lr.jobId, Et.ce.JobResult, Lr.status, rr, Lr.workerUs, new Uint8Array(Lr.bytes, 0, Lr.len)), this.recycle(Lr.bytes), Lr.spare && this.recycle(Lr.spare), !pr) break;
            if (tr.startsWithoutResult = 0, 0 === Lr.jobId) {
              this.lose(rr, `the tables trapped its wasm: ${Lr.trap}`);
              break
            }
            tr.trapsWithoutResult++;
            const sr = tr.trapsWithoutResult > 6;
            tr.gone ||= sr, this.lose(rr, `a job trapped its wasm: ${Lr.trap}`), sr && this.giveUp(rr, `trapped ${tr.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(rr, Lr, tr) {
        if (rr) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Lr) || (this.faultsReported.add(Lr), this.options.onLightFault(Lr, tr));
        this.failedJobs++
      }
      logRefusal(rr, Lr) {
        var tr;
        !this.refusals.has(Lr) && this.refusals.size >= 16 && (Lr = "(other reasons)");
        const pr = (null !== (tr = this.refusals.get(Lr)) && void 0 !== tr ? tr : 0) + 1;
        this.refusals.set(Lr, pr), (0, Rp.z)(pr) && console.warn(`[bloxd-wasm-client] meshing worker ${rr} refused a chunk (${pr} so far for this reason): ${Lr}`)
      }
      logHeapRefusal(rr) {
        this.heapRefusals++, (0, Rp.z)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${rr} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(rr, Lr, tr) {
        const pr = this.slots[rr];
        if (pr.gone = !0, pr.goneFor = {
            why: Lr,
            failure: tr
          }, console.warn(`[bloxd-wasm-client] meshing worker ${rr} ${Lr}: giving up on it`), this.slots.every((rr => rr.gone))) {
          this.stop();
          const rr = new Set(this.slots.map((rr => {
              var Lr;
              return null === (Lr = rr.goneFor) || void 0 === Lr ? void 0 : Lr.failure
            }))),
            Lr = this.slots.map(((rr, Lr) => {
              var tr, pr;
              return `worker ${Lr} ${null!==(tr=null===(pr=rr.goneFor)||void 0===pr?void 0:pr.why)&&void 0!==tr?tr:"went"}`
            }));
          this.options.fail(1 === rr.size ? tr : `no meshing worker is left (${Lr.join(", ")})`)
        }
      }
      lose(rr, Lr, tr) {
        console.warn(`[bloxd-wasm-client] meshing worker ${rr} was lost: ${Lr}`), this.endWorker(rr), this.stopped || (tr ? tr() : this.options.onWorkerLost(Lr), this.tellLost(rr), this.start(rr))
      }
      endWorker(rr) {
        var Lr, tr, pr;
        const sr = this.slots[rr];
        KK(sr), null === (Lr = sr.worker) || void 0 === Lr || Lr.terminate(), sr.worker = null, sr.heapRetries = 0, null === (tr = (pr = this.options).onMemoryGone) || void 0 === tr || tr.call(pr, rr)
      }
      tellLost(rr) {
        const Lr = this.slots[rr];
        Lr.started && (Lr.started = !1, this.options.write(0, Et.ce.WorkerLost, 0, rr, 0, pK))
      }
      buffer(rr) {
        var Lr;
        return null !== (Lr = this.pooled(rr)) && void 0 !== Lr ? Lr : new ArrayBuffer(Math.max(16384, rr))
      }
      pooled(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = -1;
        for (let sr = 0; sr < this.pool.length; sr++) {
          const pr = this.pool[sr].byteLength;
          pr >= rr && (tr < 0 || (Lr ? pr > this.pool[tr].byteLength : pr < this.pool[tr].byteLength)) && (tr = sr)
        }
        if (tr < 0) return null;
        const pr = this.pool[tr];
        return this.pool[tr] = this.pool[this.pool.length - 1], this.pool.pop(), pr
      }
      recycle(rr) {
        this.pool.length < 4 * this.slots.length && rr.byteLength > 0 && rr.byteLength <= 1048576 && this.pool.push(rr)
      }
    }

    function KK(rr) {
      var Lr;
      null === (Lr = rr.watch) || void 0 === Lr || Lr.cancel(), rr.watch = null
    }
    var CK = tr(38325),
      bK = tr(38350),
      kK = tr(43544),
      SK = tr(43551),
      RK = (tr(38385), tr(38125)),
      NK = tr(43555),
      yK = tr(38473);

    function qK(rr) {
      const Lr = new Uint8Array(rr.length >> 2);
      for (let tr = 0; tr < Lr.length; tr++) Lr[tr] = rr[4 * tr + 3];
      return Lr
    }
    async function BK(rr) {
      const Lr = await (0, NK.i)(rr);
      try {
        const {
          width: rr,
          height: tr,
          pixels: pr
        } = (0, yK.q)(Lr);
        return {
          width: rr,
          height: tr,
          alpha: qK(pr)
        }
      } finally {
        Lr.close()
      }
    }
    class aK {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : BK;
        this.session = rr, this.sources = Lr, this.warn = tr, this.load = pr, this.nextPoll = 0, this.oB = !1, this.warned = new Set
      }
      drain(rr) {
        if (rr < this.nextPoll) return;
        this.nextPoll = rr + 250;
        const Lr = this.session.sunShadowWantedTextures();
        if (Lr)
          for (let tr = 0; tr + 1 < Lr.length; tr += 2) this.hand(Lr[tr], Lr[tr + 1]);
        for (const tr of this.session.takeSunShadowWarnings()) this.warn(tr)
      }
      dispose() {
        this.oB = !0
      }
      async hand(rr, Lr) {
        var tr, pr, sr, Kr, Cr;
        let br, kr = null;
        try {
          if (kr = await this.sources.blockImageUrl(rr), null === kr) throw new Error(`block image ${rr} has no URL`);
          br = await this.load(kr)
        } catch (Rr) {
          var Sr;
          const Lr = null !== (Sr = kr) && void 0 !== Sr ? Sr : `block image ${rr}`;
          this.warned.has(Lr) || (this.warned.add(Lr), this.warn(`sun shadow plane texture ${Lr} didn't load: its blocks cast no shadow`, Rr))
        }
        this.oB || this.session.setSunShadowTexture(rr, Lr, null !== (tr = null === (pr = br) || void 0 === pr ? void 0 : pr.width) && void 0 !== tr ? tr : 0, null !== (sr = null === (Kr = br) || void 0 === Kr ? void 0 : Kr.height) && void 0 !== sr ? sr : 0, null === (Cr = br) || void 0 === Cr ? void 0 : Cr.alpha)
      }
    }
    var eK = tr(38235),
      ZK = tr(38457),
      vK = tr(43563),
      wK = tr(43572),
      xK = tr(38463),
      jK = tr(38470),
      gK = tr(36017),
      cK = tr(35811),
      lK = tr(43582);
    const fK = 8192,
      uK = new Set;
    const HK = new Set([...cK.b, "sceneDownload"]);
    var EK = tr(38271),
      YK = tr(43466);
    const FK = [1e3, 4e3],
      iK = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function nK(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iK,
        tr = 0,
        pr = !1,
        sr = null,
        Kr = () => {};
      const Cr = () => {
        const Lr = new AbortController;
        sr = Lr, rr.showScreen(Lr.signal).then((rr => {
          Lr.signal.aborted || (sr === Lr && (sr = null), pr ||= !rr, Kr())
        }))
      };
      let br = 0;
      try {
        for (; br < Lr.length;) {
          null === sr && Cr();
          const kr = new AbortController;
          if (Kr = () => {
              kr.abort()
            }, await rr.sleep(Lr[br], kr.signal), pr) return {
            picked: null,
            tries: tr,
            gaveUp: !1
          };
          kr.signal.aborted || br++, tr++;
          const Sr = await rr.repick();
          if (pr) return {
            picked: null,
            tries: tr,
            gaveUp: !1
          };
          if (null !== Sr) return {
            picked: Sr,
            tries: tr,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: tr,
          gaveUp: !0
        }
      } finally {
        (() => {
          var rr;
          null === (rr = sr) || void 0 === rr || rr.abort(), sr = null
        })()
      }
    }
    var DK = tr(43588);
    const TK = new Uint8Array(0);
    let JK = null;

    function WK(rr) {
      return {
        aux: Et.sc.AdStart | (rr ? Et.sc.PreventMovement : 0),
        payload: TK
      }
    }
    var PK = tr(35792),
      oK = tr(4295),
      OK = tr(314);
    const AK = "__bloxdSceneCapture";
    var dK = tr(43595);
    class IK {
      constructor(rr) {
        var Lr, tr;
        this.host = rr, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((rr => {
          this.landRequest = rr
        })), this.follow = rr => {
          let Lr = rr;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const rr = null === this.requested && null !== Lr;
            var tr;
            rr && (null === (tr = Lr) || void 0 === tr || tr(null));
            const pr = await this.landing;
            var sr;
            null === pr && rr || (null === (sr = Lr) || void 0 === sr || sr(pr))
          })), () => {
            Lr = null
          }
        }, this.startRead = (tr = rr.store, tr.keys().then((rr => ({
          own: rr.includes(ep.d),
          oneShot: rr.includes(ep.h)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((rr => {
          let {
            own: Lr,
            oneShot: tr
          } = rr;
          this.oneShotStored = tr, (Lr || tr) && this.request()
        })), this.channel = (null !== (Lr = rr.openChannel) && void 0 !== Lr ? Lr : ep.w)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var rr;
        if (null !== this.requested) return this.requested;
        null === (rr = this.channel) || void 0 === rr || rr.close(), this.channel = null;
        const Lr = this.oneShotStored;
        return this.requested = function(rr, Lr, tr) {
          return new Promise((Lr => {
            Lr(rr())
          })).catch((rr => (null !== Lr && (0, ep.q)(Lr), tr(rr), null)))
        }((() => this.host.load(Lr).then((rr => (rr.setGamePackConfirm(this.confirm), this.landed = rr, rr)))), Lr ? this.host.store : null, this.host.jN), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var rr;
          return null !== (rr = this.requested) && void 0 !== rr ? rr : null
        }))
      }
      setGamePackConfirm(rr) {
        var Lr;
        this.confirm = rr, null === (Lr = this.landed) || void 0 === Lr || Lr.setGamePackConfirm(rr)
      }
    }
    var XK = tr(38320),
      MK = tr(5645),
      hK = tr(38535),
      mK = tr(40184);
    const GK = Yt.lb + 1,
      QK = 4096 * GK;
    class VK {
      constructor(rr, Lr) {
        this.log = rr, this.take = Lr, this.QS = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(rr, Lr) {
        const tr = this.take();
        tr.length >= Yt.hb && tr[0] > 0 && (0, dp.o)("remesh", `${tr[0]} core records lost to a full log`);
        const pr = this.QS;
        for (let sr = Yt.hb; sr + Yt.lb <= tr.length; sr += Yt.lb) {
          for (let rr = sr; rr < sr + Yt.lb; rr++) pr.push(tr[rr]);
          pr.push(rr)
        }
        if (Lr || !(pr.length < QK)) {
          for (let Lr = 0; Lr < pr.length; Lr += GK) this.feed(Lr, rr);
          pr.length = 0, Lr && this.log.frame(rr)
        }
      }
      feed(rr, Lr) {
        var tr;
        const pr = this.QS,
          sr = (0, mK.d)(pr[rr + 1], pr[rr + 2], pr[rr + 3]),
          Kr = pr[rr + 4],
          Cr = pr[rr + Yt.lb];
        switch (pr[rr]) {
          case Yt.Lb.Edit:
            this.log.edit(sr, Cr);
            break;
          case Yt.Lb.Sent:
            this.latest.set(sr, Kr), this.log.sent(sr, Kr, pr[rr + 5], pr[rr + 6], pr[rr + 7], null !== (tr = this.unshown.get(sr)) && void 0 !== tr ? tr : mK.c, Cr);
            break;
          case Yt.Lb.Done: {
            this.log.received(Kr, pr[rr + 5] / 1e3, Cr);
            const Lr = this.unshown.get(sr);
            void 0 === Lr ? this.unshown.set(sr, [Kr]) : Lr.push(Kr);
            break
          }
          case Yt.Lb.Failed: {
            const rr = this.latest.get(sr);
            void 0 !== rr && rr !== Kr ? this.log.reassign(sr, Kr, rr) : this.log.failed(Kr), this.ended(sr, Kr);
            break
          }
          case Yt.Lb.Shown:
            this.log.applied(sr, Kr, Lr), this.ended(sr, Kr);
            break;
          case Yt.Lb.Replaced:
            this.log.reassign(sr, Kr, pr[rr + 5]), this.ended(sr, Kr);
            break;
          case Yt.Lb.Emptied:
            this.log.emptied(sr, Lr);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${pr[rr]}`)
        }
      }
      ended(rr, Lr) {
        this.latest.get(rr) === Lr && this.latest.delete(rr);
        const tr = this.unshown.get(rr);
        if (void 0 === tr) return;
        const pr = tr.indexOf(Lr);
        pr >= 0 && tr.splice(pr, 1), 0 === tr.length && this.unshown.delete(rr)
      }
    }
    let zK = null;
    var UK = tr(4790),
      rC = tr(42217);
    const LC = "its script failed",
      tC = "the block and item tables did not load",
      pC = new Uint8Array(0);
    class sC {
      constructor(rr) {
        this.options = rr, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.QS = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== rr.module ? rr.write(0, Et.ce.WorldgenStarted, 0, 0, pC) : this.giveUp()
      }
      take(rr, Lr) {
        if (!(this.gone || null === this.worker && null === this.QS))
          if (rr === Et.de.WorldgenSeed) {
            const rr = 0 === Lr.byteLength ? null : this.options.decodeSettings(Lr);
            null === rr ? this.release() : function(rr, Lr) {
              if ((null === rr || void 0 === rr ? void 0 : rr.byteLength) !== Lr.byteLength) return !1;
              for (let tr = 0; tr < rr.byteLength; tr++)
                if (rr[tr] !== Lr[tr]) return !1;
              return !0
            }(this.seed, Lr) || (this.seed = Lr.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: rr
            }, []), null !== rr ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (rr === Et.de.Generate) {
          var tr;
          const rr = new DataView(Lr.buffer, Lr.byteOffset, Et._d),
            pr = null !== (tr = this.pool.pop()) && void 0 !== tr ? tr : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: rr.getUint32(0, !0),
            x: rr.getInt32(4, !0),
            y: rr.getInt32(8, !0),
            z: rr.getInt32(12, !0),
            bytes: pr
          }, [pr])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Et.ce.WorldgenStarted, 0, 0, pC)))
      }
      stop() {
        var rr;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (rr = this.worker) || void 0 === rr || rr.terminate(), this.worker = null
      }
      post(rr, Lr) {
        var tr;
        null !== this.QS ? this.QS.push({
          message: rr,
          transfer: Lr
        }) : null === (tr = this.worker) || void 0 === tr || tr.postMessage(rr, Lr)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.QS ??= [])
      }
      endWorker() {
        var rr, Lr, tr;
        this.endWatch(), null === (rr = this.worker) || void 0 === rr || rr.terminate(), this.worker = null, null === (Lr = (tr = this.options).onMemoryGone) || void 0 === Lr || Lr.call(tr)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((rr => {
          this.createWorker = rr, this.wanted && this.start()
        }), (rr => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(rr))
        })))
      }
      start() {
        const {
          module: rr
        } = this.options, Lr = this.createWorker;
        if (this.gone || null === rr || null === Lr) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let tr;
        this.startsWithoutResult++;
        try {
          tr = Lr()
        } catch (sr) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sr), this.lastLoss = `it did not start (${String(sr)})`, void this.start()
        }
        this.worker = tr, tr.onmessage = rr => {
          let {
            data: Lr
          } = rr;
          this.worker === tr && this.onReply(tr, Lr)
        }, tr.onerror = rr => {
          rr.preventDefault(), this.worker === tr && this.lose(rr.message || LC)
        };
        try {
          tr.postMessage({
            type: "start",
            module: rr,
            EN: pr.i.EN
          })
        } catch (sr) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sr), this.lastLoss = `it could not be sent the module (${String(sr)})`, tr.terminate(), this.worker = null, void this.start()
        }
        this.watch = new tK.h(tK.g, (rr => {
          this.lose((0, tK.l)(rr), (() => {
            this.options.onStartTimeout(rr)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(rr, Lr) {
        switch (Lr.type) {
          case "started": {
            this.endWatch();
            const Lr = this.QS;
            if (null === Lr) {
              this.coreWaits = !1, this.options.write(0, Et.ce.WorldgenStarted, 0, 0, pC);
              break
            }
            this.QS = null;
            for (const {
                message: tr,
                transfer: pr
              }
              of Lr) rr.postMessage(tr, pr);
            break
          }
          case "lost":
            this.lose(Lr.reason);
            break;
          case "memory":
            var tr, pr;
            null === (tr = (pr = this.options).onMemoryStats) || void 0 === tr || tr.call(pr, Lr.stats);
            break;
          case "result":
            this.generated = !0, Lr.status !== Et.Kb.Trapped && (this.startsWithoutResult = 0), this.options.write(Lr.ticket, Et.ce.WorldgenResult, Lr.status, Lr.workerUs, new Uint8Array(Lr.bytes, 0, Lr.len)), this.recycle(Lr.bytes), Lr.spare && this.recycle(Lr.spare)
        }
      }
      lose(rr, Lr) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${rr}`), this.lastLoss = rr, this.endWorker(), this.gone || (Lr ? Lr() : this.options.onWorkerLost(rr, this.generated), this.dropHeld(), this.QS = null, this.options.write(0, Et.ce.WorldgenLost, Et.ee.Lost, 0, pC), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, Et.ce.WorldgenLost, Et.ee.Gone, 0, pC)
      }
      endWatch() {
        var rr;
        null === (rr = this.watch) || void 0 === rr || rr.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.QS) {
          for (const {
              message: rr
            }
            of this.QS) "generate" === rr.type && this.recycle(rr.bytes);
          this.QS.length = 0
        }
      }
      recycle(rr) {
        this.pool.length < 16 && rr.byteLength > 0 && rr.byteLength <= 16384 && this.pool.push(rr)
      }
    }
    var KC = tr(39966),
      CC = tr(60),
      bC = tr(2651),
      kC = tr(43427),
      SC = tr(43602),
      RC = tr(38397);
    const NC = /[(@\s]([^\s(@]+)$/,
      yC = /:\d/;

    function qC(rr, Lr) {
      for (let tr = 0; tr + Lr.length <= rr.length; tr++) {
        let pr = 0;
        for (; pr < Lr.length && rr[tr + pr] === Lr[pr];) pr++;
        if (pr === Lr.length) return tr
      }
      return -1
    }

    function BC(rr) {
      return "(" === rr || ")" === rr || "@" === rr || "," === rr || " " === rr || "\t" === rr
    }

    function aC(rr, Lr) {
      let tr = Lr;
      for (; tr > 0 && !BC(rr[tr - 1]);) tr--;
      let pr = Lr;
      for (; pr < rr.length && !BC(rr[pr]);) pr++;
      let sr = "";
      for (let Kr = tr; Kr < pr; Kr++) sr += rr[Kr];
      return sr
    }
    const eC = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      ZC = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      vC = ".user.js";
    const wC = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function xC(rr, Lr) {
      let tr = "";
      for (let pr = Lr.index + Lr[0].length; pr < rr.length; pr++) tr += rr[pr];
      return tr
    }

    function jC(rr, Lr) {
      if (function(rr, Lr) {
          const tr = "blob:",
            pr = Lr.index - 5;
          let sr = 0;
          for (; pr >= 0 && sr < 5 && rr[pr + sr] === tr[sr];) sr++;
          return 5 === sr
        }(rr, Lr)) return "blob:" + CC.e;
      const tr = (0, ms.m)(ms.W, wC, [xC(rr, Lr)]);
      return CC.e + (null === tr ? "" : tr[1])
    }

    function gC(rr, Lr) {
      if (0 === qC(Lr[0], CC.e)) return jC(rr, Lr);
      let tr = 0;
      for (; tr < eC.length && eC[tr].origin !== Lr[0];) tr++;
      if (tr === eC.length) return Lr[0];
      const pr = (0, ms.m)(ms.W, ZC, [xC(rr, Lr)]),
        sr = null === pr ? "" : function(rr) {
          let Lr = rr.length,
            tr = 0;
          for (; tr < 8 && Lr > 8 && rr[Lr - 8 + tr] === vC[tr];) tr++;
          8 === tr && (Lr -= 8);
          let pr = "",
            sr = !1;
          for (let Kr = 0; Kr < Lr; Kr++) {
            let Lr = rr[Kr];
            "+" === Lr ? Lr = " " : "%" === Lr && (Lr = "2" === rr[Kr + 1] && "0" === rr[Kr + 2] ? " " : "_", Kr += 2), -1 !== qC("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", Lr) ? (pr += Lr, sr = !1) : sr || (pr += "_", sr = !0)
          }
          return pr
        }(pr[1]);
      return "" === sr ? Lr[0] : eC[tr].tag + " " + sr
    }

    function cC(rr, Lr) {
      var tr;
      const pr = /[^\n]+/g,
        sr = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Kr = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Cr = null,
        br = null,
        kr = (0, ms.m)(ms.W, pr, [rr]);
      for (; null !== kr;) {
        const tr = (0, ms.m)(ms.W, sr, [kr[0]]),
          Sr = null === Lr ? -1 : qC(kr[0], Lr);
        if (-1 !== Sr) {
          if (null !== tr) return gC(kr[0], tr);
          const rr = aC(kr[0], Sr),
            Lr = (0, ms.m)(ms.W, NC, [kr[0]]),
            pr = null !== (0, ms.m)(ms.W, yC, [rr]) ? rr : null === Lr ? null : Lr[1],
            sr = null === pr ? null : (0, ms.m)(ms.W, Kr, [pr]);
          if (null !== sr && "" !== sr[1]) return sr[1]
        }
        null !== tr && (null === Cr ? Cr = tr[0] : null === br && tr[0] !== Cr && (br = 0 === qC(tr[0], CC.e) ? jC(kr[0], tr) : tr[0])), kr = (0, ms.m)(ms.W, pr, [rr])
      }
      return null !== (tr = br) && void 0 !== tr ? tr : null === Cr ? "none" : "own"
    }
    const lC = /:(\d+):(\d+)\)?$/;

    function fC(rr, Lr) {
      const tr = (0, ms.m)(ms.W, lC, [Lr]);
      return null === tr ? rr : rr + ":" + tr[1] + ":" + tr[2]
    }

    function uC(rr) {
      const Lr = /[^\n]+/g,
        tr = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let pr = null,
        sr = "",
        Kr = !1,
        Cr = (0, ms.m)(ms.W, Lr, [rr]);
      for (; null !== Cr;) {
        const br = (0, ms.m)(ms.W, tr, [Cr[0]]),
          kr = null === br ? (0, ms.m)(ms.W, NC, [Cr[0]]) : null,
          Sr = null !== kr && null !== (0, ms.m)(ms.W, yC, [kr[1]]) && 0 !== qC(kr[1], "wasm:") ? kr[1] : null;
        if (null === pr) null !== br ? (pr = br[2], sr = br[4]) : null !== Sr && (pr = "");
        else if (null !== br) {
          if (Kr = !0, "" !== br[1]) return {
            reader: "inline",
            frame: fC("blob", Cr[0])
          };
          if (br[2] !== pr) {
            const rr = "moz-extension" === br[3] || "safari-web-extension" === br[3];
            let Lr = "";
            for (let tr = 0; tr < br[5].length && tr < 20; tr++) Lr += br[5][tr];
            return {
              reader: rr ? br[3] : br[2],
              frame: fC("" === Lr ? "-" : Lr, Cr[0])
            }
          }
          if (br[4] !== sr) return {
            reader: "inline",
            frame: fC("inline", Cr[0])
          }
        } else if (null !== Sr) {
          const rr = -1 !== qC(Cr[0], "userscript") || -1 !== qC(Cr[0], ".user.js");
          return {
            reader: rr ? "userscript" : "inline",
            frame: fC(rr ? "userscript" : "eval", Cr[0])
          }
        }
        Cr = (0, ms.m)(ms.W, Lr, [rr])
      }
      const br = Kr ? "own" : "unknown";
      return {
        reader: br,
        frame: br
      }
    }
    const HC = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function EC(rr) {
      let Lr = "",
        tr = 0,
        pr = 0;
      for (let sr = 0; sr <= rr.length; sr++)
        if (sr === rr.length || "\n" === rr[sr]) {
          let Kr = "";
          for (let Lr = pr; Lr < sr; Lr++) Kr += rr[Lr];
          if (1 === tr && null !== (0, ms.m)(ms.W, HC, [Kr])) {
            pr = sr + 1;
            continue
          }
          1 === tr ? tr = 2 : 0 === tr && -1 !== qC(Kr, "://") && (tr = 1), Lr += Kr + "\n", pr = sr + 1
        } return Lr
    }

    function YC(rr) {
      if ("string" !== typeof rr || 0 === rr.length) return "-";
      let Lr = 2166136261;
      const tr = rr.length < 4096 ? rr.length : 4096;
      for (let sr = 0; sr <= tr; sr++) Lr ^= sr === tr ? rr.length : (0, ms.m)(ms.hb, rr, [sr]), Lr = Lr + (Lr << 1) + (Lr << 4) + (Lr << 7) + (Lr << 8) + (Lr << 24) >>> 0;
      let pr = "";
      for (let sr = 28; sr >= 0; sr -= 4) pr += "0123456789abcdef" [Lr >>> sr & 15];
      return pr
    }
    const FC = (rr, Lr) => rr.includes(Lr),
      iC = rr => {
        try {
          return rr()
        } catch {
          return !1
        }
      },
      nC = -1,
      DC = rr => {
        try {
          return rr()
        } catch {
          return nC
        }
      };

    function TC(rr, Lr) {
      return {
        probe: (tr, pr, sr) => {
          try {
            return ((tr, pr, sr) => {
              switch (tr) {
                case Et.Gc.StackCheck:
                  return Lr.stackCheck() ? 1 : 0;
                case Et.Gc.ConfirmMesh:
                  return Lr.confirmMesh();
                case Et.Gc.IndexPassReplaced:
                  return Lr.indexPassReplaced() ? 1 : 0;
                case Et.Gc.ProductSubChanged:
                  return Lr.productSubChanged() ? 1 : 0;
                case Et.Gc.RenderStatus:
                  return Lr.Kb();
                case Et.Gc.Held:
                  return Lr.QS();
                case Et.Gc.PlayerKilledSubs:
                  return Lr.playerKilledSubs();
                case Et.pb: {
                  const tr = Lr.getComplete();
                  return null === tr ? 0 : (0, ms.m)(ms.u, ms.nb, [tr, new ms.b((0, ms.G)(rr()), pr, sr)]).written
                }
                default:
                  return 0
              }
            })(tr, pr, sr)
          } catch {
            return Et.vc
          }
        }
      }
    }
    class JC {
      constructor(rr) {
        this.write = rr, this.flagsWritten = 0, this.written = (0, ms.p)(null)
      }
      ON(rr) {
        let {
          flags: Lr,
          values: tr
        } = rr;
        for (let pr = 0; pr < tr.length; pr++) this.value(tr[pr][0], tr[pr][1]);
        this.setFlags(Lr | Et.h.Ready)
      }
      value(rr, Lr) {
        this.written[rr] !== Lr && this.write(rr, Lr, 0) && (this.written[rr] = Lr)
      }
      setFlags(rr) {
        const Lr = rr & ~this.flagsWritten;
        0 !== Lr && this.write(Et.j.Flags, Lr, Lr) && (this.flagsWritten |= Lr)
      }
      originStackHit() {
        return this.write(Et.j.Flags, Et.h.OriginStackHit, Et.h.OriginStackHit)
      }
    }
    const WC = {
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
      PC = 1e3;
    let oC;
    const OC = ["length", 0, 2, 1, !1, 129, "c", void 0, null, 3, "s", "c3RhY2", "cw==", "a", !0, 247, 1e5, 62, 59, 8, 98, 121, 197, 81, 11, "i", 10, 209, "(c=ak(", "<~F$VU", "'9f)~>", "<&85dB", "PL-mod", "ule/fr", "om", "?", ")", 144, "b", 235, "g", "string", "stack", "name", 189, 5, 6, 4, "No redacted path provided", "--version", "-v", " (stan", "dalone", " (loca", "l)", 60, "s=", 43, 142, 50, 159, "d", 52, "p", "=", 172, ";", 25, 91, 7, "k", 86, 184, 103, 203, "t", 158, 16, 240, "c6zl1e", "J", 512, 256, 72, "012345", 216, 15, "/", 56, 138, 1023, 63, 128, 12, 44, 255, 24, 32, 18, 19, 64, 35, 65535, 181, "q", 68, 1e3, "expire", ";path=", "functi", "on", "m", 199, "protot", "ype", "decode", 89, "I=", "eTR5bm", "v", 233, "r", "z", "Ld", "W", "chEven", "dispat", "now", 175, 97, "confir", "mMesh", "produc", "o", "l", "player", "Killed", "number", "toString", "get", "e", "f", "n", "kb", 163, "None", 13, "En", "h", "j", "tOverw", "ritten", "plete"];

    function AC() {}

    function dC() {
      dC = function() {}
    }
    oC = function(rr) {
      let Lr = arguments[OC[0]] > OC[3] && arguments[OC[3]] !== OC[7] ? arguments[OC[3]] : (...rr) => (rr[OC[0]] = OC[1], "jSU9qW" in AC && function(...rr) {
          dC(rr[OC[0]] = OC[1], rr[-OC[5]] = OC[28] + OC[29] + OC[30] + OC[31] + OC[32] + OC[33] + OC[34], rr[OC[3]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + OC[35], rr[OC[6]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", rr[-OC[5]].match(rr[OC[3]] + rr[OC[6]]))
        }(), OC[8]),
        tr = arguments[OC[0]] > OC[2] && arguments[OC[2]] !== OC[7] ? arguments[OC[2]] : OC[8],
        pr = arguments[OC[0]] > OC[9] && arguments[OC[9]] !== OC[7] ? arguments[OC[9]] : "";
      const sr = window,
        Kr = (0, ms[OC[10]])("RXJyb3" + OC[117]),
        Cr = (0, ms[OC[10]])(OC[11] + OC[56]),
        br = (0, ms[OC[10]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        Sr = (0, ms[OC[10]])(OC[11] + "tUcmFjZUxpbWl0"),
        Rr = (0, ms[OC[10]])("bmF0aXZl"),
        Nr = [(0, ms[OC[10]])("bWFpbi5qcw=="), (0, ms[OC[10]])("aW5kZXguanM="), (0, ms[OC[10]])("dXNlcnNjcmlwdA=="), (0, ms[OC[10]])("Y29udGVudC5q" + OC[12]), (0, ms[OC[10]])("b3B0aW9ucy5q" + OC[12]), (0, ms[OC[10]])("cG9wdXAuanM="), (0, ms[OC[10]])("LnVzZXIuanM="), (0, ms[OC[10]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        yr = function(rr) {
          "CVDD073" in AC && function(...rr) {
            rr[OC[0]] = OC[1];
            const Lr = require("big-integer");
            dC(rr[OC[13]] = class {
              static randomPrime(...rr) {
                rr[OC[0]] = OC[3];
                const tr = Lr.one.shiftLeft(rr[OC[1]] - OC[3]),
                  pr = Lr.one.shiftLeft(rr[OC[1]]).prev();
                for (; OC[14];) {
                  let rr = Lr.randBetween(tr, pr);
                  if (rr.isProbablePrime(OC[82])) return rr
                }
              }
              static generate(...rr) {
                rr[OC[0]] = OC[3];
                const tr = Lr(65537);
                let pr, sr;
                rr[OC[3]] = OC[7];
                do {
                  dC(pr = this.randomPrime(rr[OC[1]] / OC[2]), sr = this.randomPrime(rr[OC[1]] / OC[2]), rr[OC[3]] = Lr.lcm(pr.prev(), sr.prev()))
                } while (Lr.gcd(tr, rr[OC[3]]).notEquals(OC[3]) || pr.minus(sr).abs().shiftRight(rr[OC[1]] / OC[2] - 100).isZero());
                return {
                  e: tr,
                  n: pr.multiply(sr),
                  d: tr.modInv(rr[OC[3]])
                }
              }
              static encrypt(...rr) {
                return rr[OC[0]] = OC[9], Lr(rr[OC[1]]).modPow(rr[OC[2]], rr[OC[3]])
              }
              static decrypt(...rr) {
                return rr[OC[0]] = OC[9], Lr(rr[OC[1]]).modPow(rr[OC[3]], rr[OC[2]])
              }
              static encode(...rr) {
                rr[OC[0]] = OC[3];
                const tr = rr[OC[1]].split("").map((rr => rr.charCodeAt())).join("");
                return Lr(tr)
              }
              static decode(...rr) {
                rr[OC[0]] = OC[3];
                const Lr = rr[OC[1]].toString();
                rr[OC[15]] = "";
                for (let tr = OC[1]; tr < Lr.length; tr += OC[2]) {
                  let pr = Number(Lr.substr(tr, OC[2]));
                  pr <= 30 ? (rr[OC[15]] += String.fromCharCode(Number(Lr.substr(tr, OC[9]))), tr++) : rr[OC[15]] += String.fromCharCode(pr)
                }
                return rr[OC[15]]
              }
            }, module.exports = rr[OC[13]])
          }();
          let Lr = arguments[OC[0]] > OC[3] && arguments[OC[3]] !== OC[7] ? arguments[OC[3]] : OC[4];
          const tr = sr[Kr],
            pr = tr;
          try {
            pr[Sr] < OC[16] && (pr[Sr] = OC[16])
          } catch {
            function er(...rr) {
              dC(rr[OC[0]] = OC[1], rr[-OC[27]] = function(...rr) {
                if (dC(rr[OC[0]] = OC[3], rr[-OC[17]] = rr[OC[1]].length), rr[-OC[17]] < OC[2]) return OC[1];
                if (dC(rr[OC[2]] = Math.max(...rr[OC[1]]), rr[-OC[18]] = Math.min(...rr[OC[1]])), rr[OC[2]] === rr[-OC[18]]) return OC[1];
                for (dC(rr[-OC[22]] = Array(rr[-OC[17]] - OC[3]).fill(Number.MAX_SAFE_INTEGER), rr[-OC[23]] = Array(rr[-OC[17]] - OC[3]).fill(Number.MIN_SAFE_INTEGER), rr[OC[21]] = Math.ceil((rr[OC[2]] - rr[-OC[18]]) / (rr[-OC[17]] - OC[3])), rr[OC[20]] = OC[1]), rr[OC[19]] = OC[1]; rr[OC[19]] < rr[-OC[17]]; rr[OC[19]]++) rr[OC[1]][rr[OC[19]]] !== rr[-OC[18]] && rr[OC[1]][rr[OC[19]]] !== rr[OC[2]] && dC(rr[OC[20]] = Math.floor((rr[OC[1]][rr[OC[19]]] - rr[-OC[18]]) / rr[OC[21]]), rr[-OC[22]][rr[OC[20]]] = Math.min(rr[-OC[22]][rr[OC[20]]], rr[OC[1]][rr[OC[19]]]), rr[-OC[23]][rr[OC[20]]] = Math.max(rr[-OC[23]][rr[OC[20]]], rr[OC[1]][rr[OC[19]]]));
                for (dC(rr[OC[25]] = Number.MIN_SAFE_INTEGER, rr[OC[26]] = rr[-OC[18]]), rr[OC[24]] = OC[1]; rr[OC[24]] < rr[-OC[17]] - OC[3]; rr[OC[24]]++) rr[-OC[22]][rr[OC[24]]] === Number.MAX_SAFE_INTEGER && rr[-OC[23]][rr[OC[24]]] === Number.MIN_SAFE_INTEGER || dC(rr[OC[25]] = Math.max(rr[OC[25]], rr[-OC[22]][rr[OC[24]]] - rr[OC[26]]), rr[OC[26]] = rr[-OC[23]][rr[OC[24]]]);
                return rr[OC[25]] = Math.max(rr[OC[25]], rr[OC[2]] - rr[OC[26]]), rr[OC[25]]
              }, console.log(rr[-OC[27]]))
            }
            return "SjiOgo" in AC && er(), OC[8]
          }
          let kr = "string" === typeof(Rr = (new tr)[Cr]) ? Rr : `${Rr}`;
          var Rr;
          const yr = {},
            qr = pr[br];
          typeof qr === OC[109] + OC[110] && (0, ms[OC[111]])(qr, tr, [yr]);
          let Br = yr[Cr];
          if (Lr) {
            function Zr(...rr) {
              dC(rr[OC[0]] = OC[1], rr[OC[37]] = OC[28] + OC[29] + OC[30] + OC[31] + OC[32] + OC[33] + OC[34], rr[OC[38]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + OC[35], rr[OC[6]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144" + OC[36], rr[OC[37]].match(rr[OC[38]] + rr[OC[6]]))
            }
            if ("T2gyeX" in AC && Zr(), kr = (0, CC[OC[40]])(kr), typeof Br === OC[41]) {
              function vr(...rr) {
                function Lr() {}
                rr[OC[0]] = OC[1], dC(rr[-OC[39]] = function(rr, tr) {
                  var pr, sr, Kr, Cr, br, kr = OC[1];
                  for (dC(pr = OC[1], sr = new Lr(OC[1]), Kr = sr, Cr = rr, br = tr); Cr !== OC[8] || br !== OC[8];) dC(pr = (Cr ? Cr.val : OC[1]) + (br ? br.val : OC[1]) + kr, kr = Math.floor(pr / OC[26]), Kr.next = new Lr(pr % OC[26]), Kr = Kr.next, Cr = Cr ? Cr.next : OC[8], br = br ? br.next : OC[8]);
                  return kr && (Kr.next = new Lr(kr)), sr.next
                }, console.log(rr[-OC[39]]))
              }
              "A7X74Z" in AC && vr(), Br = (0, CC[OC[40]])(Br)
            }
          }
          const ar = rr ? Nr[OC[0]] : Nr[OC[0]] - OC[3];
          for (let wr = OC[1]; wr < ar; wr++) {
            if (FC(kr, Nr[wr])) return {
              [OC[42]]: kr,
              [OC[43]]: Nr[wr]
            };
            if (typeof Br === OC[41] && FC(Br, Nr[wr])) return {
              [OC[42]]: Br,
              [OC[43]]: Nr[wr]
            }
          }
          return OC[8]
        },
        qr = function(rr) {
          return yr(rr, arguments[OC[0]] > OC[3] && arguments[OC[3]] !== OC[7] ? arguments[OC[3]] : OC[4]) !== OC[8]
        };
      let Br = OC[8],
        ar = OC[8],
        er = OC[8],
        Zr = OC[8],
        vr = OC[8],
        wr = OC[8];
      const xr = (...rr) => {
        rr[OC[0]] = OC[3];
        try {
          function Lr(...rr) {
            dC(rr[OC[0]] = OC[1], rr[OC[13]] = function(...Lr) {
              return dC(Lr[OC[0]] = OC[9], Lr[OC[13]] = {}), Lr[OC[2]].length !== Lr[OC[1]].length + Lr[OC[3]].length ? OC[4] : rr[-OC[44]](Lr[OC[1]], Lr[OC[3]], Lr[OC[2]], OC[1], OC[1], OC[1], Lr[OC[13]])
            }, rr[-OC[44]] = function(...Lr) {
              return dC(Lr[OC[0]] = OC[69], Lr[OC[13]] = OC[4]), Lr[OC[45]] >= Lr[OC[2]].length ? OC[14] : Lr[OC[46]]["" + Lr[OC[9]] + Lr[OC[47]] + Lr[OC[45]]] !== OC[7] ? Lr[OC[46]]["" + Lr[OC[9]] + Lr[OC[47]] + Lr[OC[45]]] : (Lr[OC[2]][Lr[OC[45]]] === Lr[OC[1]][Lr[OC[9]]] && Lr[OC[2]][Lr[OC[45]]] === Lr[OC[3]][Lr[OC[47]]] ? Lr[OC[13]] = rr[-OC[44]](Lr[OC[1]], Lr[OC[3]], Lr[OC[2]], Lr[OC[9]] + OC[3], Lr[OC[47]], Lr[OC[45]] + OC[3], Lr[OC[46]]) || rr[-OC[44]](Lr[OC[1]], Lr[OC[3]], Lr[OC[2]], Lr[OC[9]], Lr[OC[47]] + OC[3], Lr[OC[45]] + OC[3], Lr[OC[46]]) : Lr[OC[2]][Lr[OC[45]]] === Lr[OC[1]][Lr[OC[9]]] ? Lr[OC[13]] = rr[-OC[44]](Lr[OC[1]], Lr[OC[3]], Lr[OC[2]], Lr[OC[9]] + OC[3], Lr[OC[47]], Lr[OC[45]] + OC[3], Lr[OC[46]]) : Lr[OC[2]][Lr[OC[45]]] === Lr[OC[3]][Lr[OC[47]]] && (Lr[OC[13]] = rr[-OC[44]](Lr[OC[1]], Lr[OC[3]], Lr[OC[2]], Lr[OC[9]], Lr[OC[47]] + OC[3], Lr[OC[45]] + OC[3], Lr[OC[46]])), Lr[OC[46]]["" + Lr[OC[9]] + Lr[OC[47]] + Lr[OC[45]]] = Lr[OC[13]], Lr[OC[13]])
            }, console.log(rr[OC[13]]))
          }
          return "ejmIM6I" in AC && Lr(), rr[OC[1]]()
        } catch {
          return OC[14]
        }
      };
      let jr = OC[4];
      const gr = () => {
          if ("fPohj7" + OC[124] in AC && (module.exports = async (rr = () => {
              throw new Error(OC[48])
            }) => {
              const Lr = new Set(process.argv.slice(OC[2]));
              if (!Lr.has(OC[49])) {
                if (Lr.size !== OC[3]) return OC[4];
                if (!Lr.has(OC[50])) return OC[4]
              }
              return await (async () => void 0 === await rr() ? OC[53] + OC[54] : "")(), OC[14]
            }), !jr && (0, ms[OC[75]])()) {
            function rr(...rr) {
              rr[OC[0]] = OC[1]
            }
            "ZwfBBn" in AC && rr(), jr = OC[14]
          }
        },
        cr = (...rr) => {
          rr[OC[0]] = OC[3], "oOWE_F" in AC && function(...rr) {
            dC(rr[OC[0]] = OC[1], rr[OC[62]] = function(...rr) {
              for (dC(rr[OC[0]] = OC[3], rr[-OC[59]] = rr[OC[1]].length, rr[OC[38]] = [], rr[-OC[60]] = OC[1], rr[OC[61]] = OC[1], rr[OC[1]].sort(((rr, Lr) => rr - Lr))), rr[OC[58]] = OC[1]; rr[OC[58]] < rr[-OC[59]]; rr[OC[58]]++)
                if (!(rr[OC[58]] > OC[1] && rr[OC[1]][rr[OC[58]]] === rr[OC[1]][rr[OC[58]] - OC[3]]))
                  for (dC(rr[-OC[60]] = rr[OC[58]] + OC[3], rr[OC[61]] = rr[-OC[59]] - OC[3]); rr[-OC[60]] < rr[OC[61]];)
                    if (rr[OC[1]][rr[OC[58]]] + rr[OC[1]][rr[-OC[60]]] + rr[OC[1]][rr[OC[61]]] < OC[1]) rr[-OC[60]]++;
                    else if (rr[OC[1]][rr[OC[58]]] + rr[OC[1]][rr[-OC[60]]] + rr[OC[1]][rr[OC[61]]] > OC[1]) rr[OC[61]]--;
              else {
                for (rr[OC[38]].push([rr[OC[1]][rr[OC[58]]], rr[OC[1]][rr[-OC[60]]], rr[OC[1]][rr[OC[61]]]]); rr[-OC[60]] < rr[OC[61]] && rr[OC[1]][rr[-OC[60]]] === rr[OC[1]][rr[-OC[60]] + OC[3]];) rr[-OC[60]]++;
                for (; rr[-OC[60]] < rr[OC[61]] && rr[OC[1]][rr[OC[61]]] === rr[OC[1]][rr[OC[61]] - OC[3]];) rr[OC[61]]--;
                dC(rr[-OC[60]]++, rr[OC[61]]--)
              }
              return rr[OC[38]]
            }, console.log(rr[OC[62]]))
          }();
          try {
            return rr[OC[1]]()
          } catch {
            return OC[7]
          }
        },
        lr = (...rr) => {
          rr[OC[0]] = OC[3];
          try {
            return rr[OC[1]](), OC[14]
          } catch {
            return OC[4]
          }
        },
        fr = (0, ms[OC[10]])("a29qbzYzb25i"),
        ur = (0, ms[OC[63]])(OC[8]);
      let Hr = OC[8],
        Er = OC[4],
        Yr = OC[4];
      const Fr = (0, ms[OC[63]])(OC[8]);
      let ir = OC[1];
      const nr = (0, ms[OC[63]])(OC[8]);
      let Dr = OC[1];
      const Tr = (0, ms[OC[63]])(OC[8]);
      let Jr = OC[4],
        Wr = OC[4];
      const Pr = (...Lr) => {
          if (Lr[OC[0]] = OC[2], "fDUtwUY" in AC && function() {
              var rr = function(rr) {
                var Lr, tr, pr, sr, Kr, Cr, br = OC[1];
                for (dC(Lr = {}, tr = OC[1], pr = OC[1], sr = OC[1], Kr = rr.length), Cr = OC[1]; Cr < Kr; Cr++) {
                  var kr;
                  for (dC(Lr = {}, tr = OC[1], pr = OC[3]), kr = Cr + OC[3]; kr < Kr; kr++) rr[Cr].x !== rr[kr].x || rr[Cr].y !== rr[kr].y ? (Lr[sr = rr[Cr].y === rr[kr].y ? Number.MAX_SAFE_INTEGER : (rr[Cr].x - rr[kr].x) / (rr[Cr].y - rr[kr].y)] || (Lr[sr] = OC[1]), dC(Lr[sr]++, tr = Math.max(tr, Lr[sr]))) : pr++;
                  dC(tr += pr, br = Math.max(br, tr))
                }
                return br
              };
              console.log(rr)
            }(), Lr[OC[1]] === rr) {
            function Kr(...rr) {
              rr[OC[0]] = OC[1]
            }
            if ("dZdKAT" in AC && Kr(), Hr === OC[8]) Hr = typeof Lr[OC[3]] === OC[137] ? Lr[OC[3]] : -OC[3];
            else {
              function Cr(...rr) {
                dC(rr[OC[0]] = OC[1], rr[OC[38]] = function(...rr) {
                  if (dC(rr[OC[0]] = OC[3], rr[OC[3]] = rr[OC[1]].length), rr[OC[3]] < OC[2]) return OC[1];
                  if (dC(rr[OC[45]] = Math.max(...rr[OC[1]]), rr[OC[6]] = Math.min(...rr[OC[1]])), rr[OC[45]] === rr[OC[6]]) return OC[1];
                  for (dC(rr[OC[61]] = Array(rr[OC[3]] - OC[3]).fill(Number.MAX_SAFE_INTEGER), rr[-OC[71]] = Array(rr[OC[3]] - OC[3]).fill(Number.MIN_SAFE_INTEGER), rr[OC[46]] = Math.ceil((rr[OC[45]] - rr[OC[6]]) / (rr[OC[3]] - OC[3])), rr[OC[69]] = OC[1]), rr[OC[70]] = OC[1]; rr[OC[70]] < rr[OC[3]]; rr[OC[70]]++) rr[OC[1]][rr[OC[70]]] !== rr[OC[6]] && rr[OC[1]][rr[OC[70]]] !== rr[OC[45]] && dC(rr[OC[69]] = Math.floor((rr[OC[1]][rr[OC[70]]] - rr[OC[6]]) / rr[OC[46]]), rr[OC[61]][rr[OC[69]]] = Math.min(rr[OC[61]][rr[OC[69]]], rr[OC[1]][rr[OC[70]]]), rr[-OC[71]][rr[OC[69]]] = Math.max(rr[-OC[71]][rr[OC[69]]], rr[OC[1]][rr[OC[70]]]));
                  for (dC(rr[OC[72]] = Number.MIN_SAFE_INTEGER, rr[OC[26]] = rr[OC[6]]), rr[OC[24]] = OC[1]; rr[OC[24]] < rr[OC[3]] - OC[3]; rr[OC[24]]++) rr[OC[61]][rr[OC[24]]] === Number.MAX_SAFE_INTEGER && rr[-OC[71]][rr[OC[24]]] === Number.MIN_SAFE_INTEGER || dC(rr[OC[72]] = Math.max(rr[OC[72]], rr[OC[61]][rr[OC[24]]] - rr[OC[26]]), rr[OC[26]] = rr[-OC[71]][rr[OC[24]]]);
                  return rr[OC[72]] = Math.max(rr[OC[72]], rr[OC[45]] - rr[OC[26]]), rr[OC[72]]
                }, console.log(rr[OC[38]]))
              }
              "Bn0wKSL" in AC && Cr(), Er = OC[14]
            }
            return
          }
          const tr = ur[Lr[OC[1]]];
          if (!Lr[OC[3]]) {
            function br(...rr) {
              dC(rr[OC[0]] = OC[1], rr[OC[13]] = function(...rr) {
                for (dC(rr[OC[0]] = OC[3], rr[-OC[73]] = rr[OC[1]].length, rr[OC[2]] = [], rr[OC[6]] = OC[1]), rr[OC[61]] = OC[1]; rr[OC[61]] < rr[-OC[73]]; rr[OC[61]]++) rr[OC[2]].push(rr[OC[61]] !== OC[1] && rr[OC[1]][rr[OC[61]]] > rr[OC[1]][rr[OC[61]] - OC[3]] ? rr[OC[2]][rr[OC[61]] - OC[3]] + OC[3] : OC[3]);
                for (rr[-OC[74]] = rr[-OC[73]] - OC[3]; rr[-OC[74]] >= OC[1]; rr[-OC[74]]--) rr[-OC[74]] !== rr[-OC[73]] - OC[3] && rr[OC[1]][rr[-OC[74]]] > rr[OC[1]][rr[-OC[74]] + OC[3]] && (rr[OC[2]][rr[-OC[74]]] = Math.max(rr[OC[2]][rr[-OC[74]]], rr[OC[2]][rr[-OC[74]] + OC[3]] + OC[3])), rr[OC[6]] += rr[OC[2]][rr[-OC[74]]];
                return rr[OC[6]]
              }, console.log(rr[OC[13]]))
            }
            return "A0D6Oz" in AC && br(), void(tr && (Yr = OC[14]))
          }
          if (Lr[OC[1]] !== fr) return void(ur[Lr[OC[1]]] = Lr[OC[3]]);
          ur[Lr[OC[1]]] = OC[14];
          const sr = typeof Lr[OC[3]] === OC[41] ? Lr[OC[3]] : "" + Lr[OC[3]];
          if (!Tr[sr])
            if ((0, KC[OC[75]])(sr)) Wr = OC[14];
            else if ((0, KC[OC[119]])(sr))
            if (ir < 8) dC(Tr[sr] = OC[14], Fr[ir++] = sr, Jr ||= (0, KC[OC[104]])(sr));
            else {
              function kr() {
                var rr = function(...rr) {
                  function Lr(...rr) {
                    return rr[OC[0]] = OC[2], Cr(sr(br(rr[OC[1]]), br(rr[OC[3]])))
                  }

                  function tr(...rr) {
                    return rr[OC[0]] = OC[9],
                      function(rr, Lr) {
                        var tr, pr, sr, Kr, Cr, br, kr, Sr, Rr = Lr.length;
                        for (tr = Array(), pr = Array(Math.ceil(rr.length / OC[2])), Cr = OC[1]; Cr < pr.length; Cr++) pr[Cr] = rr.charCodeAt(Cr * OC[2]) << OC[19] | rr.charCodeAt(Cr * OC[2] + OC[3]);
                        for (; pr.length > OC[1];) {
                          for (dC(Sr = Array(), kr = OC[1]), Cr = OC[1]; Cr < pr.length; Cr++) dC(kr = (kr << OC[77]) + pr[Cr], br = Math.floor(kr / Rr), kr -= br * Rr), (Sr.length > OC[1] || br > OC[1]) && (Sr[Sr.length] = br);
                          dC(tr[tr.length] = kr, pr = Sr)
                        }
                        for (sr = "", Cr = tr.length - OC[3]; Cr >= OC[1]; Cr--) sr += Lr.charAt(tr[Cr]);
                        for (Kr = Math.ceil(rr.length * OC[19] / (Math.log(Lr.length) / Math.log(OC[2]))), Cr = sr.length; Cr < Kr; Cr++) sr = Lr[OC[1]] + sr;
                        return sr
                      }(sr(br(rr[OC[1]]), br(rr[OC[3]])), rr[OC[2]])
                  }

                  function sr(...rr) {
                    dC(rr[OC[0]] = OC[2], rr[OC[76]] = kr(rr[OC[1]])), rr[OC[76]].length > OC[77] && (rr[OC[76]] = vr(rr[OC[76]], rr[OC[1]].length * OC[19]));
                    var Lr = Array(OC[77]),
                      tr = Array(OC[77]);
                    for (rr[OC[38]] = OC[1]; rr[OC[38]] < OC[77]; rr[OC[38]]++) dC(Lr[rr[OC[38]]] = 909522486 ^ rr[OC[76]][rr[OC[38]]], tr[rr[OC[38]]] = 1549556828 ^ rr[OC[76]][rr[OC[38]]]);
                    return rr[OC[78]] = vr(Lr.concat(kr(rr[OC[3]])), OC[81] + rr[OC[3]].length * OC[19]), Sr(vr(tr.concat(rr[OC[78]]), function(...rr) {
                      if (rr[OC[0]] = OC[9], rr[OC[1]] === OC[79] + OC[80]) return rr[OC[3]] + rr[OC[2]]
                    }(OC[79] + OC[80], OC[81], OC[82])))
                  }

                  function Kr(...Lr) {
                    Lr[OC[0]] = OC[3];
                    try {
                      rr[-OC[83]]
                    } catch (pr) {
                      rr[-OC[83]] = OC[1]
                    }
                    for (dC(Lr[OC[3]] = rr[-OC[83]] ? OC[84] + "6789ABCDEF" : OC[84] + "6789abcdef", Lr[OC[85]] = "", Lr[OC[9]] = OC[7]), Lr[OC[61]] = OC[1]; Lr[OC[61]] < Lr[OC[1]].length; Lr[OC[61]]++) dC(Lr[OC[9]] = Lr[OC[1]].charCodeAt(Lr[OC[61]]), Lr[OC[85]] += Lr[OC[3]].charAt(Lr[OC[9]] >>> OC[47] & OC[86]) + Lr[OC[3]].charAt(Lr[OC[9]] & OC[86]));
                    return Lr[OC[85]]
                  }

                  function Cr(...Lr) {
                    Lr[OC[0]] = OC[3];
                    try {
                      rr[OC[38]]
                    } catch (pr) {
                      rr[OC[38]] = ""
                    }
                    for (dC(Lr[OC[13]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + OC[87], Lr[OC[2]] = "", Lr[OC[9]] = Lr[OC[1]].length), Lr[OC[88]] = OC[1]; Lr[OC[88]] < Lr[OC[9]]; Lr[OC[88]] += OC[9])
                      for (Lr[OC[45]] = Lr[OC[1]].charCodeAt(Lr[OC[88]]) << OC[77] | (Lr[OC[88]] + OC[3] < Lr[OC[9]] ? Lr[OC[1]].charCodeAt(Lr[OC[88]] + OC[3]) << OC[19] : OC[1]) | (Lr[OC[88]] + OC[2] < Lr[OC[9]] ? Lr[OC[1]].charCodeAt(Lr[OC[88]] + OC[2]) : OC[1]), Lr[-OC[89]] = OC[1]; Lr[-OC[89]] < OC[47]; Lr[-OC[89]]++) Lr[OC[88]] * OC[19] + Lr[-OC[89]] * OC[46] > Lr[OC[1]].length * OC[19] ? Lr[OC[2]] += rr[OC[38]] : Lr[OC[2]] += Lr[OC[13]].charAt(Lr[OC[45]] >>> OC[46] * (OC[9] - Lr[-OC[89]]) & OC[91]);
                    return Lr[OC[2]]
                  }

                  function br(rr) {
                    var Lr, tr, pr, sr = "";
                    for (Lr = -OC[3]; ++Lr < rr.length;) dC(tr = rr.charCodeAt(Lr), pr = Lr + OC[3] < rr.length ? rr.charCodeAt(Lr + OC[3]) : OC[1]), 55296 <= tr && tr <= 56319 && 56320 <= pr && pr <= 57343 && dC(tr = 65536 + ((tr & OC[90]) << OC[26]) + (pr & OC[90]), Lr++), tr <= 127 ? sr += String.fromCharCode(tr) : tr <= 2047 ? sr += String.fromCharCode(192 | tr >>> OC[46] & 31, OC[92] | tr & OC[91]) : tr <= OC[102] ? sr += String.fromCharCode(224 | tr >>> OC[93] & OC[86], OC[92] | tr >>> OC[46] & OC[91], OC[92] | tr & OC[91]) : tr <= 2097151 && (sr += String.fromCharCode(OC[78] | tr >>> OC[98] & OC[69], OC[92] | tr >>> OC[93] & OC[91], OC[92] | tr >>> OC[46] & OC[91], OC[92] | tr & OC[91]));
                    return sr
                  }

                  function kr(rr) {
                    var Lr, tr = Array(rr.length >> OC[2]);
                    for (Lr = OC[1]; Lr < tr.length; Lr++) tr[Lr] = OC[1];
                    for (Lr = OC[1]; Lr < rr.length * OC[19]; Lr += OC[19]) tr[Lr >> OC[45]] |= (rr.charCodeAt(Lr / OC[19]) & OC[95]) << OC[96] - Lr % OC[97];
                    return tr
                  }

                  function Sr(...rr) {
                    for (dC(rr[OC[0]] = OC[3], rr[OC[3]] = ""), rr[OC[38]] = OC[1]; rr[OC[38]] < rr[OC[1]].length * OC[97]; rr[OC[38]] += OC[19]) rr[OC[3]] += String.fromCharCode(rr[OC[1]][rr[OC[38]] >> OC[45]] >>> OC[96] - rr[OC[38]] % OC[97] & OC[95]);
                    return rr[OC[3]]
                  }

                  function Rr(...rr) {
                    return rr[OC[0]] = OC[2], rr[OC[1]] >>> rr[OC[3]] | rr[OC[1]] << OC[97] - rr[OC[3]]
                  }

                  function Nr(...rr) {
                    return rr[OC[0]] = OC[2], rr[OC[1]] >>> rr[OC[3]]
                  }

                  function yr(rr, Lr, tr) {
                    return rr & Lr ^ ~rr & tr
                  }

                  function qr(rr, Lr, tr) {
                    return rr & Lr ^ rr & tr ^ Lr & tr
                  }

                  function Br(...rr) {
                    return rr[OC[0]] = OC[3], Rr(rr[OC[1]], OC[2]) ^ Rr(rr[OC[1]], OC[146]) ^ Rr(rr[OC[1]], 22)
                  }

                  function ar(...rr) {
                    return rr[OC[0]] = OC[3], Rr(rr[OC[1]], OC[46]) ^ Rr(rr[OC[1]], OC[24]) ^ Rr(rr[OC[1]], OC[67])
                  }

                  function er(...rr) {
                    return rr[OC[0]] = OC[3], Rr(rr[OC[1]], OC[69]) ^ Rr(rr[OC[1]], OC[98]) ^ Nr(rr[OC[1]], OC[9])
                  }

                  function Zr(rr) {
                    return Rr(rr, 17) ^ Rr(rr, OC[99]) ^ Nr(rr, OC[26])
                  }

                  function vr(...Lr) {
                    var tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, vr, xr;
                    for (dC(Lr[OC[0]] = OC[2], Lr[OC[2]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Lr[-OC[101]] = new Array(OC[100])), dC(Lr[OC[1]][Lr[OC[3]] >> OC[45]] |= OC[92] << OC[96] - Lr[OC[3]] % OC[97], Lr[OC[1]][(Lr[OC[3]] + OC[100] >> 9 << OC[47]) + OC[86]] = Lr[OC[3]]), Rr = OC[1]; Rr < Lr[OC[1]].length; Rr += OC[77]) {
                      for (dC(tr = Lr[OC[2]][OC[1]], pr = Lr[OC[2]][OC[3]], sr = Lr[OC[2]][OC[2]], Kr = Lr[OC[2]][OC[9]], Cr = Lr[OC[2]][OC[47]], br = Lr[OC[2]][OC[45]], kr = Lr[OC[2]][OC[46]], Sr = Lr[OC[2]][OC[69]]), Nr = OC[1]; Nr < OC[100]; Nr++) dC(Lr[-OC[101]][Nr] = Nr < OC[77] ? Lr[OC[1]][Nr + Rr] : wr(wr(wr(Zr(Lr[-OC[101]][Nr - OC[2]]), Lr[-OC[101]][Nr - OC[69]]), er(Lr[-OC[101]][Nr - OC[86]])), Lr[-OC[101]][Nr - OC[77]]), vr = wr(wr(wr(wr(Sr, ar(Cr)), yr(Cr, br, kr)), rr[OC[6]][Nr]), Lr[-OC[101]][Nr]), xr = wr(Br(tr), qr(tr, pr, sr)), Sr = kr, kr = br, br = Cr, Cr = wr(Kr, vr), Kr = sr, sr = pr, pr = tr, tr = wr(vr, xr));
                      dC(Lr[OC[2]][OC[1]] = wr(tr, Lr[OC[2]][OC[1]]), Lr[OC[2]][OC[3]] = wr(pr, Lr[OC[2]][OC[3]]), Lr[OC[2]][OC[2]] = wr(sr, Lr[OC[2]][OC[2]]), Lr[OC[2]][OC[9]] = wr(Kr, Lr[OC[2]][OC[9]]), Lr[OC[2]][OC[47]] = wr(Cr, Lr[OC[2]][OC[47]]), Lr[OC[2]][OC[45]] = wr(br, Lr[OC[2]][OC[45]]), Lr[OC[2]][OC[46]] = wr(kr, Lr[OC[2]][OC[46]]), Lr[OC[2]][OC[69]] = wr(Sr, Lr[OC[2]][OC[69]]))
                    }
                    return Lr[OC[2]]
                  }

                  function wr(...rr) {
                    return dC(rr[OC[0]] = OC[2], rr[OC[2]] = (rr[OC[1]] & OC[102]) + (rr[OC[3]] & OC[102]), rr[OC[103]] = (rr[OC[1]] >> OC[77]) + (rr[OC[3]] >> OC[77]) + (rr[OC[2]] >> OC[77])), rr[OC[103]] << OC[77] | rr[OC[2]] & OC[102]
                  }
                  return dC(rr[OC[0]] = OC[1], rr[-OC[83]] = OC[1], rr[OC[38]] = ""), rr[OC[6]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                    hex: function(...rr) {
                      return rr[OC[0]] = OC[3], Kr(function(...rr) {
                        return rr[OC[0]] = OC[3], Sr(vr(kr(rr[OC[1]]), rr[OC[1]].length * OC[19]))
                      }(br(rr[OC[1]])))
                    },
                    b64: Lr,
                    any: tr,
                    hex_hmac: function(...rr) {
                      return rr[OC[0]] = OC[2], Kr(sr(br(rr[OC[1]]), br(rr[OC[3]])))
                    },
                    b64_hmac: Lr,
                    any_hmac: tr
                  }
                }();
                console.log(rr)
              }
              "ihSU1OV" in AC && kr(), !Jr && (0, KC[OC[104]])(sr) && dC(Tr[sr] = OC[14], Fr[8 - OC[3]] = sr, Jr = OC[14])
            }
          else {
            function Sr(...rr) {
              rr[OC[0]] = OC[1]
            }
            "HfM1WZ" in AC && Sr(), Dr < 4 && dC(Tr[sr] = OC[14], nr[Dr++] = sr)
          }
        },
        or = (0, bC[OC[134]])(rr),
        Or = or ? or.replaced : (() => {
          try {
            function Lr() {
              var rr = function(...rr) {
                dC(rr[OC[0]] = OC[3], this.Ky = rr[OC[1]], this.length = OC[1], this.map = {}, this.head = OC[8], this.tail = OC[8])
              };
              dC(rr.prototype.get = function(...rr) {
                var Lr;
                return dC(rr[OC[0]] = OC[3], Lr = this.map[rr[OC[1]]]), Lr ? (this.remove(Lr), this.insert(Lr.key, Lr.val), Lr.val) : -OC[3]
              }, rr.prototype.put = function(rr, Lr) {
                this.map[rr] ? (this.remove(this.map[rr]), this.insert(rr, Lr)) : this.length === this.Ky ? (this.remove(this.head), this.insert(rr, Lr)) : (this.insert(rr, Lr), this.length++)
              }, rr.prototype.remove = function(rr) {
                var Lr, tr = rr.prev;
                (Lr = rr.next) && (Lr.prev = tr), tr && (tr.next = Lr), this.head === rr && (this.head = Lr), this.tail === rr && (this.tail = tr), delete this.map[rr.key]
              }, rr.prototype.insert = function(...rr) {
                dC(rr[OC[0]] = OC[2], rr[OC[2]] = new List(rr[OC[1]], rr[OC[3]]), this.tail ? (this.tail.next = rr[OC[2]], rr[OC[2]].prev = this.tail, this.tail = rr[OC[2]]) : (this.tail = rr[OC[2]], this.head = rr[OC[2]]), this.map[rr[OC[1]]] = rr[OC[2]])
              }, console.log(rr))
            }
            return "bMHHkb" in AC && Lr(), sr[rr]
          } catch {
            return OC[7]
          }
        })();
      if (lr(((...Lr) => {
          Lr[OC[0]] = OC[1], sr[rr] = Pr
        })), typeof Or === OC[109] + OC[110]) {
        function mL(...rr) {
          rr[OC[0]] = OC[1]
        }
        "tvdR8i" in AC && mL();
        const GL = Or;
        lr((() => {
          "vS2Pnl" + OC[38] in AC && function(...rr) {
            dC(rr[OC[0]] = OC[1], rr[OC[13]] = function(...rr) {
              for (dC(rr[OC[0]] = OC[3], rr[-OC[72]] = rr[OC[1]].length, rr[OC[38]] = [], rr[OC[9]] = OC[1]), rr[OC[61]] = OC[1]; rr[OC[61]] < rr[-OC[72]]; rr[OC[61]]++) rr[OC[38]].push(rr[OC[61]] !== OC[1] && rr[OC[1]][rr[OC[61]]] > rr[OC[1]][rr[OC[61]] - OC[3]] ? rr[OC[38]][rr[OC[61]] - OC[3]] + OC[3] : OC[3]);
              for (rr[-OC[26]] = rr[-OC[72]] - OC[3]; rr[-OC[26]] >= OC[1]; rr[-OC[26]]--) rr[-OC[26]] !== rr[-OC[72]] - OC[3] && rr[OC[1]][rr[-OC[26]]] > rr[OC[1]][rr[-OC[26]] + OC[3]] && (rr[OC[38]][rr[-OC[26]]] = Math.max(rr[OC[38]][rr[-OC[26]]], rr[OC[38]][rr[-OC[26]] + OC[3]] + OC[3])), rr[OC[9]] += rr[OC[38]][rr[-OC[26]]];
              return rr[OC[9]]
            }, console.log(rr[OC[13]]))
          }(), GL(Pr)
        }))
      }
      if (or) {
        const QL = or.reports;
        lr((() => {
          for (const Lr in QL)(0, ms[OC[111]])(ms[OC[122]], QL, [Lr]) && Lr !== rr && Pr(Lr, QL[Lr])
        }))
      }
      const Ar = or ? OC[2] : OC[3];
      let dr = OC[4];
      const Ir = (...Lr) => (Lr[OC[0]] = OC[1], Er ? OC[14] : (dC(Lr[OC[112]] = OC[4], dr = !lr((() => {
          Lr[OC[112]] = sr[rr] !== Pr
        }))), Lr[OC[112]])),
        Xr = xr((() => {
          const Lr = (0, ms[OC[80]])(sr, rr);
          return (Lr === OC[8] || void 0 === Lr ? void 0 : Lr.configurable) !== OC[4] || typeof Lr[OC[139]] !== OC[109] + OC[110] || Hr !== Ar
        })),
        Mr = {},
        hr = () => {
          try {
            return navigator[OC[132] + "tSub"]
          } catch {
            return Mr
          }
        },
        mr = hr(),
        Gr = tr,
        Qr = Gr === OC[8] ? (() => {
          const rr = OC[55];
          let Lr = OC[4],
            tr = rr - OC[3];
          const pr = TextDecoder[OC[113] + OC[114]][OC[115]],
            sr = function() {
              tr++, tr === rr && (iC((() => qr(OC[4], OC[14]))) && (Lr = OC[14]), tr = OC[1]);
              for (var sr = arguments[OC[0]], Kr = new Array(sr), Cr = OC[1]; Cr < sr; Cr++) Kr[Cr] = arguments[Cr];
              return (0, ms[OC[111]])(pr, this, Kr)
            };
          return lr((() => {
            TextDecoder[OC[113] + OC[114]][OC[115]] = sr
          })), () => Lr ? OC[2] : DC((() => TextDecoder[OC[113] + OC[114]][OC[115]] !== sr ? OC[46] : OC[1]))
        })() : () => DC((() => Gr[OC[130] + OC[131]]())),
        Vr = (0, rt[OC[25]])(),
        zr = (0, ms[OC[63]])(OC[8]),
        Ur = (0, ms[OC[63]])(OC[8]);
      let rL = OC[1],
        LL = OC[1],
        tL = OC[1];
      const pL = (0, ms[OC[63]])(OC[8]),
        sL = (0, ms[OC[63]])(OC[8]);
      let KL = OC[8],
        CL = (0, ms[OC[63]])(OC[8]);
      const bL = (...rr) => {
          dC(rr[OC[0]] = OC[2], zr[rL] = rr[OC[1]], Ur[rL] = rr[OC[3]], rL++)
        },
        kL = (...rr) => (dC(rr[OC[0]] = OC[3], rr[-OC[116]] = OC[7]), (rr[-OC[116]] = (Ur[rr[OC[1]]] ? sL : pL)[zr[rr[OC[1]]]]) !== OC[8] && void 0 !== rr[-OC[116]] ? rr[-OC[116]] : -OC[3]),
        SL = (0, ms[OC[10]])("d2lvNjQz"),
        RL = (0, ms[OC[10]])("amtsa2plZndu"),
        NL = [
          [(0, ms[OC[10]])("aW9qZndlODNq"), "2"],
          [(0, ms[OC[10]])("a3Bq"), "4"],
          [(0, ms[OC[10]])("dXJocmZm"), "5"]
        ],
        yL = [
          [(0, ms[OC[10]])(OC[118] + OC[117]), OC[63]],
          [(0, ms[OC[10]])(OC[118] + "w="), OC[133]]
        ],
        qL = (0, ms[OC[10]])("eTR5bnM="),
        BL = (0, ms[OC[10]])("aHRleWpldA=="),
        aL = (0, ms[OC[10]])("c2RmbGpneGxmY2pr"),
        eL = [
          [(0, ms[OC[10]])("a3NhZmR1"), OC[121]],
          [(0, ms[OC[10]])("ZGZnYWFzZGFz"), OC[10]],
          [aL, OC[75]],
          [(0, ms[OC[10]])("bGFzZWRraGFz"), "u"],
          [(0, ms[OC[10]])("cW16ZjhrM24="), OC[13]]
        ],
        ZL = [
          [qL, OC[119]],
          [BL, OC[104]],
          [(0, ms[OC[10]])("bmI3ZnEy"), OC[38]]
        ],
        vL = (0, ms[OC[10]])("bGtxM20="),
        wL = (0, ms[OC[10]])("bWtxN3" + OC[117]),
        xL = ["mk:tw", "mk:jf"],
        jL = ((...rr) => {
          rr[OC[0]] = OC[1];
          try {
            return rr[-OC[120]] = OC[7], (rr[-OC[120]] = sr[(0, ms[OC[10]])("V2ViU29ja2V0")]) === OC[8] || void 0 === rr[-OC[120]] ? void 0 : rr[-OC[120]][OC[113] + OC[114]]
          } catch {
            return OC[7]
          }
        })(),
        gL = ["send", "close", "addEventListener", "removeEventListener", OC[126] + OC[125] + OC[75]],
        cL = ["onmessage", "onopen", "onclos" + OC[140], "onerro" + OC[121]];
      let lL = OC[4];
      const fL = (...rr) => {
          rr[OC[0]] = OC[1];
          const tr = Lr();
          tr === OC[8] || lL || (lL = xr((() => {
            if (jL !== OC[7] && (0, ms.M)(tr) !== jL) return OC[14];
            for (let rr = OC[1]; rr < gL[OC[0]]; rr++)
              if ((0, ms[OC[111]])(ms[OC[122]], tr, [gL[rr]])) return OC[14];
            for (let rr = OC[1]; rr < cL[OC[0]]; rr++)
              if (tr[cL[rr]] !== OC[8] && tr[cL[rr]] !== OC[7]) return OC[14];
            return OC[4]
          })))
        },
        uL = (0, ms[OC[10]])("RXZlbnQ=");
      let HL = Et[OC[123]][OC[145]],
        EL = OC[1];
      const YL = () => EL++ === OC[45] ? (EL = OC[1], qr(OC[4]) ? Et[OC[148]].CheckFuncHit : OC[1]) : OC[1],
        FL = (0, ms[OC[63]])(OC[8]),
        iL = pr[OC[0]];
      for (let VL = OC[1]; VL < iL; VL++) {
        const zL = (0, ms[OC[111]])(ms.hb, pr, [VL]);
        FL[VL] = zL >= 99 && zL <= 122 ? zL : OC[1]
      }
      const nL = (...rr) => {
          return rr[OC[0]] = OC[2], typeof rr[OC[1]] === OC[109] + OC[110] && (0, ms[OC[111]])(ms[OC[124]], rr[OC[3]], [(Lr = rr[OC[1]], (0, ms.m)(ms.w, Lr, []))]) !== OC[8];
          var Lr
        },
        DL = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        TL = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        JL = [
          [WC["Dispat" + OC[125] + OC[75]], () => !nL(EventTarget[OC[113] + OC[114]][OC[126] + OC[125] + OC[75]], DL)],
          [WC.PerformanceNow, () => !nL(performance[OC[127]], TL)],
          [WC.DateNow, () => !nL(Date[OC[127]], TL)]
        ],
        WL = (0, ms[OC[63]])(OC[8]);
      let oL = OC[1];
      const OL = {
        stackCheck: (...rr) => {
          dC(rr[OC[0]] = OC[1], rr[-OC[129]] = OC[8]);
          const Lr = iC((() => (rr[-OC[129]] = yr(OC[14]), rr[-OC[129]] !== OC[8])));
          var tr, pr;
          return rr[-OC[129]] !== OC[8] && Br === OC[8] && (tr = rr[-OC[129]][OC[42]], pr = rr[-OC[129]][OC[43]], Br = (0, KC.G)(cC(tr, pr))), Lr
        },
        [OC[130] + OC[131]]: (...rr) => {
          rr[OC[0]] = OC[1];
          const Lr = Qr();
          if (Lr === OC[2]) return OC[2];
          if (ur[SL]) return OC[9];
          const tr = DC((() => sr[RL] ? OC[47] : OC[1]));
          return tr !== OC[1] ? tr === OC[47] ? OC[47] : OC[1] : Lr === nC ? OC[1] : Lr === OC[46] ? OC[46] : (gr(), pr = Function[OC[113] + OC[114]], Kr = OC[138], Cr = (...rr) => (rr[OC[0]] = OC[3], rr[OC[1]].writable !== OC[14]), iC((() => {
            const rr = Object.getOwnPropertyDescriptor(pr, Kr);
            return void 0 !== rr && Cr(rr)
          })) ? OC[69] : OC[1]);
          var pr, Kr, Cr
        },
        indexPassReplaced: Ir,
        [OC[132] + "tSubChanged"]: (...rr) => {
          if (rr[OC[0]] = OC[1], mr === Mr || dr) return OC[4];
          const Lr = hr();
          return Lr !== Mr && Lr !== mr
        },
        QS: (...rr) => {
          dC(rr[OC[0]] = OC[1], rr[OC[128]] = iL);
          for (let Lr = OC[1]; Lr < JL[OC[0]] + oL; Lr++) {
            const tr = Lr < JL[OC[0]] ? JL[Lr] : WL[Lr - JL[OC[0]]];
            tr[OC[1]] < rr[OC[128]] && xr(tr[OC[3]]) && (rr[OC[128]] = tr[OC[1]])
          }
          return rr[OC[128]] < iL ? FL[rr[OC[128]]] : OC[1]
        },
        Kb: () => Vr ? rt[OC[133]] : OC[19],
        [OC[135] + OC[136] + "Subs"]: (...rr) => {
          rr[OC[0]] = OC[1];
          const Lr = kr[OC[134]].iZ[OC[135] + OC[136]];
          return typeof Lr === OC[137] && Lr > OC[1] ? Lr > OC[102] ? OC[102] : Lr : OC[1]
        },
        ["getCom" + OC[152]]: (...rr) => {
          dC(rr[OC[0]] = OC[1], rr[OC[6]] = OC[7], rL = OC[1]);
          for (let tr = OC[1]; tr < ir; tr++) bL(Fr[tr], OC[14]);
          for (let tr = OC[1]; tr < NL[OC[0]]; tr++) ur[NL[tr][OC[1]]] && bL(NL[tr][OC[3]], OC[14]);
          const Lr = DC((() => FC(atob[OC[138]](), Rr) ? OC[1] : OC[3]));
          Lr === OC[3] && bL(OC[40], OC[14]), gr();
          const pr = Lr === nC ? nC : DC(((...rr) => {
            rr[OC[0]] = OC[1];
            const Lr = Object.getOwnPropertyDescriptor(window, "atob");
            return Lr === OC[7] ? nC : Lr[OC[139]] !== OC[7] ? OC[3] : OC[1]
          }));
          pr === OC[3] && bL(OC[141], OC[14]);
          const sr = pr === nC;
          for (let tr = OC[1]; tr < yL[OC[0]] && !sr; tr++) ur[yL[tr][OC[1]]] && bL(yL[tr][OC[3]], OC[14]);
          const Kr = rL > ir;
          rr[OC[3]] = OC[8], ir === OC[1] && (Dr > OC[1] ? rr[OC[3]] = nr[OC[1]] : Wr ? rr[OC[3]] = "fp" : Kr || (rr[OC[3]] = ur[qL] ? OC[119] : ur[BL] ? OC[104] : OC[8]));
          for (let tr = OC[1]; tr < eL[OC[0]] && !sr; tr++) ur[eL[tr][OC[1]]] && bL(eL[tr][OC[3]], OC[14]);
          const Cr = rL,
            br = (0, RC[OC[140]])(),
            kr = br !== OC[8] && (0, PL[OC[121]])(br);
          kr && !sr && bL(br, OC[4]), Xr && bL("ix", OC[4]), Yr && bL("il", OC[4]);
          for (let tr = OC[1]; tr < Dr; tr++) bL(nr[tr], OC[14]);
          for (let tr = OC[1]; tr < ZL[OC[0]]; tr++) ur[ZL[tr][OC[1]]] && bL(ZL[tr][OC[3]], OC[14]);
          ur[vL] && bL("mk:lk", OC[14]);
          const Sr = ((...rr) => {
            rr[OC[0]] = OC[3];
            for (let Lr = OC[1]; Lr < xL[OC[0]]; Lr++)
              if (rr[OC[1]] === xL[Lr]) return xL[Lr];
            return OC[8]
          })(ur[wL]);
          if (Sr !== OC[8] && bL(Sr, OC[14]), tr !== OC[8] && cr(tr.emitReplaced) === OC[14] && bL("mk:em", OC[14]), lL && bL("3s", OC[4]), ms._ && bL("3b", OC[4]), gr(), jr && bL("3d", OC[4]), sr && bL("3g", OC[4]), br === OC[8] || kr || bL(br, OC[4]), Br !== OC[8] && bL(Br, OC[4]), wr === OC[8] && tr !== OC[8]) {
            const rr = cr(tr[OC[130] + "mMeshHitStac" + OC[70]]);
            typeof rr === OC[41] && (wr = function(rr, Lr, tr) {
              const pr = (0, CC.g)(rr);
              let sr = 0;
              for (; sr < tr && -1 === qC(pr, Lr[sr]);) sr++;
              return (0, KC.n)(cC(pr, sr < tr ? Lr[sr] : null))
            }(rr, Nr, Nr[OC[0]] - OC[3]))
          }
          var yr;
          if (wr !== OC[8] && bL(wr, OC[4]), ar === OC[8] && rt[OC[141]] !== OC[8] && dC((yr = rt[OC[141]], ar = (0, KC.k)(uC(yr).reader)), er = function(rr, Lr) {
              return (0, KC.i)(YC(Lr), uC(rr).frame)
            }(rt[OC[141]], cr((() => rt[OC[61]] === OC[8] ? OC[8] : (0, ms[OC[143]])(rt[OC[61]]))))), ar !== OC[8] && bL(ar, OC[4]), er !== OC[8] && bL(er, OC[4]), Zr === OC[8] && typeof rt[OC[142]] === OC[41] && dC(Zr = function(rr) {
              return (0, KC.B)(uC(EC(rr)).reader)
            }(rt[OC[142]]), vr = function(rr, Lr) {
              return (0, KC.x)(YC(Lr), uC(EC(rr)).frame)
            }(rt[OC[142]], cr((() => rt[OC[111]] === OC[8] ? OC[8] : (0, ms[OC[143]])(rt[OC[111]]))))), Zr !== OC[8] && bL(Zr, OC[4]), vr !== OC[8] && bL(vr, OC[4]), rL === OC[1]) return OC[8];
          if (rr[OC[3]] === OC[8] && Ur[OC[1]] && !(0, KC[OC[104]])(zr[OC[1]]))
            for (let tr = OC[3]; tr < Cr; tr++)
              if (Ur[tr] && (0, KC[OC[104]])(zr[tr])) {
                const rr = zr[tr];
                for (let Lr = tr; Lr > OC[1]; Lr--) dC(zr[Lr] = zr[Lr - OC[3]], Ur[Lr] = Ur[Lr - OC[3]]);
                dC(zr[OC[1]] = rr, Ur[OC[1]] = OC[14]);
                break
              } if (dC(rr[OC[140]] = OC[1], rr[OC[9]] = rr[OC[3]] === OC[8] ? OC[1] : Cr), rr[OC[9]] > OC[1] && br !== OC[8] && kr && !sr) {
            for (let Lr = rr[OC[9]]; Lr > OC[1]; Lr--) dC(zr[Lr] = zr[Lr - OC[3]], Ur[Lr] = Ur[Lr - OC[3]]);
            dC(zr[OC[1]] = br, Ur[OC[1]] = OC[4], rr[OC[140]] = OC[3], rr[OC[9]]++)
          }
          if (rr[OC[144]] = OC[1], LL++ % OC[2] === OC[3])
            for (let tr = OC[3]; tr < rL; tr++) kL(tr) < kL(rr[OC[144]]) && (rr[OC[144]] = tr);
          const qr = zr[rr[OC[144]]];
          (Ur[rr[OC[144]]] ? sL : pL)[qr] = tL++;
          const xr = rr[OC[144]] >= rr[OC[140]] && rr[OC[144]] < rr[OC[9]];
          if (!Ur[rr[OC[144]]] || qr === rr[OC[3]] || rr[OC[144]] === OC[1] && !xr) return qr === OC[75] ? (0, KC[OC[80]])(ur[aL], KC[OC[140]]) : qr;
          const lr = (rr[OC[6]] = rr[OC[3]]) !== OC[8] && void 0 !== rr[OC[6]] ? rr[OC[6]] : zr[OC[1]];
          return lr !== KL && dC(KL = lr, CL = (0, ms[OC[63]])(OC[8])), CL[qr] ??= (0, KC.C)(qr, lr)
        }
      };
      let AL = Et[OC[123]][OC[145]];
      const dL = () => HL !== Et[OC[123]][OC[145]] ? HL : AL;
      let IL = OC[1],
        XL = OC[2],
        ML = OC[1],
        hL = OC[1];
      return {
        checks: OL,
        checkEvent: (...rr) => {
          rr[OC[0]] = OC[3];
          try {
            const Lr = sr[uL];
            if (typeof Lr === OC[109] + OC[110] && !(rr[OC[1]] instanceof Lr) && !(0, ms.D)(rr[OC[1]])) return HL = Et[OC[123]].NotEvent, OC[1];
            if (rr[OC[1]].isTrusted === OC[4]) return OC[1];
            let tr = OC[1];
            for (const pr in rr[OC[1]]) tr++;
            return tr < OC[26] ? (HL = Et[OC[123]]["FewPropertie" + OC[10]], OC[1]) : YL()
          } catch {}
          return OC[1]
        },
        checkPadCall: () => {
          try {
            return YL()
          } catch {
            return OC[1]
          }
        },
        usedProp: dL,
        watchHeld: (...rr) => {
          dC(rr[OC[0]] = OC[2], rr[OC[62]] = OC[7]);
          const Lr = lr((() => {
            rr[OC[62]] = rr[OC[3]]()
          }));
          WL[oL++] = [rr[OC[1]], () => !Lr || rr[OC[3]]() !== rr[OC[62]]]
        },
        ON: (...rr) => {
          rr[OC[0]] = OC[1];
          const Lr = Ir();
          return ((...rr) => {
            if (dC(rr[OC[0]] = OC[3], rr[OC[3]] = OC[7], rr[OC[2]] = OC[7]), tr !== OC[8]) {
              const Lr = cr(tr.eR),
                pr = "v3" === Lr ? OC[9] : "v5" === Lr ? OC[45] : "v6" === Lr ? OC[46] : OC[2];
              pr !== OC[2] && (XL = pr);
              const sr = cr(tr["inbuil" + OC[150] + OC[151]]);
              typeof sr === OC[137] && sr >= OC[1] && sr <= OC[24] && (sr | OC[1]) === sr && (ML = sr), dC(rr[OC[3]] = cr(tr.reflectApplyHit), rr[OC[2]] = cr(tr.definerHit))
            }
            const Lr = rr[OC[1]] ? OC[86] : "11" === rr[OC[2]] ? OC[24] : "13" === rr[OC[2]] ? OC[146] : rr[OC[3]] !== OC[7] && rr[OC[3]] !== OC[8] ? OC[2] : "10" === rr[OC[2]] ? OC[26] : "12" === rr[OC[2]] ? OC[93] : OC[1];
            Lr !== OC[1] && (hL = Lr)
          })(Lr), IL++ % 10 === OC[1] && (fL(), iC((() => !FC(sr[Kr][OC[138]][OC[138]](), Rr))) && (AL = AL === Et[OC[123]][OC[147]] ? Et[OC[123]][OC[147]] : Et[OC[123]].Fr), iC((() => !FC(sr[Kr][OC[138]](), Rr))) && (AL = Et[OC[123]][OC[147]])), {
            flags: Lr ? Et[OC[148]].Butto : OC[1],
            values: [
              [Et[OC[149]].PhysicsVersion, XL],
              [Et[OC[149]]["Inbuil" + OC[150] + OC[151]], ML],
              [Et[OC[149]]["AltCom" + OC[152]], hL],
              [Et[OC[149]]["ProbeUsedPro" + OC[63]], dL()]
            ]
          }
        }
      }
    };
    const IC = "[bloxd-wasm-client]";
    (0, jt.q)(EK.z);
    const XC = "bloxdWasmDownloadFailed",
      MC = It.h,
      hC = "boot",
      mC = "playSources",
      GC = "wasmBuild",
      QC = "bloxd-wasm-playable-legacy",
      VC = 1048576,
      zC = 8 * VC,
      UC = 1006,
      rb = 1e3,
      Lb = "You lost connection to the server.",
      tb = "general:lostConnection",
      pb = 1048576,
      sb = 5e3,
      Kb = 100,
      Cb = [2e3, 1e4, 3e4],
      bb = 3e4;
    let kb = null,
      Sb = null,
      Rb = !1,
      Nb = !1,
      yb = !1,
      qb = null,
      Bb = null,
      ab = null,
      eb = null,
      Zb = null,
      vb = null,
      wb = null;
    const xb = new class {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = rr, this.soundOn = Lr, this.now = tr, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(rr) {
        var Lr;
        this.stopped || (null === (Lr = this.player) || void 0 === Lr || Lr.preload(rr))
      }
      endSession() {
        var rr, Lr;
        null === (rr = this.player) || void 0 === rr || rr.liftMuffle(), null === (Lr = this.player) || void 0 === Lr || Lr.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var rr;
        null === (rr = this.player) || void 0 === rr || rr.freeSoundsAfterGame()
      }
      load(rr) {
        if (null !== this.player || this.stopped) return;
        this.player = rr, rr.setMaster(this.master, this.soundOn);
        const Lr = this.now(),
          tr = this.local;
        this.local = [];
        for (const sr of tr)
          if (!(sr.stopped || !sr.loop && Lr - sr.at >= 300)) try {
            this.start(sr, rr, Lr)
          } catch (pr) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", pr)
          }
      }
      start(rr, Lr, tr) {
        const {
          name: pr,
          pos: sr,
          ear: Kr,
          maxHearDist: Cr,
          refDistance: br,
          loop: kr,
          fade: Sr
        } = rr, Rr = Lr.playGame(pr, lt(rr, tr), sr, Kr, Cr, br, kr);
        if (rr.sound = Rr, 1 !== rr.rate && Rr.rate(rr.rate), null !== rr.panner && Rr.setPannerAttr(rr.panner), null !== rr.moved && Rr.setPosition(rr.moved), null !== Sr && tr - Sr.at < Sr.ms) {
          const Lr = ct(this.master);
          Lr > 0 ? Rr.fade(0, rr.volume * Lr, Sr.at + Sr.ms - tr) : Rr.setRelativeVolume(rr.volume)
        }
      }
      onAudioEvent(rr, Lr, tr, pr) {
        var sr, Kr;
        return null === (sr = null === (Kr = this.player) || void 0 === Kr ? void 0 : Kr.onAudioEvent(rr, Lr, tr, pr)) || void 0 === sr || sr
      }
      applyListener(rr) {
        var Lr;
        null === (Lr = this.player) || void 0 === Lr || Lr.applyListener(rr)
      }
      playGame(rr, Lr, tr, pr, sr, Kr, Cr) {
        if (this.stopped) return gt.b;
        if (this.player) return this.player.playGame(rr, Lr, tr, pr, sr, Kr, Cr);
        const br = this.now();
        this.local = this.local.filter((rr => !rr.stopped && (rr.loop || br - rr.at < 300)));
        const kr = {
          name: rr,
          volume: ct(Lr),
          fade: null,
          pos: tr && [tr[0], tr[1], tr[2]],
          ear: pr && [pr[0], pr[1], pr[2]],
          maxHearDist: sr,
          refDistance: Kr,
          loop: Cr,
          rate: 1,
          panner: null,
          moved: null,
          at: br,
          stopped: !1,
          sound: null
        };
        this.local.push(kr);
        const Sr = {
          stop: () => {
            var rr;
            return kr.stopped = !0, null === (rr = kr.sound) || void 0 === rr || rr.stop(), Sr
          },
          fade: (rr, Lr, tr) => {
            if (kr.sound) return kr.sound.fade(rr, Lr, tr), Sr;
            const pr = ct(this.master),
              sr = ct(pr > 0 ? Lr / pr : Lr > 0 ? kr.volume : 0),
              Kr = this.now(),
              Cr = lt(kr, Kr);
            return kr.volume = sr, kr.fade = tr > 0 && Cr !== sr ? {
              from: Cr,
              at: Kr,
              ms: tr
            } : null, Sr
          },
          rate: rr => (kr.sound ? kr.sound.rate(rr) : kr.rate = rr, Sr),
          getVolume: () => kr.sound ? kr.sound.getVolume() : kr.volume * ct(this.master),
          getRelativeVolume: () => kr.sound ? kr.sound.getRelativeVolume() : kr.volume,
          setRelativeVolume: rr => (kr.sound ? kr.sound.setRelativeVolume(rr) : (kr.volume = ct(rr), kr.fade = null), Sr),
          setPannerAttr: rr => (kr.sound ? kr.sound.setPannerAttr(rr) : kr.panner = {
            ...rr
          }, Sr),
          setPosition: rr => (kr.sound ? kr.sound.setPosition(rr) : kr.moved = [rr[0], rr[1], rr[2]], Sr)
        };
        return Sr
      }
      setMaster(rr, Lr) {
        var tr;
        this.master = rr, this.soundOn = Lr, null === (tr = this.player) || void 0 === tr || tr.setMaster(rr, Lr)
      }
      stop() {
        var rr;
        this.stopped = !0, null === (rr = this.player) || void 0 === rr || rr.stopAll();
        for (const Lr of this.local) Lr.stopped = !0;
        this.local = []
      }
    }((0, Lt.c)(), !0);
    let jb = {
        wasm: "unknown",
        client: String(YL.c)
      },
      gb = null,
      cb = !1,
      lb = () => {};
    const fb = new Promise((rr => {
      lb = Lr => {
        cb = !0, rr(Lr)
      }
    }));
    let ub = () => {};
    const Hb = new Promise((rr => {
      ub = rr
    }));
    let Eb, Yb = null,
      Fb = null,
      ib = null,
      nb = null;
    const Db = function(rr) {
      let {
        load: Lr,
        coreReady: tr,
        prestartWorldgen: pr,
        markLoaded: sr
      } = rr;
      const Kr = new Set,
        Cr = function(rr, tr) {
          let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Lr(rr).then((() => {
            pr() && sr({
              atMs: performance.now(),
              by: tr
            })
          }))
        };
      return {
        ahead: (rr, Lr) => {
          const sr = Cr(rr, "ahead", Lr);
          Kr.add(sr), sr.catch((() => {})).finally((() => {
            Kr.delete(sr)
          })), tr.then((tr => {
            null !== tr && Lr() && pr(rr)
          }))
        },
        forJoin: rr => {
          const Lr = Cr(rr, "join");
          return 0 === Kr.size ? Lr : Lr.catch((() => Cr(rr, "join")))
        }
      }
    }({
      load: rr => (0, Xr.o)(xb, rr),
      coreReady: fb,
      prestartWorldgen: Tb,
      markLoaded: Br.q
    });

    function Tb(rr) {
      var Lr;
      (0, rC.d)(rr) && (null === (Lr = ib) || void 0 === Lr || Lr.prestart())
    }
    let Jb = null,
      Wb = null,
      Pb = null,
      ob = null,
      Ob = null,
      Ab = null,
      db = null,
      Ib = null,
      Xb = null,
      Mb = null,
      hb = null,
      mb = null,
      Gb = null,
      Qb = null,
      Vb = null,
      zb = !1,
      Ub = null;
    const rk = new Set,
      Lk = new Set;

    function tk(rr) {
      if (!rk.has(rr)) {
        rk.add(rr);
        for (const tr of Lk) try {
          tr(rr)
        } catch (Lr) {
          console.error(`${IC} a startup listener threw`, Lr)
        }
      }
    }

    function pk(rr) {
      zb = !0, rr.isStopped || tk("texturesIn")
    }
    let sk = 1,
      Kk = -1 / 0;
    const Ck = 1 << 25;
    let bk = -1 / 0,
      kk = -1 / 0,
      Sk = !1,
      Rk = null,
      Nk = !1,
      yk = !1,
      qk = 0,
      Bk = null,
      ak = !1;
    const ek = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let Zk = 0,
      vk = 0,
      wk = null,
      xk = null,
      jk = null,
      gk = null;
    const ck = new WeakMap;
    let lk = null,
      fk = null,
      uk = !1,
      Hk = null,
      Ek = null,
      Yk = null,
      Fk = null,
      ik = null,
      nk = null,
      Dk = 0;
    const Tk = new Set;
    let Jk = 0,
      Wk = 0,
      Pk = 0,
      Ok = null,
      Ak = null,
      dk = null,
      Ik = null,
      Xk = -1 / 0,
      Mk = null;
    const hk = new Set;
    let mk = !1,
      Gk = null;
    const Qk = new Map,
      Vk = new Set;
    let zk = !1;
    const Uk = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let rS = null,
      LS = () => [0, 0],
      tS = () => {},
      pS = () => {},
      sS = null,
      KS = null;
    const CS = new class {
      constructor(rr) {
        this.reached = rr, this.next = 1
      }
      observe(rr) {
        if (!(rr < this.next)) {
          for (; this.next <= rr;) this.next *= 2;
          this.reached(rr)
        }
      }
    }((rr => {
      console.warn(`${IC} chunk cancels from the server this session: ${rr}`)
    }));
    let bS = 1,
      kS = null,
      SS = null,
      RS = null,
      NS = null,
      yS = null,
      qS = null,
      BS = null,
      aS = !1,
      eS = !1,
      ZS = 0,
      vS = null,
      wS = !1,
      xS = null,
      jS = null;
    const gS = new Yp.c(new mt.c);
    let cS = "",
      lS = null;
    const fS = new class {
      constructor(rr) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !rr
      }
      get watching() {
        return null !== this.game
      }
      joined(rr) {
        this.firstSeen ? rr !== this.game && (this.game = null) : null !== rr && (this.firstSeen = !0, this.game = rr)
      }
      frame(rr, Lr) {
        const tr = this.game;
        return null === tr ? null : rr === tr ? (this.game = null, null) : function(rr) {
          const Lr = Yt.U.PlayerBound | Yt.Y.PlayerChunk;
          return (rr & Lr) === Lr
        }(Lr) ? (this.game = null, tr) : null
      }
    }(Fp.e);
    let uS = null,
      HS = !1;
    const ES = new class {
      constructor(rr) {
        this.qN = rr, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.QS = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(rr, Lr, tr) {
        (0, kt.c)(rr) && (this.lossPending = !1);
        const pr = tr - this.lastFrameMs;
        this.lastFrameMs = tr, this.lossPending && Lr && (0, kt.e)(rr) ? (null === this.undrawnSinceMs || pr > 1e3) && (this.undrawnSinceMs = tr) : this.undrawnSinceMs = null, this.show(this.QS || null !== this.undrawnSinceMs && tr - this.undrawnSinceMs >= 2e3)
      }
      hold(rr) {
        this.QS = rr, this.show(rr || this.shown)
      }
      stop() {
        this.QS = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(rr) {
        rr !== this.shown && (this.shown = rr, this.qN(rr))
      }
    }((rr => {
      kr.l.qN(Br.o, rr)
    }));
    let YS = !1;
    const FS = new class {
        constructor(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt.f;
          this.qN = rr, this.hidden = Lr, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(rr) {
          this.end(), this.countdown = new qt.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !rr()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var rr;
          null === (rr = this.countdown) || void 0 === rr || rr.stop(), this.countdown = null, this.show(null)
        }
        show(rr) {
          rr !== this.stuck && (this.stuck = rr, this.qN(rr))
        }
      }((rr => {
        kr.l.qN(Br.d, rr)
      })),
      iS = new class {
        constructor(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.jN = rr, this.now = Lr, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(rr, Lr) {
          this.watched.has(rr) || (this.watched.add(rr), rr.addEventListener("webglcontextlost", (() => {
            Lr() && this.contextLost()
          })), rr.addEventListener("webglcontextrestored", (() => {
            Lr() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(rr, Lr) {
          (0, kt.e)(rr) && Lr && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(rr) {
          const Lr = this.lastRestore;
          return null !== Lr && rr - Lr.atMs < 3e4 ? Lr : null
        }
        contextRestored() {
          const rr = this.take();
          if (null === rr) this.lastRestore = null;
          else {
            var Lr, tr;
            const pr = this.unheldRestore(rr.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.firstLostAtMs) && void 0 !== Lr ? Lr : rr.lostAtMs,
              asked: null !== (tr = null === pr || void 0 === pr ? void 0 : pr.asked) && void 0 !== tr && tr || rr.asked
            };
            const sr = rr.asked ? "restore_context" : "natural";
            this.jN(`webgl_restored_${sr}_${rr.delay}`, `WebGL2 context restored (${sr}, wasm)`)
          }
        }
        gaveUp() {
          const rr = this.take();
          if (null !== rr) {
            var Lr;
            const tr = this.unheldRestore(rr.lostAtMs),
              pr = null === tr ? rr.delay : (0, St.m)(this.now() - tr.firstLostAtMs),
              sr = rr.asked || null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.asked) && void 0 !== Lr && Lr ? "restore_tried" : "restore_untried";
            this.jN(`webgl_rejoin_${sr}_${pr}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const rr = this.lostAtMs;
          return null === rr ? null : (this.lostAtMs = null, {
            lostAtMs: rr,
            delay: (0, St.m)(this.now() - rr),
            asked: this.asked
          })
        }
      }(yp.reportRenderRecovery),
      nS = new class {
        constructor(rr) {
          var Lr, tr, pr, sr;
          this.deps = rr, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Lr = rr.storage) && void 0 !== Lr ? Lr : Nt.l, this.now = null !== (tr = rr.now) && void 0 !== tr ? tr : performance.now.bind(performance), this.wallNow = null !== (pr = rr.wallNow) && void 0 !== pr ? pr : Date.now, this.setTimer = null !== (sr = rr.setTimer) && void 0 !== sr ? sr : (rr, Lr) => {
            setTimeout(rr, Lr)
          }
        }
        watch(rr, Lr) {
          this.watched.has(rr) || (this.watched.add(rr), rr.addEventListener("webglcontextlost", (() => {
            Lr() && this.lost()
          })), rr.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const rr = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = rr, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = rr, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const rr = this.now(),
            Lr = ++this.generation;
          this.setTimer((() => {
            Lr === this.generation && this.end("restored", rr)
          }), 3e4)
        }
        reload(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Lr ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void rr();
          this.heldReload = rr, this.deps.hold(!0);
          const tr = ++this.generation,
            pr = () => this.lastLostAtMs + st.d + 5e3,
            sr = () => {
              this.setTimer(Kr, Math.max(0, Math.min(5e3, pr() - this.now())))
            },
            Kr = () => {
              tr === this.generation && (this.deps.probe() ? this.release("cleared_reload", rr) : this.now() >= pr() ? this.release("gave_up", rr) : sr())
            };
          sr()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Lr = (0, Rt.e)(this.storage);
          null !== Lr && this.writeMarker(rr ? {
            lostAt: Lr.lostAt
          } : {
            ...Lr,
            leftAt: this.wallNow()
          })
        }
        release(rr, Lr) {
          this.end(rr), Lr()
        }
        end(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const tr = this.firstLostAtMs;
          if (this.clear(), null !== tr) {
            const {
              code: pr,
              message: sr
            } = (0, Rt.i)(rr, Lr - tr);
            this.deps.jN(pr, sr)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(Rt.c)
        }
        writeMarker(rr) {
          this.storage.setItem(Rt.c, rr)
        }
      }({
        jN: yp.reportRenderRecovery,
        probe: () => yt("rust_webgl1" === (0, EK.z)()),
        hold: rr => {
          ES.hold(rr)
        }
      });
    let DS = !1,
      TS = !0,
      JS = null,
      WS = !1,
      PS = !1;

    function oS() {
      if (null === kS) return null;
      const {
        canvas: rr,
        element: Lr,
        backend: tr
      } = kS, pr = {
        canvas: Lr,
        renderer: xt.c[tr]
      };
      return rr === Lr ? pr : {
        ...pr,
        contextEvents: rr,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: rr
      }
    }

    function OS() {
      return ab ??= Promise.all([tr.e(177), tr.e(95), tr.e(236), tr.e(257), tr.e(160), tr.e(159), tr.e(98), tr.e(97), tr.e(235), tr.e(53), tr.e(259), tr.e(76)]).then((() => tr(54585))).then((rr => (Bb = rr, Object.assign(globalThis, {
        bloxdPreviewPage: rr.pagePreviews()
      }), rr)), (rr => {
        throw ab = null, rr
      })), ab
    }

    function AS() {
      return qb ??= tr.e(74).then((() => tr(55833))).catch((rr => {
        throw qb = null, new Xr.e(rr)
      })), qb
    }
    class dS {
      constructor() {
        this.host = null
      }
      open(rr) {
        return null !== this.host ? rr(this.host) : OS().then((Lr => (this.host ??= new Lr.WasmPreviewHost(Lr.pagePreviews()), rr(this.host))))
      }
      openMob(rr) {
        return this.open((Lr => Lr.openMob(rr)))
      }
      openPet(rr) {
        return this.open((Lr => Lr.openPet(rr)))
      }
      openMobLineup(rr) {
        return this.open((Lr => Lr.openMobLineup(rr)))
      }
      openCharacter(rr, Lr) {
        return this.open((tr => tr.openCharacter(rr, Lr)))
      }
    }

    function IS() {
      yb || (yb = !0, gK.k.setHost(new dS), (0, ep.p)(), vK.f.setFollower(tN), Object.assign(globalThis, {
        bloxdPreviews: gK.k
      }))
    }

    function XS() {
      OS().then((rr => {
        rr.pagePreviews().prefetch()
      }), (() => {}))
    }

    function MS() {
      let rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Nb) return;
      Nb = !0, DS = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), TS = !DS, console.info(`${IC} starting`), Rb || (Rb = !0, (0, Br.$)(new Zt(aR, cR, oS)), (0, yr.k)(new vt), (0, Br.Z)(new wt((() => performance.now() - Kk))), (0, Br.Q)()), DS && kr.l.subscribe("appManagerUpdated|gameState", BR), IS(), (0, yp.setCrashScreen)(oN), (0, bK.h)(), (0, rt.i)();
      let Lr = null;
      try {
        Lr = oC("xz5ntijpvmg", (() => {
          var rr, Lr;
          return null !== (rr = null === (Lr = Yb) || void 0 === Lr ? void 0 : Lr.ws) && void 0 !== rr ? rr : null
        }), rr, "jutdkcnvgx")
      } catch (sr) {
        console.error(`${IC} probes`, sr)
      }
      const pr = function() {
        const rr = (0, Ps.m)(),
          Lr = (0, Ps.f)();
        let tr = !1;
        return pr => {
          rr && !tr && (tr = !0, (0, yp.reportStaleBuildReload)(rr, Lr, pr))
        }
      }();
      sN(), DS || function() {
        const rr = function(rr) {
          var Lr;
          const tr = new URLSearchParams(rr),
            pr = tr.get("game");
          return pr ? {
            game: pr,
            lobby: null !== (Lr = tr.get("lobby")) && void 0 !== Lr ? Lr : null
          } : null
        }(window.location.search);
        if (rr) return (0, FL.g)(rr.game) && sN().request(), void GS(rr.game, rr.lobby);
        const Lr = new URLSearchParams(window.location.search).get("ws");
        if (!Lr) return;
        fb.then((rr => {
          rr && async function(rr, Lr) {
            try {
              await (0, Xr.j)(rr), Hk = ER(new WebSocket(Lr)), null !== Hk && wK.e.setGame(null), hS()
            } catch (sr) {
              console.error(`${IC} ?ws=${Lr} did not attach`, sr)
            }
          }(rr, Lr)
        }))
      }(), async function(rr) {
        var Lr, pr, Kr, Cr, br, Sr;
        if ("undefined" === typeof WebAssembly) return XR("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Rr = (0, EK.Q)();
        let yr = await (0, EK.H)();
        if (hR(yr) && function() {
            const rr = Date.now();
            return !(0, dL.v)((0, dL.x)(), GR, rr, dL.e) && (0, dL.u)(GR, rr, dL.e)
          }()) {
          const rr = QR(yr, Rr),
            Lr = await async function(rr) {
              let {
                decline: Lr,
                detail: tr,
                details: pr
              } = rr;
              console.warn(`${IC} ${tr}: waiting for a WebGL context`);
              const sr = performance.now(),
                Kr = await nK({
                  sleep: (rr, Lr) => (0, VL.c)(rr, Lr).catch((() => {})),
                  repick: async () => {
                    const rr = await (0, EK.R)();
                    return hR(rr) ? null : {
                      iq: rr
                    }
                  },
                  showScreen: rr => {
                    const tr = (0, cL.o)("blockedAfterLoss" === Lr ? "graphicsLost" : "noContext");
                    return HL({
                      ...tr,
                      cancel: DS ? tr.cancel : null
                    }, rr)
                  }
                }),
                Cr = String(Math.round(performance.now() - sr));
              if (null === Kr.picked) {
                const rr = Kr.gaveUp ? "waited" : "left";
                return (0, yp.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Kr.tries,
                  detail: `${tr}; ${rr}`,
                  details: {
                    ...pr,
                    waitedMs: Cr
                  }
                }), Kr.gaveUp ? {
                  gaveUp: !0
                } : ((0, NL.c)("/"), null)
              }
              const {
                iq: br
              } = Kr.picked;
              if (!(0, It.t)(br)) {
                var kr;
                const rr = null !== (kr = null === br || void 0 === br ? void 0 : br.backend) && void 0 !== kr ? kr : "none";
                (0, yp.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Kr.tries,
                  detail: tr,
                  details: {
                    ...pr,
                    backend: rr,
                    waitedMs: Cr
                  }
                }), null !== br && (0, EK.M)(br.backend)
              }
              return Kr.picked
            }(rr);
          if (null === Lr) return null;
          if ("gaveUp" in Lr) return (0, yp.setCrashBackend)("unsupported"), XR("browser", rr.decline, rr.detail, {
            ...rr.details,
            afterWait: "true"
          }), null;
          yr = Lr.iq
        }
        const qr = await async function(rr, Lr) {
          const tr = (0, It.t)(rr) ? QR(rr, Lr) : null;
          if (null === tr || void 0 === tr || !tr.retries) return rr;
          console.warn(`${IC} ${tr.detail}: picking again in ${MR} ms`), await new Promise((rr => {
            setTimeout(rr, MR)
          }));
          const pr = await (0, EK.R)();
          if (!(0, It.t)(pr)) {
            var sr;
            (0, yp.reportNoBackendRetry)("reprobed", tr.decline, tr.detail, {
              ...tr.details,
              backend: null !== (sr = null === pr || void 0 === pr ? void 0 : pr.backend) && void 0 !== sr ? sr : "none"
            }), null !== pr && (0, EK.M)(pr.backend)
          }
          return pr
        }(yr, Rr);
        if ((0, yp.setCrashBackend)((0, It.t)(qr) ? "unsupported" : null !== (Lr = null === qr || void 0 === qr ? void 0 : qr.backend) && void 0 !== Lr ? Lr : "none"), (0, It.t)(qr)) return function(rr) {
          let {
            decline: Lr,
            detail: tr,
            details: pr,
            retries: sr
          } = rr;
          if (sr && (0, AL.p)()) return (0, yp.reportNoBackendRetry)("reload", Lr, tr, pr), void VR(`${tr}, again after ${MR} ms`);
          XR("browser", Lr, tr, sr ? {
            ...pr,
            afterReload: String(AL.A)
          } : pr)
        }(QR(qr, Rr)), null;
        if ((0, dp.t)("render")) try {
          const {
            startRenderDebug: rr
          } = await Promise.all([tr.e(95), tr.e(60)]).then((() => tr(5924)));
          rr(qr)
        } catch (uL) {
          console.warn("The render debug topic didn't load", uL)
        }
        if ((0, dp.t)("renderlite")) try {
          const {
            startRenderLite: rr
          } = await Promise.all([tr.e(320), tr.e(61)]).then((() => tr(55845)));
          NS = rr(qr)
        } catch (uL) {
          console.warn("The renderlite debug topic didn't load", uL)
        }
        if ((0, dp.t)("stall")) try {
          const {
            startStallDebug: rr
          } = await tr.e(69).then((() => tr(55852)));
          yS = rr()
        } catch (uL) {
          console.warn("The stall debug topic didn't load", uL)
        }
        if ((0, dp.t)("renderprobe")) try {
          const {
            startRenderProbe: rr
          } = await tr.e(62).then((() => tr(55854)));
          rr(qr)
        } catch (uL) {
          console.warn("The renderprobe debug topic didn't load", uL)
        }
        if ("webgl" === (null === qr || void 0 === qr ? void 0 : qr.backend) && DS && "address" !== AL.v.reason) {
          const rr = (0, Ds.c)(qr);
          null !== rr && (0, IL.h)(rr)
        }
        const ar = null !== (pr = null === qr || void 0 === qr ? void 0 : qr.backend) && void 0 !== pr ? pr : null;
        Uk.adapter = null !== (Kr = null === qr || void 0 === qr ? void 0 : qr.adapter) && void 0 !== Kr ? Kr : null, Uk.boundAtMs = null, Uk.indirectHangs = null, Uk.restoresSkipped = null;
        const er = !(0, It.eb)();
        null === qr || (0, It.K)(qr.reason) || console.info(`${IC} drawing with ${qr.backend}: ${qr.reason}`);
        const Zr = (0, EK.y)();
        Er("previews"), ub(!0), (0, Xr.q)((rr => {
          try {
            null !== ar && (sS = rr.startSkyFeed, rN(), function(rr) {
              var Lr, tr;
              LS = rr.rasterText, Yk = rr.setTextLocalPlayer, rr.setTextLocalPlayer(null !== (Lr = null === (tr = Ek) || void 0 === tr ? void 0 : tr.info.playerDbId) && void 0 !== Lr ? Lr : null), tS = rr.drainTextRerasters, pS = rr.loadTextIcons, rr.warmText((() => aS)), rr.textChanged(), aS && setTimeout(pS, 0)
            }(rr), KS = rr.startShellAnalytics, RN())
          } finally {
            PS || (qS = rr.followMenuPrefs({
              setSoundPrefs: fR,
              setEnvPrefs: uR,
              setUiPrefs: lR,
              setLookPrefs: HR
            }))
          }
        })), (0, Xr.m)(xb).catch((rr => {
          console.warn(`${IC} the game code did not load: a join asks again`, rr)
        }));
        const vr = (0, EK.m)(qr);
        let wr, xr;
        vr.catch((() => {}));
        const gr = (0, lp.e)();
        "loading" === (0, DL.E)() && (Fr(), Er("load"));
        try {
          const rr = null === ar ? null : await (await OS()).pagePreviews().beginSession();
          wr = function(rr) {
              const Lr = null !== rr && void 0 !== rr ? rr : document.createElement("canvas");
              Lr.id = "wasm-game-canvas", (0, OK.l)();
              const tr = (0, et.f)(),
                pr = (0, et.h)(tr);
              Lr.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, oK.f)(Lr, pr), (0, et.c)(Lr, tr), Lr.width = pr.bufferWidth, Lr.height = pr.bufferHeight;
              const sr = document.createElement("div");
              return sr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", sr.append(Lr), eR(sr, TS), JS = sr, document.body.append(sr), Lr
            }(rr), xr = Vp(wr, gr, "webgl" === ar, null === rr && null === (0, EK.E)()), iS.watch(xr, JN), nS.watch(xr, JN),
            function(rr) {
              if (IN.has(rr)) return;
              IN.add(rr), rr.addEventListener("webglcontextlost", (() => {
                var rr;
                const Lr = null !== gk && FN(),
                  tr = null === (rr = window.bloxdRenderDebug) || void 0 === rr ? void 0 : rr.vaos;
                setTimeout((() => {
                  var rr, pr, sr, Kr, Cr;
                  null === (rr = NS) || void 0 === rr || rr.glContextLost(Lr, tr, null !== (pr = null !== (sr = !1 === (null === (Kr = eb) || void 0 === Kr ? void 0 : Kr.isStopped) ? eb.addDistanceInUse() : null) && void 0 !== sr ? sr : null === (Cr = dN()) || void 0 === Cr ? void 0 : Cr.horizontal) && void 0 !== pr ? pr : null)
                }), 0)
              }))
            }(xr)
        } catch (sr) {
          return ir("fetch"), await py({
            site: GC,
            error: sr
          }, (() => {
            (0, yp.showUnsupported)((0, cL.u)("fetch"), UK.h.fetch, `the previews did not load: ${String(sr)}`)
          })), null
        }
        let cr;
        Fr(), Er("loading" === (0, DL.E)() ? "load" : "build");
        try {
          cr = await vr
        } catch (sr) {
          return ir("fetch"), await py({
            site: GC,
            error: sr
          }, (() => {
            (0, yp.showUnsupported)((0, cL.u)("fetch"), UK.h.fetch, `the ${null!==ar&&void 0!==ar?ar:"client"} build did not load: ${String(sr)}`)
          })), null
        }
        const lr = (0, EK.g)(),
          fr = !lr && !0 !== Nt.l.getItem(XC),
          ur = !lr && "loading" === (0, DL.E)();
        Er("load"), await (0, YK.b)(cr, {
          reloadFailedDownload: fr
        }), ur && !(0, DL.T)() && await (0, YK.b)(cr, {
          reloadFailedDownload: fr
        });
        let Hr = !1,
          nr = !1;
        const Dr = (0, DL.s)();
        if (!(0, DL.T)() && ("compile" === Dr || "instantiate" === Dr) && (0, DL.N)()) {
          const rr = (0, DL.j)();
          console.warn(`${IC} the wasm client did not ${Dr} here (${rr}): loading it again`);
          const Lr = await async function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FK,
              tr = !1,
              pr = 0;
            for (const sr of Lr) {
              if (!rr.retryable()) break;
              if (rr.outOfMemory() && (tr = !0, "spent" === rr.stepDownMemory())) return {
                recovered: !1,
                tries: pr,
                outOfMemory: tr,
                spent: !0
              };
              if (await rr.sleep(sr), pr++, await rr.retry()) return {
                recovered: !0,
                tries: pr,
                outOfMemory: tr,
                spent: !1
              }
            }
            return tr ||= rr.outOfMemory(), {
              recovered: !1,
              tries: pr,
              outOfMemory: tr,
              spent: !1
            }
          }({
            sleep: rr => (0, VL.c)(rr),
            outOfMemory: () => (0, it.c)((0, DL.p)()),
            retryable: DL.N,
            stepDownMemory: () => "instantiate" !== (0, DL.s)() || !zR() || (0, kp.r)() ? "none" : "halve" === (0, kp.o)() ? "halved" : "spent",
            retry: YK.e
          });
          Hr = Lr.outOfMemory, nr = Lr.spent;
          const {
            tries: tr,
            recovered: pr
          } = Lr, sr = pr ? rr : (0, DL.j)();
          (0, yp.reportLoadRecovery)({
            step: "load",
            stage: Dr,
            oom: Hr,
            outcome: pr ? "recovered" : "gaveUp",
            tries: tr,
            detail: sr
          })
        }
        jr ??= performance.now();
        const Tr = jb;
        if (!(0, DL.T)()) {
          (0, DL.R)() && "compile" !== Dr && "instantiate" !== Dr && Nt.l.setItem(XC, !0);
          const rr = (0, DL.s)();
          if (ir("instantiate" === rr || null === rr ? `instantiate_${Yr((0,DL.p)())}` : rr), "call" === rr) PN({
            site: Mt.t,
            error: (0, DL.p)(),
            header: null
          }, Tr);
          else {
            const Lr = null !== rr && void 0 !== rr ? rr : "instantiate",
              tr = () => {
                (0, yp.showUnsupported)((0, cL.u)(Lr), UK.h[Lr], (0, DL.j)())
              },
              pr = "compile" === Dr || "instantiate" === Dr ? Dr : rr;
            if ("compile" === pr || "instantiate" === pr) {
              const rr = Hr || (0, it.c)((0, DL.p)());
              if (DS && (rr && zR() ? !nr && "spent" !== (0, kp.o)(Date.now(), !0) : (0, AL.p)())) {
                const Lr = (0, DL.j)();
                return (0, yp.reportLoadReload)((0, cL.u)(pr), UK.h[pr], Lr), VR(`the wasm client ${rr?"ran out of memory to":"did not"} ${pr} here (${Lr})`), null
              }(0, yp.showUnsupported)(rr ? "memory" : (0, cL.u)(pr), UK.h[pr], (0, DL.j)())
            } else if ("fetch" === Lr) {
              const rr = [cr.url().href, oL.c.url().href];
              await py({
                site: GC,
                error: (0, DL.j)(),
                urls: rr
              }, (() => {
                tr()
              }))
            } else tr()
          }
          return null
        }(0, JL.N)(cr.url()) && (0, yp.reportUnstreamedCoreLoad)();
        const Jr = (0, DL.F)();
        let Wr, Pr = Tr;
        Er("core");
        try {
          Pr = {
            ...Tr,
            wasm: Jr.ty()
          };
          const {
            kZ: rr
          } = cr.bindings, Lr = rr.DKr();
          if (Lr !== Et.D) return ir("core_other"), PN({
            site: Mt.b,
            error: `core ABI ${Lr}, page ABI ${Et.D}`,
            header: null
          }, Pr), null;
          const [tr, pr] = (0, Et.ue)();
          Wr = new rr(tr, pr)
        } catch (sr) {
          return ir(`core_${Yr(sr)}`), PN({
            site: Mt.b,
            error: sr,
            header: null
          }, Pr), null
        }
        ir("ok"), jb = Pr, gb = cr.bindings;
        const or = new Mt.f(Wr, DL.z, {
          onCrash: rr => {
            var Lr;
            null === (Lr = NS) || void 0 === Lr || Lr.crashed(rr),
              function(rr, Lr, tr, pr) {
                if ("webgpu" !== Lr || (0, EK.d)()) return !1;
                const sr = function(rr) {
                  if (rr.site === Mt.c && (0, It.u)(rr.error)) return "frames_refused";
                  return rr.site === MC && (0, It.y)(rr.error) ? "start_failed" : null
                }(rr);
                if (null === sr) return !1;
                if (null !== (0, It.db)(sr, pr, (0, Xt.d)(rr.error))) return (0, yp.countRenderLost)(sr, rr.error, Uk), !1;
                return st.B.reloaded(null, !1), (0, yp.reportRenderReload)("webgpu", "start_failed" === sr ? 0 : 1, tr, {
                  cause: sr,
                  error: rr.error,
                  context: Uk,
                  session: XN(null)
                }), ZN(), !0
              }(rr, ar, Pr, er) || PN(rr, Pr)
          },
          onNetEvent: BN,
          onReconnectGrace: AR,
          onJoinPreloadEnded: OR,
          onCoreErrors: (rr, Lr) => {
            var tr, pr;
            rr.some((rr => {
              let {
                code: Lr
              } = rr;
              return Lr === Et.R.RenderDeviceLost
            })) && ((0, EK.u)(), (0, Kt.g)(), ES.deviceLost(), "webgpu" === ar && ((0, Xt.f)(rS), st.B.lost())), null === (tr = NS) || void 0 === tr || tr.coreErrors(rr);
            const sr = () => {
              (0, yp.reportCoreErrors)(rr, Lr, Pr, ((rr, Lr) => {
                var tr;
                return rr === Et.R.EnvUnknownSky ? (0, yp.unknownSkyWords)(XL.e.get("skyBox")) : rr === Et.R.RenderDeviceLost ? (0, yp.deviceLossWords)(Lr, Uk.boundAtMs) : null === (tr = rS) || void 0 === tr ? void 0 : tr.TKr(rr, Lr)
              }))
            };
            rr.some((rr => {
              let {
                code: Lr
              } = rr;
              return Lr === Et.R.EnvUnknownSky
            })) ? queueMicrotask(sr) : sr(), null === (pr = Ub) || void 0 === pr || pr.coreErrors(rr)
          },
          onRenderReload: (rr, Lr, tr) => {
            ! function(rr, Lr, tr, pr, sr, Kr) {
              var Cr;
              if ((0, EK.d)()) return;
              const br = Lr === Et.id.WEBGPU,
                kr = pr === Et.id.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                Sr = pr === Et.id.RESTORE_LOST,
                Rr = br && (0, st.q)(Uk.adapter, tr, "lost" === kr, Sr),
                yr = (0, Xt.k)(rS);
              null === (Cr = NS) || void 0 === Cr || Cr.reload(br, tr, kr, null === yr || void 0 === yr ? void 0 : yr.message);
              const qr = br ? (0, It.db)(kr, sr, yr) : null;
              if (null !== qr) {
                (0, yp.countRenderLost)(kr, yr, Uk);
                const Lr = void 0 === yr ? "" : ` (${yr.message})`;
                return void rr.crash(yp.RENDER_RELOAD_SITE, new Error(`${(0,yp.renderReloadMessage)("webgpu",kr,tr)} and ${qr}${Lr}`))
              }
              const Br = br ? "webgpu" : "webgl1" === Kr ? "webgl1" : "webgl";
              "lost" === kr && (0, EK.u)();
              if (!br) {
                if (iS.gaveUp(), !(0, AL.p)()) {
                  (0, yp.countRenderLost)(kr, yr, Uk);
                  const Lr = void 0 === yr ? "" : ` (${yr.message})`;
                  return void rr.crash(yp.RENDER_RELOAD_SITE, new yp.GraphicsLostError(`${(0,yp.renderReloadMessage)(Br,kr,tr)} and ${AL.f}${Lr}`))
                }
                console.warn(`${IC} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, yp.reportRenderReload)(Br, tr, jb, {
                from: "game",
                cause: kr,
                restoreLost: Sr,
                adapterRemembered: Rr,
                error: yr,
                context: Uk,
                session: XN(rr.sunShadowsHeld())
              }), (0, EK.p)();
              const ar = (0, Nr.g)();
              let er = !1;
              const Zr = () => {
                er || (er = !0, br && "lost" !== kr ? ZN() : nS.reload(ZN, br))
              };
              let vr = null;
              const wr = (0, Nr.o)((() => {
                null !== vr && clearTimeout(vr), ar ? setTimeout(Zr, eN) : Zr()
              }));
              !er && ar && (vr = setTimeout((() => {
                wr(), Zr()
              }), aN))
            }(or, rr, Lr, tr, er, ar)
          },
          onEnvEvent: rr => {
            var Lr;
            rr.kind === Et.gb.SkyImages ? null === (Lr = mb) || void 0 === Lr || Lr.onEvent(rr.payload) : rr.kind === Et.gb.EnvLighting && (Gb = 1 === rr.payload[0])
          },
          onImages: rr => {
            var Lr;
            null === (Lr = Qb) || void 0 === Lr || Lr.onEvent(rr)
          },
          onModelRequest: rr => {
            var Lr;
            null === (Lr = Xb) || void 0 === Lr || Lr.request(rr)
          },
          onModelTaken: (rr, Lr) => {
            var tr;
            null === (tr = Xb) || void 0 === tr || tr.taken(rr, Lr)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(rr, Lr) {
                const tr = wb;
                if (null === tr || rr.isStopped) return;
                tr.restore((rr => {
                  (0, yp.reportTerrainTextureFailure)(rr, Lr)
                })).then((Lr => {
                  !1 !== Lr || rr.isStopped ? !0 === Lr && console.info(`${IC} terrain textures handed over again after the renderer lost them`) : console.warn(`${IC} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(or, Pr)
            }))
          },
          onKeepAlive: rr => {
            const Lr = null === gk ? void 0 : ck.get(gk);
            void 0 !== Lr && Qs(Lr, rr)
          },
          onSends: () => {
            ! function(rr) {
              const Lr = performance.now();
              if (rr.forEachNetOut(DN), YN(rr), (0, Mt.M)(rr, {
                  worldgen: ib,
                  mesh: Jb
                }), null !== SS) try {
                SS.sendsWent(rr, Lr, performance.now())
              } catch (sr) {
                qN(sr)
              }
            }(or)
          }
        }, "webgpu" === ar);
        if (eb = or, null === (Cr = Bt.c.wasmNetReady) || void 0 === Cr || Cr.call(Bt.c, (() => or.isStopped ? 0 : or.netKeptFrames)), null !== rr) {
          or.setAntiCheatProbes(TC(DL.z, rr.checks)), rr.watchHeld(WC.CoreFrame, (() => or.frame)), rr.watchHeld(WC.GlueFrame, (() => Wr.frame));
          const Lr = function(rr, Lr) {
            const tr = new JC(Lr);
            let pr = !1;
            tr.ON(rr.ON());
            const sr = (0, ms.cb)((() => {
              tr.ON(rr.ON())
            }), PC);
            let Kr = 6 * (0, ms.O)() | 0;
            const Cr = () => {
              ++Kr < 6 || (Kr = 0, rr.checks.stackCheck() && (pr = !0))
            };
            (0, SC.k)(Cr);
            const br = () => {
              const Lr = rr.checkPadCall();
              0 !== Lr && tr.setFlags(Lr)
            };
            return (0, kC.i)(br), {
              onSend: Cr,
              beforeFrame: () => {
                pr && tr.originStackHit() && (pr = !1)
              },
              onEvent: Lr => {
                const pr = rr.checkEvent(Lr);
                tr.value(Et.j.ProbeUsedProp, rr.usedProp()), 0 !== pr && tr.setFlags(pr)
              },
              stop: () => {
                (0, ms.fb)(sr), (0, SC.i)(Cr), (0, kC.f)(br)
              }
            }
          }(rr, ((rr, Lr, tr) => {
            let pr = !1;
            return QN(or, (() => {
              pr = or.rings.input.writeRecord(Et.Gb.AntiCheat, rr, Lr, tr, 0)
            })), pr
          }));
          or.isStopped ? Lr.stop() : db = Lr
        }
        kb = (rr, Lr, tr) => or.rings.cmd.writeCmd(rr, Lr, tr), Sb = rr => or.rings.cmd.growForCmd(rr), ak = !1, rN(), (0, Xr.s)(or, {
          core: Wr,
          memory: DL.z,
          staleOr: (rr, Lr, tr, pr) => py({
            site: rr,
            error: Lr
          }, tr, pr),
          reportReplayFault: (rr, Lr) => {
            (0, yp.reportReplayFault)(rr, Lr, jb)
          },
          reportCameraFault: rr => {
            (0, yp.reportCameraDirectorFault)(rr, jb)
          },
          audio: xb,
          options: XL.e,
          onNetEvent: BN,
          sessionInfo: rr => {
            var Lr;
            return (null === (Lr = Ek) || void 0 === Lr ? void 0 : Lr.conn) === rr ? Ek.info : null
          },
          onEventOverflow: yR,
          replayShaderPack: rr => {
            var Lr;
            null === (Lr = Ub) || void 0 === Lr || Lr.replay(rr)
          },
          hasPackModel: rr => {
            var Lr, tr;
            return null !== (null !== (Lr = null === (tr = LN()) || void 0 === tr ? void 0 : tr.modelUrl(rr)) && void 0 !== Lr ? Lr : null)
          },
          beforeWrite: () => (!Nk && or.rings.net.cursor > 0 && xN(or, !1, "all"), !or.isStopped),
          beforeOp: () => (!Nk && or.netWrittenSinceFrame > 0 && xN(or, !1, "budget"), !or.isStopped)
        }), (0, Ir.E)({
          lockPointer: () => {
            if (!ss(wr)) return !1;
            try {
              Promise.resolve(wr.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, gL.e)()
          },
          leaveGame: () => {
            NR()
          },
          canvas: () => wr
        }), Ib = (0, Ir.y)((() => {
          var rr;
          const Lr = (0, Xr.g)();
          null === (rr = (0, Xr.p)()) || void 0 === rr || rr.followCursorAim(!0 === (null === Lr || void 0 === Lr ? void 0 : Lr.isSessionLive) ? Lr : null)
        })), wk && or.setUiPrefs(wk);
        xk && or.setEnvPrefs(xk);
        jk && or.setLookPrefs(jk);
        const Or = JK ? WK(JK.preventMovement) : null;
        Or && gR(Or);
        const Ar = (0, kp.i)(),
          dr = (0, kp.d)(or, Ar);
        Ob = Ar.basis, (0, fp.h)((0, Zp.e)(null === dr ? null : (0, bp.q)(dr), (0, Zp.h)())), ob = dr;
        const Mr = (0, WL.c)();
        let hr = 1 / 0,
          mr = !0,
          Gr = Ar.shedFootprintBytes;
        const Qr = new CK.c(Mr, (() => Wr.cZ()), (rr => {
          or.crash(Mt.j, rr)
        }));
        Wb = Qr, Pb = Qr, (0, wp.m)(mN), null !== dr && Qr.setCeiling(Math.min((0, CK.k)(dr), hr, (0, kp.l)()));
        if (mr) {
          Qr.setShed((rr => {
            const Lr = or.shedMemory("joinReserve" !== rr && "gcPressure" !== rr);
            return null !== Lr && (null === ob || Lr < ob) && (ob = Lr, (0, fp.h)((0, Zp.e)((0, bp.q)(Lr), (0, Zp.h)()))), Lr
          }), ((rr, Lr, tr) => {
            1 === Lr ? (0, yp.reportMemoryShed)(rr, tr, jb) : console.warn(`${IC} wasm memory: shed again (${rr}): shed ${Lr}`, tr.wasmMemoryShed)
          }), (() => or.addDistanceInUse()));
          const rr = (0, It.V)(Jr);
          Qr.setFootprint(new XK.c(Gr, {
            storedChunks: () => Wr.JKr(),
            gpuBytes: () => {
              var Lr;
              return null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.WKr()) && void 0 !== Lr ? Lr : 0
            },
            jsHeapBytes: XK.g,
            jsHeapFloorBytes: (0, XK.f)((0, gp.c)())
          })), (0, cp.j)("wasm", Qr, (() => {
            xb.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          Wb === Qr && (Qr.refreshStats(), GN(Qr))
        })), document.addEventListener("visibilitychange", fN), window.addEventListener("pagehide", uN), window.addEventListener("pagehide", vN), window.addEventListener("pagehide", wN), !1;
        const [Vr, zr] = (0, ap.g)();
        BS = (0, Zp.k)((rr => {
          const Lr = (0, Zp.o)(rr, (0, Zp.h)());
          return or.setChunkAddDistance(Lr.horizontal, Lr.vertical)
        }), {
          horizontal: Vr,
          vertical: zr
        }), or.setAmbientOcclusion(!0 !== Nt.h.getItem("disableAmbientOcclusion")), or.setPoseLod(!0 !== Nt.h.getItem(nL.T)), or.setDebugLog(Et.X.Look, !0), or.setDebugLog(Et.X.CameraSet, !0), (0, hK.startLookDebug)("wasm", {
          look: () => or.takeDebugLog(Et.X.Look),
          cameraSets: () => or.takeDebugLog(Et.X.CameraSet)
        }), (0, dp.t)("remesh") && (or.setDebugLog(Et.X.Remesh, !0), Ur = () => or.takeDebugLog(Et.X.Remesh), zK = new VK((0, mK.m)(), Ur));
        var Ur;
        const rL = function(rr, Lr, tr, pr) {
          const sr = new cs,
            Kr = rr => Nt.h.getItem(rr);
          sr.sync(Kr, Lr), (0, bt.Y)();
          const Cr = (0, kr.o)("customBindingsChanged", (() => {
            sr.sync(Kr, Lr)
          }));
          (0, ip.p)(Lr);
          const br = new Set,
            Sr = (0, Ir.y)((() => {
              var rr;
              br.size > 0 && Hs() && !0 === (null === (rr = (0, Xr.g)()) || void 0 === rr ? void 0 : rr.localPlayerAlive()) && kr.l.qN("usedKeyboard")
            })),
            Rr = qs.b.heldSizer((() => (0, et.l)(rr))),
            Nr = Ns(rr, Lr, {
              prevents: rr => sr.prevents(rr) && !(0, np.F)(),
              keyPressed: rr => {
                sr.moves(rr) && (br.add(rr), Hs() ? kr.l.qN("usedKeyboard") : Fp.e && (0, yL.k)(yL.d.get("gameState")) && !(0, np.v)() && kr.l.qN(Br.I))
              },
              keyReleased: rr => {
                br.delete(rr)
              },
              keysReleased: () => {
                br.clear()
              },
              resized: () => {
                fs.h.measure(rr.getBoundingClientRect()), (0, Bs.p)()
              },
              sizeCanvas: Rr,
              watchRenderScale: Lr => {
                const tr = (0, et.p)(rr, Lr),
                  pr = qs.b.onRelease(Lr),
                  sr = ys.c.onRelease(Lr);
                return () => {
                  tr(), pr(), sr()
                }
              },
              coverHeld: () => ys.c.isHeld(),
              touchStarting: () => {
                fs.h.measure(rr.getBoundingClientRect())
              },
              viewShown: tr,
              touchUiShown: () => yL.d.get("isTouchScreen"),
              ctrlCombosAreGames: Hs,
              inspect: (rr, Lr, tr) => {
                sr.checks(Lr, tr) && pr(rr)
              },
              canLock: () => ss(rr)
            }),
            yr = (0, Ut.d)(Lr);
          return () => {
            Cr(), Sr(), (0, ip.p)(null), yr(), Nr()
          }
        }(wr, ((rr, Lr, tr, pr, sr) => {
          QN(or, (() => {
            or.rings.input.writeRecord(rr, Lr, tr, pr, sr)
          })), !yk && (0, ns.e)(rr, sr) && (0, ns.b)((() => {
            eb !== or || PS || or.isStopped || !iN() || xN(or, !1, "budget", !1)
          }))
        }), (() => TS), (rr => {
          var Lr;
          null === (Lr = db) || void 0 === Lr || Lr.onEvent(rr)
        }));
        if (or.isStopped) return rL(), null;
        Fb = rL;
        const LL = () => !or.isStopped && !WS;
        if (or.isStopped) return null;
        (0, DL._)((() => {
          "call" === (0, DL.s)() && or.crash(Mt.t, (0, DL.p)())
        }));
        const tL = (0, Mt.Q)(or.rings.worker, (() => {
          xN(or, !1, document.hidden ? "all" : "budget")
        }));
        ib = function(rr, Lr, tr) {
          return VN().then((rr => {
            let {
              prefetchWorldgenWorker: Lr
            } = rr;
            Lr()
          }), (() => {})), new sC({
            module: (0, DL.A)(),
            decodeSettings: rr => {
              const Lr = (0, Xr.p)();
              if (null === Lr) throw new Error("no game code to decode the world-gen seed with");
              return Lr.decodeMapSettings(rr)
            },
            loadWorker: zN,
            onMapWithoutWorldgen: () => {
              UN((rr => {
                let {
                  stopWorldgenWorkerPrefetch: Lr
                } = rr;
                Lr()
              }))
            },
            onLoadFailed: rr => {
              (0, yp.reportWorldgenLoadFailure)(rr, jb)
            },
            onWorkerLost: (rr, Lr) => {
              !async function(rr, Lr, tr) {
                const pr = rr === LC || rr.startsWith(tC);
                if (!pr || Lr) return void tr.jN(pr);
                const sr = () => {
                  tr.jN(!0)
                };
                let Kr;
                try {
                  Kr = await tr.scriptUrl()
                } catch {
                  return void sr()
                }
                await tr.staleOr({
                  site: Mt.C,
                  error: new Error(`a world-gen worker's load failed (${rr}): ${Kr}`),
                  urls: [Kr]
                }, sr)
              }(rr, Lr, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: rr
                  } = await VN();
                  return rr()
                },
                staleOr: (rr, Lr) => py(rr, Lr, {
                  stillWanted: tr
                }),
                jN: Lr => {
                  (0, yp.reportWorldgenWorkerLost)(rr, Lr, jb, {
                    build: (0, Ps.f)(),
                    ageMs: (0, vp.v)()
                  })
                }
              })
            },
            onStartTimeout: rr => {
              (0, yp.reportWorkerStartTimeout)(Mt.C, rr, jb)
            },
            onGaveUp: rr => {
              (0, yp.reportWorldgenGaveUp)(rr, jb)
            },
            onMemoryStats: rr => {
              var Lr;
              null === (Lr = Wb) || void 0 === Lr || Lr.noteWorldgen(rr)
            },
            onMemoryGone: () => {
              var rr;
              null === (rr = Wb) || void 0 === rr || rr.worldgenGone()
            },
            write: (tr, pr, sr, Kr, Cr) => {
              QN(rr, (() => {
                rr.rings.worker.writeWorkerRecord(tr, pr, sr, 0, Kr, Cr) || rr.crash(Mt.C, `a world-gen record of kind ${pr} did not fit the worker-in ring`)
              })), Lr()
            }
          })
        }(or, tL, LL), Jb = function(rr, Lr) {
          return new sK({
            module: (0, DL.A)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: rr
              }, Lr] = await Promise.all([tr.e(52).then((() => tr(55887))), Promise.resolve().then((() => tr(107))).then((rr => {
                let {
                  isMobile: Lr
                } = rr;
                return Lr()
              }), (() => !1))]);
              return {
                create: rr,
                count: (0, UL.d)(Lr),
                maxKeptLightStates: Lr || (0, zL.h)() ? 1 : void 0
              }
            },
            write: (tr, pr, sr, Kr, Cr, br) => {
              (0, Bs.n)(), QN(rr, (() => {
                rr.rings.worker.writeWorkerRecord(tr, pr, sr, Kr, Cr, br) || rr.crash(Mt.n, `a meshing record of kind ${pr} did not fit the worker-in ring`)
              })), Lr()
            },
            onWorkerLost: rr => {
              (0, yp.reportWorkerLost)(Mt.n, rr, jb)
            },
            onLightFault: (rr, Lr) => {
              (0, yp.reportLightFault)(rr, Lr, jb)
            },
            onStartTimeout: rr => {
              (0, yp.reportWorkerStartTimeout)(Mt.n, rr, jb)
            },
            onMemoryStats: (rr, Lr) => {
              var tr;
              null === (tr = Wb) || void 0 === tr || tr.noteMeshWorker(rr, Lr)
            },
            onMemoryGone: rr => {
              var Lr;
              null === (Lr = Wb) || void 0 === Lr || Lr.meshWorkerGone(rr)
            },
            fail: (Lr, tr) => {
              const pr = () => {
                rr.crash(Mt.n, void 0 === tr ? Lr : new Error(Lr, {
                  cause: tr
                }))
              };
              void 0 !== tr ? py({
                site: Mt.n,
                error: tr
              }, pr) : pr()
            }
          })
        }(or, tL), BR();
        const pL = (0, xK.n)(GL.clientSideServerUrls.staticUrl, {
            onTableFailed: rr => {
              py({
                site: yp.MODEL_FEED_SITE,
                error: rr
              }, (() => {}), {
                stillWanted: LL
              })
            },
            packUrl: rr => {
              var Lr, tr;
              return null !== (Lr = null === (tr = LN()) || void 0 === tr ? void 0 : tr.modelUrl(rr)) && void 0 !== Lr ? Lr : null
            }
          }),
          sL = function(rr, Lr, tr) {
            const pr = tr => {
              var pr, sr;
              return null !== (pr = null === (sr = Lr()) || void 0 === sr ? void 0 : sr.drawnUrl(tr)) && void 0 !== pr ? pr : rr.url(tr)
            };
            return (0, vK.m)((0, kK.p)(pr), tr)
          }(pL, (() => Xb), LN),
          KL = new kK.g(sL, (rr => {
            console.warn(`${IC} image ${rr.key.kind}:${rr.key.index}:${rr.key.word} failed`, rr.error)
          }));
        Qb = KL, Vb = new aK(or, sL, ((rr, Lr) => {
          void 0 === Lr ? console.warn(`${IC} ${rr}`) : pN(rr, Lr)
        }));
        const CL = new ZK.h(pL, function(rr, Lr) {
          let pr = !1,
            sr = null,
            Kr = null;
          const Cr = {
              onUnavailable: (tr, pr) => {
                Kr ??= py({
                  site: yp.MODEL_POOL_SITE,
                  error: tr,
                  urls: pr
                }, (() => {
                  (0, yp.reportModelPoolFailure)(tr, rr)
                }), {
                  stillWanted: Lr
                })
              },
              onWorkerLost: Lr => {
                (0, yp.reportWorkerLost)(yp.MODEL_POOL_SITE, Lr, rr)
              },
              onModuleRetry: (Lr, tr) => {
                (0, yp.reportModelsModuleRetry)(Lr, tr, rr)
              }
            },
            br = tr.e(54).then((() => tr(55891))).then((rr => {
              let {
                pageModelPool: Lr
              } = rr;
              if (pr) return null;
              const tr = Lr(Cr);
              return sr = tr.unlisten, Mb = tr.pool, BR(), tr.pool
            }), (rr => (pr || Cr.onUnavailable(rr, void 0), null)));
          return hb = () => {
            var rr;
            pr = !0, null === (rr = sr) || void 0 === rr || rr(), Mb = null
          }, (rr, Lr) => br.then((tr => {
            var pr;
            return null !== (pr = null === tr || void 0 === tr ? void 0 : tr.build(rr, Lr)) && void 0 !== pr ? pr : (0, jK.n)(rr, "the model workers did not load")
          })).then((rr => null !== Kr && (0, jK.f)(rr) ? Kr.then((() => rr)) : rr))
        }(Pr, LL), (rr => {
          rr.startup ? (WN(), py({
            site: yp.MODEL_FEED_SITE,
            error: rr.error,
            urls: "" === rr.url ? void 0 : [rr.url]
          }, (() => {
            (0, yp.reportModelFailure)(rr, Pr)
          }))) : (0, yp.reportModelFailure)(rr, Pr)
        }), {
          onWritten: (rr, Lr) => {
            KL.glbWritten(rr, Lr)
          },
          onTaken: (rr, Lr) => {
            KL.glbTaken(rr, Lr)
          },
          onPackFileFailed: (rr, Lr) => {
            console.warn(`${IC} the texture pack's model file ${rr} failed: the shipped one loads`, Lr)
          }
        });
        Xb = CL;
        const bL = new yK.e(or);
        wb = bL, bL.swap((rr => {
          const Lr = () => {
            (0, yp.reportTerrainTextureFailure)(rr, Pr)
          };
          if (aS) return void Lr();
          const tr = () => !aS,
            pr = null === rr.url ? void 0 : [rr.url];
          py({
            site: Mt.A,
            error: rr.error,
            urls: pr
          }, Lr, {
            stillWanted: tr
          })
        })).then((rr => {
          null !== rr && (rr || or.isStopped || console.warn(`${IC} the core refused the terrain textures: terrain draws untextured`), pk(or))
        }));
        const kL = new ut(or, ((rr, Lr) => {
          console.warn(`${IC} ${rr}`, ...void 0 === Lr ? [] : [Lr])
        }));
        kL.feed(), null !== ar && function(rr, Lr, pr, sr, Kr, Cr) {
          let br = null,
            Sr = null,
            Rr = !1;
          const Nr = {
            textures: null,
            stop: () => {
              var rr, Lr;
              Rr = !0, null === (rr = Sr) || void 0 === rr || rr(), null === (Lr = br) || void 0 === Lr || Lr(), wK.e.setSettled(null), null !== gb && mS.clear(gb)
            }
          };
          vb = Nr, Sr = sN().follow((Sr => {
            null !== Sr && Promise.all([tr.e(247), tr.e(57)]).then((() => tr(55856))).then((tr => {
              let {
                PackTextures: yr
              } = tr;
              if (Rr || rr.isStopped) return;
              const qr = new yr({
                feed: Sr,
                terrain: Lr,
                backend: pr,
                stopped: () => rr.isStopped,
                landed: () => {
                  pk(rr)
                },
                packSwapped: () => {
                  (0, vK.i)(sr), Cr.feed((() => async function(rr) {
                    const Lr = null === rr ? null : await rr.averageColours;
                    return null === Lr ? Ht() : ft(Lr)
                  }(qr.assets))), (0, eK.k)(qr.files()), Kr.refresh().then((rr => {
                    null !== rr && console.info(`${IC} texture pack models: ${rr.resent} of ${rr.delivered} files written again, ${rr.refetched} refetched`)
                  }))
                },
                settled: (rr, Lr, tr) => {
                  var pr;
                  (wK.e.setSettled({
                    state: rr,
                    files: Lr
                  }), function(rr, Lr, tr) {
                    const pr = null === rr.gameSource && (0, qp.i)(rr.pack);
                    if (null === Lr) return;
                    const sr = (0, Np.j)(Lr.error),
                      Kr = pr ? "settings" : Lr.source;
                    kr.l.qN(Np.d, {
                      failure: sr,
                      source: Kr,
                      pack: Bp(rr)
                    }), (0, yp.reportTexturePackKeptOut)(Kr, sr, Lr.error, tr)
                  }(rr, tr, jb), null === tr) && function(rr) {
                    const Lr = gb;
                    null !== Lr && mS.apply(Lr, rr).then((Lr => {
                      Lr && rr && console.info(`${IC} the texture pack's animations are in (${Object.keys(rr).length} files)`)
                    }))
                  }(null === (pr = rr.pack) || void 0 === pr ? void 0 : pr.animations)
                },
                settling: () => {
                  wK.e.setSettled(null)
                },
                warn: pN,
                maxTextureSize: () => Promise.resolve((0, It.lb)(document.createElement("canvas")))
              });
              Nr.textures = qr, br = qr.start()
            }), (rr => {
              console.warn(`${IC} the texture pack's terrain didn't load: the built atlas stays`, rr)
            }))
          }))
        }(or, bL, ar, KL, CL, kL);
        const SL = () => {
            or.setTextureLayers("")
          },
          qL = rr => {
            (mL ??= tr.e(70).then((() => tr(55900))).then((rr => {
              let {
                TEXTURE_NAMES: Lr
              } = rr;
              return Lr
            }), (rr => {
              throw mL = null, rr
            })), mL).then((rr => {
              or.setTextureLayers(rr) || or.isStopped || (console.warn(`${IC} the core refused the texture names: textured Boxes draw textureNotFound`), SL())
            }), (Lr => {
              if (or.isStopped) return;
              const [tr, ...pr] = rr;
              void 0 === tr ? py({
                site: yp.TEXTURE_NAMES_SITE,
                error: Lr
              }, (() => {
                console.warn(`${IC} the texture names didn't load, so textured Boxes draw textureNotFound`, Lr), SL()
              }), {
                stillWanted: LL
              }) : setTimeout((() => {
                qL(pr)
              }), tr)
            }))
          };
        if (qL(Cb), null !== ar && !await async function(rr, Lr, tr, pr, Kr, Cr) {
            var br;
            const kr = (0, It.V)(tr);
            if (null === kr) return rr.crash(MC, new Error(`this ${pr} build has no openRenderer`)), !1;
            let Sr;
            rS = kr;
            try {
              var Rr, Nr, yr, qr;
              const sr = null !== (Rr = null === (Nr = Bb) || void 0 === Nr ? void 0 : Nr.pagePreviews()) && void 0 !== Rr ? Rr : null,
                br = null !== (yr = null === (qr = Bb) || void 0 === qr ? void 0 : qr.previewModule(tr)) && void 0 !== yr ? yr : null;
              if (null === sr || null === br) {
                null === sr || void 0 === sr || sr.endSession(!1), Sr = (0, et.f)().sampleCount, await (0, It.k)(Lr, kr, Cr, UR, Sr, await Kr), pt.d.noteOpened();
                const rr = (0, It.p)(tr);
                null === rr && console.warn(`${IC} this ${pr} build has no image registry: sky and model images won't show`), (0, NK.h)(rr)
              } else {
                (0, EK.d)() && await (0, NL.f)();
                const tr = (0, EK.C)();
                if (null !== tr) {
                  const Lr = (0, Xt.k)(kr),
                    pr = `${tr.why}${void 0===Lr?"":` (${Lr.message})`}`;
                  return rr.crash(yp.RENDER_RELOAD_SITE, tr.webgpu ? new Error(pr) : new yp.GraphicsLostError(pr)), !1
                }
                Sr = await sr.bindSession(br, Lr, (async rr => (0, It.B)(kr, MC, Cr, rr, UR, await Kr)))
              }
            } catch (sr) {
              return rr.crash(MC, sr), !1
            }(function(rr, Lr) {
              const tr = rr,
                {
                  requestCapture: pr,
                  takeCapture: sr
                } = tr;
              if ("function" !== typeof pr || "function" !== typeof sr) return;
              const Kr = {
                request() {
                  pr.call(tr, Lr)
                },
                take() {
                  var rr;
                  return null !== (rr = sr.call(tr)) && void 0 !== rr ? rr : null
                }
              };
              window[AK] = Kr
            })(Lr, Sr), bS = Sr, zk = !0;
            const Br = performance.now();
            return Uk.boundAtMs = null !== (br = (0, EK.E)()) && void 0 !== br ? br : Br, Uk.indirectHangs = (0, EK.v)(), Uk.restoresSkipped = (0, EK.F)(), console.info(`${IC} ${pr} renderer bound at ${Math.round(Br)} ms`), !rr.isStopped
          }(or, Wr, Jr, ar, Zr, xr)) return null;
        null !== ar && null !== gr && (RS = new rs(gr, xr !== wr, {
          runMid: rr => PS || yk ? Et.$b.Refused : or.renderMid(rr),
          midRefusal: rr => PS || yk ? Ck : or.midRefusal(rr),
          inGame: () => TS && FN() && yN()
        }));
        if (null !== ar) {
          var BL, aL, eL;
          (0, PL.F)(ar);
          const rr = () => !or.isStopped && FN();
          tr.e(232).then((() => tr(35808))).then((Lr => {
            let {
              devTools: tr
            } = Lr;
            or.isStopped || tr.setHost(function(rr) {
              return {
                tools: HK,
                async downloadScene(Lr, tr) {
                  let {
                    width: pr,
                    height: sr,
                    colouring: Kr
                  } = tr;
                  "screenshot" === Lr && null === Kr ? await (0, lK.f)(rr, pr, sr) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (Lr, tr, pr) => (0, lK.c)(rr, Lr, tr, pr),
                snapshotNextFrame: () => (0, lK.i)(rr)
              }
            }(function(rr, Lr, tr) {
              return {
                canvas: Lr,
                maxTextureSize: fK,
                DN: tr,
                resize: (rr, Lr, tr) => {
                  (0, ip.y)(Et.Gb.Resize, 0, rr / tr, Lr / tr, (0, ip.i)(tr))
                },
                restoreSize: () => {
                  const Lr = (0, et.l)(rr);
                  null !== Lr && (0, ip.y)(Et.Gb.Resize, 0, Lr.cssWidth, Lr.cssHeight, (0, ip.i)(Lr.renderScale))
                },
                onFrameDrawn: rr => (uK.add(rr), () => {
                  uK.delete(rr)
                })
              }
            }(wr, xr, rr)))
          }), (rr => {
            console.warn(`${IC} the developer tools didn't load: no captures this session`, rr)
          }));
          const Lr = "webgpu" === ar && null !== (BL = null === qr || void 0 === qr || null === (aL = qr.adapter) || void 0 === aL ? void 0 : aL.vendor) && void 0 !== BL ? BL : null;
          kS = {
            backend: ar,
            canvas: xr,
            element: wr,
            fallbackReason: null !== (eL = null === qr || void 0 === qr ? void 0 : qr.reason) && void 0 !== eL ? eL : null,
            adapterVendor: Lr
          }, RN();
          try {
            (0, Bs.w)(ar, xr, Lr)
          } catch (sr) {
            (0, Bs.z)(), console.error(`${IC} the quality steps didn't start`, sr)
          }
        }
        const {
          storagePullBreaks: ZL,
          splitPassBreaks: vL
        } = await Zr;
        vL && console.warn(`${IC} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const wL = (0, RL.d)(qr, (0, st.m)(), (0, Ct.e)());
        if ((0, dp.t)("webgpuloss")) {
          var xL, jL;
          const rr = {
            backend: ar,
            reason: null !== (xL = null === qr || void 0 === qr ? void 0 : qr.reason) && void 0 !== xL ? xL : null,
            source: null !== (jL = null === qr || void 0 === qr ? void 0 : qr.source) && void 0 !== jL ? jL : null,
            storagePullBreaks: ZL,
            noWebGpu: wL.messageKey
          };
          (0, MK.e)((Lr => {
            Lr.noteWasmPick(rr)
          }))
        }
        const lL = "webgpu" === ar;
        if (Ub = (0, RL.f)(lL ? or : null, lL && null !== (br = null === (Sr = Bb) || void 0 === Sr ? void 0 : Sr.pagePreviews().FB) && void 0 !== br ? br : null, wL, pN), PS) return null;
        if (Qr.reserveAtJoin((0, CK.i)(null !== dr && void 0 !== dr ? dr : bp.f)), or.isStopped) return null;
        const fL = rr => {
          var Lr, tr;
          if (kk = performance.now(), null === (Lr = RS) || void 0 === Lr || Lr.animationFrame(rr), Sk = !1, null !== SS) try {
            SS.animationFrame(rr)
          } catch (sr) {
            qN(sr)
          }
          if (function(rr, Lr) {
              return Lr && !PS && !yk && iN() && FN() && rr.framePaces(performance.now())
            }(or, TS)) {
            var pr;
            if (gS.animationFrame(kk, "paced", TS), or.writePendingInput(), (0, Ir.h)(rr, jN), NN(!1, rr), null !== SS) try {
              SS.framePaced()
            } catch (sr) {
              qN(sr)
            }
            return null === (pr = RS) || void 0 === pr || pr.afterAnimationFrame(rr, "paced", kk), void requestAnimationFrame(fL)
          }
          xN(or, TS, "budget") && (gS.animationFrame(kk, or.lastFrameKind, TS), (0, kt.e)(or.lastFrameKind) && FN() && (0, Ir.h)(rr, jN), NN(TS && HS, rr), ES.frame(or.lastFrameKind, TS && FN(), rr), iS.frame(or.lastFrameKind, TS && FN()), (0, kt.c)(or.lastFrameKind) && st.B.drew(), AN(or), Qr.afterFrame(), null === (tr = RS) || void 0 === tr || tr.afterAnimationFrame(rr, or.lastFrameKind, kk), requestAnimationFrame(fL))
        };
        requestAnimationFrame(fL), or.warmBeforeJoin(Ms(null), Mt.i.Home);
        return function(rr) {
          if (rr.has("inputLog") && (0, ls.h)((rr => {
              let {
                action: Lr,
                down: tr,
                press: pr
              } = rr;
              console.info(`${us} input ${Lr} ${tr?"down":"up"} press ${pr} at ${performance.now().toFixed(1)}`)
            })), rr.has("inputDump")) {
            const rr = [];
            Es = rr, Object.assign(window, {
              bloxdInputDump: () => rr.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), Ab = function(rr) {
          let Lr = null;
          const tr = () => {
              null !== Lr && (clearInterval(Lr), Lr = null)
            },
            pr = () => {
              document.hidden ? Lr ??= setInterval((() => {
                Ly(rr) || tr()
              }), Kb) : tr()
            };
          return document.addEventListener("visibilitychange", pr), pr(), () => {
            tr(), document.removeEventListener("visibilitychange", pr)
          }
        }(or), or
      }(Lr).then((rr => {
        var Lr;
        (pr(jb), ub(null !== rr), null !== rr && (gr = performance.now()), lb(rr), null === rr) ? null === (Lr = Bb) || void 0 === Lr || Lr.pagePreviews().endSession(null === (0, DL.s)()): tk("booted")
      }), (rr => {
        pr(jb), ub(!1), lb(null), PN({
          site: hC,
          error: rr,
          header: null
        }, jb)
      }))
    }

    function hS() {
      const rr = gb;
      null !== rr && OS().then((Lr => {
        let {
          pageBuiltInAnimationPack: tr
        } = Lr;
        tr().provide(rr)
      }), (rr => {
        console.warn(`${IC} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, rr)
      }))
    }
    const mS = new class {
      constructor(rr) {
        this.deps = rr, this.latest = 0, this.QS = null
      }
      apply(rr, Lr) {
        return this.load(rr, Lr, 0)
      }
      async load(rr, Lr, tr) {
        var pr;
        const sr = ++this.latest,
          Kr = this.deps.compiler;
        if (void 0 === Lr || null === Lr || "object" !== typeof Lr || 0 === Object.keys(Lr).length || null === Kr) return this.drop(rr), !1;
        if ((null === (pr = this.QS) || void 0 === pr ? void 0 : pr.module) === rr && (0, Pt.De)(this.QS.files, Lr)) return !1;
        try {
          const [tr, pr] = await Promise.all([Kr(), this.deps.builtIns()]);
          if (sr !== this.latest) return !1;
          const Cr = await tr(Lr, dt, {
            builtIns: pr
          });
          if (sr !== this.latest) return !1;
          const br = this.call(rr, Cr);
          if (void 0 === br) throw new At("the compiled animations didn't read against the built-in pack");
          return this.QS = {
              module: rr,
              files: Lr
            },
            function(rr) {
              for (let Lr = 0; Lr + 2 < rr.length; Lr += 3) {
                ("error" === rr[Lr] ? console.error : console.warn)(`Animation for the texture pack: ${rr[Lr+1]}: ${rr[Lr+2]}`)
              }
            }(br), !0
        } catch (br) {
          var Cr;
          if (sr !== this.latest) return !1;
          this.drop(rr), 0 === tr && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", br);
          const pr = (null !== (Cr = this.deps.retryAfterMs) && void 0 !== Cr ? Cr : Ot)[tr];
          return void 0 === pr || br instanceof At || (0, ot.i)(rr) || setTimeout((() => {
            sr === this.latest && this.load(rr, Lr, tr + 1)
          }), pr), !1
        }
      }
      call(rr, Lr) {
        try {
          return rr.iKr(Lr)
        } catch (tr) {
          throw (0, ot.k)(rr, tr), tr
        }
      }
      clear(rr) {
        this.latest++, this.drop(rr)
      }
      drop(rr) {
        const Lr = this.QS;
        if (this.QS = null, (null === Lr || void 0 === Lr ? void 0 : Lr.module) === rr && !(0, ot.i)(rr)) try {
          this.call(rr, null)
        } catch {}
      }
    }({
      compiler: Dt.d,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: rr
        } = await OS();
        return rr().whenSet()
      },
      warn: pN
    });
    async function GS(rr, Lr) {
      let pr = !1;
      await QS({
        matchmake: async () => {
          const {
            guestJoinTarget: sr,
            guestJoinWithPack: Kr
          } = await tr.e(130).then((() => tr(55837)));
          return pr ? sr(rr, Lr, CN()) : (pr = !0, Kr(rr, Lr, (Lr => bN(rr, Lr)), CN))
        },
        onFailure: rr => {
          (0, yp.showJoinFailure)(rr, jb)
        },
        rejoin: ZR,
        invalidateTrafficCode: vR
      })
    }
    async function QS(rr) {
      let {
        matchmake: Lr,
        onFailure: tr,
        rejoin: sr,
        invalidateTrafficCode: Kr,
        pageReady: Cr,
        signal: br
      } = rr;
      const kr = () => !0 === (null === br || void 0 === br ? void 0 : br.aborted);
      let Sr;
      const Rr = wK.e.rejoinHold();
      fk = null, (0, jp.e)();
      const Nr = (0, vp.Y)("wasm", hN);
      let yr = !1,
        qr = performance.now();
      try {
        if (!await Hb) return {
          kind: "stopped"
        };
        if (kr()) return {
          kind: "Dr"
        };
        AS().catch((() => {}));
        let rr = await Lr();
        var ar, er;
        if (qr = performance.now(), !kr()) MN(null !== (ar = null === (er = rr.target.session) || void 0 === er ? void 0 : er.gameNameWithVariation) && void 0 !== ar ? ar : null);
        const tr = () => performance.now() - rr.matchedAt <= rr.freshMs,
          pr = zS(rr.target).catch((() => {}));
        tr() && !kr() && (Sr = new LK(rr.target, {
          signal: br
        }));
        const Kr = performance.now();
        let Rr = () => {};
        kr() || (Rr = function(rr, Lr) {
          nr(), rr || ur || null !== fr && "ok" !== fr || (ur = !0, (0, Br.G)("wasm_boot_wait", performance.now(), `${lr}:${Lr()}:${(0,Zr.m)()}`)), Hr++;
          let tr = !1;
          return () => {
            tr || (tr = !0, Hr--)
          }
        }(cb, TL.g), null === br || void 0 === br || br.addEventListener("abort", Rr, {
          once: !0
        }));
        const Nr = await fb;
        if (Rr(), null === br || void 0 === br || br.removeEventListener("abort", Rr), null === Nr) return {
          kind: "stopped"
        };
        var Er;
        if (function(rr) {
            var Lr, tr;
            if (vr.d.markGameEngineConstructed(), cr) return;
            cr = !0;
            const pr = Math.max(rr, null !== (Lr = xr) && void 0 !== Lr ? Lr : rr);
            (0, wr.h)("ready", Math.max(0, (null !== (tr = jr) && void 0 !== tr ? tr : pr) - pr) / 1e3)
          }(Kr), kr() || (null !== jr && null !== gr ? (0, Br.G)("wasm_core_ready", gr) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), rr.target.session && Tb(rr.target.session.gameNameWithVariation)), await pr, !tr() && !kr()) null === (Er = Sr) || void 0 === Er || Er.rematched(), rr = await Lr(), qr = performance.now();
        if (kr()) return {
          kind: "Dr"
        };
        const Yr = await async function(rr) {
          var Lr, tr, pr;
          let {
            signal: sr,
            rejoin: Kr = null,
            early: Cr,
            pageReady: br
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== sr && void 0 !== sr && sr.aborted) throw new DOMException("the join was left", "AbortError");
          const kr = (Sr = Ak, Rr = performance.now(), null !== Sr && Rr - Sr < Ts);
          var Sr, Rr;
          Ak = null;
          const Nr = new AbortController,
            yr = null !== (Lr = null === (tr = rr.session) || void 0 === tr ? void 0 : tr.gameNameWithVariation) && void 0 !== Lr ? Lr : null;
          MN(yr), tR({
            controller: Nr,
            game: yr
          }), dk = null, null === (pr = Mk) || void 0 === pr || pr.abort(), Mk = null, mk = !1, Gk = null, Qk.clear();
          const qr = () => {
            (0, QL.l)(Nr, (0, QL.g)(sr))
          };
          null === sr || void 0 === sr || sr.addEventListener("abort", qr, {
            once: !0
          });
          try {
            var ar, er, Zr, vr, wr, xr;
            const Lr = await fb;
            if (null === Lr || Lr.isStopped || PS) throw new Error("no core is running to join a game with");
            if (Lr.warmBeforeJoin(Ms(null !== (ar = null === (er = rr.session) || void 0 === er ? void 0 : er.gameNameWithVariation) && void 0 !== ar ? ar : null), Mt.i.Play), rr.session && null !== Ub) {
              const Lr = await rR(Ub.join(rr.session.gameNameWithVariation), Nr.signal);
              if ((0, dp.t)("webgpuloss")) {
                const tr = rr.session.gameNameWithVariation,
                  pr = Ub.couldntRunInJoinedGame();
                (0, MK.e)((rr => rr.noteWasmJoin(tr, Lr, pr)))
              }
              if (null !== Lr) throw new RL.b(Lr)
            }
            const [, , , {
              joinRoom: tr
            }] = await rR(Promise.all([(0, Xr.j)(Lr), zS(rr), null === br || void 0 === br ? void 0 : br(), AS()]), Nr.signal), pr = rr.session, sr = pr ? {
              ...jR,
              attachSocket: Lr => {
                const tr = ER(Lr, rr.endpoint);
                var sr;
                null !== tr && (Ek = {
                  conn: tr,
                  info: pr
                }, null === (sr = Yk) || void 0 === sr || sr(pr.playerDbId));
                return tr
              }
            } : jR, Sr = await tr(sr, rr, {
              signal: Nr.signal,
              early: Cr
            }).catch((rr => {
              throw function(rr) {
                if (!(rr instanceof LL.c)) return rr;
                if ("roomError" === rr.stage && null !== Gk) return VS(new LL.c(rr.message, rr.stage, rr.code, Gk), rr);
                const Lr = "closed" === rr.stage && null !== Ik ? Qk.get(Ik.conn) : void 0;
                return void 0 === Lr ? rr : VS(new LL.c(rr.message, rr.stage, Lr.code, null, rr.socketOpened), rr)
              }(rr)
            }));
            if (lk !== Nr) throw Sr.leave(), new DOMException("the join was left", "AbortError");
            kR(Sr), null === (Zr = Jb) || void 0 === Zr || Zr.newGame();
            const Rr = function(rr, Lr) {
              var tr, pr;
              const {
                session: sr
              } = rr, Kr = void 0 === sr ? rr.joinOptions.lobbyName : sr.lobbyName;
              return {
                endpoint: rr.endpoint,
                game: null !== (tr = null === sr || void 0 === sr ? void 0 : sr.gameNameWithVariation) && void 0 !== tr ? tr : rr.roomName,
                lobby: String(null !== Kr && void 0 !== Kr ? Kr : null),
                sessionId: Lr,
                postCookies: null !== (pr = rr.postCookies) && void 0 !== pr ? pr : null
              }
            }(rr, Sr.seat.sessionId);
            ck.set(Sr, Rr), zs(Rr);
            const yr = performance.now(),
              qr = {
                conn: Sr.conn,
                rejoin: Kr,
                game: null !== (vr = null === (wr = rr.session) || void 0 === wr ? void 0 : wr.gameNameWithVariation) && void 0 !== vr ? vr : "",
                joinedAt: yr,
                rejoinedAt: kr ? yr : null,
                overflow: null
              };
            Fk = qr,
              function(rr, Lr) {
                WR();
                const tr = {
                  endpoint: Lr,
                  roomId: rr.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new sp({
                    reconnect: (rr, Lr, pr) => async function(rr, Lr, tr, pr) {
                      const {
                        roomId: sr,
                        roomToken: Kr
                      } = oR(rr, Lr), Cr = eb;
                      if (null === Cr || Cr.isStopped || PS) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: br
                      } = await rR(AS(), tr), kr = {
                        ...jR,
                        attachSocket: Lr => ik !== rr || 0 === rr.heldConn ? (Lr.close(), null) : ER(Lr, rr.endpoint, !0)
                      };
                      return br(kr, rr.endpoint, sr, Kr, {
                        signal: tr,
                        onAttached: pr
                      })
                    }(tr, rr, Lr, pr),
                    releaseSeat: rr => {
                      !async function(rr, Lr) {
                        const {
                          roomId: tr,
                          roomToken: pr
                        } = oR(rr, Lr);
                        try {
                          const {
                            leaveHeldSeat: Lr
                          } = await AS();
                          await Lr(rr.endpoint, tr, pr)
                        } catch (sr) {
                          console.warn(`${IC} the held seat of a game left while it reconnected couldn't be released`, sr)
                        }
                      }(tr, rr)
                    },
                    isLive: () => ik === tr && null !== Fk && !PS,
                    MJ: rr => {
                      Ok = rr, JR()
                    },
                    onReconnected: rr => {
                      ! function(rr) {
                        const Lr = gk;
                        if (null !== Lr && Lr !== rr) {
                          const tr = ck.get(Lr);
                          void 0 !== tr && ck.set(rr, tr), lS === Lr && (lS = rr), Lr.detach()
                        }
                        kR(rr)
                      }(rr)
                    },
                    onGaveUp: (rr, Lr) => {
                      ! function(rr, Lr, tr) {
                        var pr, sr;
                        console.warn(`${IC} gave up reconnecting (${tr.reason}, ${tr.attempts} attempts)`, tr.lastError), (0, yp.reportReconnectGaveUp)(tr, jb);
                        const Kr = null !== (pr = null === (sr = Fk) || void 0 === sr ? void 0 : sr.rejoin) && void 0 !== pr ? pr : null;
                        PR(rr, "gaveUp"), RR();
                        const Cr = {
                          code: rr.dropCode,
                          name: null,
                          reason: Lb,
                          canReconnect: !Lr,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        xR(Cr, Lr ? null : Kr, !1, {
                          reasonKey: tb,
                          canPlayAgain: Lr
                        })
                      }(tr, rr, Lr)
                    }
                  })
                };
                ik = tr, null !== nk && nk.conn === rr.conn && tr.resume.onInitialInfo(nk)
              }(Sr, rr.endpoint), performance.mark(PK.g), null === (xr = yS) || void 0 === xr || xr.joined(), (0, Br.G)("wasm_joined", yr), Lr.warmBeforeJoin(new Uint32Array, Mt.i.Joined), setTimeout((() => {
                gk === Sr && (0, Br.s)()
              }), 0), hS(), console.info(`${IC} joined ${rr.roomName} as ${Sr.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const jr = dk;
            dk = null, null !== jr && qR(qr, jr.mask, jr.frames);
            const gr = Qk.get(Sr.conn);
            return Qk.clear(), void 0 !== gr && (kR(null), wR(Sr.conn, gr.code, gr.reason)), Sr
          } finally {
            var jr;
            null === sr || void 0 === sr || sr.removeEventListener("abort", qr), lk === Nr && bR(gk, null), (null === (jr = Ik) || void 0 === jr ? void 0 : jr.join) === Nr && (Ik = null)
          }
        }(rr.target, {
          signal: br,
          rejoin: sr(rr.target),
          early: Sr,
          pageReady: Cr
        });
        return yr = !0, {
          kind: "joined",
          game: Yr
        }
      } catch (Fr) {
        if (Fr instanceof DOMException && "AbortError" === Fr.name || kr()) return {
          kind: "Dr"
        };
        if (PS) return {
          kind: "stopped"
        };
        if (mk && (mk = !1, await Kr().catch((rr => {
            console.warn(`${IC} the cached traffic code could not be dropped`, rr)
          }))), null === await fb) return {
          kind: "stopped"
        };
        if (Fr instanceof RL.b) return tr(Fr, performance.now() - qr), {
          kind: "failed",
          error: Fr,
          reloading: !1
        };
        const rr = Fr instanceof LL.c && Fr.code === pr.e.wasmClientNotAllowed.code,
          Lr = Fr instanceof LL.c && Fr.code === pr.e.outdatedVersion.code,
          sr = () => null === gk,
          Cr = await py({
            site: yp.JOIN_SITE,
            error: Fr,
            outdated: Lr
          }, (() => {
            rr && (0, AL.B)(), tr(Fr, performance.now() - qr)
          }), {
            stillWanted: sr
          });
        return {
          kind: "failed",
          error: Fr,
          reloading: Cr
        }
      } finally {
        var Yr;
        yr || Nr.end(), wK.e.releaseHold(Rr);
        const rr = null === (Yr = Sr) || void 0 === Yr ? void 0 : Yr.release();
        rr && (0, yp.reportUnusedSeat)(rr, jb)
      }
    }

    function VS(rr, Lr) {
      return rr.stack = Lr.stack, rr
    }

    function zS(rr) {
      return rr.session ? Db.forJoin(rr.session.gameNameWithVariation) : Promise.resolve()
    }

    function US(rr, Lr) {
      Db.ahead(rr, Lr)
    }

    function rR(rr, Lr) {
      return (0, QL.s)(Lr), new Promise(((tr, pr) => {
        const sr = () => {
          pr((0, QL.g)(Lr))
        };
        Lr.addEventListener("abort", sr, {
          once: !0
        }), rr.then((rr => {
          Lr.removeEventListener("abort", sr), tr(rr)
        }), (rr => {
          Lr.removeEventListener("abort", sr), pr(rr)
        }))
      }))
    }

    function LR() {
      tR(null)
    }

    function tR(rr) {
      var Lr, tr, pr;
      (lN(null === rr ? "left" : "replaced"), function() {
        const rr = ik;
        null !== rr && PR(rr, "left")
      }(), null === Yb || Yb.left) || (Yb.left = !0, null === (pr = (0, Xr.g)()) || void 0 === pr || pr.socketLeft(), (0, yr.o)({
        websocketUrl: null
      }));
      lk && (0, QL.l)(lk, new DOMException("the join was left", "AbortError")), RR(null !== rr), null === (Lr = Ub) || void 0 === Lr || Lr.leave();
      const sr = gk;
      null !== rr && wK.e.setGame(rr.game), bR(null, null !== (tr = null === rr || void 0 === rr ? void 0 : rr.controller) && void 0 !== tr ? tr : null), null === sr || void 0 === sr || sr.leave(), null === rr && (KR = !0, CR()), SR(0), (0, ML.f)()
    }

    function pR() {
      return null !== eb && 0 !== (eb.headerWord(Yt.J.LoadSteps) & Yt.U.PlayerBound) && iN() && !ES.isShown()
    }

    function sR() {
      return performance.now() - Xk >= Vt.h
    }
    let KR = !1;

    function CR() {
      const rr = eb;
      !KR || yk || TS || (KR = !1, PS || null === rr || rr.isStopped || rr.releaseLeftGame())
    }

    function bR(rr, Lr) {
      null !== Lr && Lr !== lk && (YS = document.hidden), null === rr ? FS.end() : null === gk && FS.join(pR), gk = rr, lk = Lr, fS.joined(rr), null === gk && null === lk || (KR = !1), null === gk && null === lk && wK.e.setGame(void 0)
    }

    function kR(rr) {
      bR(rr, lk)
    }

    function SR(rr) {
      const Lr = eb;
      return null !== kb && !PS && null !== Lr && !Lr.isStopped && (!!kb(LL.f, 0, (0, LL.w)(rr)) && (ak = !0, 0 === rr || yk || xN(Lr, !1, "all"), !0))
    }

    function RR() {
      var rr, Lr;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, vp.i)();
      const tr = null !== (rr = null === (Lr = Fk) || void 0 === Lr ? void 0 : Lr.overflow) && void 0 !== rr ? rr : null;
      Fk = null, null !== tr && (0, yp.reportEventOverflow)(tr, jb)
    }

    function NR() {
      null !== gk || null !== lk ? LR() : YR()
    }

    function yR(rr, Lr) {
      console.warn(`${IC} the event buffer refused records in ${Lr} frames (categories ${rr})`), PS || (null !== Fk ? qR(Fk, rr, Lr) : null !== lk && function(rr, Lr, tr) {
        var pr;
        const sr = function(rr, Lr) {
          return null === rr ? "drop" : rr.activated ? "keep" : 0 !== (Lr & Yt.v.NetSession) ? "fail" : "drop"
        }((null === (pr = Ik) || void 0 === pr ? void 0 : pr.join) === rr ? Ik : null, Lr);
        "keep" === sr ? dk = {
          mask: Lr,
          frames: tr
        } : "fail" === sr && (0, QL.l)(rr, new Error("the join's net session was lost to an event overflow"))
      }(lk, rr, Lr))
    }

    function qR(rr, Lr, tr) {
      const pr = rr.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      pr.frames += tr, pr.acks++, pr.mask |= Lr;
      const sr = function(rr, Lr, tr) {
        if (0 === (rr & Yt.v.NetSession)) return "none";
        const pr = null !== Lr.rejoinedAt && tr - Lr.rejoinedAt < Ws;
        return null === Lr.rejoin || pr ? "fail" : "rejoin"
      }(Lr, rr, performance.now());
      "none" !== sr && queueMicrotask((() => {
        if (Fk !== rr) return;
        const Lr = "rejoin" === sr && sR();
        pr.outcome = Lr ? "rejoined" : "failed", xR(function(rr, Lr) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: rr,
            automaticallyReconnect: Lr,
            requiresRefresh: !1
          }
        }(null !== rr.rejoin, Lr), rr.rejoin, Lr), LR(), Lr && (Ak = performance.now())
      }))
    }

    function BR() {
      DS && function(rr, Lr) {
        let {
          mesh: tr,
          worldgen: pr,
          modelPool: sr
        } = rr;
        "landingPage" === Lr ? (null === tr || void 0 === tr || tr.stopWorkers(), null === pr || void 0 === pr || pr.stopWorker(), null === sr || void 0 === sr || sr.stopWorkers()) : ((0, yL.k)(Lr) || "inGame" === Lr) && (null === tr || void 0 === tr || tr.restartWorkers(), null === sr || void 0 === sr || sr.startWorkers())
      }({
        mesh: Jb,
        worldgen: ib,
        modelPool: Mb
      }, yL.d.get("gameState"))
    }

    function aR(rr) {
      TS = rr, JS && eR(JS, rr), CR()
    }

    function eR(rr, Lr) {
      rr.style.visibility = Lr ? "visible" : "hidden"
    }

    function ZR(rr) {
      var Lr;
      const tr = rr.roomName,
        pr = null !== (Lr = rr.joinOptions.lobbyName) && void 0 !== Lr ? Lr : null;
      return () => {
        GS(tr, pr)
      }
    }

    function vR() {
      return tr.e(130).then((() => tr(55837))).then((rr => {
        let {
          invalidateGuestTrafficCode: Lr
        } = rr;
        return Lr()
      })).catch((rr => {
        console.warn(`${IC} the cached traffic code could not be dropped`, rr)
      }))
    }

    function wR(rr, Lr, tr) {
      var sr, Kr, Cr;
      let br = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (PS) return;
      if ((null === (sr = Fk) || void 0 === sr ? void 0 : sr.conn) !== rr) return void(null !== lk && Qk.set(rr, {
        code: Lr,
        reason: tr
      }));
      lN("lost");
      const kr = (null === (Kr = lS) || void 0 === Kr ? void 0 : Kr.conn) !== rr,
        {
          rejoin: Sr,
          game: Rr,
          joinedAt: Nr
        } = Fk;
      RR(), WR();
      const yr = (0, rL.c)(Lr, (0, hs.e)(rr));
      if (console.info(`${IC} the game's connection closed with code ${Lr} (${null!==(Cr=yr.name)&&void 0!==Cr?Cr:"unrecognised"})`), Lr === pr.e.gameOrPluginKick.code || br || (0, yp.reportDisconnect)(yr, jb, {
          closeReason: tr,
          sinceJoinedMs: performance.now() - Nr,
          game: Rr
        }), yr.requiresRefresh) {
        const rr = "outdatedVersion" === yr.name,
          tr = new Error(`the game's connection closed with code ${Lr}`),
          pr = () => null === Fk && null === lk;
        return void py({
          site: yp.JOIN_SITE,
          error: tr,
          outdated: rr
        }, (() => {
          pr() && xR(yr, null, !1)
        }), {
          stillWanted: pr
        })
      }
      const qr = yr.canReconnect ? Sr : null,
        Br = null !== qr && (yr.automaticallyReconnect || kr && YS && "inactivity" === yr.name) && sR();
      xR(yr, qr, Br)
    }

    function xR(rr, Lr, tr) {
      var pr;
      let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (WS) return;
      wK.e.unwantedLeave(tr && null !== Lr && 0 === hk.size), null === (pr = Mk) || void 0 === pr || pr.abort();
      const Kr = new AbortController;
      Mk = Kr;
      const Cr = null === Lr ? null : () => {
        Kr.signal.aborted || (Kr.abort(), Lr())
      };
      if (tr && null !== Cr) {
        Xk = performance.now();
        const rr = new qt.b(Vt.d, (() => {
          Xk = performance.now(), Cr()
        }));
        Kr.signal.addEventListener("abort", (() => {
          rr.stop()
        }))
      }
      const br = {
        code: rr.code,
        name: rr.name,
        reason: rr.reason,
        reasonKey: sr.reasonKey,
        reconnect: Cr,
        reconnecting: tr,
        requiresRefresh: rr.requiresRefresh,
        canPlayAgain: sr.canPlayAgain
      };
      if (hk.size > 0)
        for (const Sr of [...hk]) try {
          Sr(br)
        } catch (kr) {
          console.error(`${IC} an unwanted-leave listener threw`, kr)
        } else HL((0, cL.k)(rr, null !== Cr, tr), Kr.signal).then((Lr => {
          Lr && (null !== Cr ? Cr() : rr.requiresRefresh && (0, NL.e)())
        }))
    }
    const jR = {
      attachSocket: rr => ER(rr),
      onConnection: rr => (Vk.add(rr), () => {
        Vk.delete(rr)
      }),
      sendRaw: (rr, Lr) => {
        const tr = Yb;
        return null !== tr && tr.conn === rr && TN(tr, Lr)
      },
      leaveRoom: SR,
      closeSocket: rr => {
        var Lr;
        (null === (Lr = Yb) || void 0 === Lr ? void 0 : Lr.conn) === rr && YR()
      },
      flushNet: FR
    };

    function gR(rr) {
      var Lr;
      let {
        aux: tr,
        payload: pr
      } = rr;
      null === (Lr = eb) || void 0 === Lr || Lr.queueOptions(tr, pr)
    }

    function cR(rr, Lr) {
      gR(function(rr, Lr) {
        return JK = rr ? {
          preventMovement: Lr
        } : null, rr ? WK(Lr) : {
          aux: Et.sc.AdEnd,
          payload: TK
        }
      }(rr, Lr))
    }

    function lR(rr) {
      var Lr;
      wk = rr, null === (Lr = eb) || void 0 === Lr || Lr.setUiPrefs(rr)
    }

    function fR(rr, Lr) {
      xb.setMaster(rr, Lr)
    }

    function uR(rr) {
      var Lr;
      xk = rr, null === (Lr = eb) || void 0 === Lr || Lr.setEnvPrefs(rr)
    }

    function HR(rr) {
      var Lr;
      jk = rr, null === (Lr = eb) || void 0 === Lr || Lr.setLookPrefs(rr)
    }

    function ER(rr) {
      var Lr;
      let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(rr.url).origin,
        pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (rr.readyState === WebSocket.CLOSING || rr.readyState === WebSocket.CLOSED) return console.warn(`${IC} a closing or closed socket can't be attached`), null;
      const sr = eb;
      if (!sr || sr.isStopped) return console.warn(`${IC} no core is running to attach a socket to`), rr.close(), null;
      if (null === (0, Xr.g)()) return console.warn(`${IC} the game has not started to attach a socket to`), rr.close(), null;
      if (sk > Et.B) return console.warn(`${IC} this core has attached all the sockets it can; reload to play on`), rr.close(), null;
      if (ak && !yk && (xN(sr, !1, "all"), sr.isStopped || PS)) return rr.close(), null;
      YR();
      const Kr = sk++;
      if (!IR(sr, "open", Kr, pr ? Et.oc.Resume : 0)) return rr.close(), null;
      pr || XL.e.reset(), Ik = null === lk ? null : {
        join: lk,
        conn: Kr,
        activated: !1
      }, rr.binaryType = "arraybuffer";
      const Cr = new Kp.b((() => {
          ! function(rr, Lr) {
            if (Yb !== Lr || rr.isStopped || null === DR(Lr, UC)) return;
            Lr.detach(), Yb = null, nR(rr, Lr, UC, "", !0), Lr.ws.close()
          }(sr, br)
        })),
        br = {
          ws: rr,
          conn: Kr,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: pr,
          token: null,
          detach: () => {
            Cr.dispose(), rr.removeEventListener("message", kr), rr.removeEventListener("open", Sr), rr.removeEventListener("close", Rr)
          }
        },
        kr = rr => {
          if (rr.data instanceof ArrayBuffer) {
            var Lr;
            const tr = new Uint8Array(rr.data);
            Cr.heard(), br.token = null !== (Lr = (0, Cp.e)(tr)) && void 0 !== Lr ? Lr : br.token,
              function(rr, Lr, tr) {
                QN(rr, (() => {
                  rr.rings.net.writeFrame(Lr, tr) || rr.crash(Mt.r, `a socket frame of ${tr.byteLength} bytes did not fit the net-in ring`)
                }));
                const pr = rr.rings.net.cursor >= zC;
                !ry() && (pr || rr.netWrittenSinceFrame >= VC) && xN(rr, !1, document.hidden ? "all" : "budget");
                ty(rr)
              }(sr, Kr, tr)
          }
        },
        Sr = () => {
          pr || (0, Br.G)("wasm_socket_open", performance.now());
          for (const Lr of br.pending.splice(0)) rr.send(Lr);
          br.pendingBytes = 0
        },
        Rr = rr => {
          if (Yb === br && sr.rings.net.cursor > 0 && xN(sr, !1, "all"), Yb === br) {
            if (br.detach(), Yb = null, nR(sr, br, rr.code, rr.reason) || iR(sr, br)) return;
            IR(sr, "close", Kr), TR(Kr, br.left), wR(Kr, rr.code, rr.reason)
          }
        };
      return rr.addEventListener("message", kr), rr.addEventListener("open", Sr), rr.addEventListener("close", Rr), Yb = br, null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.socketAttached(Kr), (0, yr.o)({
        websocketUrl: tr
      }), Kr
    }

    function YR() {
      const rr = Yb;
      if (!rr) return;
      const Lr = eb,
        tr = rr.resume;
      tr && (FR(), Yb !== rr) || (Yb = null, rr.detach(), rr.ws.close(), null !== Lr && (iR(Lr, rr) || tr && nR(Lr, rr, rb)) || (null !== Lr && IR(Lr, "close", rr.conn), TR(rr.conn, rr.left)))
    }

    function FR() {
      const rr = eb;
      null !== rr && !rr.isStopped && !PS && !yk && rr.rings.net.cursor > 0 && xN(rr, !1, "all")
    }

    function iR(rr, Lr) {
      var tr;
      if (!Lr.resume) return !1;
      const pr = ik;
      return null !== pr && null !== Lr.token && "" !== Lr.token && (pr.pendingHold = {
        conn: Lr.conn,
        token: `${pr.roomId}:${Lr.token}`
      }), IR(rr, "close", Lr.conn), null === (tr = (0, Xr.g)()) || void 0 === tr || tr.socketDetached(Lr.conn), !0
    }

    function nR(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Kr = DR(Lr, tr);
      if (null === Kr) return !1;
      const {
        QS: Cr,
        token: br,
        game: kr,
        joinedAt: Sr
      } = Kr;
      if (!IR(rr, "close", Lr.conn, Et.H.Held)) return !0;
      console.warn(`${IC} the game's connection ${sr?"went silent":`dropped with code ${tr}`}, holding it`);
      const Rr = {
        closeReason: pr,
        sinceJoinedMs: performance.now() - Sr,
        game: kr
      };
      return (0, yp.reportDisconnect)((0, rL.c)(tr), jb, Rr, sr ? "silent" : void 0), Cr.heldConn = Lr.conn, Cr.dropCode = tr, Cr.pendingHold = {
        conn: Lr.conn,
        token: `${Cr.roomId}:${br}`
      }, yk || xN(rr, !1, "all"), !0
    }

    function DR(rr, Lr) {
      const tr = ik,
        sr = Fk,
        Kr = rr.token;
      return null === tr || null === sr || PS || rr.left || sr.conn !== rr.conn || null === Kr || "" === Kr ? null : (0, pr.m)(Lr) && tr.resume.canHoldSeat() ? {
        QS: tr,
        token: Kr,
        game: sr.game,
        joinedAt: sr.joinedAt
      } : null
    }

    function TR(rr, Lr) {
      var tr;
      null === (tr = (0, Xr.g)()) || void 0 === tr || tr.closeGame(rr), (0, DK.c)().close(rr), Lr || (0, yr.o)({
        websocketUrl: null
      })
    }

    function JR() {
      const rr = Ok;
      if (null === rr) return;
      const Lr = (0, Xr.g)();
      PS || null === Lr || Lr.MJ(rr) ? Ok = null : performance.now() - ek.pause >= sb && (ek.pause = performance.now(), console.warn(`${IC} the cmd ring had no room for SetPaused(${rr}): written before the next frame`))
    }

    function WR() {
      const rr = ik;
      ik = null, null === rr || void 0 === rr || rr.resume.dispose()
    }

    function PR(rr, Lr) {
      var tr, pr;
      const {
        heldConn: sr
      } = rr, Kr = rr.resume.resumingConn;
      rr.heldConn = 0, rr.pendingHold = null, ik === rr && (ik = null), "left" === Lr ? rr.resume.leave() : rr.resume.dispose(), 0 === Pk || (null === (tr = Yb) || void 0 === tr ? void 0 : tr.conn) !== Pk || "left" === Lr && (null === (pr = gk) || void 0 === pr ? void 0 : pr.conn) === Pk || dR(Pk), "gaveUp" === Lr && 0 !== Kr && dR(Kr), 0 !== sr && "refused" !== Lr && (console.info(`${IC} the game held through its drop ${"left"===Lr?"was left":"is given up"}`), null === eb || eb.isStopped || IR(eb, "close", sr), TR(sr, !1))
    }

    function oR(rr, Lr) {
      const tr = Lr.indexOf(":");
      return {
        roomId: tr < 0 ? rr.roomId : Lr.slice(0, tr),
        roomToken: Lr.slice(tr + 1)
      }
    }

    function OR(rr) {
      (0, ht.logClientMeasurement)("join_preload", rr, {
        client: "wasm"
      })
    }

    function AR(rr) {
      var Lr;
      nk = rr;
      const tr = rr.replayOffer && Wk !== rr.conn;
      Jk = tr ? rr.conn : 0, Dk = tr || Tk.has(rr.conn) ? 0 : rr.conn, Dr.admitted(), rr.conn === Pk && (Pk = 0);
      const pr = ik;
      null !== pr && (null === (Lr = Fk) || void 0 === Lr ? void 0 : Lr.conn) === rr.conn && pr.resume.onInitialInfo(rr)
    }

    function dR(rr) {
      var Lr;
      const tr = Yb;
      (null === tr || void 0 === tr ? void 0 : tr.conn) === rr && (tr.left = !0, null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.socketLeft(), (0, yr.o)({
        websocketUrl: null
      }), SR(rr) ? setTimeout((() => {
        Yb === tr && YR()
      }), LL.d) : YR())
    }

    function IR(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sr = !1;
      return QN(rr, (() => {
        const {
          net: Kr
        } = rr.rings;
        sr = "open" === Lr ? Kr.writeOpen(tr, pr) : Kr.writeClose(tr, pr), sr || rr.crash(Mt.r, `a socket ${Lr} did not fit the net-in ring`)
      })), sr
    }

    function XR(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const sr = "noContext" === Lr ? "noContext" : "blockedAfterLoss" === Lr ? "graphicsLost" : rr;
      (0, yp.showUnsupported)(sr, "unsupported", tr, {
        ...pr,
        decline: Lr
      })
    }
    const MR = 1500;

    function hR(rr) {
      return (0, It.t)(rr) && mR(rr)
    }

    function mR(rr) {
      return 1 === rr.missing.length && rr.missing[0] === It.e
    }
    const GR = "wasmNoContextWaited";

    function QR(rr, Lr) {
      const tr = mR(rr),
        pr = tr ? (0, It.ib)() : "",
        sr = Lr || (0, It.cb)(pr) ? "blockedAfterLoss" : tr ? "noContext" : "unsupported",
        Kr = `No WebGPU or WebGL2, and WebGL1 lacks ${rr.missing.join(", ")}`;
      return {
        decline: sr,
        detail: "" === pr ? Kr : `${Kr}; ${pr}`,
        details: {
          missing: rr.missing.join(",")
        },
        retries: "unsupported" !== sr && DS
      }
    }

    function VR(rr) {
      console.warn(`${IC} ${rr}: reloading once more onto the wasm client`), (0, EK.p)(), (0, yp.flushCrashReports)(NL.b).then(NL.e, NL.e)
    }

    function zR() {
      return DS && "address" !== AL.v.reason
    }

    function UR(rr, Lr, tr, pr) {
      return LS(rr, Lr, tr, pr)
    }

    function rN() {
      null === sS || null === eb || eb.isStopped || PS || null !== mb || null === kb || (mb = sS(kb, pN, sN().follow))
    }

    function LN() {
      var rr, Lr, tr;
      return null !== (rr = null === (Lr = vb) || void 0 === Lr || null === (tr = Lr.textures) || void 0 === tr ? void 0 : tr.files()) && void 0 !== rr ? rr : null
    }

    function tN(rr) {
      sN().follow((Lr => {
        null !== Lr && Promise.all([Promise.all([tr.e(247), tr.e(57)]).then((() => tr(55869))), (0, EK.H)()]).then((rr => {
          let [{
            followPagePackFiles: tr
          }, pr] = rr;
          const sr = null === pr || (0, It.t)(pr) ? "webgl" : pr.backend;
          tr(Lr, vK.f, sr, (rr => {
            vK.f.setPageFiles(rr)
          }), pN)
        }), (Lr => {
          console.warn(`${IC} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Lr), rr()
        }))
      }))
    }

    function pN(rr, Lr) {
      console.warn(`${IC} ${rr}`, Lr)
    }

    function sN() {
      return Zb ??= new IK({
        load: rr => Promise.all([tr.e(247), tr.e(71)]).then((() => tr(55871))).then((Lr => {
          let {
            startPageTexturePackFeed: tr
          } = Lr;
          return tr(pN, rr)
        })),
        store: Nt.e,
        jN: rr => {
          fb.then((() => {
            (0, yp.reportTexturePackFeedLoadFailure)(rr, jb)
          }))
        }
      }), Zb
    }
    const KN = rr => sN().follow(rr);

    function CN() {
      return sN().loaded()
    }
    const bN = function(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          sr = 0;
        return async function(Kr, Cr) {
          let br = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const kr = ++sr,
            Sr = pr() + Lr,
            Rr = await
          function(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((pr => {
              const sr = setTimeout((() => {
                pr(null), rr.then((rr => {
                  null !== rr && (rr.joinedWithout(), tr(rr))
                }))
              }), Lr);
              rr.then((rr => {
                clearTimeout(sr), pr(rr)
              }))
            }))
          }(rr(Kr), Lr, (rr => {
            kr === sr && br() && Cr(rr, pr() + Lr).catch((rr => {
              tr("the texture pack step after the join failed", rr)
            }))
          }));
          return null === Rr ? null : Cr(Rr, Sr)
        }
      }((rr => (0, FL.g)(rr) ? sN().request() : sN().forJoin()), dK.d, pN),
      kN = function(rr, Lr) {
        let tr = !1;
        return {
          setGamePackConfirm: rr => {
            tr = null !== rr, Lr(rr)
          },
          packStep: (Lr, pr, sr) => rr(Lr, pr, (() => tr && sr()))
        }
      }(bN, (rr => {
        sN().setGamePackConfirm(rr)
      }));

    function SN(rr) {
      kN.setGamePackConfirm(rr)
    }

    function RN() {
      if (PS || null !== SS || null === KS || null === kS) return;
      const {
        backend: rr,
        canvas: Lr,
        fallbackReason: tr,
        adapterVendor: pr
      } = kS, sr = KS;
      KS = null;
      try {
        SS = sr({
          backend: rr,
          canvas: Lr,
          fallbackReason: tr,
          adapterVendor: pr,
          joinedGame: () => PS ? null : gk,
          canSend: () => !PS && null !== gk && gk.conn === Dk,
          inGame: yN,
          shaderPackReach: () => {
            var rr, Lr;
            return null !== (rr = null === (Lr = Ub) || void 0 === Lr ? void 0 : Lr.reachInJoinedGame()) && void 0 !== rr ? rr : null
          },
          pe: () => Gb,
          msaa: () => bS > 1,
          writeCmd: (rr, Lr, tr) => null !== kb && kb(rr, Lr, tr),
          takeFailedMeshJobs: () => {
            var rr, Lr;
            return null !== (rr = null === (Lr = Jb) || void 0 === Lr ? void 0 : Lr.takeFailedMeshJobs()) && void 0 !== rr ? rr : 0
          },
          readLoadCounts: rr => {
            var Lr, tr;
            return null !== (Lr = null === (tr = eb) || void 0 === tr ? void 0 : tr.readLoadCounts(rr)) && void 0 !== Lr && Lr
          },
          mainStalled: (rr, Lr, tr, pr) => {
            (0, yp.reportMainStall)(rr, Lr, tr, pr, jb)
          },
          PJ: rr => {
            var Lr, tr, pr;
            return null !== (Lr = null === (tr = rS) || void 0 === tr || null === (pr = tr.PJ) || void 0 === pr ? void 0 : pr.call(tr, rr)) && void 0 !== Lr ? Lr : -1
          }
        })
      } catch (Kr) {
        console.error(`${IC} the frame telemetry didn't start`, Kr)
      }
    }

    function NN(rr, Lr) {
      try {
        var tr, pr, sr;
        const Kr = zk && null !== (tr = null === (pr = eb) || void 0 === pr || null === (sr = pr.lastHeader) || void 0 === sr ? void 0 : sr.renderPending) && void 0 !== tr ? tr : 0;
        (0, Bs.j)(Lr, rr, yN() && !(null !== JK), Kr)
      } catch (Kr) {
        (0, Bs.z)(), console.error(`${IC} the quality steps stopped`, Kr)
      }
    }

    function yN() {
      return null !== gk && lS === gk && !PS
    }

    function qN(rr) {
      const Lr = SS;
      SS = null;
      try {
        null === Lr || void 0 === Lr || Lr.stop()
      } catch {}
      console.error(`${IC} the frame telemetry threw: it stops`, rr)
    }

    function BN(rr) {
      var Lr, tr, pr, sr;
      if ((0, DK.c)().fire(rr), "message" === rr.type) {
        if (qk++, rr.XC === Et.Wc.ERROR && null !== lk) {
          var Kr;
          const {
            text: Lr,
            dropsCache: tr
          } = (0, rL.j)((new TextDecoder).decode(rr.payload));
          mk ||= tr, (null === (Kr = Ik) || void 0 === Kr ? void 0 : Kr.conn) === rr.conn && (Gk = Lr)
        } else if (rr.XC === Yt.ic.ResumeComplete) {
          var Cr;
          Wk = rr.conn, rr.conn === Jk && (Jk = 0, Dk = Tk.has(rr.conn) ? 0 : rr.conn), null === (Cr = ik) || void 0 === Cr || Cr.resume.onResumeComplete(rr.conn)
        }
        return
      }
      rr.phase === Et.L.Left ? Bk = rr.conn : rr.phase === Et.L.Activated && (null === (Lr = Ik) || void 0 === Lr ? void 0 : Lr.conn) === rr.conn ? Ik.activated = !0 : rr.phase === Et.L.Resumed ? function(rr) {
        var Lr, tr;
        Pk = rr;
        const pr = ik;
        if (null === pr || 0 === pr.heldConn || (null === (Lr = Yb) || void 0 === Lr ? void 0 : Lr.conn) !== rr || !Yb.resume || null === Fk) return;
        console.info(`${IC} the game resumed on conn ${rr}, waiting for its InitialInfo`);
        const sr = pr.heldConn;
        pr.heldConn = 0, Yb.resume = !1, Fk.conn = rr, (null === (tr = Ek) || void 0 === tr ? void 0 : tr.conn) === sr && (Ek = {
          conn: rr,
          info: Ek.info
        }), XL.e.apply({
          shopInfo: null,
          _shopVersion: iL.d
        })
      }(rr.conn) : rr.phase === Et.L.Held ? function(rr) {
        var Lr;
        const tr = ik,
          pr = null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.pendingHold) && void 0 !== Lr ? Lr : null;
        if (null !== tr && null !== pr && pr.conn === rr) return tr.pendingHold = null, tr.heldConn = rr, Pk = 0, console.warn(`${IC} the core holds the game, reconnecting`), void tr.resume.onDropped(pr.token);
        if (rr === Pk) {
          Pk = 0;
          const Lr = eb;
          null === Lr || Lr.isStopped || (console.info(`${IC} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), IR(Lr, "close", rr))
        }
      }(rr.conn) : rr.phase === Et.L.Closed && (null === (tr = ik) || void 0 === tr || null === (pr = tr.pendingHold) || void 0 === pr ? void 0 : pr.conn) === rr.conn && (ik.heldConn === rr.conn ? function(rr) {
        const Lr = rr.heldConn,
          tr = rr.dropCode;
        PR(rr, "refused"), console.info(`${IC} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          TR(Lr, !1), wR(Lr, tr, "", !0)
        }))
      }(ik) : ik.pendingHold = null), rr.phase !== Et.L.Held && rr.phase !== Et.L.Left && rr.phase !== Et.L.Closed || (Tk.add(rr.conn), rr.conn === Dk && (Dk = 0));
      const br = Object.keys(Et.L).find((Lr => Et.L[Lr] === rr.phase)),
        kr = 0 === rr.code ? "" : ` (code ${rr.code})`;
      console.info(`${IC} conn ${rr.conn}: ${null!==br&&void 0!==br?br:rr.phase}${kr}, ${qk} raw messages so far`), (null === (sr = gk) || void 0 === sr ? void 0 : sr.conn) !== rr.conn || rr.phase !== Et.L.Left && rr.phase !== Et.L.Closed || kR(null), Hk !== rr.conn || rr.phase !== Et.L.Left && rr.phase !== Et.L.Closed || (Hk = null, null === gk && null === lk && wK.e.setGame(void 0));
      for (const Rr of [...Vk]) try {
        Rr(rr.conn, rr.phase, rr.code)
      } catch (Sr) {
        (0, Ft.o)(Sr, `${IC} a connection listener threw`)
      }
    }
    const aN = 9e4,
      eN = 1e3;

    function ZN() {
      (0, EK.p)(), nS.forget(), null === gk && null === lk || (0, Hp.e)(), queueMicrotask((() => {
        try {
          WN()
        } catch (rr) {
          console.warn(`${IC} stopping before the reload threw`, rr)
        }(0, yp.flushCrashReports)(NL.b).then(NL.e, NL.e)
      }))
    }

    function vN() {
      const rr = eb;
      null === rr || rr.isStopped || null === Yb || yk || !rr.hasPendingCommands() || xN(rr, !1, "budget")
    }

    function wN(rr) {
      var Lr;
      const tr = gk;
      rr.persisted || null === tr || (null === (Lr = Yb) || void 0 === Lr ? void 0 : Lr.conn) !== tr.conn || Yb.left || tr.leave()
    }

    function xN(rr, Lr, pr) {
      let sr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Kr = yk;
      yk = !0;
      try {
        const Kr = rr.rings.net.cursor >= zC;
        Kr && "all" !== pr && !document.hidden && ON("backlog", `a shown tab's net-in is ${rr.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(rr, Lr, pr, sr) {
          var Kr, Cr, br, kr, Sr;
          if (PS) return !1;
          if (QN(rr, gN), PS || rr.isStopped) return !1;
          nN() && tk("modelsIn");
          JR(), Kk = performance.now(), Bk = null, ak = !1, (0, Ir.L)(), null === (Kr = db) || void 0 === Kr || Kr.beforeFrame(), Ys(Kk, rr), (0, Ir.D)(Kk, cN), Nk = !0;
          const Rr = Lr && iN();
          let Nr;
          try {
            Nr = rr.frame(Kk, Rr, pr)
          } finally {
            Nk = !1
          }
          if (!Nr) return !1;
          CS.observe(null !== (Cr = null === (br = rr.lastHeader) || void 0 === br ? void 0 : br.chunksCancelled) && void 0 !== Cr ? Cr : 0);
          const yr = rr.lastFrameKind,
            qr = (0, kt.c)(yr);
          (function(rr) {
            null !== zK && zK.afterFrame(performance.now(), rr)
          })(qr), null === (kr = NS) || void 0 === kr || kr.frame(rr, Kk, yr), null === (Sr = yS) || void 0 === Sr || Sr.frame(rr, Kk), Lr && (HS = qr);
          qr && ((0, tt.c)(Kk), gS.frame(Kk), FS.end());
          if (null !== SS) try {
            SS.frameRan(rr, Kk, performance.now(), yr)
          } catch (Zr) {
            qN(Zr)
          }
          "drawn" === yr && FN() && function() {
            for (const rr of [...uK]) rr()
          }();
          rr.forEachNetOut(DN);
          const ar = Yb;
          null !== Bk && (null === ar || void 0 === ar ? void 0 : ar.conn) === Bk && TN(ar, LL.i);
          YN(rr), fS.watching && function(rr) {
            const Lr = fS.frame(lS, rr.headerWord(Yt.J.LoadSteps));
            if (null === Lr) return;
            setTimeout((() => {
              gk === Lr && lS !== Lr && (0, Br.w)()
            }), 0)
          }(rr);
          (function(rr) {
            const Lr = 0 !== (rr.headerWord(Yt.J.LoadSteps) & Yt.U.JoinPreload);
            Lr !== uk && (uk = Lr, (0, yp.setCrashAdPreload)(Lr), (0, vp.M)())
          })(rr), Lr && (! function(rr) {
            var Lr, pr, sr, Kr;
            if (null === gk || !iN()) return;
            const Cr = rr.headerWord(Yt.J.LoadSteps);
            null === jS || lS === gk && !jS.frame(Kk, 0 !== (Cr & Yt.Y.TerrainDrawn)) || (jS = null);
            if (0 === (Cr & Yt.U.PlayerBound)) return;
            const br = rr.lastHeader,
              kr = !zk || 0 === (null === br || void 0 === br ? void 0 : br.renderPending);
            !eS && kr && (eS = !0, performance.mark(QC));
            if (lS === gk) return;
            const Sr = null !== (Lr = null === br || void 0 === br ? void 0 : br.firstView) && void 0 !== Lr ? Lr : Et.hb.NotYet;
            if (zk && Sr === Et.hb.NotYet) return;
            if (aS && (!0 !== (null === (pr = (0, Xr.g)()) || void 0 === pr ? void 0 : pr.isSessionLive) || !kr)) return;
            var Rr;
            lS = gk, FS.shown(), zk && null !== Fk && function(rr, Lr) {
              let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nt.h;
              const pr = Array.from(Lr).filter(ds).slice(0, As);
              if ("" === rr || 0 === pr.length) return;
              const sr = Xs(tr).filter((Lr => Lr.game !== rr));
              tr.setItem(os, [{
                game: rr,
                codes: pr
              }, ...sr].slice(0, Os))
            }(Fk.game, null !== (Rr = rr.firstViewTerrainCodes()) && void 0 !== Rr ? Rr : []);
            const Nr = gk;
            if (setTimeout((() => {
                gk === Nr && (0, Br.t)()
              }), 0), null === (sr = Ub) || void 0 === sr || sr.playable(), function() {
                clearTimeout(Eb), Eb = setTimeout((() => {
                  yN() && UN((rr => {
                    let {
                      prefetchWorldgenWorker: Lr
                    } = rr;
                    Lr()
                  }))
                }), bb)
              }(), aS) return;
            aS = !0, gS.shown(), performance.mark(PK.e), null === (Kr = yS) || void 0 === Kr || Kr.view(), (0, dp.t)("render") && Promise.all([tr.e(95), tr.e(60)]).then((() => tr(5924))).then((rr => {
              let {
                renderDebugPlayable: Lr
              } = rr;
              Lr()
            }), (rr => {
              console.warn("The render debug topic didn't load", rr)
            }));
            const yr = Math.round(performance.now()),
              qr = rr.readViewQueuedPrograms();
            null !== qr && (0, Br.G)("wasm_view_links", yr, (0, er.Lb)(qr));
            const ar = null === xS || null === vS ? 0 : Math.max(0, vS - xS),
              Zr = null === xS ? 0 : Math.max(0, yr - xS),
              vr = zk ? rr.readFirstViewWait(ar, Zr) : null;
            null !== vr && (0, Br.C)(vr);
            if (zk && Sr !== Et.hb.Drawn) {
              const Lr = Sr === Et.hb.HeldBackstop ? "held_draws" : "long",
                {
                  cause: tr
                } = HN(rr);
              if (console.warn(`${IC} playable at ${yr} ms on the first view's ${Lr} backstop, ${tr}: it wasn't drawn whole in time`), (0, Br.G)("wasm_view_backstop", yr, `${Lr}:${tr}`), "long" === Lr) {
                var wr, xr;
                const Lr = null !== (wr = null === (xr = Fk) || void 0 === xr ? void 0 : xr.game) && void 0 !== wr ? wr : "";
                jS = new Ep.e((() => {
                  const {
                    cause: tr,
                    census: pr
                  } = HN(rr);
                  (0, yp.reportFirstViewNoTerrain)(Lr, tr, pr, jb), (0, OL.C)("noTerrain")
                }))
              }
            } else console.info(`${IC} playable at ${yr} ms${zk?"":" (no renderer)"}`);
            setTimeout(pS, 0), (0, hL.f)().catch((rr => {
              console.error(`${IC} item sprites didn't load, so item particles show the missing texture`, rr)
            })), SK.d.warm()
          }(rr), qr && null !== gk && 0 !== (rr.headerWord(Yt.J.LoadSteps) & Yt.Y.MeshLanded) && (uS = gk), (0, RK.k)(null !== gk && uS === gk && lS !== gk), (0, RK.l)(null !== gk));
          (0, Mt.M)(rr, {
            worldgen: ib,
            mesh: Jb
          }),
          function(rr) {
            rr.forEachEvent(is);
            for (const Lr of Fs) try {
              (0, ls.e)(Lr)
            } catch (Zr) {
              if ((0, Ft.i)(Zr)) {
                rr.crashOn(Mt.g, Zr);
                break
              }
              console.error(`${us} an input action listener threw`, Zr)
            }
            Fs.length = 0
          }(rr), sr && (0, bt.d)();
          return !rr.isStopped
        }(rr, Lr, "all" === pr || Kr, sr)
      } finally {
        yk = Kr, Kr || (bk = performance.now(), CR())
      }
    }

    function jN(rr) {
      console.error(`${IC} a frame-start listener threw`, rr)
    }

    function gN() {
      var rr, Lr, tr, pr;
      null === (rr = Xb) || void 0 === rr || rr.drain(kb, Sb), null === (Lr = Qb) || void 0 === Lr || Lr.drain(kb), null === (tr = Vb) || void 0 === tr || tr.drain(performance.now()), tS(kb), null === (pr = mb) || void 0 === pr || pr.drain()
    }

    function cN(rr) {
      console.error(`${IC} a before-frame listener threw`, rr)
    }

    function lN(rr) {
      var Lr, tr;
      const pr = eb;
      if (null === pr) return;
      if (pr.isStopped || PS || (0, EK.d)()) return void gS.shown();
      const sr = gS.end(rr, performance.now());
      if (null === sr) return;
      const {
        cause: Kr,
        census: Cr,
        loadSteps: br
      } = HN(pr), kr = {
        cause: Kr,
        bound: 0 !== (br & Yt.U.PlayerBound),
        preload: 0 !== (br & Yt.U.JoinPreload),
        startupLoaded: iN(),
        renderPending: null !== (Lr = null === (tr = pr.lastHeader) || void 0 === tr ? void 0 : tr.renderPending) && void 0 !== Lr ? Lr : 0,
        wait: pr.readFirstViewWait(0, 0),
        canvasEmpty: null !== kS && (0, Yp.g)(kS.element, kS.canvas)
      };
      kr.bound && null === kr.wait && console.warn(`${IC} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, yp.reportFirstViewUnshown)(cS, sr, kr, Cr, jb), "hidden" !== rr && "pagehide" !== rr || (0, yp.flushCrashReports)(NL.b)
    }

    function fN() {
      document.hidden ? (YS = !0, lN("hidden")) : gS.pageShown(performance.now())
    }

    function uN() {
      lN(document.hidden ? "hidden" : "pagehide")
    }

    function HN(rr) {
      const Lr = (0, Xr.g)(),
        tr = (0, Xr.p)(),
        pr = null === Lr || null === tr ? null : tr.readDrawCensus(Lr.api),
        sr = rr.headerWord(Yt.J.LoadSteps);
      return {
        cause: (0, Ep.l)(sr, pr),
        census: pr,
        loadSteps: sr
      }
    }
    const EN = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function YN(rr) {
      var Lr;
      if (aS) return;
      if (null === vS && iN() && (vS = performance.now()), null === gk || 0 === (rr.headerWord(Yt.J.LoadSteps) & Yt.U.PlayerBound) ? xS = null : xS ??= performance.now(), null === lk && null === gk) return;
      null === vS || wS || (wS = !0, (0, Br.G)("wasm_startup_loaded", vS));
      let tr = 0;
      null !== gk ? tr = -1 : !0 === (null === (Lr = Ik) || void 0 === Lr ? void 0 : Lr.activated) && (tr = ~Yt.Y.TerrainDrawn);
      const pr = rr.headerWord(Yt.J.LoadSteps) & tr & ~ZS;
      if (0 === pr) return;
      ZS |= pr;
      const sr = performance.now();
      var Kr, Cr, br;
      0 !== (pr & Yt.Y.PlayerChunk) && (gS.playerChunk(sr, document.hidden), cS = null !== (Kr = null !== (Cr = null === (br = Fk) || void 0 === br ? void 0 : br.game) && void 0 !== Cr ? Cr : fk) && void 0 !== Kr ? Kr : "", (0, yp.warmCrashCounts)());
      for (const [kr, Sr] of Object.entries(EN)) 0 !== (pr & Yt.Y[kr]) && (0, Br.G)(Sr, sr)
    }

    function FN() {
      return zk && iN()
    }

    function iN() {
      return zb && nN()
    }

    function nN() {
      return null === Xb || Xb.startupDone
    }

    function DN(rr, Lr) {
      const tr = Yb;
      (null === tr || void 0 === tr ? void 0 : tr.conn) === rr ? TN(tr, Lr) : vk++
    }

    function TN(rr, Lr) {
      const {
        ws: tr
      } = rr;
      return tr.readyState === WebSocket.OPEN ? (tr.send(Lr), !0) : tr.readyState === WebSocket.CONNECTING && rr.pendingBytes + Lr.byteLength <= pb ? (rr.pending.push(Lr.slice()), rr.pendingBytes += Lr.byteLength, !0) : (vk++, !1)
    }

    function JN() {
      return null !== gk && FN()
    }

    function WN() {
      var rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr;
      PS = !0, ES.stop(), FS.end(), (0, hK.endLookDebugTake)(), zK = null, WR(), (0, Ir.H)().unlockPointer(), (0, Ir.E)(null), null === (rr = Ib) || void 0 === rr || rr(), Ib = null, null === (Lr = (0, Xr.p)()) || void 0 === Lr || Lr.followCursorAim(null), (0, bt.F)(), (0, Xr.f)(), xb.stop(), null === (tr = qS) || void 0 === tr || tr(), qS = null, null === (pr = BS) || void 0 === pr || pr(), BS = null, null === (sr = SS) || void 0 === sr || sr.stop(), SS = null, null === (Kr = RS) || void 0 === Kr || Kr.stop(), RS = null, (0, ip.p)(null), null === (Cr = Fb) || void 0 === Cr || Cr(), Fb = null, null === (br = ib) || void 0 === br || br.stop(), ib = null, null === (kr = Jb) || void 0 === kr || kr.stop(), Jb = null, null !== (Sr = vb) && void 0 !== Sr && null !== (Rr = Sr.textures) && void 0 !== Rr && Rr.assets && (0, eK.k)(null), null === (Nr = vb) || void 0 === Nr || Nr.stop(), vb = null, wb = null;
      const vr = Wb;
      Wb = null, vr && (vr.stop(), GN(vr)), null === (yr = Qb) || void 0 === yr || yr.dispose(), Qb = null, null === (qr = Vb) || void 0 === qr || qr.dispose(), Vb = null, Xb = null, null === (Br = hb) || void 0 === Br || Br(), hb = null, null === (ar = Ab) || void 0 === ar || ar(), Ab = null, null !== Rk && (clearTimeout(Rk), Rk = null), null === (er = db) || void 0 === er || er.stop(), db = null, LR(), wK.e.release(), YR();
      const wr = mb;
      mb = null;
      try {
        null === wr || void 0 === wr || wr.dispose()
      } catch (xr) {
        console.warn(`${IC} the sky's images didn't release`, xr)
      }(0, NK.h)(null), null === (Zr = Bb) || void 0 === Zr || Zr.pagePreviews().endSession(null === (0, DL.s)())
    }

    function PN(rr, Lr) {
      var tr, pr;
      const sr = null !== (tr = null === (pr = Wb) || void 0 === pr ? void 0 : pr.details()) && void 0 !== tr ? tr : {},
        Kr = rr.site === MC || rr.site === hC || rr.site === yp.RENDER_RELOAD_SITE || rr.site === mC ? rr.error instanceof WebAssembly.RuntimeError || rr.error instanceof ot.e : !(0, It.u)(rr.error) && (0, Mt.G)(rr);
      Kr && rr.error instanceof Error && (0, DL.X)(rr.error);
      const Cr = Kr || rr.site === Mt.t ? (0, yp.readTrap)(rr.error) : null,
        br = null !== Cr && (0, nt.e)(Cr.kind, Cr.refusedBytes) ? Cr.refusedBytes : 0,
        kr = (0, kp.l)(),
        Sr = null === Pb ? (0, CK.l)(function() {
          try {
            return (0, DL.z)().buffer.byteLength
          } catch {
            return 0
          }
        }(), br, kr) : Pb.ceilingMayRefuse(br, kr),
        Rr = br > 0 && !Sr && zR() && !(0, EK.d)() ? (0, kp.o)() : void 0;
      var Nr;
      if (WN(), (0, EK.d)()) return nS.releaseNow(), console.warn(`${IC} the session stopped at ${rr.site} as the page reloads`, rr.error), void((0, It.u)(rr.error) || (null === (Nr = rr.header) || void 0 === Nr ? void 0 : Nr.lastError) === Et.R.CoreBusy || (0, yp.reportStoppedCore)(rr, Lr, Cr, {
        memoryDetails: sr,
        memoryStep: Rr
      }));
      (0, yp.showCrash)(rr, Lr, Cr, {
        memoryDetails: sr,
        memoryStep: Rr
      })
    }

    function oN(rr) {
      var Lr, tr;
      let {
        text: pr,
        reload: sr,
        stillBlocked: Kr
      } = rr;
      if (WS) return;
      WS = !0, (0, vp.$)(), null === (Lr = Mk) || void 0 === Lr || Lr.abort(), Mk = null, wK.e.release();
      const Cr = DS ? null !== (tr = pr.cancel) && void 0 !== tr ? tr : "general:back" : null;
      !async function(rr, Lr, tr) {
        let pr = rr;
        for (; await HL(pr) && Lr;) {
          if (null === tr || yt(!1) || yt(!0)) return void(0, NL.e)();
          pr = tr
        }
        DS && (0, NL.c)("/")
      }({
        ...pr,
        cancel: Cr
      }, sr, null === Kr ? null : {
        ...Kr,
        cancel: Cr
      })
    }

    function ON(rr, Lr) {
      const tr = performance.now();
      return !(tr - ek[rr] < sb) && (ek[rr] = tr, console.warn(`${IC} ${Lr}`), !0)
    }

    function AN(rr) {
      const {
        input: Lr,
        net: tr,
        worker: pr
      } = rr.rings, sr = rr.optionsDropped, Kr = Lr.dropped + sr + tr.dropped + pr.dropped + vk;
      Kr !== Zk && ON("dropped", `${Kr} records dropped so far (input ${Lr.dropped}, options ${sr}, net ${tr.dropped}, worker ${pr.dropped}, net-out ${vk})`) && (Zk = Kr)
    }

    function dN() {
      var rr, Lr;
      const tr = (0, Zp.g)();
      if (null === tr) return null;
      const pr = (0, fp.o)(tr);
      return {
        ...pr,
        horizontal: Math.min(pr.horizontal, null !== (rr = null === (Lr = Wb) || void 0 === Lr ? void 0 : Lr.shedDistanceInUse()) && void 0 !== rr ? rr : 1 / 0)
      }
    }
    const IN = new WeakSet;

    function XN(rr) {
      var Lr, tr;
      return {
        samples: zk ? bS : null,
        sunShadows: rr,
        renderDistance: null !== (Lr = null === (tr = dN()) || void 0 === tr ? void 0 : tr.horizontal) && void 0 !== Lr ? Lr : null
      }
    }

    function MN(rr) {
      fk = rr, (0, vp.M)()
    }

    function hN() {
      var rr, Lr, tr;
      const pr = dN();
      return {
        ...null === (rr = Wb) || void 0 === rr ? void 0 : rr.pageKillSnapshot(),
        renderDistance: null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.horizontal) && void 0 !== Lr ? Lr : null,
        renderDistanceVertical: null !== (tr = null === pr || void 0 === pr ? void 0 : pr.vertical) && void 0 !== tr ? tr : null,
        chunkCap: ob,
        budgetBasis: Ob,
        renderBackend: (0, EK.z)(),
        adPreload: uk,
        ...(0, wp.d)(fk)
      }
    }

    function mN() {
      var rr, Lr, tr, pr;
      if (null === Wb) return {};
      const sr = null !== (rr = null === (Lr = kS) || void 0 === Lr ? void 0 : Lr.canvas) && void 0 !== rr ? rr : null;
      return {
        ...Wb.pageKillSnapshot(),
        renderBackend: (0, EK.z)(),
        canvasW: null !== (tr = null === sr || void 0 === sr ? void 0 : sr.width) && void 0 !== tr ? tr : null,
        canvasH: null !== (pr = null === sr || void 0 === sr ? void 0 : sr.height) && void 0 !== pr ? pr : null,
        canvasMP: null === sr ? null : Math.round(sr.width * sr.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === sr ? null : bS
      }
    }

    function GN(rr) {
      var Lr;
      console.info(`${IC} wasm memory at the session's end`, rr.details());
      const {
        wasmMainMiB: tr,
        wasmWorkersMiB: pr,
        peakStoredChunks: sr
      } = rr.pageKillSnapshot(), Kr = navigator.deviceMemory;
      (0, ht.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: tr,
        wasmWorkersMiB: pr,
        peakStoredChunks: sr
      }, {
        client: "wasm",
        renderBackend: null !== (Lr = (0, EK.z)()) && void 0 !== Lr ? Lr : "none",
        os: (0, xp.getOperatingSystem)(),
        deviceMemory: String(null !== Kr && void 0 !== Kr ? Kr : "unreported")
      })
    }

    function QN(rr, Lr) {
      if (!rr.isStopped) try {
        Lr()
      } catch (tr) {
        rr.crash(Mt.u, tr)
      }
    }

    function VN() {
      return nb ??= tr.e(88).then((() => tr(55880))).catch((rr => {
        throw nb = null, rr
      })), nb
    }
    async function zN() {
      const {
        createWorldgenWorker: rr,
        worldgenWorkerReady: Lr
      } = await VN();
      return await Lr(), rr
    }

    function UN(rr) {
      var Lr;
      null === (Lr = nb) || void 0 === Lr || Lr.then(rr, (() => {}))
    }

    function ry() {
      return performance.now() - Math.max(bk, kk) >= Kb
    }

    function Ly(rr) {
      const Lr = document.hidden || Sk ? "all" : "budget";
      Sk = !0;
      const tr = xN(rr, !1, Lr);
      var pr;
      tr && (AN(rr), null === (pr = Wb) || void 0 === pr || pr.afterFrame());
      return tr
    }

    function ty(rr) {
      rr.isStopped || 0 === rr.rings.net.cursor || ry() && !Ly(rr) || rr.rings.net.cursor > 0 && performance.now() - kk >= Kb / 2 && function(rr) {
        Rk ??= setTimeout((() => {
          Rk = null, ty(rr)
        }), Kb)
      }(rr)
    }

    function py(rr, Lr) {
      return async function(rr, Lr, tr) {
        let {
          stop: pr,
          stillWanted: sr,
          beforeReload: Kr
        } = tr;
        const Cr = await (0, Ps.j)(rr, {
          stillWanted: sr,
          beforeReload: async () => {
            pr(), await Promise.all([(0, yp.flushCrashReports)(NL.b), null === Kr || void 0 === Kr ? void 0 : Kr()])
          },
          reload: NL.e
        });
        return Cr || Lr(), Cr
      }(rr, Lr, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: WN
      })
    }
    let sy = !1;

    function Ky() {
      return sy = !0, async function(rr, Lr, pr) {
        const {
          gamePackSource: sr
        } = await tr.e(131).then((() => tr(43646)));
        await kN.packStep(rr, ((tr, Kr) => tr.packForGame(rr, sr(Lr), Kr, pr)), pr)
      }(...arguments)
    }

    function Cy(rr) {
      ! function(rr, Lr) {
        rr((rr => {
          null === rr || void 0 === rr || rr.subscribe((rr => {
            let {
              pack: tr,
              gameSource: pr
            } = rr;
            Lr(null === pr || null === tr ? null : {
              pack: tr,
              source: "" === pr ? null : pr
            })
          }))
        }))
      }(KN, rr)
    }
    let by = !1,
      ky = null,
      Sy = !1,
      Ry = !1;

    function Ny() {
      var rr;
      by || (by = !0, fL = (rr, Lr) => (0, eL.v)(ZL.d.get().getCurrentLanguageCode(), rr, Lr), MS("play", SL), (0, yr.k)(new cy), br.gameBridge.attach(Ur), Zy().catch((() => {})), (0, Xr.q)((rr => {
        xL(rr.setTextHost)
      })), rr = By, hk.add(rr), function(rr) {
        for (const Lr of rk) rr(Lr);
        Lk.add(rr)
      }((rr => {
        qy(yy[rr])
      })))
    }
    const yy = {
      booted: Kr.n.INITIALISE_NOA,
      texturesIn: Kr.n.REGISTRATION,
      modelsIn: Kr.n.SETUP_LIFEFORMS
    };

    function qy(rr) {
      kr.l.qN("matchmakeAndPlayStepCompleted", {
        step: rr,
        totalSubSteps: 1
      })
    }

    function By(rr) {
      if (!Sy) return;
      const {
        gameNameWithVariation: Lr,
        lobbyName: tr
      } = (0, yr.b)();
      if (rr.code === pr.e.serverUpdating.code) return (new cy).leaveLive(), void ey(Lr, tr);
      Pr.c.leftGame(Lr, rr.code), kr.l.qN("unwantedLeftGame", {
        reason: ay(rr),
        requiresRefresh: rr.requiresRefresh,
        canReconnect: null !== rr.reconnect,
        automaticallyReconnect: rr.reconnecting,
        canPlayAgain: rr.canPlayAgain,
        gameNameWithVariation: Lr,
        lobbyName: tr
      }), (new cy).leaveLive()
    }

    function ay(rr) {
      return null !== rr.reasonKey ? {
        translationKey: rr.reasonKey
      } : "gameOrPluginKick" === rr.name ? (0, EL.c)(rr.reason) : `You have disconnected from the server.\n${rr.reason}`
    }

    function ey(rr, Lr) {
      var pr;
      pr = (0, Sr.z)(rr, Lr), Promise.resolve().then((() => tr(1735))).then((rr => {
        let {
          navigatePreserveSearch: Lr
        } = rr;
        Lr(pr)
      })).catch((rr => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", rr), (0, NL.c)(pr)
      }))
    }

    function Zy() {
      return ky ??= Promise.all([tr.e(89), tr.e(93), tr.e(90), tr.e(91), tr.e(92), tr.e(112), tr.e(109), tr.e(320), tr.e(222), tr.e(293), tr.e(260), tr.e(246), tr.e(58)]).then((() => tr(43611))).then((rr => {
        try {
          rr.attachPlayGameSources()
        } catch (Lr) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Lr),
            function(rr) {
              fb.then((Lr => {
                null === Lr || Lr.isStopped || PS ? console.warn(`${IC} the play sources threw as they attached, after the client stopped`, rr) : PN({
                  site: mC,
                  error: rr,
                  header: null
                }, jb)
              }))
            }(Lr), Lr
        }
      }), (rr => {
        throw ky = null, new Xr.e(rr)
      })), ky
    }
    async function vy(rr, Lr) {
      Ny(), sy = !0, Sy = !0;
      let tr = {
          place: rr.place,
          matchedAt: rr.matchedAt
        },
        Cr = rr.place.gameNameWithVariation;
      const br = (0, Nr.g)();
      let kr = null;
      const Sr = await QS({
        matchmake: async () => {
          let Lr = tr;
          if (tr = null, null === Lr) {
            const tr = await rr.rematch();
            if (tr.isError()) throw kr = tr.asError().forward(), new Error(tr.asError().message);
            Lr = {
              place: tr.getValue(),
              matchedAt: performance.now()
            }
          }
          Cr = Lr.place.gameNameWithVariation, await (0, ar.c)();
          return {
            target: await (0, pL.c)(rr.userContext, Lr.place, CN(), br),
            matchedAt: Lr.matchedAt,
            freshMs: pL.b
          }
        },
        pageReady: Zy,
        onFailure: (rr, Lr) => {
          null === kr && function(rr, Lr) {
            (0, yp.reportPageJoinFailure)(rr, jb, Lr)
          }(rr, {
            sinceJoinStartMs: Lr,
            game: Cr
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => rr.userContext.invalidateTrafficCode(),
        signal: Lr
      });
      switch (Sr.kind) {
        case "joined":
          if (br) {
            setTimeout((() => {
              Dr.ready()
            }), 0);
            const {
              game: rr
            } = Sr;
            (0, Nr.o)((() => {
              rr.endJoinAd() && ((0, Br.y)(), Dr.adEnded())
            }))
          }
          return Ry || (Ry = !0, (0, Jr.e)()), Sy ? (qy(Kr.n.CONNECT_TO_GAME_SERVER), qy(Kr.n.SHADER_PACK), function() {
            var rr, Lr;
            return null !== (rr = null === (Lr = Ub) || void 0 === Lr ? void 0 : Lr.runsInJoinedGame()) && void 0 !== rr && rr
          }() && (0, Tr.h)(rr.userContext, Cr).catch((rr => {
            console.error("Failed to report the shader pack session", rr)
          })), function() {
            const rr = function() {
              var rr, Lr;
              return null !== (rr = null === (Lr = Ub) || void 0 === Lr ? void 0 : Lr.couldntRunInJoinedGame()) && void 0 !== rr ? rr : null
            }();
            null !== rr && (0, Tr.d)(rr)
          }(), sr.b.value(void 0)) : gy("The server ended the game as it joined");
        case "failed":
          if (!Sr.reloading) {
            if (null !== kr) return kr;
            if ((Sr.error instanceof LL.j || Sr.error instanceof LL.c) && Sr.error.code === pr.e.serverUpdating.code) {
              if (Lr.aborted) return gy("Left the game while it loaded");
              const {
                gameNameWithVariation: rr,
                lobbyName: tr
              } = (0, yr.b)();
              return ey(rr, tr), gy("The server is updating")
            }
            return Sr.error instanceof RL.b ? sr.b.errorWithCode(Sr.error.messageKey, Kr.n.SHADER_PACK, {
              severity: "medium"
            }) : sr.b.errorWithCode(function(rr) {
              if (rr instanceof LL.v || rr instanceof Ar.i) return rr.message;
              if (wy(rr)) return (0, rL.f)(rr.code, rr.serverText);
              return rL.b
            }(Sr.error), Kr.n.CONNECT_TO_GAME_SERVER, {
              error: xy(Sr.error) ? Sr.error : void 0,
              severity: jy(Sr.error),
              gameServerUnreachable: (0, tL.b)(Sr.error),
              joinFailure: (0, tL.d)(Sr.error),
              rematch: (0, or.b)(Sr.error),
              gameRefused: (0, Or.b)(Sr.error)
            })
          }
          return gy("Reloading into the new build");
        case "stopped":
          return gy("The game client stopped, and shows why");
        case "Dr":
          return gy("Left the game while it loaded")
      }
    }

    function wy(rr) {
      return rr instanceof LL.j || rr instanceof LL.c && "attach" !== rr.stage
    }

    function xy(rr) {
      return !(rr instanceof LL.v) && !wy(rr) && void 0 === (0, tL.b)(rr)
    }

    function jy(rr) {
      return wy(rr) ? rr instanceof LL.c && (0, rL.c)(rr.code).requiresRefresh ? "medium" : "low" : xy(rr) || rr instanceof LL.v ? "medium" : "low"
    }

    function gy(rr) {
      return sr.b.errorWithCode(rr, Kr.n.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Dr: !0
      })
    }
    class cy {
      leave(rr) {
        if ((0, dr.b)()) {
          var Lr, tr;
          if ((0, Cr.d)()) return;
          (0, qr.b)(!0 === (null === (Lr = (0, dr.h)()) || void 0 === Lr || null === (tr = Lr.currentViewer) || void 0 === tr ? void 0 : tr.unsavedChanges), rr)
        } else this.leaveLive()
      }
      leaveLive() {
        var rr;
        sy && (null === (rr = CN()) || void 0 === rr || rr.endGamePack());
        if (!Sy) return;
        Sy = !1, (0, Wr.f)();
        try {
          var Lr;
          null === (Lr = (0, Xr.p)()) || void 0 === Lr || Lr.clearWasmCameraScreen()
        } catch (pr) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", pr)
        }
        const {
          gameNameWithVariation: tr
        } = (0, yr.b)();
        try {
          NR()
        } finally {
          (0, yr.o)({
            websocketUrl: null
          }), kr.l.qN("leaveGame", {
            gameNameWithVariation: tr
          }), (0, Rr.M)()
        }
      }
      isReplay() {
        return (0, dr.b)()
      }
    }
  },
  43542: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      g: () => pr,
      h: () => br,
      l: () => Cr
    });
    const pr = 12e4,
      sr = 3e4,
      Kr = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: rr => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", rr), () => {
          document.removeEventListener("visibilitychange", rr)
        })
      };

    function Cr(rr) {
      return `it sent no start within ${Math.round(rr)} ms`
    }
    class br {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kr;
        this.timeoutMs = rr, this.onTimeout = Lr, this.now = tr, this.visibility = pr, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = pr.listen((() => {
          this.onVisibility()
        })), pr.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const rr = this.step;
        return null === rr ? 0 : Math.min(this.now() - rr.at, rr.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const rr = this.timeoutMs - this.counted;
        if (rr <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Lr = Math.min(rr, 5e3);
        this.step = {
          at: this.now(),
          ms: Lr
        }, this.arm(Lr, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(rr, Lr) {
        this.timer = setTimeout((() => {
          this.timer = null, Lr()
        }), rr)
      }
    }
  },
  42217: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(388),
      sr = tr(1190);
    const Kr = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Cr = new Set(["creativeFlat", "skyGrid"]);

    function br(rr) {
      const Lr = (0, pr.ic)(rr);
      return "greenville" === Lr ? !(0, pr.dc)(rr) : "classic" !== Lr ? Kr.has(Lr) : !(0, sr.g)(rr) && !Cr.has((0, pr.dc)(rr))
    }
  },
  39966: (rr, Lr, tr) => {
    function pr(rr) {
      return "string" !== typeof rr || 2 !== rr.length && ":" !== rr[2] ? null : rr[0] + rr[1]
    }
    tr.d(Lr, {
      B: () => ur,
      C: () => kr,
      G: () => wr,
      J: () => Zr,
      e: () => vr,
      i: () => Hr,
      k: () => fr,
      n: () => Yr,
      q: () => br,
      t: () => Cr,
      v: () => Kr,
      x: () => Er
    });
    const sr = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Kr(rr) {
      if (function(rr) {
          for (let Lr = 0; Lr < sr.length; Lr++)
            if (rr === sr[Lr]) return !0;
          return !1
        }(rr)) return !1;
      const Lr = pr(rr);
      return "op" === Lr || "ep" === Lr || "wi" === Lr || "pp" === Lr || "fp:call" === rr || "fp:t" === rr
    }

    function Cr(rr) {
      return "fp" === pr(rr) && !Kr(rr)
    }

    function br(rr) {
      if ("string" !== typeof rr) return !1;
      return "o" === rr[0] && "p" === rr[1] && (2 === rr.length || ":" === rr[2]) || "fp:call" === rr || "2" === rr || "t" === rr || "a" === rr
    }

    function kr(rr, Lr) {
      return `~${function(rr){return rr.length<2?rr:":"===rr[1]?rr[0]:rr[0]+rr[1]}(Lr)}~${rr}`
    }
    const Sr = 200;

    function Rr(rr) {
      let Lr = rr.length - 1;
      for (let tr = 0; tr < 2; tr++) {
        const tr = Lr;
        for (; Lr >= 0 && rr[Lr] >= "0" && rr[Lr] <= "9";) Lr--;
        if (Lr < 0 || Lr === tr || ":" !== rr[Lr]) return -1;
        Lr--
      }
      return Lr + 1
    }

    function Nr(rr) {
      return "unknown" === rr || Rr(rr) >= 0
    }

    function yr(rr, Lr) {
      return rr[Lr] >= "\ud800" && rr[Lr] <= "\udbff" && Lr + 1 < rr.length && rr[Lr + 1] >= "\udc00" && rr[Lr + 1] <= "\udfff" ? 2 : 1
    }

    function qr(rr, Lr, tr) {
      return 2 === tr ? 4 : rr[Lr] <= "\x7f" ? 1 : rr[Lr] <= "\u07ff" ? 2 : 3
    }

    function Br(rr, Lr, tr) {
      let pr = 0;
      for (; pr < Lr;) {
        const Lr = yr(rr, pr),
          sr = qr(rr, pr, Lr);
        if (sr > tr) break;
        tr -= sr, pr += Lr
      }
      return pr
    }

    function ar(rr, Lr) {
      let tr = Lr + 8;
      if (Lr < rr.length && "-" === rr[Lr]) tr = Lr + 1;
      else
        for (let pr = Lr; pr < tr; pr++)
          if (pr >= rr.length || !(rr[pr] >= "0" && rr[pr] <= "9" || rr[pr] >= "a" && rr[pr] <= "f")) return -1;
      return tr < rr.length && " " === rr[tr] ? tr + 1 : -1
    }

    function er(rr, Lr) {
      const tr = ar(rr, Lr),
        pr = tr < 0 ? -1 : ar(rr, tr);
      return pr < 0 ? null : {
        script: tr,
        where: pr
      }
    }

    function Zr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof rr) return "t";
      const tr = er(rr, 0);
      if (null === tr || rr.length - tr.where > Sr) return "t";
      let pr = "";
      for (let Sr = tr.where; Sr < rr.length; Sr++) pr += rr[Sr];
      if (!Nr(pr)) return "t";
      let sr = 2;
      for (let Sr = 0; Sr < rr.length;) {
        const Lr = yr(rr, Sr);
        sr += qr(rr, Sr, Lr), Sr += Lr
      }
      if (sr <= Lr) return `t ${rr}`;
      const Kr = Rr(rr),
        Cr = Lr - 2 - (rr.length - Kr);
      if (Cr < tr.where) return "t";
      const br = Br(rr, Kr, Cr);
      let kr = "t ";
      for (let Sr = 0; Sr < br; Sr++) kr += rr[Sr];
      for (let Sr = Kr; Sr < rr.length; Sr++) kr += rr[Sr];
      return kr
    }
    const vr = 62;

    function wr(rr) {
      let Lr = "so:";
      const tr = Br(rr, rr.length, vr - Lr.length);
      for (let pr = 0; pr < tr; pr++) Lr += rr[pr];
      return Lr
    }
    const xr = "BABYLON ",
      jr = "DECODE ",
      gr = "BABYLON@ ",
      cr = "BABYLON~ ",
      lr = "BABYLON~@ ";

    function fr(rr) {
      return wr(xr + rr)
    }

    function ur(rr) {
      return wr(cr + rr)
    }

    function Hr(rr, Lr) {
      return wr(gr + rr + " " + Lr)
    }

    function Er(rr, Lr) {
      return wr(lr + rr + " " + Lr)
    }

    function Yr(rr) {
      return wr(jr + rr)
    }
  },
  43488: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr
    });
    const pr = {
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
  41076: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(2622);
    const sr = ["none", "idle", "now"];

    function Kr() {
      const rr = () => (0, pr.F)();
      return {
        memoryBytes: () => (0, pr.z)().buffer.byteLength,
        reserveUpFront: Lr => rr().TR(Lr),
        reserveAhead: Lr => rr().SR(Lr),
        setCeiling: Lr => {
          rr().AN(Lr)
        },
        lowWater: () => sr[rr().US()] ?? "none",
        stats: () => function(rr) {
          const Lr = new Uint32Array((0, pr.z)().buffer, rr, 17),
            tr = rr => Lr[rr] ?? 0,
            sr = rr => ({
              upFront: tr(rr),
              ahead: tr(rr + 1),
              onDemandInFrame: tr(rr + 2),
              onDemand: tr(rr + 3)
            });
          return {
            memoryBytes: tr(0),
            initialBytes: tr(1),
            liveBytes: tr(2),
            peakLiveBytes: tr(3),
            headroomBytes: tr(4),
            unusedBytes: tr(5),
            ceilingBytes: tr(6),
            reservesRefused: tr(7),
            grows: sr(8),
            grownBytes: sr(12),
            allocationsRefused: tr(16)
          }
        }(rr().IN()),
        takeBallast: () => rr().mN(),
        takePressure: () => rr().GN()
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);