export const id = 109;
export const ids = [109];
export const modules = {
  7754: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU
    });
    var nU = eU(15),
      FU = eU(22),
      OU = eU(1666),
      pU = eU(1731);
    const KU = 3e4,
      TU = 1e3;

    function wU() {
      return "visible" === document.visibilityState && "inGame" === nU.e.get("gameState") && (0, OU.C)()
    }

    function qU(UU, jU) {
      (0, pU.n)() || function(UU, jU, eU) {
        let nU = 0;
        const FU = setInterval((() => {
          jU() && (nU += TU, nU >= UU && (clearInterval(FU), eU()))
        }), TU)
      }(KU, wU, (() => {
        jU().then((() => {
          UU(`saved for the player after ${KU/1e3} s of play`), (0, pU.z)(), FU.m.Au("chat", {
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
  44441: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => WU,
      f: () => aU,
      g: () => SU,
      k: () => LU
    });
    var nU = eU(7754),
      FU = eU(13028),
      OU = eU(1731),
      pU = eU(7970);
    const KU = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function TU(UU) {
      return Math.round(UU / 100) / 10
    }

    function wU(UU) {
      return UU === pU.Lb.Waiting ? 3e4 : 5e3
    }
    class qU {
      constructor(UU, jU) {
        this.line = UU, this.maxLines = jU, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(UU) {
        this.lines < this.maxLines && (this.lines++, this.line(UU))
      }
      jobSent(UU, jU, eU) {
        if (this.lastJobs.delete(UU), this.lastJobs.set(UU, {
            jobId: jU,
            sentAt: eU,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const nU of this.lastJobs.keys())
            if (!this.staleChunks.has(nU)) {
              this.lastJobs.delete(nU);
              break
            }
      }
      emptied(UU, jU) {
        const eU = this.staleChunks.get(UU);
        void 0 !== eU && (eU.emptiedAt = jU)
      }
      jobBack(UU, jU, eU) {
        const nU = this.lastJobs.get(UU);
        (null === nU || void 0 === nU ? void 0 : nU.jobId) === jU && (nU.receivedAt = eU)
      }
      jobEnded(UU, jU, eU, nU) {
        const FU = this.lastJobs.get(UU);
        (null === FU || void 0 === FU ? void 0 : FU.jobId) === jU && (FU.end = eU, FU.endedAt = nU)
      }
      stale(UU, jU, eU, nU, FU) {
        this.staleSeen++;
        const OU = this.staleChunks.get(UU);
        if (void 0 !== OU && OU.version === jU) return OU.shown = eU, OU.flags = nU, OU.audit = this.audits, void(OU.leftAt = 0);
        void 0 === OU && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(UU, {
          version: jU,
          shown: eU,
          flags: nU,
          since: FU,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(UU, jU, eU, nU) {
        this.lastAudit = {
          checked: UU,
          stale: jU,
          due: eU
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const FU = this.staleSeen === jU && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let OU = 0;
        for (const [pU, KU] of this.staleChunks) KU.audit === this.audits ? KU.reported || nU - KU.since < wU(KU.flags) || OU >= 5 || (OU++, KU.reported = !0, this.staleLine(this.foundLine(pU, KU, nU))) : FU && this.left(pU, KU, nU);
        this.audits++
      }
      left(UU, jU, eU) {
        if (!jU.reported) return void this.staleChunks.delete(UU);
        const nU = this.lastJobs.get(UU);
        return "shown" === (null === nU || void 0 === nU ? void 0 : nU.end) && nU.endedAt >= jU.since ? (this.staleChunks.delete(UU), void this.staleLine(`stale mesh (${UU}) fixed after ${TU(eU-jU.since)} s: job ${nU.jobId} shown`)) : jU.emptiedAt > 0 ? (this.staleChunks.delete(UU), void this.staleLine(`stale mesh (${UU}) fixed after ${TU(eU-jU.since)} s: its old mesh went (all air)`)) : (0 === jU.leftAt && (jU.leftAt = eU), void(eU - jU.leftAt >= 1e4 && (this.staleChunks.delete(UU), this.staleLine(`stale mesh (${UU}) no longer audited for ${TU(eU-jU.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${TU(eU-jU.since)} s ago`))))
      }
      makeRoom() {
        let UU = null,
          jU = 1 / 0;
        for (const [eU, nU] of this.staleChunks) {
          if (nU.audit === this.audits) continue;
          const FU = nU.audit + (nU.reported ? 30 : 0);
          FU < jU && (UU = eU, jU = FU)
        }
        return null !== UU && (this.staleChunks.delete(UU), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(UU) {
        const jU = this.lastAudit;
        if (null === jU) return "";
        let eU = 0;
        for (const FU of this.staleChunks.values()) !FU.reported && UU - FU.since >= wU(FU.flags) && eU++;
        const nU = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${jU.stale} stale, ${jU.due} due of ${jU.checked} chunks${eU>0?`, ${eU} stale unlisted`:""}${nU}`
      }
      foundLine(UU, jU, eU) {
        const nU = Object.keys(KU).filter((UU => 0 !== (jU.flags & pU.Lb[UU]))).map((UU => `, ${KU[UU]}`)),
          FU = jU.shown < 0 ? "no mesh on screen" : `mesh on screen v${jU.shown}`,
          OU = this.lastJobs.get(UU),
          wU = UU => `${TU(eU-UU)} s ago`,
          qU = void 0 === OU ? "no job seen" : `last job ${OU.jobId} sent ${wU(OU.sentAt)}` + (OU.receivedAt > 0 ? `, back ${wU(OU.receivedAt)}` : ", not back") + (null !== OU.end ? `, ${OU.end} ${wU(OU.endedAt)}` : "");
        return `stale mesh (${UU}) for ${TU(eU-jU.since)} s: voxels v${jU.version}, ${FU}${nU.join("")} | ${qU}`
      }
    }
    const uU = 20,
      AU = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let lU = 0;

    function JU(UU) {
      return [...UU].sort(((UU, jU) => UU - jU))
    }
    const WU = [];

    function aU(UU, jU, eU) {
      return `${UU},${jU},${eU}`
    }
    class zU {
      constructor() {
        this.remote = (0, OU.n)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new qU((UU => {
          this.line(UU)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(UU, jU) {
        var eU;
        const nU = null !== (eU = this.pending.get(UU)) && void 0 !== eU ? eU : [];
        nU.push({
          editAt: jU,
          meshJobId: 0
        }), this.pending.set(UU, nU)
      }
      frame(UU) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, UU - this.lastFrameAt)), this.lastFrameAt = UU, this.frames++, UU - this.windowStart >= this.summaryMs && this.summarise(UU)
      }
      sent(UU, jU, eU, nU, FU, OU, pU) {
        this.jobs.set(jU, {
          key: UU,
          sentAt: pU,
          receivedAt: 0,
          ahead: eU,
          inFlight: nU,
          capacity: FU,
          jobMs: 0
        }), this.staleMeshes.jobSent(UU, jU, pU), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, eU), this.maxCapacity = Math.max(this.maxCapacity, FU);
        for (const TU of null !== (KU = this.pending.get(UU)) && void 0 !== KU ? KU : []) {
          var KU;
          OU.includes(TU.meshJobId) || (TU.meshJobId = jU)
        }
      }
      received(UU, jU, eU) {
        const nU = this.jobs.get(UU);
        void 0 !== nU && (this.roundTrips.push(eU - nU.sentAt), nU.receivedAt = eU, nU.jobMs = jU, this.staleMeshes.jobBack(nU.key, UU, eU))
      }
      failed(UU, jU) {
        const eU = this.jobs.get(UU);
        void 0 !== eU && this.staleMeshes.jobEnded(eU.key, UU, "failed", jU), this.jobs.delete(UU)
      }
      reassign(UU, jU, eU, nU) {
        this.staleMeshes.jobEnded(UU, jU, "replaced", nU), this.jobs.delete(jU);
        for (const OU of null !== (FU = this.pending.get(UU)) && void 0 !== FU ? FU : []) {
          var FU;
          OU.meshJobId === jU && (OU.meshJobId = eU)
        }
      }
      applied(UU, jU, eU) {
        this.staleMeshes.jobEnded(UU, jU, "shown", eU);
        const nU = this.jobs.get(jU);
        this.jobs.delete(jU), void 0 !== nU && this.show(UU, nU, eU, (UU => UU.meshJobId === jU))
      }
      emptied(UU, jU, eU) {
        if (this.staleMeshes.emptied(UU, eU), !jU) return;
        const nU = {
          key: UU,
          sentAt: eU,
          receivedAt: eU,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(UU, nU, eU, (() => !0))
      }
      stale(UU, jU, eU, nU, FU) {
        this.staleMeshes.stale(UU, jU, eU, nU, FU)
      }
      audited(UU, jU, eU, nU) {
        this.staleMeshes.audited(UU, jU, eU, nU)
      }
      recordsLost(UU) {
        this.staleMeshes.recordsLost(), this.line(`${UU} core records lost to a full log`)
      }
      line(UU) {
        if (this.remote) {
          if (200 === lU && (lU++, (0, OU.h)("remesh", "line cap (200) reached: no more remesh lines this page")), lU > 200) return;
          lU++
        }(0, OU.h)("remesh", UU)
      }
      show(UU, jU, eU, nU) {
        const FU = this.pending.get(UU);
        if (!FU) return;
        const OU = FU.filter((FU => !nU(FU) || (this.record(UU, FU.editAt, jU, eU), !1)));
        OU.length > 0 ? this.pending.set(UU, OU) : this.pending.delete(UU)
      }
      Hu(UU) {
        this.reported += UU, this === fU && this.reported >= uU && null !== tU && (tU(), tU = null)
      }
      record(UU, jU, eU, nU) {
        const FU = {
          totalMs: nU - jU,
          slotMs: eU.sentAt - jU,
          workerMs: eU.receivedAt - eU.sentAt,
          applyMs: nU - eU.receivedAt,
          ahead: eU.ahead,
          inFlight: eU.inFlight,
          capacity: eU.capacity,
          jobMs: eU.jobMs
        };
        if (this.edits[this.nextEdit] = FU, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(FU.totalMs), this.Hu(1), FU.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const OU = UU => Math.round(UU);
        this.line(`slow edit (${UU}) shown in ${OU(FU.totalMs)} ms: slot ${OU(FU.slotMs)}, worker ${OU(FU.workerMs)} (${FU.ahead} ahead, ${FU.inFlight}/${FU.capacity} in flight; job ${OU(FU.jobMs)}), apply ${OU(FU.applyMs)}`)
      }
      summarise(UU) {
        const jU = (UU - this.windowStart) / 1e3;
        for (const [eU, nU] of this.pending) {
          const jU = nU.filter((jU => UU - jU.editAt <= 1e4));
          this.gaveUp += nU.length - jU.length, this.Hu(nU.length - jU.length), jU.length > 0 ? this.pending.set(eU, jU) : this.pending.delete(eU)
        }
        for (const [eU, nU] of this.jobs) UU - nU.sentAt > (nU.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(eU);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const eU = JU(this.roundTrips),
            nU = JU(this.windowEdits),
            OU = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/jU)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,FU.d)(eU,.5))} max ${Math.round((0,FU.d)(eU,1))} ms | ${nU.length} edits shown, p50 ${Math.round((0,FU.d)(nU,.5))} max ${Math.round((0,FU.d)(nU,1))} ms${OU>0?`, ${OU} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(UU)}`)
        }
        this.windowStart = UU, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const UU = AU.map((UU => {
          const jU = JU(this.edits.map((jU => jU[UU])));
          return `${UU}: p50 ${Math.round((0,FU.d)(jU,.5))} p90 ${Math.round((0,FU.d)(jU,.9))} max ${Math.round((0,FU.d)(jU,1))}`
        }));
        return [`${this.edits.length} edits`, ...UU].join("\n")
      }
      dump() {
        const UU = this.edits.map((UU => AU.map((jU => Math.round(10 * UU[jU]) / 10)).join(",")));
        return [this.stats(), AU.join(","), ...UU].join("\n")
      }
    }
    let fU = null,
      tU = null,
      HU = !1,
      DU = null;

    function RU() {
      return new Promise((UU => {
        null !== fU && fU.reported >= uU ? UU() : tU = UU
      }))
    }

    function LU() {
      const UU = new zU;
      return fU = UU, (0, OU.n)() || ((0, OU.g)("remesh", (() => UU.dump())), (0, OU.b)("remeshStats", (() => {
        console.log(UU.stats())
      })), HU || (HU = !0, (0, nU.e)((jU => {
        UU.line(jU)
      }), RU))), UU
    }

    function SU(UU, jU, eU) {
      var nU;
      null === (nU = DU) || void 0 === nU || nU.edit(UU, jU, eU)
    }
  },
  44449: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => rU,
      g: () => YU,
      h: () => XU,
      k: () => IU,
      m: () => VU,
      o: () => yU,
      s: () => NU
    });
    var nU = eU(44454),
      FU = eU(57),
      OU = eU(8);

    function pU(UU, jU) {
      for (let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; eU + jU.length <= UU.length; eU++) {
        let nU = 0;
        for (; nU < jU.length && UU[eU + nU] === jU[nU];) nU++;
        if (nU === jU.length) return eU
      }
      return -1
    }
    const KU = ["chrome-extension", "extension"],
      TU = ["http", "https", "ws", "wss", "ftp"],
      wU = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      qU = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function uU(UU) {
      const jU = pU("ABCDEFGHIJKLMNOPQRSTUVWXYZ", UU);
      return -1 === jU ? UU : "abcdefghijklmnopqrstuvwxyz" [jU]
    }

    function AU(UU, jU, eU, nU) {
      for (let FU = 0; FU < nU.length; FU++)
        if (eU - jU === nU[FU].length && pU(UU, nU[FU], jU) === jU) return !0;
      return !1
    }

    function lU(UU, jU) {
      const eU = pU(UU, "://");
      if (-1 === eU) return UU;
      let nU = "";
      for (let pU = 0; pU < eU; pU++) nU += uU(UU[pU]);
      const FU = nU + "://";
      let OU = "";
      for (let pU = eU + 3; pU < UU.length && (":" !== UU[pU] || "[" === OU[0]); pU++) OU += uU(UU[pU]);
      if ("" === OU) return FU;
      if (function(UU, jU) {
          for (let eU = pU(UU, jU); - 1 !== eU; eU = pU(UU, jU, eU + 1))
            for (let nU = eU + jU.length; nU < UU.length; nU++) {
              const jU = UU[nU];
              if ("@" === jU) return !0;
              if ("/" === jU || "\n" === jU || " " === jU || "?" === jU || "#" === jU) break
            }
          return !1
        }(jU, UU)) return FU + "-";
      const lU = AU(nU, 0, nU.length, TU);
      if (lU && "[" === OU[0]) return FU + "ip";
      for (let pU = 0; pU < OU.length; pU++)
        if (!((JU = OU[pU]) >= "a" && JU <= "z" || JU >= "0" && JU <= "9" || "." === JU || "-" === JU || "_" === JU)) return FU + "-";
      var JU;
      return AU(nU, 0, nU.length, KU) ? FU + OU : FU + (lU ? function(UU) {
        let jU = UU.length;
        jU > 0 && "." === UU[jU - 1] && jU--;
        let eU = 0,
          nU = -1,
          FU = -1;
        for (let KU = 0; KU < jU; KU++) "." === UU[KU] && (FU = nU, nU = eU, eU = KU + 1);
        let OU = eU < jU;
        for (let KU = eU; KU < jU; KU++) OU = OU && UU[KU] >= "0" && UU[KU] <= "9";
        if (OU || jU - eU > 2 && "0" === UU[eU] && "x" === UU[eU + 1]) return "ip";
        if (-1 === nU || AU(UU, eU, jU, wU)) return "local";
        let pU = "";
        for (let KU = jU - eU === 2 && AU(UU, nU, eU - 1, qU) && -1 !== FU ? FU : nU; KU < jU; KU++) pU += UU[KU];
        return pU
      }(OU) : "-")
    }
    const JU = /[(@\s]([^\s(@]+)$/,
      WU = /:\d/;

    function aU(UU) {
      return "(" === UU || ")" === UU || "@" === UU || "," === UU || " " === UU || "\t" === UU
    }

    function zU(UU, jU) {
      let eU = jU;
      for (; eU > 0 && !aU(UU[eU - 1]);) eU--;
      let nU = jU;
      for (; nU < UU.length && !aU(UU[nU]);) nU++;
      let FU = "";
      for (let OU = eU; OU < nU; OU++) FU += UU[OU];
      return FU
    }
    const fU = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      tU = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      HU = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      DU = ".user.js";
    const RU = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function LU(UU, jU) {
      let eU = "";
      for (let nU = jU.index + jU[0].length; nU < UU.length; nU++) eU += UU[nU];
      return eU
    }

    function SU(UU, jU) {
      return 0 === pU(jU[0], FU.c) ? function(UU, jU) {
        if (function(UU, jU) {
            const eU = "blob:",
              nU = jU.index - 5;
            let FU = 0;
            for (; nU >= 0 && FU < 5 && UU[nU + FU] === eU[FU];) FU++;
            return 5 === FU
          }(UU, jU)) return "blob:" + FU.c;
        const eU = (0, OU.n)(OU.R, RU, [LU(UU, jU)]);
        return FU.c + (null === eU ? "" : eU[1])
      }(UU, jU) : lU(jU[0], UU)
    }

    function cU(UU, jU) {
      let eU = 0;
      for (; eU < fU.length && fU[eU].origin !== jU[0];) eU++;
      if (eU === fU.length) return SU(UU, jU);
      const nU = (0, OU.n)(OU.R, tU, [LU(UU, jU)]),
        FU = null === nU ? "" : function(UU) {
          let jU = UU.length,
            eU = 0;
          for (; eU < DU.length && jU > DU.length && UU[jU - DU.length + eU] === DU[eU];) eU++;
          eU === DU.length && (jU -= DU.length);
          let nU = "",
            FU = !1;
          for (let OU = 0; OU < jU; OU++) {
            let jU = UU[OU];
            "+" === jU ? jU = " " : "%" === jU && (jU = "2" === UU[OU + 1] && "0" === UU[OU + 2] ? " " : "_", OU += 2), -1 !== pU(HU, jU) ? (nU += jU, FU = !1) : FU || (nU += "_", FU = !0)
          }
          return nU
        }(nU[1]);
      return "" === FU ? jU[0] : fU[eU].tag + " " + FU
    }

    function NU(UU, jU) {
      return (0, nU.D)(oU(UU, jU))
    }

    function XU(UU, jU, eU) {
      const OU = (0, FU.e)(UU);
      let KU = 0;
      for (; KU < eU && -1 === pU(OU, jU[KU]);) KU++;
      return (0, nU.k)(oU(OU, KU < eU ? jU[KU] : null))
    }

    function oU(UU, jU) {
      var eU;
      const nU = /[^\n]+/g,
        FU = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        KU = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let TU = null,
        wU = null,
        qU = (0, OU.n)(OU.R, nU, [UU]);
      for (; null !== qU;) {
        const eU = (0, OU.n)(OU.R, FU, [qU[0]]),
          uU = null === jU ? -1 : pU(qU[0], jU);
        if (-1 !== uU) {
          if (null !== eU) return cU(qU[0], eU);
          const UU = zU(qU[0], uU),
            jU = (0, OU.n)(OU.R, JU, [qU[0]]),
            nU = null !== (0, OU.n)(OU.R, WU, [UU]) ? UU : null === jU ? null : jU[1],
            FU = null === nU ? null : (0, OU.n)(OU.R, KU, [nU]);
          if (null !== FU && "" !== FU[1]) return FU[1]
        }
        null !== eU && (null === TU ? TU = eU[0] : null === wU && eU[0] !== TU && (wU = SU(qU[0], eU))), qU = (0, OU.n)(OU.R, nU, [UU])
      }
      return null !== (eU = wU) && void 0 !== eU ? eU : null === TU ? "none" : "own"
    }
    const EU = /:(\d+):(\d+)\)?$/;

    function BU(UU, jU) {
      const eU = (0, OU.n)(OU.R, EU, [jU]);
      return null === eU ? UU : UU + ":" + eU[1] + ":" + eU[2]
    }

    function ZU(UU) {
      const jU = /[^\n]+/g,
        eU = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let nU = null,
        FU = "",
        KU = !1,
        TU = (0, OU.n)(OU.R, jU, [UU]);
      for (; null !== TU;) {
        const wU = (0, OU.n)(OU.R, eU, [TU[0]]),
          qU = null === wU ? (0, OU.n)(OU.R, JU, [TU[0]]) : null,
          uU = null !== qU && null !== (0, OU.n)(OU.R, WU, [qU[1]]) && 0 !== pU(qU[1], "wasm:") ? qU[1] : null;
        if (null === nU) null !== wU ? (nU = wU[2], FU = wU[4]) : null !== uU && (nU = "");
        else if (null !== wU) {
          if (KU = !0, "" !== wU[1]) return {
            reader: "inline",
            frame: BU("blob", TU[0])
          };
          if (wU[2] !== nU) {
            const UU = "moz-extension" === wU[3] || "safari-web-extension" === wU[3];
            let jU = "";
            for (let eU = 0; eU < wU[5].length && eU < 20; eU++) jU += wU[5][eU];
            return {
              reader: UU ? wU[3] : wU[2],
              frame: BU("" === jU ? "-" : jU, TU[0])
            }
          }
          if (wU[4] !== FU) return {
            reader: "inline",
            frame: BU("inline", TU[0])
          }
        } else if (null !== uU) {
          const UU = -1 !== pU(TU[0], "userscript") || -1 !== pU(TU[0], ".user.js");
          return {
            reader: UU ? "userscript" : "inline",
            frame: BU(UU ? "userscript" : "eval", TU[0])
          }
        }
        TU = (0, OU.n)(OU.R, jU, [UU])
      }
      const wU = KU ? "own" : "unknown";
      return {
        reader: wU,
        frame: wU
      }
    }

    function rU(UU) {
      return (0, nU.g)(lU(ZU(UU).reader, UU))
    }

    function YU(UU, jU) {
      return (0, nU.f)(iU(jU), ZU(UU).frame)
    }

    function IU(UU, jU) {
      if (null === UU) return null;
      let eU = "";
      for (let nU = pU(UU, "://") + 3; nU < UU.length && "/" !== UU[nU]; nU++) eU += UU[nU];
      return (0, nU.n)(eU, jU)
    }
    const GU = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function hU(UU) {
      let jU = "",
        eU = 0,
        nU = 0;
      for (let FU = 0; FU <= UU.length; FU++)
        if (FU === UU.length || "\n" === UU[FU]) {
          let KU = "";
          for (let jU = nU; jU < FU; jU++) KU += UU[jU];
          if (1 === eU && null !== (0, OU.n)(OU.R, GU, [KU])) {
            nU = FU + 1;
            continue
          }
          1 === eU ? eU = 2 : 0 === eU && -1 !== pU(KU, "://") && (eU = 1), jU += KU + "\n", nU = FU + 1
        } return jU
    }

    function VU(UU) {
      const jU = hU(UU);
      return (0, nU.A)(lU(ZU(jU).reader, jU))
    }

    function yU(UU, jU) {
      return (0, nU.z)(iU(jU), ZU(hU(UU)).frame)
    }

    function iU(UU) {
      if ("string" !== typeof UU || 0 === UU.length) return "-";
      let jU = 2166136261;
      const eU = UU.length < 4096 ? UU.length : 4096;
      for (let FU = 0; FU <= eU; FU++) jU ^= FU === eU ? UU.length : (0, OU.n)(OU.$, UU, [FU]), jU = jU + (jU << 1) + (jU << 4) + (jU << 7) + (jU << 8) + (jU << 24) >>> 0;
      let nU = "";
      for (let FU = 28; FU >= 0; FU -= 4) nU += "0123456789abcdef" [jU >>> FU & 15];
      return nU
    }
  },
  44454: (UU, jU, eU) => {
    function nU(UU) {
      return "string" !== typeof UU || 2 !== UU.length && ":" !== UU[2] ? null : UU[0] + UU[1]
    }
    eU.d(jU, {
      A: () => XU,
      B: () => TU,
      D: () => tU,
      H: () => zU,
      e: () => fU,
      f: () => oU,
      g: () => NU,
      k: () => BU,
      n: () => rU,
      q: () => KU,
      u: () => pU,
      w: () => OU,
      z: () => EU
    });
    const FU = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function OU(UU) {
      if (function(UU) {
          for (let jU = 0; jU < FU.length; jU++)
            if (UU === FU[jU]) return !0;
          return !1
        }(UU)) return !1;
      const jU = nU(UU);
      return "op" === jU || "ep" === jU || "wi" === jU || "pp" === jU || "fp:call" === UU || "fp:t" === UU
    }

    function pU(UU) {
      return "fp" === nU(UU) && !OU(UU)
    }

    function KU(UU) {
      if ("string" !== typeof UU) return !1;
      return "o" === UU[0] && "p" === UU[1] && (2 === UU.length || ":" === UU[2]) || "fp:call" === UU || "2" === UU || "t" === UU || "a" === UU
    }

    function TU(UU, jU) {
      return `~${function(UU){return UU.length<2?UU:":"===UU[1]?UU[0]:UU[0]+UU[1]}(jU)}~${UU}`
    }
    const wU = 200;

    function qU(UU) {
      let jU = UU.length - 1;
      for (let eU = 0; eU < 2; eU++) {
        const eU = jU;
        for (; jU >= 0 && UU[jU] >= "0" && UU[jU] <= "9";) jU--;
        if (jU < 0 || jU === eU || ":" !== UU[jU]) return -1;
        jU--
      }
      return jU + 1
    }

    function uU(UU) {
      return "unknown" === UU || qU(UU) >= 0
    }

    function AU(UU, jU) {
      return UU[jU] >= "\ud800" && UU[jU] <= "\udbff" && jU + 1 < UU.length && UU[jU + 1] >= "\udc00" && UU[jU + 1] <= "\udfff" ? 2 : 1
    }

    function lU(UU, jU, eU) {
      return 2 === eU ? 4 : UU[jU] <= "\x7f" ? 1 : UU[jU] <= "\u07ff" ? 2 : 3
    }

    function JU(UU, jU, eU) {
      let nU = 0;
      for (; nU < jU;) {
        const jU = AU(UU, nU),
          FU = lU(UU, nU, jU);
        if (FU > eU) break;
        eU -= FU, nU += jU
      }
      return nU
    }

    function WU(UU, jU) {
      let eU = jU + 8;
      if (jU < UU.length && "-" === UU[jU]) eU = jU + 1;
      else
        for (let nU = jU; nU < eU; nU++)
          if (nU >= UU.length || !(UU[nU] >= "0" && UU[nU] <= "9" || UU[nU] >= "a" && UU[nU] <= "f")) return -1;
      return eU < UU.length && " " === UU[eU] ? eU + 1 : -1
    }

    function aU(UU, jU) {
      const eU = WU(UU, jU),
        nU = eU < 0 ? -1 : WU(UU, eU);
      return nU < 0 ? null : {
        script: eU,
        where: nU
      }
    }

    function zU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof UU) return "t";
      const eU = aU(UU, 0);
      if (null === eU || UU.length - eU.where > wU) return "t";
      let nU = "";
      for (let wU = eU.where; wU < UU.length; wU++) nU += UU[wU];
      if (!uU(nU)) return "t";
      let FU = 2;
      for (let wU = 0; wU < UU.length;) {
        const jU = AU(UU, wU);
        FU += lU(UU, wU, jU), wU += jU
      }
      if (FU <= jU) return `t ${UU}`;
      const OU = qU(UU),
        pU = jU - 2 - (UU.length - OU);
      if (pU < eU.where) return "t";
      const KU = JU(UU, OU, pU);
      let TU = "t ";
      for (let wU = 0; wU < KU; wU++) TU += UU[wU];
      for (let wU = OU; wU < UU.length; wU++) TU += UU[wU];
      return TU
    }
    const fU = 62;

    function tU(UU) {
      let jU = "so:";
      const eU = JU(UU, UU.length, fU - jU.length);
      for (let nU = 0; nU < eU; nU++) jU += UU[nU];
      return jU
    }
    const HU = "BABYLON ",
      DU = "DECODE ",
      RU = "BABYLON@ ",
      LU = "BABYLON~ ",
      SU = "BABYLON~@ ",
      cU = "BABYLON+ ";

    function NU(UU) {
      return tU(HU + UU)
    }

    function XU(UU) {
      return tU(LU + UU)
    }

    function oU(UU, jU) {
      return tU(RU + UU + " " + jU)
    }

    function EU(UU, jU) {
      return tU(SU + UU + " " + jU)
    }

    function BU(UU) {
      return tU(DU + UU)
    }
    const ZU = ["1", "2+", "10+", "100+", "1000+"];

    function rU(UU, jU) {
      return tU(cU + UU + " " + function(UU) {
        return ZU[UU >= 1e3 ? 4 : UU >= 100 ? 3 : UU >= 10 ? 2 : UU >= 2 ? 1 : 0]
      }(jU))
    }
  },
  44396: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44380: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44385: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44373: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44390: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);