export const id = 106;
export const ids = [106];
export const modules = {
  7336: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD
    });
    var kD = FD(18),
      sD = FD(22),
      UD = FD(1564),
      xD = FD(1633);
    const dD = 3e4,
      uD = 1e3;

    function pD() {
      return "visible" === document.visibilityState && "inGame" === kD.e.get("gameState") && (0, UD.B)()
    }

    function zD(DD, JD) {
      (0, xD.q)() || function(DD, JD, FD) {
        let kD = 0;
        const sD = setInterval((() => {
          JD() && (kD += uD, kD >= DD && (clearInterval(sD), FD()))
        }), uD)
      }(dD, pD, (() => {
        JD().then((() => {
          DD(`saved for the player after ${dD/1e3} s of play`), (0, xD.y)(), sD.h.zj("chat", {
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
  44127: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      g: () => rD,
      j: () => ID,
      n: () => qD
    });
    var kD = FD(7336),
      sD = FD(12071),
      UD = FD(1633),
      xD = FD(7546);
    const dD = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function uD(DD) {
      return Math.round(DD / 100) / 10
    }

    function pD(DD) {
      return DD === xD.Wb.Waiting ? 3e4 : 5e3
    }
    class zD {
      constructor(DD, JD) {
        this.line = DD, this.maxLines = JD, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(DD) {
        this.lines < this.maxLines && (this.lines++, this.line(DD))
      }
      jobSent(DD, JD, FD) {
        if (this.lastJobs.delete(DD), this.lastJobs.set(DD, {
            jobId: JD,
            sentAt: FD,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const kD of this.lastJobs.keys())
            if (!this.staleChunks.has(kD)) {
              this.lastJobs.delete(kD);
              break
            }
      }
      emptied(DD, JD) {
        const FD = this.staleChunks.get(DD);
        void 0 !== FD && (FD.emptiedAt = JD)
      }
      jobBack(DD, JD, FD) {
        const kD = this.lastJobs.get(DD);
        (null === kD || void 0 === kD ? void 0 : kD.jobId) === JD && (kD.receivedAt = FD)
      }
      jobEnded(DD, JD, FD, kD) {
        const sD = this.lastJobs.get(DD);
        (null === sD || void 0 === sD ? void 0 : sD.jobId) === JD && (sD.end = FD, sD.endedAt = kD)
      }
      stale(DD, JD, FD, kD, sD) {
        this.staleSeen++;
        const UD = this.staleChunks.get(DD);
        if (void 0 !== UD && UD.version === JD) return UD.shown = FD, UD.flags = kD, UD.audit = this.audits, void(UD.leftAt = 0);
        void 0 === UD && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(DD, {
          version: JD,
          shown: FD,
          flags: kD,
          since: sD,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(DD, JD, FD, kD) {
        this.lastAudit = {
          checked: DD,
          stale: JD,
          due: FD
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const sD = this.staleSeen === JD && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let UD = 0;
        for (const [xD, dD] of this.staleChunks) dD.audit === this.audits ? dD.reported || kD - dD.since < pD(dD.flags) || UD >= 5 || (UD++, dD.reported = !0, this.staleLine(this.foundLine(xD, dD, kD))) : sD && this.left(xD, dD, kD);
        this.audits++
      }
      left(DD, JD, FD) {
        if (!JD.reported) return void this.staleChunks.delete(DD);
        const kD = this.lastJobs.get(DD);
        return "shown" === (null === kD || void 0 === kD ? void 0 : kD.end) && kD.endedAt >= JD.since ? (this.staleChunks.delete(DD), void this.staleLine(`stale mesh (${DD}) fixed after ${uD(FD-JD.since)} s: job ${kD.jobId} shown`)) : JD.emptiedAt > 0 ? (this.staleChunks.delete(DD), void this.staleLine(`stale mesh (${DD}) fixed after ${uD(FD-JD.since)} s: its old mesh went (all air)`)) : (0 === JD.leftAt && (JD.leftAt = FD), void(FD - JD.leftAt >= 1e4 && (this.staleChunks.delete(DD), this.staleLine(`stale mesh (${DD}) no longer audited for ${uD(FD-JD.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${uD(FD-JD.since)} s ago`))))
      }
      makeRoom() {
        let DD = null,
          JD = 1 / 0;
        for (const [FD, kD] of this.staleChunks) {
          if (kD.audit === this.audits) continue;
          const sD = kD.audit + (kD.reported ? 30 : 0);
          sD < JD && (DD = FD, JD = sD)
        }
        return null !== DD && (this.staleChunks.delete(DD), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(DD) {
        const JD = this.lastAudit;
        if (null === JD) return "";
        let FD = 0;
        for (const sD of this.staleChunks.values()) !sD.reported && DD - sD.since >= pD(sD.flags) && FD++;
        const kD = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${JD.stale} stale, ${JD.due} due of ${JD.checked} chunks${FD>0?`, ${FD} stale unlisted`:""}${kD}`
      }
      foundLine(DD, JD, FD) {
        const kD = Object.keys(dD).filter((DD => 0 !== (JD.flags & xD.Wb[DD]))).map((DD => `, ${dD[DD]}`)),
          sD = JD.shown < 0 ? "no mesh on screen" : `mesh on screen v${JD.shown}`,
          UD = this.lastJobs.get(DD),
          pD = DD => `${uD(FD-DD)} s ago`,
          zD = void 0 === UD ? "no job seen" : `last job ${UD.jobId} sent ${pD(UD.sentAt)}` + (UD.receivedAt > 0 ? `, back ${pD(UD.receivedAt)}` : ", not back") + (null !== UD.end ? `, ${UD.end} ${pD(UD.endedAt)}` : "");
        return `stale mesh (${DD}) for ${uD(FD-JD.since)} s: voxels v${JD.version}, ${sD}${kD.join("")} | ${zD}`
      }
    }
    const jD = 20,
      tD = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let eD = 0;

    function yD(DD) {
      return [...DD].sort(((DD, JD) => DD - JD))
    }
    const hD = [];

    function rD(DD, JD, FD) {
      return `${DD},${JD},${FD}`
    }
    class GD {
      constructor() {
        this.remote = (0, UD.q)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new zD((DD => {
          this.line(DD)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(DD, JD) {
        var FD;
        const kD = null !== (FD = this.pending.get(DD)) && void 0 !== FD ? FD : [];
        kD.push({
          editAt: JD,
          meshJobId: 0
        }), this.pending.set(DD, kD)
      }
      frame(DD) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, DD - this.lastFrameAt)), this.lastFrameAt = DD, this.frames++, DD - this.windowStart >= this.summaryMs && this.summarise(DD)
      }
      sent(DD, JD, FD, kD, sD, UD, xD) {
        this.jobs.set(JD, {
          key: DD,
          sentAt: xD,
          receivedAt: 0,
          ahead: FD,
          inFlight: kD,
          capacity: sD,
          jobMs: 0
        }), this.staleMeshes.jobSent(DD, JD, xD), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, FD), this.maxCapacity = Math.max(this.maxCapacity, sD);
        for (const uD of null !== (dD = this.pending.get(DD)) && void 0 !== dD ? dD : []) {
          var dD;
          UD.includes(uD.meshJobId) || (uD.meshJobId = JD)
        }
      }
      received(DD, JD, FD) {
        const kD = this.jobs.get(DD);
        void 0 !== kD && (this.roundTrips.push(FD - kD.sentAt), kD.receivedAt = FD, kD.jobMs = JD, this.staleMeshes.jobBack(kD.key, DD, FD))
      }
      failed(DD, JD) {
        const FD = this.jobs.get(DD);
        void 0 !== FD && this.staleMeshes.jobEnded(FD.key, DD, "failed", JD), this.jobs.delete(DD)
      }
      reassign(DD, JD, FD, kD) {
        this.staleMeshes.jobEnded(DD, JD, "replaced", kD), this.jobs.delete(JD);
        for (const UD of null !== (sD = this.pending.get(DD)) && void 0 !== sD ? sD : []) {
          var sD;
          UD.meshJobId === JD && (UD.meshJobId = FD)
        }
      }
      applied(DD, JD, FD) {
        this.staleMeshes.jobEnded(DD, JD, "shown", FD);
        const kD = this.jobs.get(JD);
        this.jobs.delete(JD), void 0 !== kD && this.show(DD, kD, FD, (DD => DD.meshJobId === JD))
      }
      emptied(DD, JD, FD) {
        if (this.staleMeshes.emptied(DD, FD), !JD) return;
        const kD = {
          key: DD,
          sentAt: FD,
          receivedAt: FD,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(DD, kD, FD, (() => !0))
      }
      stale(DD, JD, FD, kD, sD) {
        this.staleMeshes.stale(DD, JD, FD, kD, sD)
      }
      audited(DD, JD, FD, kD) {
        this.staleMeshes.audited(DD, JD, FD, kD)
      }
      recordsLost(DD) {
        this.staleMeshes.recordsLost(), this.line(`${DD} core records lost to a full log`)
      }
      line(DD) {
        if (this.remote) {
          if (200 === eD && (eD++, (0, UD.h)("remesh", "line cap (200) reached: no more remesh lines this page")), eD > 200) return;
          eD++
        }(0, UD.h)("remesh", DD)
      }
      show(DD, JD, FD, kD) {
        const sD = this.pending.get(DD);
        if (!sD) return;
        const UD = sD.filter((sD => !kD(sD) || (this.record(DD, sD.editAt, JD, FD), !1)));
        UD.length > 0 ? this.pending.set(DD, UD) : this.pending.delete(DD)
      }
      Bj(DD) {
        this.reported += DD, this === BD && this.reported >= jD && null !== LD && (LD(), LD = null)
      }
      record(DD, JD, FD, kD) {
        const sD = {
          totalMs: kD - JD,
          slotMs: FD.sentAt - JD,
          workerMs: FD.receivedAt - FD.sentAt,
          applyMs: kD - FD.receivedAt,
          ahead: FD.ahead,
          inFlight: FD.inFlight,
          capacity: FD.capacity,
          jobMs: FD.jobMs
        };
        if (this.edits[this.nextEdit] = sD, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(sD.totalMs), this.Bj(1), sD.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const UD = DD => Math.round(DD);
        this.line(`slow edit (${DD}) shown in ${UD(sD.totalMs)} ms: slot ${UD(sD.slotMs)}, worker ${UD(sD.workerMs)} (${sD.ahead} ahead, ${sD.inFlight}/${sD.capacity} in flight; job ${UD(sD.jobMs)}), apply ${UD(sD.applyMs)}`)
      }
      summarise(DD) {
        const JD = (DD - this.windowStart) / 1e3;
        for (const [FD, kD] of this.pending) {
          const JD = kD.filter((JD => DD - JD.editAt <= 1e4));
          this.gaveUp += kD.length - JD.length, this.Bj(kD.length - JD.length), JD.length > 0 ? this.pending.set(FD, JD) : this.pending.delete(FD)
        }
        for (const [FD, kD] of this.jobs) DD - kD.sentAt > (kD.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(FD);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const FD = yD(this.roundTrips),
            kD = yD(this.windowEdits),
            UD = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/JD)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,sD.h)(FD,.5))} max ${Math.round((0,sD.h)(FD,1))} ms | ${kD.length} edits shown, p50 ${Math.round((0,sD.h)(kD,.5))} max ${Math.round((0,sD.h)(kD,1))} ms${UD>0?`, ${UD} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(DD)}`)
        }
        this.windowStart = DD, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const DD = tD.map((DD => {
          const JD = yD(this.edits.map((JD => JD[DD])));
          return `${DD}: p50 ${Math.round((0,sD.h)(JD,.5))} p90 ${Math.round((0,sD.h)(JD,.9))} max ${Math.round((0,sD.h)(JD,1))}`
        }));
        return [`${this.edits.length} edits`, ...DD].join("\n")
      }
      dump() {
        const DD = this.edits.map((DD => tD.map((JD => Math.round(10 * DD[JD]) / 10)).join(",")));
        return [this.stats(), tD.join(","), ...DD].join("\n")
      }
    }
    let BD = null,
      LD = null,
      SD = !1,
      fD = null;

    function nD() {
      return new Promise((DD => {
        null !== BD && BD.reported >= jD ? DD() : LD = DD
      }))
    }

    function qD() {
      const DD = new GD;
      return BD = DD, (0, UD.q)() || ((0, UD.e)("remesh", (() => DD.dump())), (0, UD.b)("remeshStats", (() => {
        console.log(DD.stats())
      })), SD || (SD = !0, (0, kD.e)((JD => {
        DD.line(JD)
      }), nD))), DD
    }

    function ID(DD, JD, FD) {
      var kD;
      null === (kD = fD) || void 0 === kD || kD.edit(DD, JD, FD)
    }
  },
  44137: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => mD,
      f: () => KD,
      i: () => ZD,
      k: () => ED,
      m: () => ND,
      p: () => aD,
      t: () => CD
    });
    var kD = FD(44145),
      sD = FD(39),
      UD = FD(10);

    function xD(DD, JD) {
      for (let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; FD + JD.length <= DD.length; FD++) {
        let kD = 0;
        for (; kD < JD.length && DD[FD + kD] === JD[kD];) kD++;
        if (kD === JD.length) return FD
      }
      return -1
    }
    const dD = ["chrome-extension", "extension"],
      uD = ["http", "https", "ws", "wss", "ftp"],
      pD = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      zD = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function jD(DD) {
      const JD = xD("ABCDEFGHIJKLMNOPQRSTUVWXYZ", DD);
      return -1 === JD ? DD : "abcdefghijklmnopqrstuvwxyz" [JD]
    }

    function tD(DD, JD, FD, kD) {
      for (let sD = 0; sD < kD.length; sD++)
        if (FD - JD === kD[sD].length && xD(DD, kD[sD], JD) === JD) return !0;
      return !1
    }

    function eD(DD, JD) {
      const FD = xD(DD, "://");
      if (-1 === FD) return DD;
      let kD = "";
      for (let xD = 0; xD < FD; xD++) kD += jD(DD[xD]);
      const sD = kD + "://";
      let UD = "";
      for (let xD = FD + 3; xD < DD.length && (":" !== DD[xD] || "[" === UD[0]); xD++) UD += jD(DD[xD]);
      if ("" === UD) return sD;
      if (function(DD, JD) {
          for (let FD = xD(DD, JD); - 1 !== FD; FD = xD(DD, JD, FD + 1))
            for (let kD = FD + JD.length; kD < DD.length; kD++) {
              const JD = DD[kD];
              if ("@" === JD) return !0;
              if ("/" === JD || "\n" === JD || " " === JD || "?" === JD || "#" === JD) break
            }
          return !1
        }(JD, DD)) return sD + "-";
      const eD = tD(kD, 0, kD.length, uD);
      if (eD && "[" === UD[0]) return sD + "ip";
      for (let xD = 0; xD < UD.length; xD++)
        if (!((yD = UD[xD]) >= "a" && yD <= "z" || yD >= "0" && yD <= "9" || "." === yD || "-" === yD || "_" === yD)) return sD + "-";
      var yD;
      return tD(kD, 0, kD.length, dD) ? sD + UD : sD + (eD ? function(DD) {
        let JD = DD.length;
        JD > 0 && "." === DD[JD - 1] && JD--;
        let FD = 0,
          kD = -1,
          sD = -1;
        for (let dD = 0; dD < JD; dD++) "." === DD[dD] && (sD = kD, kD = FD, FD = dD + 1);
        let UD = FD < JD;
        for (let dD = FD; dD < JD; dD++) UD = UD && DD[dD] >= "0" && DD[dD] <= "9";
        if (UD || JD - FD > 2 && "0" === DD[FD] && "x" === DD[FD + 1]) return "ip";
        if (-1 === kD || tD(DD, FD, JD, pD)) return "local";
        let xD = "";
        for (let dD = JD - FD === 2 && tD(DD, kD, FD - 1, zD) && -1 !== sD ? sD : kD; dD < JD; dD++) xD += DD[dD];
        return xD
      }(UD) : "-")
    }
    const yD = /[(@\s]([^\s(@]+)$/,
      hD = /:\d/;

    function rD(DD) {
      return "(" === DD || ")" === DD || "@" === DD || "," === DD || " " === DD || "\t" === DD
    }

    function GD(DD, JD) {
      let FD = JD;
      for (; FD > 0 && !rD(DD[FD - 1]);) FD--;
      let kD = JD;
      for (; kD < DD.length && !rD(DD[kD]);) kD++;
      let sD = "";
      for (let UD = FD; UD < kD; UD++) sD += DD[UD];
      return sD
    }
    const BD = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      LD = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      SD = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      fD = ".user.js";
    const nD = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function qD(DD, JD) {
      let FD = "";
      for (let kD = JD.index + JD[0].length; kD < DD.length; kD++) FD += DD[kD];
      return FD
    }

    function ID(DD, JD) {
      return 0 === xD(JD[0], sD.e) ? function(DD, JD) {
        if (function(DD, JD) {
            const FD = "blob:",
              kD = JD.index - 5;
            let sD = 0;
            for (; kD >= 0 && sD < 5 && DD[kD + sD] === FD[sD];) sD++;
            return 5 === sD
          }(DD, JD)) return "blob:" + sD.e;
        const FD = (0, UD.l)(UD.X, nD, [qD(DD, JD)]);
        return sD.e + (null === FD ? "" : FD[1])
      }(DD, JD) : eD(JD[0], DD)
    }

    function cD(DD, JD) {
      let FD = 0;
      for (; FD < BD.length && BD[FD].origin !== JD[0];) FD++;
      if (FD === BD.length) return ID(DD, JD);
      const kD = (0, UD.l)(UD.X, LD, [qD(DD, JD)]),
        sD = null === kD ? "" : function(DD) {
          let JD = DD.length,
            FD = 0;
          for (; FD < fD.length && JD > fD.length && DD[JD - fD.length + FD] === fD[FD];) FD++;
          FD === fD.length && (JD -= fD.length);
          let kD = "",
            sD = !1;
          for (let UD = 0; UD < JD; UD++) {
            let JD = DD[UD];
            "+" === JD ? JD = " " : "%" === JD && (JD = "2" === DD[UD + 1] && "0" === DD[UD + 2] ? " " : "_", UD += 2), -1 !== xD(SD, JD) ? (kD += JD, sD = !1) : sD || (kD += "_", sD = !0)
          }
          return kD
        }(kD[1]);
      return "" === sD ? JD[0] : BD[FD].tag + " " + sD
    }

    function CD(DD, JD) {
      return (0, kD.B)(VD(DD, JD))
    }

    function ZD(DD, JD, FD) {
      const UD = (0, sD.i)(DD);
      let dD = 0;
      for (; dD < FD && -1 === xD(UD, JD[dD]);) dD++;
      return (0, kD.k)(VD(UD, dD < FD ? JD[dD] : null))
    }

    function VD(DD, JD) {
      var FD;
      const kD = /[^\n]+/g,
        sD = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        dD = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let uD = null,
        pD = null,
        zD = (0, UD.l)(UD.X, kD, [DD]);
      for (; null !== zD;) {
        const FD = (0, UD.l)(UD.X, sD, [zD[0]]),
          jD = null === JD ? -1 : xD(zD[0], JD);
        if (-1 !== jD) {
          if (null !== FD) return cD(zD[0], FD);
          const DD = GD(zD[0], jD),
            JD = (0, UD.l)(UD.X, yD, [zD[0]]),
            kD = null !== (0, UD.l)(UD.X, hD, [DD]) ? DD : null === JD ? null : JD[1],
            sD = null === kD ? null : (0, UD.l)(UD.X, dD, [kD]);
          if (null !== sD && "" !== sD[1]) return sD[1]
        }
        null !== FD && (null === uD ? uD = FD[0] : null === pD && FD[0] !== uD && (pD = ID(zD[0], FD))), zD = (0, UD.l)(UD.X, kD, [DD])
      }
      return null !== (FD = pD) && void 0 !== FD ? FD : null === uD ? "none" : "own"
    }
    const bD = /:(\d+):(\d+)\)?$/;

    function TD(DD, JD) {
      const FD = (0, UD.l)(UD.X, bD, [JD]);
      return null === FD ? DD : DD + ":" + FD[1] + ":" + FD[2]
    }

    function iD(DD) {
      const JD = /[^\n]+/g,
        FD = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let kD = null,
        sD = "",
        dD = !1,
        uD = (0, UD.l)(UD.X, JD, [DD]);
      for (; null !== uD;) {
        const pD = (0, UD.l)(UD.X, FD, [uD[0]]),
          zD = null === pD ? (0, UD.l)(UD.X, yD, [uD[0]]) : null,
          jD = null !== zD && null !== (0, UD.l)(UD.X, hD, [zD[1]]) && 0 !== xD(zD[1], "wasm:") ? zD[1] : null;
        if (null === kD) null !== pD ? (kD = pD[2], sD = pD[4]) : null !== jD && (kD = "");
        else if (null !== pD) {
          if (dD = !0, "" !== pD[1]) return {
            reader: "inline",
            frame: TD("blob", uD[0])
          };
          if (pD[2] !== kD) {
            const DD = "moz-extension" === pD[3] || "safari-web-extension" === pD[3];
            let JD = "";
            for (let FD = 0; FD < pD[5].length && FD < 20; FD++) JD += pD[5][FD];
            return {
              reader: DD ? pD[3] : pD[2],
              frame: TD("" === JD ? "-" : JD, uD[0])
            }
          }
          if (pD[4] !== sD) return {
            reader: "inline",
            frame: TD("inline", uD[0])
          }
        } else if (null !== jD) {
          const DD = -1 !== xD(uD[0], "userscript") || -1 !== xD(uD[0], ".user.js");
          return {
            reader: DD ? "userscript" : "inline",
            frame: TD(DD ? "userscript" : "eval", uD[0])
          }
        }
        uD = (0, UD.l)(UD.X, JD, [DD])
      }
      const pD = dD ? "own" : "unknown";
      return {
        reader: pD,
        frame: pD
      }
    }

    function mD(DD) {
      return (0, kD.g)(eD(iD(DD).reader, DD))
    }

    function KD(DD, JD) {
      return (0, kD.e)(RD(JD), iD(DD).frame)
    }

    function ED(DD, JD) {
      if (null === DD) return null;
      let FD = "";
      for (let kD = xD(DD, "://") + 3; kD < DD.length && "/" !== DD[kD]; kD++) FD += DD[kD];
      return (0, kD.o)(FD, JD)
    }
    const YD = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function MD(DD) {
      let JD = "",
        FD = 0,
        kD = 0;
      for (let sD = 0; sD <= DD.length; sD++)
        if (sD === DD.length || "\n" === DD[sD]) {
          let dD = "";
          for (let JD = kD; JD < sD; JD++) dD += DD[JD];
          if (1 === FD && null !== (0, UD.l)(UD.X, YD, [dD])) {
            kD = sD + 1;
            continue
          }
          1 === FD ? FD = 2 : 0 === FD && -1 !== xD(dD, "://") && (FD = 1), JD += dD + "\n", kD = sD + 1
        } return JD
    }

    function ND(DD) {
      const JD = MD(DD);
      return (0, kD.y)(eD(iD(JD).reader, JD))
    }

    function aD(DD, JD) {
      return (0, kD.x)(RD(JD), iD(MD(DD)).frame)
    }

    function RD(DD) {
      if ("string" !== typeof DD || 0 === DD.length) return "-";
      let JD = 2166136261;
      const FD = DD.length < 4096 ? DD.length : 4096;
      for (let sD = 0; sD <= FD; sD++) JD ^= sD === FD ? DD.length : (0, UD.l)(UD.gb, DD, [sD]), JD = JD + (JD << 1) + (JD << 4) + (JD << 7) + (JD << 8) + (JD << 24) >>> 0;
      let kD = "";
      for (let sD = 28; sD >= 0; sD -= 4) kD += "0123456789abcdef" [JD >>> sD & 15];
      return kD
    }
  },
  44145: (DD, JD, FD) => {
    function kD(DD) {
      return "string" !== typeof DD || 2 !== DD.length && ":" !== DD[2] ? null : DD[0] + DD[1]
    }
    FD.d(JD, {
      B: () => LD,
      D: () => GD,
      d: () => BD,
      e: () => VD,
      g: () => CD,
      k: () => TD,
      o: () => mD,
      p: () => dD,
      q: () => xD,
      t: () => UD,
      x: () => bD,
      y: () => ZD,
      z: () => uD
    });
    const sD = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function UD(DD) {
      if (function(DD) {
          for (let JD = 0; JD < sD.length; JD++)
            if (DD === sD[JD]) return !0;
          return !1
        }(DD)) return !1;
      const JD = kD(DD);
      return "op" === JD || "ep" === JD || "wi" === JD || "pp" === JD || "fp:call" === DD || "fp:t" === DD
    }

    function xD(DD) {
      return "fp" === kD(DD) && !UD(DD)
    }

    function dD(DD) {
      if ("string" !== typeof DD) return !1;
      return "o" === DD[0] && "p" === DD[1] && (2 === DD.length || ":" === DD[2]) || "fp:call" === DD || "2" === DD || "t" === DD || "a" === DD
    }

    function uD(DD, JD) {
      return `~${function(DD){return DD.length<2?DD:":"===DD[1]?DD[0]:DD[0]+DD[1]}(JD)}~${DD}`
    }
    const pD = 200;

    function zD(DD) {
      let JD = DD.length - 1;
      for (let FD = 0; FD < 2; FD++) {
        const FD = JD;
        for (; JD >= 0 && DD[JD] >= "0" && DD[JD] <= "9";) JD--;
        if (JD < 0 || JD === FD || ":" !== DD[JD]) return -1;
        JD--
      }
      return JD + 1
    }

    function jD(DD) {
      return "unknown" === DD || zD(DD) >= 0
    }

    function tD(DD, JD) {
      return DD[JD] >= "\ud800" && DD[JD] <= "\udbff" && JD + 1 < DD.length && DD[JD + 1] >= "\udc00" && DD[JD + 1] <= "\udfff" ? 2 : 1
    }

    function eD(DD, JD, FD) {
      return 2 === FD ? 4 : DD[JD] <= "\x7f" ? 1 : DD[JD] <= "\u07ff" ? 2 : 3
    }

    function yD(DD, JD, FD) {
      let kD = 0;
      for (; kD < JD;) {
        const JD = tD(DD, kD),
          sD = eD(DD, kD, JD);
        if (sD > FD) break;
        FD -= sD, kD += JD
      }
      return kD
    }

    function hD(DD, JD) {
      let FD = JD + 8;
      if (JD < DD.length && "-" === DD[JD]) FD = JD + 1;
      else
        for (let kD = JD; kD < FD; kD++)
          if (kD >= DD.length || !(DD[kD] >= "0" && DD[kD] <= "9" || DD[kD] >= "a" && DD[kD] <= "f")) return -1;
      return FD < DD.length && " " === DD[FD] ? FD + 1 : -1
    }

    function rD(DD, JD) {
      const FD = hD(DD, JD),
        kD = FD < 0 ? -1 : hD(DD, FD);
      return kD < 0 ? null : {
        script: FD,
        where: kD
      }
    }

    function GD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof DD) return "t";
      const FD = rD(DD, 0);
      if (null === FD || DD.length - FD.where > pD) return "t";
      let kD = "";
      for (let pD = FD.where; pD < DD.length; pD++) kD += DD[pD];
      if (!jD(kD)) return "t";
      let sD = 2;
      for (let pD = 0; pD < DD.length;) {
        const JD = tD(DD, pD);
        sD += eD(DD, pD, JD), pD += JD
      }
      if (sD <= JD) return `t ${DD}`;
      const UD = zD(DD),
        xD = JD - 2 - (DD.length - UD);
      if (xD < FD.where) return "t";
      const dD = yD(DD, UD, xD);
      let uD = "t ";
      for (let pD = 0; pD < dD; pD++) uD += DD[pD];
      for (let pD = UD; pD < DD.length; pD++) uD += DD[pD];
      return uD
    }
    const BD = 62;

    function LD(DD) {
      let JD = "so:";
      const FD = yD(DD, DD.length, BD - JD.length);
      for (let kD = 0; kD < FD; kD++) JD += DD[kD];
      return JD
    }
    const SD = "BABYLON ",
      fD = "DECODE ",
      nD = "BABYLON@ ",
      qD = "BABYLON~ ",
      ID = "BABYLON~@ ",
      cD = "BABYLON+ ";

    function CD(DD) {
      return LD(SD + DD)
    }

    function ZD(DD) {
      return LD(qD + DD)
    }

    function VD(DD, JD) {
      return LD(nD + DD + " " + JD)
    }

    function bD(DD, JD) {
      return LD(ID + DD + " " + JD)
    }

    function TD(DD) {
      return LD(fD + DD)
    }
    const iD = ["1", "2+", "10+", "100+", "1000+"];

    function mD(DD, JD) {
      return LD(cD + DD + " " + function(DD) {
        return iD[DD >= 1e3 ? 4 : DD >= 100 ? 3 : DD >= 10 ? 2 : DD >= 2 ? 1 : 0]
      }(JD))
    }
  },
  44087: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44076: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44078: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44070: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44081: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);