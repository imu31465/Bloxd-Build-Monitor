export const id = 103;
export const ids = [103];
export const modules = {
  7068: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO
    });
    var kO = EO(21),
      LO = EO(24),
      zO = EO(1468),
      nO = EO(1527);
    const dO = 3e4,
      BO = 1e3;

    function HO() {
      return "visible" === document.visibilityState && "inGame" === kO.e.get("gameState") && (0, zO.F)()
    }

    function QO(OO, yO) {
      (0, nO.p)() || function(OO, yO, EO) {
        let kO = 0;
        const LO = setInterval((() => {
          yO() && (kO += BO, kO >= OO && (clearInterval(LO), EO()))
        }), BO)
      }(dO, HO, (() => {
        yO().then((() => {
          OO(`saved for the player after ${dO/1e3} s of play`), (0, nO.F)(), LO.l.Bh("chat", {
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
  43147: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      i: () => bO,
      m: () => GO,
      q: () => fO
    });
    var kO = EO(7068),
      LO = EO(11727),
      zO = EO(1527),
      nO = EO(7271);
    const dO = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function BO(OO) {
      return Math.round(OO / 100) / 10
    }

    function HO(OO) {
      return OO === nO.Sb.Waiting ? 3e4 : 5e3
    }
    class QO {
      constructor(OO, yO) {
        this.line = OO, this.maxLines = yO, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(OO) {
        this.lines < this.maxLines && (this.lines++, this.line(OO))
      }
      jobSent(OO, yO, EO) {
        if (this.lastJobs.delete(OO), this.lastJobs.set(OO, {
            jobId: yO,
            sentAt: EO,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const kO of this.lastJobs.keys())
            if (!this.staleChunks.has(kO)) {
              this.lastJobs.delete(kO);
              break
            }
      }
      emptied(OO, yO) {
        const EO = this.staleChunks.get(OO);
        void 0 !== EO && (EO.emptiedAt = yO)
      }
      jobBack(OO, yO, EO) {
        const kO = this.lastJobs.get(OO);
        (null === kO || void 0 === kO ? void 0 : kO.jobId) === yO && (kO.receivedAt = EO)
      }
      jobEnded(OO, yO, EO, kO) {
        const LO = this.lastJobs.get(OO);
        (null === LO || void 0 === LO ? void 0 : LO.jobId) === yO && (LO.end = EO, LO.endedAt = kO)
      }
      stale(OO, yO, EO, kO, LO) {
        this.staleSeen++;
        const zO = this.staleChunks.get(OO);
        if (void 0 !== zO && zO.version === yO) return zO.shown = EO, zO.flags = kO, zO.audit = this.audits, void(zO.leftAt = 0);
        void 0 === zO && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(OO, {
          version: yO,
          shown: EO,
          flags: kO,
          since: LO,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(OO, yO, EO, kO) {
        this.lastAudit = {
          checked: OO,
          stale: yO,
          due: EO
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const LO = this.staleSeen === yO && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let zO = 0;
        for (const [nO, dO] of this.staleChunks) dO.audit === this.audits ? dO.reported || kO - dO.since < HO(dO.flags) || zO >= 5 || (zO++, dO.reported = !0, this.staleLine(this.foundLine(nO, dO, kO))) : LO && this.left(nO, dO, kO);
        this.audits++
      }
      left(OO, yO, EO) {
        if (!yO.reported) return void this.staleChunks.delete(OO);
        const kO = this.lastJobs.get(OO);
        return "shown" === (null === kO || void 0 === kO ? void 0 : kO.end) && kO.endedAt >= yO.since ? (this.staleChunks.delete(OO), void this.staleLine(`stale mesh (${OO}) fixed after ${BO(EO-yO.since)} s: job ${kO.jobId} shown`)) : yO.emptiedAt > 0 ? (this.staleChunks.delete(OO), void this.staleLine(`stale mesh (${OO}) fixed after ${BO(EO-yO.since)} s: its old mesh went (all air)`)) : (0 === yO.leftAt && (yO.leftAt = EO), void(EO - yO.leftAt >= 1e4 && (this.staleChunks.delete(OO), this.staleLine(`stale mesh (${OO}) no longer audited for ${BO(EO-yO.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${BO(EO-yO.since)} s ago`))))
      }
      makeRoom() {
        let OO = null,
          yO = 1 / 0;
        for (const [EO, kO] of this.staleChunks) {
          if (kO.audit === this.audits) continue;
          const LO = kO.audit + (kO.reported ? 30 : 0);
          LO < yO && (OO = EO, yO = LO)
        }
        return null !== OO && (this.staleChunks.delete(OO), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(OO) {
        const yO = this.lastAudit;
        if (null === yO) return "";
        let EO = 0;
        for (const LO of this.staleChunks.values()) !LO.reported && OO - LO.since >= HO(LO.flags) && EO++;
        const kO = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${yO.stale} stale, ${yO.due} due of ${yO.checked} chunks${EO>0?`, ${EO} stale unlisted`:""}${kO}`
      }
      foundLine(OO, yO, EO) {
        const kO = Object.keys(dO).filter((OO => 0 !== (yO.flags & nO.Sb[OO]))).map((OO => `, ${dO[OO]}`)),
          LO = yO.shown < 0 ? "no mesh on screen" : `mesh on screen v${yO.shown}`,
          zO = this.lastJobs.get(OO),
          HO = OO => `${BO(EO-OO)} s ago`,
          QO = void 0 === zO ? "no job seen" : `last job ${zO.jobId} sent ${HO(zO.sentAt)}` + (zO.receivedAt > 0 ? `, back ${HO(zO.receivedAt)}` : ", not back") + (null !== zO.end ? `, ${zO.end} ${HO(zO.endedAt)}` : "");
        return `stale mesh (${OO}) for ${BO(EO-yO.since)} s: voxels v${yO.version}, ${LO}${kO.join("")} | ${QO}`
      }
    }
    const hO = 20,
      VO = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let tO = 0;

    function gO(OO) {
      return [...OO].sort(((OO, yO) => OO - yO))
    }
    const wO = [];

    function bO(OO, yO, EO) {
      return `${OO},${yO},${EO}`
    }
    class DO {
      constructor() {
        this.remote = (0, zO.p)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new QO((OO => {
          this.line(OO)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(OO, yO) {
        var EO;
        const kO = null !== (EO = this.pending.get(OO)) && void 0 !== EO ? EO : [];
        kO.push({
          editAt: yO,
          meshJobId: 0
        }), this.pending.set(OO, kO)
      }
      frame(OO) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, OO - this.lastFrameAt)), this.lastFrameAt = OO, this.frames++, OO - this.windowStart >= this.summaryMs && this.summarise(OO)
      }
      sent(OO, yO, EO, kO, LO, zO, nO) {
        this.jobs.set(yO, {
          key: OO,
          sentAt: nO,
          receivedAt: 0,
          ahead: EO,
          inFlight: kO,
          capacity: LO,
          jobMs: 0
        }), this.staleMeshes.jobSent(OO, yO, nO), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, EO), this.maxCapacity = Math.max(this.maxCapacity, LO);
        for (const BO of null !== (dO = this.pending.get(OO)) && void 0 !== dO ? dO : []) {
          var dO;
          zO.includes(BO.meshJobId) || (BO.meshJobId = yO)
        }
      }
      received(OO, yO, EO) {
        const kO = this.jobs.get(OO);
        void 0 !== kO && (this.roundTrips.push(EO - kO.sentAt), kO.receivedAt = EO, kO.jobMs = yO, this.staleMeshes.jobBack(kO.key, OO, EO))
      }
      failed(OO, yO) {
        const EO = this.jobs.get(OO);
        void 0 !== EO && this.staleMeshes.jobEnded(EO.key, OO, "failed", yO), this.jobs.delete(OO)
      }
      reassign(OO, yO, EO, kO) {
        this.staleMeshes.jobEnded(OO, yO, "replaced", kO), this.jobs.delete(yO);
        for (const zO of null !== (LO = this.pending.get(OO)) && void 0 !== LO ? LO : []) {
          var LO;
          zO.meshJobId === yO && (zO.meshJobId = EO)
        }
      }
      applied(OO, yO, EO) {
        this.staleMeshes.jobEnded(OO, yO, "shown", EO);
        const kO = this.jobs.get(yO);
        this.jobs.delete(yO), void 0 !== kO && this.show(OO, kO, EO, (OO => OO.meshJobId === yO))
      }
      emptied(OO, yO, EO) {
        if (this.staleMeshes.emptied(OO, EO), !yO) return;
        const kO = {
          key: OO,
          sentAt: EO,
          receivedAt: EO,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(OO, kO, EO, (() => !0))
      }
      stale(OO, yO, EO, kO, LO) {
        this.staleMeshes.stale(OO, yO, EO, kO, LO)
      }
      audited(OO, yO, EO, kO) {
        this.staleMeshes.audited(OO, yO, EO, kO)
      }
      recordsLost(OO) {
        this.staleMeshes.recordsLost(), this.line(`${OO} core records lost to a full log`)
      }
      line(OO) {
        if (this.remote) {
          if (200 === tO && (tO++, (0, zO.j)("remesh", "line cap (200) reached: no more remesh lines this page")), tO > 200) return;
          tO++
        }(0, zO.j)("remesh", OO)
      }
      show(OO, yO, EO, kO) {
        const LO = this.pending.get(OO);
        if (!LO) return;
        const zO = LO.filter((LO => !kO(LO) || (this.record(OO, LO.editAt, yO, EO), !1)));
        zO.length > 0 ? this.pending.set(OO, zO) : this.pending.delete(OO)
      }
      Dh(OO) {
        this.reported += OO, this === UO && this.reported >= hO && null !== RO && (RO(), RO = null)
      }
      record(OO, yO, EO, kO) {
        const LO = {
          totalMs: kO - yO,
          slotMs: EO.sentAt - yO,
          workerMs: EO.receivedAt - EO.sentAt,
          applyMs: kO - EO.receivedAt,
          ahead: EO.ahead,
          inFlight: EO.inFlight,
          capacity: EO.capacity,
          jobMs: EO.jobMs
        };
        if (this.edits[this.nextEdit] = LO, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(LO.totalMs), this.Dh(1), LO.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const zO = OO => Math.round(OO);
        this.line(`slow edit (${OO}) shown in ${zO(LO.totalMs)} ms: slot ${zO(LO.slotMs)}, worker ${zO(LO.workerMs)} (${LO.ahead} ahead, ${LO.inFlight}/${LO.capacity} in flight; job ${zO(LO.jobMs)}), apply ${zO(LO.applyMs)}`)
      }
      summarise(OO) {
        const yO = (OO - this.windowStart) / 1e3;
        for (const [EO, kO] of this.pending) {
          const yO = kO.filter((yO => OO - yO.editAt <= 1e4));
          this.gaveUp += kO.length - yO.length, this.Dh(kO.length - yO.length), yO.length > 0 ? this.pending.set(EO, yO) : this.pending.delete(EO)
        }
        for (const [EO, kO] of this.jobs) OO - kO.sentAt > (kO.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(EO);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const EO = gO(this.roundTrips),
            kO = gO(this.windowEdits),
            zO = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/yO)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,LO.f)(EO,.5))} max ${Math.round((0,LO.f)(EO,1))} ms | ${kO.length} edits shown, p50 ${Math.round((0,LO.f)(kO,.5))} max ${Math.round((0,LO.f)(kO,1))} ms${zO>0?`, ${zO} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(OO)}`)
        }
        this.windowStart = OO, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const OO = VO.map((OO => {
          const yO = gO(this.edits.map((yO => yO[OO])));
          return `${OO}: p50 ${Math.round((0,LO.f)(yO,.5))} p90 ${Math.round((0,LO.f)(yO,.9))} max ${Math.round((0,LO.f)(yO,1))}`
        }));
        return [`${this.edits.length} edits`, ...OO].join("\n")
      }
      dump() {
        const OO = this.edits.map((OO => VO.map((yO => Math.round(10 * OO[yO]) / 10)).join(",")));
        return [this.stats(), VO.join(","), ...OO].join("\n")
      }
    }
    let UO = null,
      RO = null,
      KO = !1,
      cO = null;

    function FO() {
      return new Promise((OO => {
        null !== UO && UO.reported >= hO ? OO() : RO = OO
      }))
    }

    function fO() {
      const OO = new DO;
      return UO = OO, (0, zO.p)() || ((0, zO.g)("remesh", (() => OO.dump())), (0, zO.c)("remeshStats", (() => {
        console.log(OO.stats())
      })), KO || (KO = !0, (0, kO.b)((yO => {
        OO.line(yO)
      }), FO))), OO
    }

    function GO(OO, yO, EO) {
      var kO;
      null === (kO = cO) || void 0 === kO || kO.edit(OO, yO, EO)
    }
  },
  43156: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => oO,
      d: () => iO,
      g: () => JO,
      k: () => lO,
      l: () => qO,
      n: () => xO,
      p: () => vO
    });
    var kO = EO(43161),
      LO = EO(46),
      zO = EO(8);

    function nO(OO, yO) {
      for (let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; EO + yO.length <= OO.length; EO++) {
        let kO = 0;
        for (; kO < yO.length && OO[EO + kO] === yO[kO];) kO++;
        if (kO === yO.length) return EO
      }
      return -1
    }
    const dO = ["chrome-extension", "extension"],
      BO = ["http", "https", "ws", "wss", "ftp"],
      HO = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      QO = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function hO(OO) {
      const yO = nO("ABCDEFGHIJKLMNOPQRSTUVWXYZ", OO);
      return -1 === yO ? OO : "abcdefghijklmnopqrstuvwxyz" [yO]
    }

    function VO(OO, yO, EO, kO) {
      for (let LO = 0; LO < kO.length; LO++)
        if (EO - yO === kO[LO].length && nO(OO, kO[LO], yO) === yO) return !0;
      return !1
    }

    function tO(OO, yO) {
      const EO = nO(OO, "://");
      if (-1 === EO) return OO;
      let kO = "";
      for (let nO = 0; nO < EO; nO++) kO += hO(OO[nO]);
      const LO = kO + "://";
      let zO = "";
      for (let nO = EO + 3; nO < OO.length && (":" !== OO[nO] || "[" === zO[0]); nO++) zO += hO(OO[nO]);
      if ("" === zO) return LO;
      if (function(OO, yO) {
          for (let EO = nO(OO, yO); - 1 !== EO; EO = nO(OO, yO, EO + 1))
            for (let kO = EO + yO.length; kO < OO.length; kO++) {
              const yO = OO[kO];
              if ("@" === yO) return !0;
              if ("/" === yO || "\n" === yO || " " === yO || "?" === yO || "#" === yO) break
            }
          return !1
        }(yO, OO)) return LO + "-";
      const tO = VO(kO, 0, kO.length, BO);
      if (tO && "[" === zO[0]) return LO + "ip";
      for (let nO = 0; nO < zO.length; nO++)
        if (!((gO = zO[nO]) >= "a" && gO <= "z" || gO >= "0" && gO <= "9" || "." === gO || "-" === gO || "_" === gO)) return LO + "-";
      var gO;
      return VO(kO, 0, kO.length, dO) ? LO + zO : LO + (tO ? function(OO) {
        let yO = OO.length;
        yO > 0 && "." === OO[yO - 1] && yO--;
        let EO = 0,
          kO = -1,
          LO = -1;
        for (let dO = 0; dO < yO; dO++) "." === OO[dO] && (LO = kO, kO = EO, EO = dO + 1);
        let zO = EO < yO;
        for (let dO = EO; dO < yO; dO++) zO = zO && OO[dO] >= "0" && OO[dO] <= "9";
        if (zO || yO - EO > 2 && "0" === OO[EO] && "x" === OO[EO + 1]) return "ip";
        if (-1 === kO || VO(OO, EO, yO, HO)) return "local";
        let nO = "";
        for (let dO = yO - EO === 2 && VO(OO, kO, EO - 1, QO) && -1 !== LO ? LO : kO; dO < yO; dO++) nO += OO[dO];
        return nO
      }(zO) : "-")
    }
    const gO = /[(@\s]([^\s(@]+)$/,
      wO = /:\d/;

    function bO(OO) {
      return "(" === OO || ")" === OO || "@" === OO || "," === OO || " " === OO || "\t" === OO
    }

    function DO(OO, yO) {
      let EO = yO;
      for (; EO > 0 && !bO(OO[EO - 1]);) EO--;
      let kO = yO;
      for (; kO < OO.length && !bO(OO[kO]);) kO++;
      let LO = "";
      for (let zO = EO; zO < kO; zO++) LO += OO[zO];
      return LO
    }
    const UO = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      RO = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      KO = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      cO = ".user.js";
    const FO = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function fO(OO, yO) {
      let EO = "";
      for (let kO = yO.index + yO[0].length; kO < OO.length; kO++) EO += OO[kO];
      return EO
    }

    function GO(OO, yO) {
      return 0 === nO(yO[0], LO.e) ? function(OO, yO) {
        if (function(OO, yO) {
            const EO = "blob:",
              kO = yO.index - 5;
            let LO = 0;
            for (; kO >= 0 && LO < 5 && OO[kO + LO] === EO[LO];) LO++;
            return 5 === LO
          }(OO, yO)) return "blob:" + LO.e;
        const EO = (0, zO.o)(zO._, FO, [fO(OO, yO)]);
        return LO.e + (null === EO ? "" : EO[1])
      }(OO, yO) : tO(yO[0], OO)
    }

    function ZO(OO, yO) {
      let EO = 0;
      for (; EO < UO.length && UO[EO].origin !== yO[0];) EO++;
      if (EO === UO.length) return GO(OO, yO);
      const kO = (0, zO.o)(zO._, RO, [fO(OO, yO)]),
        LO = null === kO ? "" : function(OO) {
          let yO = OO.length,
            EO = 0;
          for (; EO < cO.length && yO > cO.length && OO[yO - cO.length + EO] === cO[EO];) EO++;
          EO === cO.length && (yO -= cO.length);
          let kO = "",
            LO = !1;
          for (let zO = 0; zO < yO; zO++) {
            let yO = OO[zO];
            "+" === yO ? yO = " " : "%" === yO && (yO = "2" === OO[zO + 1] && "0" === OO[zO + 2] ? " " : "_", zO += 2), -1 !== nO(KO, yO) ? (kO += yO, LO = !1) : LO || (kO += "_", LO = !0)
          }
          return kO
        }(kO[1]);
      return "" === LO ? yO[0] : UO[EO].tag + " " + LO
    }

    function vO(OO, yO) {
      return (0, kO.E)(pO(OO, yO))
    }

    function JO(OO, yO, EO) {
      const zO = (0, LO.f)(OO);
      let dO = 0;
      for (; dO < EO && -1 === nO(zO, yO[dO]);) dO++;
      return (0, kO.m)(pO(zO, dO < EO ? yO[dO] : null))
    }

    function pO(OO, yO) {
      var EO;
      const kO = /[^\n]+/g,
        LO = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        dO = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let BO = null,
        HO = null,
        QO = (0, zO.o)(zO._, kO, [OO]);
      for (; null !== QO;) {
        const EO = (0, zO.o)(zO._, LO, [QO[0]]),
          hO = null === yO ? -1 : nO(QO[0], yO);
        if (-1 !== hO) {
          if (null !== EO) return ZO(QO[0], EO);
          const OO = DO(QO[0], hO),
            yO = (0, zO.o)(zO._, gO, [QO[0]]),
            kO = null !== (0, zO.o)(zO._, wO, [OO]) ? OO : null === yO ? null : yO[1],
            LO = null === kO ? null : (0, zO.o)(zO._, dO, [kO]);
          if (null !== LO && "" !== LO[1]) return LO[1]
        }
        null !== EO && (null === BO ? BO = EO[0] : null === HO && EO[0] !== BO && (HO = GO(QO[0], EO))), QO = (0, zO.o)(zO._, kO, [OO])
      }
      return null !== (EO = HO) && void 0 !== EO ? EO : null === BO ? "none" : "own"
    }
    const mO = /:(\d+):(\d+)\)?$/;

    function jO(OO, yO) {
      const EO = (0, zO.o)(zO._, mO, [yO]);
      return null === EO ? OO : OO + ":" + EO[1] + ":" + EO[2]
    }

    function sO(OO) {
      const yO = /[^\n]+/g,
        EO = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let kO = null,
        LO = "",
        dO = !1,
        BO = (0, zO.o)(zO._, yO, [OO]);
      for (; null !== BO;) {
        const HO = (0, zO.o)(zO._, EO, [BO[0]]),
          QO = null === HO ? (0, zO.o)(zO._, gO, [BO[0]]) : null,
          hO = null !== QO && null !== (0, zO.o)(zO._, wO, [QO[1]]) && 0 !== nO(QO[1], "wasm:") ? QO[1] : null;
        if (null === kO) null !== HO ? (kO = HO[2], LO = HO[4]) : null !== hO && (kO = "");
        else if (null !== HO) {
          if (dO = !0, "" !== HO[1]) return {
            reader: "inline",
            frame: jO("blob", BO[0])
          };
          if (HO[2] !== kO) {
            const OO = "moz-extension" === HO[3] || "safari-web-extension" === HO[3];
            let yO = "";
            for (let EO = 0; EO < HO[5].length && EO < 20; EO++) yO += HO[5][EO];
            return {
              reader: OO ? HO[3] : HO[2],
              frame: jO("" === yO ? "-" : yO, BO[0])
            }
          }
          if (HO[4] !== LO) return {
            reader: "inline",
            frame: jO("inline", BO[0])
          }
        } else if (null !== hO) {
          const OO = -1 !== nO(BO[0], "userscript") || -1 !== nO(BO[0], ".user.js");
          return {
            reader: OO ? "userscript" : "inline",
            frame: jO(OO ? "userscript" : "eval", BO[0])
          }
        }
        BO = (0, zO.o)(zO._, yO, [OO])
      }
      const HO = dO ? "own" : "unknown";
      return {
        reader: HO,
        frame: HO
      }
    }

    function oO(OO) {
      return (0, kO.i)(tO(sO(OO).reader, OO))
    }

    function iO(OO, yO) {
      return (0, kO.g)(NO(yO), sO(OO).frame)
    }

    function lO(OO, yO) {
      if (null === OO) return null;
      let EO = "";
      for (let kO = nO(OO, "://") + 3; kO < OO.length && "/" !== OO[kO]; kO++) EO += OO[kO];
      return (0, kO.o)(EO, yO)
    }
    const TO = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function uO(OO) {
      let yO = "",
        EO = 0,
        kO = 0;
      for (let LO = 0; LO <= OO.length; LO++)
        if (LO === OO.length || "\n" === OO[LO]) {
          let dO = "";
          for (let yO = kO; yO < LO; yO++) dO += OO[yO];
          if (1 === EO && null !== (0, zO.o)(zO._, TO, [dO])) {
            kO = LO + 1;
            continue
          }
          1 === EO ? EO = 2 : 0 === EO && -1 !== nO(dO, "://") && (EO = 1), yO += dO + "\n", kO = LO + 1
        } return yO
    }

    function qO(OO) {
      const yO = uO(OO);
      return (0, kO.A)(tO(sO(yO).reader, yO))
    }

    function xO(OO, yO) {
      return (0, kO.y)(NO(yO), sO(uO(OO)).frame)
    }

    function NO(OO) {
      if ("string" !== typeof OO || 0 === OO.length) return "-";
      let yO = 2166136261;
      const EO = OO.length < 4096 ? OO.length : 4096;
      for (let LO = 0; LO <= EO; LO++) yO ^= LO === EO ? OO.length : (0, zO.o)(zO.eb, OO, [LO]), yO = yO + (yO << 1) + (yO << 4) + (yO << 7) + (yO << 8) + (yO << 24) >>> 0;
      let kO = "";
      for (let LO = 28; LO >= 0; LO -= 4) kO += "0123456789abcdef" [yO >>> LO & 15];
      return kO
    }
  },
  43161: (OO, yO, EO) => {
    function kO(OO) {
      return "string" !== typeof OO || 2 !== OO.length && ":" !== OO[2] ? null : OO[0] + OO[1]
    }
    EO.d(yO, {
      A: () => JO,
      C: () => BO,
      E: () => RO,
      I: () => DO,
      d: () => UO,
      g: () => pO,
      i: () => vO,
      m: () => jO,
      o: () => oO,
      r: () => dO,
      v: () => nO,
      x: () => zO,
      y: () => mO
    });
    const LO = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function zO(OO) {
      if (function(OO) {
          for (let yO = 0; yO < LO.length; yO++)
            if (OO === LO[yO]) return !0;
          return !1
        }(OO)) return !1;
      const yO = kO(OO);
      return "op" === yO || "ep" === yO || "wi" === yO || "pp" === yO || "fp:call" === OO || "fp:t" === OO
    }

    function nO(OO) {
      return "fp" === kO(OO) && !zO(OO)
    }

    function dO(OO) {
      if ("string" !== typeof OO) return !1;
      return "o" === OO[0] && "p" === OO[1] && (2 === OO.length || ":" === OO[2]) || "fp:call" === OO || "2" === OO || "t" === OO || "a" === OO
    }

    function BO(OO, yO) {
      return `~${function(OO){return OO.length<2?OO:":"===OO[1]?OO[0]:OO[0]+OO[1]}(yO)}~${OO}`
    }
    const HO = 200;

    function QO(OO) {
      let yO = OO.length - 1;
      for (let EO = 0; EO < 2; EO++) {
        const EO = yO;
        for (; yO >= 0 && OO[yO] >= "0" && OO[yO] <= "9";) yO--;
        if (yO < 0 || yO === EO || ":" !== OO[yO]) return -1;
        yO--
      }
      return yO + 1
    }

    function hO(OO) {
      return "unknown" === OO || QO(OO) >= 0
    }

    function VO(OO, yO) {
      return OO[yO] >= "\ud800" && OO[yO] <= "\udbff" && yO + 1 < OO.length && OO[yO + 1] >= "\udc00" && OO[yO + 1] <= "\udfff" ? 2 : 1
    }

    function tO(OO, yO, EO) {
      return 2 === EO ? 4 : OO[yO] <= "\x7f" ? 1 : OO[yO] <= "\u07ff" ? 2 : 3
    }

    function gO(OO, yO, EO) {
      let kO = 0;
      for (; kO < yO;) {
        const yO = VO(OO, kO),
          LO = tO(OO, kO, yO);
        if (LO > EO) break;
        EO -= LO, kO += yO
      }
      return kO
    }

    function wO(OO, yO) {
      let EO = yO + 8;
      if (yO < OO.length && "-" === OO[yO]) EO = yO + 1;
      else
        for (let kO = yO; kO < EO; kO++)
          if (kO >= OO.length || !(OO[kO] >= "0" && OO[kO] <= "9" || OO[kO] >= "a" && OO[kO] <= "f")) return -1;
      return EO < OO.length && " " === OO[EO] ? EO + 1 : -1
    }

    function bO(OO, yO) {
      const EO = wO(OO, yO),
        kO = EO < 0 ? -1 : wO(OO, EO);
      return kO < 0 ? null : {
        script: EO,
        where: kO
      }
    }

    function DO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof OO) return "t";
      const EO = bO(OO, 0);
      if (null === EO || OO.length - EO.where > HO) return "t";
      let kO = "";
      for (let HO = EO.where; HO < OO.length; HO++) kO += OO[HO];
      if (!hO(kO)) return "t";
      let LO = 2;
      for (let HO = 0; HO < OO.length;) {
        const yO = VO(OO, HO);
        LO += tO(OO, HO, yO), HO += yO
      }
      if (LO <= yO) return `t ${OO}`;
      const zO = QO(OO),
        nO = yO - 2 - (OO.length - zO);
      if (nO < EO.where) return "t";
      const dO = gO(OO, zO, nO);
      let BO = "t ";
      for (let HO = 0; HO < dO; HO++) BO += OO[HO];
      for (let HO = zO; HO < OO.length; HO++) BO += OO[HO];
      return BO
    }
    const UO = 62;

    function RO(OO) {
      let yO = "so:";
      const EO = gO(OO, OO.length, UO - yO.length);
      for (let kO = 0; kO < EO; kO++) yO += OO[kO];
      return yO
    }
    const KO = "BABYLON ",
      cO = "DECODE ",
      FO = "BABYLON@ ",
      fO = "BABYLON~ ",
      GO = "BABYLON~@ ",
      ZO = "BABYLON+ ";

    function vO(OO) {
      return RO(KO + OO)
    }

    function JO(OO) {
      return RO(fO + OO)
    }

    function pO(OO, yO) {
      return RO(FO + OO + " " + yO)
    }

    function mO(OO, yO) {
      return RO(GO + OO + " " + yO)
    }

    function jO(OO) {
      return RO(cO + OO)
    }
    const sO = ["1", "2+", "10+", "100+", "1000+"];

    function oO(OO, yO) {
      return RO(ZO + OO + " " + function(OO) {
        return sO[OO >= 1e3 ? 4 : OO >= 100 ? 3 : OO >= 10 ? 2 : OO >= 2 ? 1 : 0]
      }(yO))
    }
  },
  43098: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43083: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43088: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43075: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43092: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);