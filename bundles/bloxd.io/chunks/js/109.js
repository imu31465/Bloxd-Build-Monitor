export const id = 109;
export const ids = [109];
export const modules = {
  7607: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk
    });
    var rk = jk(21),
      Yk = jk(29),
      Qk = jk(1650),
      wk = jk(1720);
    const Tk = 3e4,
      ck = 1e3;

    function yk() {
      return "visible" === document.visibilityState && "inGame" === rk.c.get("gameState") && (0, Qk.A)()
    }

    function Uk(kk, Rk) {
      (0, wk.v)() || function(kk, Rk, jk) {
        let rk = 0;
        const Yk = setInterval((() => {
          Rk() && (rk += ck, rk >= kk && (clearInterval(Yk), jk()))
        }), ck)
      }(Tk, yk, (() => {
        Rk().then((() => {
          kk(`saved for the player after ${Tk/1e3} s of play`), (0, wk.H)(), Yk.l.EA("chat", {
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
  44202: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Lk,
      e: () => Dk,
      h: () => nk,
      l: () => qk
    });
    var rk = jk(7607),
      Yk = jk(12726),
      Qk = jk(1720),
      wk = jk(7802);
    const Tk = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function ck(kk) {
      return Math.round(kk / 100) / 10
    }

    function yk(kk) {
      return kk === wk.Wb.Waiting ? 3e4 : 5e3
    }
    class Uk {
      constructor(kk, Rk) {
        this.line = kk, this.maxLines = Rk, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(kk) {
        this.lines < this.maxLines && (this.lines++, this.line(kk))
      }
      jobSent(kk, Rk, jk) {
        if (this.lastJobs.delete(kk), this.lastJobs.set(kk, {
            jobId: Rk,
            sentAt: jk,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const rk of this.lastJobs.keys())
            if (!this.staleChunks.has(rk)) {
              this.lastJobs.delete(rk);
              break
            }
      }
      emptied(kk, Rk) {
        const jk = this.staleChunks.get(kk);
        void 0 !== jk && (jk.emptiedAt = Rk)
      }
      jobBack(kk, Rk, jk) {
        const rk = this.lastJobs.get(kk);
        (null === rk || void 0 === rk ? void 0 : rk.jobId) === Rk && (rk.receivedAt = jk)
      }
      jobEnded(kk, Rk, jk, rk) {
        const Yk = this.lastJobs.get(kk);
        (null === Yk || void 0 === Yk ? void 0 : Yk.jobId) === Rk && (Yk.end = jk, Yk.endedAt = rk)
      }
      stale(kk, Rk, jk, rk, Yk) {
        this.staleSeen++;
        const Qk = this.staleChunks.get(kk);
        if (void 0 !== Qk && Qk.version === Rk) return Qk.shown = jk, Qk.flags = rk, Qk.audit = this.audits, void(Qk.leftAt = 0);
        void 0 === Qk && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(kk, {
          version: Rk,
          shown: jk,
          flags: rk,
          since: Yk,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(kk, Rk, jk, rk) {
        this.lastAudit = {
          checked: kk,
          stale: Rk,
          due: jk
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const Yk = this.staleSeen === Rk && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let Qk = 0;
        for (const [wk, Tk] of this.staleChunks) Tk.audit === this.audits ? Tk.reported || rk - Tk.since < yk(Tk.flags) || Qk >= 5 || (Qk++, Tk.reported = !0, this.staleLine(this.foundLine(wk, Tk, rk))) : Yk && this.left(wk, Tk, rk);
        this.audits++
      }
      left(kk, Rk, jk) {
        if (!Rk.reported) return void this.staleChunks.delete(kk);
        const rk = this.lastJobs.get(kk);
        return "shown" === (null === rk || void 0 === rk ? void 0 : rk.end) && rk.endedAt >= Rk.since ? (this.staleChunks.delete(kk), void this.staleLine(`stale mesh (${kk}) fixed after ${ck(jk-Rk.since)} s: job ${rk.jobId} shown`)) : Rk.emptiedAt > 0 ? (this.staleChunks.delete(kk), void this.staleLine(`stale mesh (${kk}) fixed after ${ck(jk-Rk.since)} s: its old mesh went (all air)`)) : (0 === Rk.leftAt && (Rk.leftAt = jk), void(jk - Rk.leftAt >= 1e4 && (this.staleChunks.delete(kk), this.staleLine(`stale mesh (${kk}) no longer audited for ${ck(jk-Rk.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${ck(jk-Rk.since)} s ago`))))
      }
      makeRoom() {
        let kk = null,
          Rk = 1 / 0;
        for (const [jk, rk] of this.staleChunks) {
          if (rk.audit === this.audits) continue;
          const Yk = rk.audit + (rk.reported ? 30 : 0);
          Yk < Rk && (kk = jk, Rk = Yk)
        }
        return null !== kk && (this.staleChunks.delete(kk), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(kk) {
        const Rk = this.lastAudit;
        if (null === Rk) return "";
        let jk = 0;
        for (const Yk of this.staleChunks.values()) !Yk.reported && kk - Yk.since >= yk(Yk.flags) && jk++;
        const rk = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${Rk.stale} stale, ${Rk.due} due of ${Rk.checked} chunks${jk>0?`, ${jk} stale unlisted`:""}${rk}`
      }
      foundLine(kk, Rk, jk) {
        const rk = Object.keys(Tk).filter((kk => 0 !== (Rk.flags & wk.Wb[kk]))).map((kk => `, ${Tk[kk]}`)),
          Yk = Rk.shown < 0 ? "no mesh on screen" : `mesh on screen v${Rk.shown}`,
          Qk = this.lastJobs.get(kk),
          yk = kk => `${ck(jk-kk)} s ago`,
          Uk = void 0 === Qk ? "no job seen" : `last job ${Qk.jobId} sent ${yk(Qk.sentAt)}` + (Qk.receivedAt > 0 ? `, back ${yk(Qk.receivedAt)}` : ", not back") + (null !== Qk.end ? `, ${Qk.end} ${yk(Qk.endedAt)}` : "");
        return `stale mesh (${kk}) for ${ck(jk-Rk.since)} s: voxels v${Rk.version}, ${Yk}${rk.join("")} | ${Uk}`
      }
    }
    const Ak = 20,
      Ck = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Ek = 0;

    function Gk(kk) {
      return [...kk].sort(((kk, Rk) => kk - Rk))
    }
    const Lk = [];

    function Dk(kk, Rk, jk) {
      return `${kk},${Rk},${jk}`
    }
    class bk {
      constructor() {
        this.remote = (0, Qk.v)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Uk((kk => {
          this.line(kk)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(kk, Rk) {
        var jk;
        const rk = null !== (jk = this.pending.get(kk)) && void 0 !== jk ? jk : [];
        rk.push({
          editAt: Rk,
          meshJobId: 0
        }), this.pending.set(kk, rk)
      }
      frame(kk) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, kk - this.lastFrameAt)), this.lastFrameAt = kk, this.frames++, kk - this.windowStart >= this.summaryMs && this.summarise(kk)
      }
      sent(kk, Rk, jk, rk, Yk, Qk, wk) {
        this.jobs.set(Rk, {
          key: kk,
          sentAt: wk,
          receivedAt: 0,
          ahead: jk,
          inFlight: rk,
          capacity: Yk,
          jobMs: 0
        }), this.staleMeshes.jobSent(kk, Rk, wk), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, jk), this.maxCapacity = Math.max(this.maxCapacity, Yk);
        for (const ck of null !== (Tk = this.pending.get(kk)) && void 0 !== Tk ? Tk : []) {
          var Tk;
          Qk.includes(ck.meshJobId) || (ck.meshJobId = Rk)
        }
      }
      received(kk, Rk, jk) {
        const rk = this.jobs.get(kk);
        void 0 !== rk && (this.roundTrips.push(jk - rk.sentAt), rk.receivedAt = jk, rk.jobMs = Rk, this.staleMeshes.jobBack(rk.key, kk, jk))
      }
      failed(kk, Rk) {
        const jk = this.jobs.get(kk);
        void 0 !== jk && this.staleMeshes.jobEnded(jk.key, kk, "failed", Rk), this.jobs.delete(kk)
      }
      reassign(kk, Rk, jk, rk) {
        this.staleMeshes.jobEnded(kk, Rk, "replaced", rk), this.jobs.delete(Rk);
        for (const Qk of null !== (Yk = this.pending.get(kk)) && void 0 !== Yk ? Yk : []) {
          var Yk;
          Qk.meshJobId === Rk && (Qk.meshJobId = jk)
        }
      }
      applied(kk, Rk, jk) {
        this.staleMeshes.jobEnded(kk, Rk, "shown", jk);
        const rk = this.jobs.get(Rk);
        this.jobs.delete(Rk), void 0 !== rk && this.show(kk, rk, jk, (kk => kk.meshJobId === Rk))
      }
      emptied(kk, Rk, jk) {
        if (this.staleMeshes.emptied(kk, jk), !Rk) return;
        const rk = {
          key: kk,
          sentAt: jk,
          receivedAt: jk,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(kk, rk, jk, (() => !0))
      }
      stale(kk, Rk, jk, rk, Yk) {
        this.staleMeshes.stale(kk, Rk, jk, rk, Yk)
      }
      audited(kk, Rk, jk, rk) {
        this.staleMeshes.audited(kk, Rk, jk, rk)
      }
      recordsLost(kk) {
        this.staleMeshes.recordsLost(), this.line(`${kk} core records lost to a full log`)
      }
      line(kk) {
        if (this.remote) {
          if (200 === Ek && (Ek++, (0, Qk.k)("remesh", "line cap (200) reached: no more remesh lines this page")), Ek > 200) return;
          Ek++
        }(0, Qk.k)("remesh", kk)
      }
      show(kk, Rk, jk, rk) {
        const Yk = this.pending.get(kk);
        if (!Yk) return;
        const Qk = Yk.filter((Yk => !rk(Yk) || (this.record(kk, Yk.editAt, Rk, jk), !1)));
        Qk.length > 0 ? this.pending.set(kk, Qk) : this.pending.delete(kk)
      }
      lA(kk) {
        this.reported += kk, this === Bk && this.reported >= Ak && null !== Ik && (Ik(), Ik = null)
      }
      record(kk, Rk, jk, rk) {
        const Yk = {
          totalMs: rk - Rk,
          slotMs: jk.sentAt - Rk,
          workerMs: jk.receivedAt - jk.sentAt,
          applyMs: rk - jk.receivedAt,
          ahead: jk.ahead,
          inFlight: jk.inFlight,
          capacity: jk.capacity,
          jobMs: jk.jobMs
        };
        if (this.edits[this.nextEdit] = Yk, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Yk.totalMs), this.lA(1), Yk.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const Qk = kk => Math.round(kk);
        this.line(`slow edit (${kk}) shown in ${Qk(Yk.totalMs)} ms: slot ${Qk(Yk.slotMs)}, worker ${Qk(Yk.workerMs)} (${Yk.ahead} ahead, ${Yk.inFlight}/${Yk.capacity} in flight; job ${Qk(Yk.jobMs)}), apply ${Qk(Yk.applyMs)}`)
      }
      summarise(kk) {
        const Rk = (kk - this.windowStart) / 1e3;
        for (const [jk, rk] of this.pending) {
          const Rk = rk.filter((Rk => kk - Rk.editAt <= 1e4));
          this.gaveUp += rk.length - Rk.length, this.lA(rk.length - Rk.length), Rk.length > 0 ? this.pending.set(jk, Rk) : this.pending.delete(jk)
        }
        for (const [jk, rk] of this.jobs) kk - rk.sentAt > (rk.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(jk);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const jk = Gk(this.roundTrips),
            rk = Gk(this.windowEdits),
            Qk = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/Rk)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Yk.d)(jk,.5))} max ${Math.round((0,Yk.d)(jk,1))} ms | ${rk.length} edits shown, p50 ${Math.round((0,Yk.d)(rk,.5))} max ${Math.round((0,Yk.d)(rk,1))} ms${Qk>0?`, ${Qk} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(kk)}`)
        }
        this.windowStart = kk, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const kk = Ck.map((kk => {
          const Rk = Gk(this.edits.map((Rk => Rk[kk])));
          return `${kk}: p50 ${Math.round((0,Yk.d)(Rk,.5))} p90 ${Math.round((0,Yk.d)(Rk,.9))} max ${Math.round((0,Yk.d)(Rk,1))}`
        }));
        return [`${this.edits.length} edits`, ...kk].join("\n")
      }
      dump() {
        const kk = this.edits.map((kk => Ck.map((Rk => Math.round(10 * kk[Rk]) / 10)).join(",")));
        return [this.stats(), Ck.join(","), ...kk].join("\n")
      }
    }
    let Bk = null,
      Ik = null,
      dk = !1,
      lk = null;

    function Sk() {
      return new Promise((kk => {
        null !== Bk && Bk.reported >= Ak ? kk() : Ik = kk
      }))
    }

    function qk() {
      const kk = new bk;
      return Bk = kk, (0, Qk.v)() || ((0, Qk.j)("remesh", (() => kk.dump())), (0, Qk.c)("remeshStats", (() => {
        console.log(kk.stats())
      })), dk || (dk = !0, (0, rk.c)((Rk => {
        kk.line(Rk)
      }), Sk))), kk
    }

    function nk(kk, Rk, jk) {
      var rk;
      null === (rk = lk) || void 0 === rk || rk.edit(kk, Rk, jk)
    }
  },
  44217: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => tk,
      e: () => Xk,
      i: () => pk,
      l: () => xk,
      o: () => vk,
      s: () => fk,
      t: () => ak
    });
    var rk = jk(44223),
      Yk = jk(55),
      Qk = jk(12);

    function wk(kk, Rk) {
      for (let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; jk + Rk.length <= kk.length; jk++) {
        let rk = 0;
        for (; rk < Rk.length && kk[jk + rk] === Rk[rk];) rk++;
        if (rk === Rk.length) return jk
      }
      return -1
    }
    const Tk = ["chrome-extension", "extension"],
      ck = ["http", "https", "ws", "wss", "ftp"],
      yk = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Uk = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function Ak(kk) {
      const Rk = wk("ABCDEFGHIJKLMNOPQRSTUVWXYZ", kk);
      return -1 === Rk ? kk : "abcdefghijklmnopqrstuvwxyz" [Rk]
    }

    function Ck(kk, Rk, jk, rk) {
      for (let Yk = 0; Yk < rk.length; Yk++)
        if (jk - Rk === rk[Yk].length && wk(kk, rk[Yk], Rk) === Rk) return !0;
      return !1
    }

    function Ek(kk, Rk) {
      const jk = wk(kk, "://");
      if (-1 === jk) return kk;
      let rk = "";
      for (let wk = 0; wk < jk; wk++) rk += Ak(kk[wk]);
      const Yk = rk + "://";
      let Qk = "";
      for (let wk = jk + 3; wk < kk.length && (":" !== kk[wk] || "[" === Qk[0]); wk++) Qk += Ak(kk[wk]);
      if ("" === Qk) return Yk;
      if (function(kk, Rk) {
          for (let jk = wk(kk, Rk); - 1 !== jk; jk = wk(kk, Rk, jk + 1))
            for (let rk = jk + Rk.length; rk < kk.length; rk++) {
              const Rk = kk[rk];
              if ("@" === Rk) return !0;
              if ("/" === Rk || "\n" === Rk || " " === Rk || "?" === Rk || "#" === Rk) break
            }
          return !1
        }(Rk, kk)) return Yk + "-";
      const Ek = Ck(rk, 0, rk.length, ck);
      if (Ek && "[" === Qk[0]) return Yk + "ip";
      for (let wk = 0; wk < Qk.length; wk++)
        if (!((Gk = Qk[wk]) >= "a" && Gk <= "z" || Gk >= "0" && Gk <= "9" || "." === Gk || "-" === Gk || "_" === Gk)) return Yk + "-";
      var Gk;
      return Ck(rk, 0, rk.length, Tk) ? Yk + Qk : Yk + (Ek ? function(kk) {
        let Rk = kk.length;
        Rk > 0 && "." === kk[Rk - 1] && Rk--;
        let jk = 0,
          rk = -1,
          Yk = -1;
        for (let Tk = 0; Tk < Rk; Tk++) "." === kk[Tk] && (Yk = rk, rk = jk, jk = Tk + 1);
        let Qk = jk < Rk;
        for (let Tk = jk; Tk < Rk; Tk++) Qk = Qk && kk[Tk] >= "0" && kk[Tk] <= "9";
        if (Qk || Rk - jk > 2 && "0" === kk[jk] && "x" === kk[jk + 1]) return "ip";
        if (-1 === rk || Ck(kk, jk, Rk, yk)) return "local";
        let wk = "";
        for (let Tk = Rk - jk === 2 && Ck(kk, rk, jk - 1, Uk) && -1 !== Yk ? Yk : rk; Tk < Rk; Tk++) wk += kk[Tk];
        return wk
      }(Qk) : "-")
    }
    const Gk = /[(@\s]([^\s(@]+)$/,
      Lk = /:\d/;

    function Dk(kk) {
      return "(" === kk || ")" === kk || "@" === kk || "," === kk || " " === kk || "\t" === kk
    }

    function bk(kk, Rk) {
      let jk = Rk;
      for (; jk > 0 && !Dk(kk[jk - 1]);) jk--;
      let rk = Rk;
      for (; rk < kk.length && !Dk(kk[rk]);) rk++;
      let Yk = "";
      for (let Qk = jk; Qk < rk; Qk++) Yk += kk[Qk];
      return Yk
    }
    const Bk = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Ik = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      dk = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      lk = ".user.js";
    const Sk = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function qk(kk, Rk) {
      let jk = "";
      for (let rk = Rk.index + Rk[0].length; rk < kk.length; rk++) jk += kk[rk];
      return jk
    }

    function nk(kk, Rk) {
      return 0 === wk(Rk[0], Yk.b) ? function(kk, Rk) {
        if (function(kk, Rk) {
            const jk = "blob:",
              rk = Rk.index - 5;
            let Yk = 0;
            for (; rk >= 0 && Yk < 5 && kk[rk + Yk] === jk[Yk];) Yk++;
            return 5 === Yk
          }(kk, Rk)) return "blob:" + Yk.b;
        const jk = (0, Qk.l)(Qk.cb, Sk, [qk(kk, Rk)]);
        return Yk.b + (null === jk ? "" : jk[1])
      }(kk, Rk) : Ek(Rk[0], kk)
    }

    function Kk(kk, Rk) {
      let jk = 0;
      for (; jk < Bk.length && Bk[jk].origin !== Rk[0];) jk++;
      if (jk === Bk.length) return nk(kk, Rk);
      const rk = (0, Qk.l)(Qk.cb, Ik, [qk(kk, Rk)]),
        Yk = null === rk ? "" : function(kk) {
          let Rk = kk.length,
            jk = 0;
          for (; jk < lk.length && Rk > lk.length && kk[Rk - lk.length + jk] === lk[jk];) jk++;
          jk === lk.length && (Rk -= lk.length);
          let rk = "",
            Yk = !1;
          for (let Qk = 0; Qk < Rk; Qk++) {
            let Rk = kk[Qk];
            "+" === Rk ? Rk = " " : "%" === Rk && (Rk = "2" === kk[Qk + 1] && "0" === kk[Qk + 2] ? " " : "_", Qk += 2), -1 !== wk(dk, Rk) ? (rk += Rk, Yk = !1) : Yk || (rk += "_", Yk = !0)
          }
          return rk
        }(rk[1]);
      return "" === Yk ? Rk[0] : Bk[jk].tag + " " + Yk
    }

    function ak(kk, Rk) {
      return (0, rk.A)(zk(kk, Rk))
    }

    function pk(kk, Rk, jk) {
      const Qk = (0, Yk.c)(kk);
      let Tk = 0;
      for (; Tk < jk && -1 === wk(Qk, Rk[Tk]);) Tk++;
      return (0, rk.i)(zk(Qk, Tk < jk ? Rk[Tk] : null))
    }

    function zk(kk, Rk) {
      var jk;
      const rk = /[^\n]+/g,
        Yk = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Tk = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let ck = null,
        yk = null,
        Uk = (0, Qk.l)(Qk.cb, rk, [kk]);
      for (; null !== Uk;) {
        const jk = (0, Qk.l)(Qk.cb, Yk, [Uk[0]]),
          Ak = null === Rk ? -1 : wk(Uk[0], Rk);
        if (-1 !== Ak) {
          if (null !== jk) return Kk(Uk[0], jk);
          const kk = bk(Uk[0], Ak),
            Rk = (0, Qk.l)(Qk.cb, Gk, [Uk[0]]),
            rk = null !== (0, Qk.l)(Qk.cb, Lk, [kk]) ? kk : null === Rk ? null : Rk[1],
            Yk = null === rk ? null : (0, Qk.l)(Qk.cb, Tk, [rk]);
          if (null !== Yk && "" !== Yk[1]) return Yk[1]
        }
        null !== jk && (null === ck ? ck = jk[0] : null === yk && jk[0] !== ck && (yk = nk(Uk[0], jk))), Uk = (0, Qk.l)(Qk.cb, rk, [kk])
      }
      return null !== (jk = yk) && void 0 !== jk ? jk : null === ck ? "none" : "own"
    }
    const Fk = /:(\d+):(\d+)\)?$/;

    function Hk(kk, Rk) {
      const jk = (0, Qk.l)(Qk.cb, Fk, [Rk]);
      return null === jk ? kk : kk + ":" + jk[1] + ":" + jk[2]
    }

    function Zk(kk) {
      const Rk = /[^\n]+/g,
        jk = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let rk = null,
        Yk = "",
        Tk = !1,
        ck = (0, Qk.l)(Qk.cb, Rk, [kk]);
      for (; null !== ck;) {
        const yk = (0, Qk.l)(Qk.cb, jk, [ck[0]]),
          Uk = null === yk ? (0, Qk.l)(Qk.cb, Gk, [ck[0]]) : null,
          Ak = null !== Uk && null !== (0, Qk.l)(Qk.cb, Lk, [Uk[1]]) && 0 !== wk(Uk[1], "wasm:") ? Uk[1] : null;
        if (null === rk) null !== yk ? (rk = yk[2], Yk = yk[4]) : null !== Ak && (rk = "");
        else if (null !== yk) {
          if (Tk = !0, "" !== yk[1]) return {
            reader: "inline",
            frame: Hk("blob", ck[0])
          };
          if (yk[2] !== rk) {
            const kk = "moz-extension" === yk[3] || "safari-web-extension" === yk[3];
            let Rk = "";
            for (let jk = 0; jk < yk[5].length && jk < 20; jk++) Rk += yk[5][jk];
            return {
              reader: kk ? yk[3] : yk[2],
              frame: Hk("" === Rk ? "-" : Rk, ck[0])
            }
          }
          if (yk[4] !== Yk) return {
            reader: "inline",
            frame: Hk("inline", ck[0])
          }
        } else if (null !== Ak) {
          const kk = -1 !== wk(ck[0], "userscript") || -1 !== wk(ck[0], ".user.js");
          return {
            reader: kk ? "userscript" : "inline",
            frame: Hk(kk ? "userscript" : "eval", ck[0])
          }
        }
        ck = (0, Qk.l)(Qk.cb, Rk, [kk])
      }
      const yk = Tk ? "own" : "unknown";
      return {
        reader: yk,
        frame: yk
      }
    }

    function tk(kk) {
      return (0, rk.e)(Ek(Zk(kk).reader, kk))
    }

    function Xk(kk, Rk) {
      return (0, rk.d)(ik(Rk), Zk(kk).frame)
    }

    function xk(kk, Rk) {
      if (null === kk) return null;
      let jk = "";
      for (let rk = wk(kk, "://") + 3; rk < kk.length && "/" !== kk[rk]; rk++) jk += kk[rk];
      return (0, rk.k)(jk, Rk)
    }
    const Jk = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Nk(kk) {
      let Rk = "",
        jk = 0,
        rk = 0;
      for (let Yk = 0; Yk <= kk.length; Yk++)
        if (Yk === kk.length || "\n" === kk[Yk]) {
          let Tk = "";
          for (let Rk = rk; Rk < Yk; Rk++) Tk += kk[Rk];
          if (1 === jk && null !== (0, Qk.l)(Qk.cb, Jk, [Tk])) {
            rk = Yk + 1;
            continue
          }
          1 === jk ? jk = 2 : 0 === jk && -1 !== wk(Tk, "://") && (jk = 1), Rk += Tk + "\n", rk = Yk + 1
        } return Rk
    }

    function vk(kk) {
      const Rk = Nk(kk);
      return (0, rk.x)(Ek(Zk(Rk).reader, Rk))
    }

    function fk(kk, Rk) {
      return (0, rk.w)(ik(Rk), Zk(Nk(kk)).frame)
    }

    function ik(kk) {
      if ("string" !== typeof kk || 0 === kk.length) return "-";
      let Rk = 2166136261;
      const jk = kk.length < 4096 ? kk.length : 4096;
      for (let Yk = 0; Yk <= jk; Yk++) Rk ^= Yk === jk ? kk.length : (0, Qk.l)(Qk.nb, kk, [Yk]), Rk = Rk + (Rk << 1) + (Rk << 4) + (Rk << 7) + (Rk << 8) + (Rk << 24) >>> 0;
      let rk = "";
      for (let Yk = 28; Yk >= 0; Yk -= 4) rk += "0123456789abcdef" [Rk >>> Yk & 15];
      return rk
    }
  },
  44223: (kk, Rk, jk) => {
    function rk(kk) {
      return "string" !== typeof kk || 2 !== kk.length && ":" !== kk[2] ? null : kk[0] + kk[1]
    }
    jk.d(Rk, {
      A: () => Ik,
      E: () => bk,
      c: () => Bk,
      d: () => zk,
      e: () => ak,
      i: () => Hk,
      k: () => tk,
      o: () => Tk,
      s: () => wk,
      v: () => Qk,
      w: () => Fk,
      x: () => pk,
      z: () => ck
    });
    const Yk = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Qk(kk) {
      if (function(kk) {
          for (let Rk = 0; Rk < Yk.length; Rk++)
            if (kk === Yk[Rk]) return !0;
          return !1
        }(kk)) return !1;
      const Rk = rk(kk);
      return "op" === Rk || "ep" === Rk || "wi" === Rk || "pp" === Rk || "fp:call" === kk || "fp:t" === kk
    }

    function wk(kk) {
      return "fp" === rk(kk) && !Qk(kk)
    }

    function Tk(kk) {
      if ("string" !== typeof kk) return !1;
      return "o" === kk[0] && "p" === kk[1] && (2 === kk.length || ":" === kk[2]) || "fp:call" === kk || "2" === kk || "t" === kk || "a" === kk
    }

    function ck(kk, Rk) {
      return `~${function(kk){return kk.length<2?kk:":"===kk[1]?kk[0]:kk[0]+kk[1]}(Rk)}~${kk}`
    }
    const yk = 200;

    function Uk(kk) {
      let Rk = kk.length - 1;
      for (let jk = 0; jk < 2; jk++) {
        const jk = Rk;
        for (; Rk >= 0 && kk[Rk] >= "0" && kk[Rk] <= "9";) Rk--;
        if (Rk < 0 || Rk === jk || ":" !== kk[Rk]) return -1;
        Rk--
      }
      return Rk + 1
    }

    function Ak(kk) {
      return "unknown" === kk || Uk(kk) >= 0
    }

    function Ck(kk, Rk) {
      return kk[Rk] >= "\ud800" && kk[Rk] <= "\udbff" && Rk + 1 < kk.length && kk[Rk + 1] >= "\udc00" && kk[Rk + 1] <= "\udfff" ? 2 : 1
    }

    function Ek(kk, Rk, jk) {
      return 2 === jk ? 4 : kk[Rk] <= "\x7f" ? 1 : kk[Rk] <= "\u07ff" ? 2 : 3
    }

    function Gk(kk, Rk, jk) {
      let rk = 0;
      for (; rk < Rk;) {
        const Rk = Ck(kk, rk),
          Yk = Ek(kk, rk, Rk);
        if (Yk > jk) break;
        jk -= Yk, rk += Rk
      }
      return rk
    }

    function Lk(kk, Rk) {
      let jk = Rk + 8;
      if (Rk < kk.length && "-" === kk[Rk]) jk = Rk + 1;
      else
        for (let rk = Rk; rk < jk; rk++)
          if (rk >= kk.length || !(kk[rk] >= "0" && kk[rk] <= "9" || kk[rk] >= "a" && kk[rk] <= "f")) return -1;
      return jk < kk.length && " " === kk[jk] ? jk + 1 : -1
    }

    function Dk(kk, Rk) {
      const jk = Lk(kk, Rk),
        rk = jk < 0 ? -1 : Lk(kk, jk);
      return rk < 0 ? null : {
        script: jk,
        where: rk
      }
    }

    function bk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof kk) return "t";
      const jk = Dk(kk, 0);
      if (null === jk || kk.length - jk.where > yk) return "t";
      let rk = "";
      for (let yk = jk.where; yk < kk.length; yk++) rk += kk[yk];
      if (!Ak(rk)) return "t";
      let Yk = 2;
      for (let yk = 0; yk < kk.length;) {
        const Rk = Ck(kk, yk);
        Yk += Ek(kk, yk, Rk), yk += Rk
      }
      if (Yk <= Rk) return `t ${kk}`;
      const Qk = Uk(kk),
        wk = Rk - 2 - (kk.length - Qk);
      if (wk < jk.where) return "t";
      const Tk = Gk(kk, Qk, wk);
      let ck = "t ";
      for (let yk = 0; yk < Tk; yk++) ck += kk[yk];
      for (let yk = Qk; yk < kk.length; yk++) ck += kk[yk];
      return ck
    }
    const Bk = 62;

    function Ik(kk) {
      let Rk = "so:";
      const jk = Gk(kk, kk.length, Bk - Rk.length);
      for (let rk = 0; rk < jk; rk++) Rk += kk[rk];
      return Rk
    }
    const dk = "BABYLON ",
      lk = "DECODE ",
      Sk = "BABYLON@ ",
      qk = "BABYLON~ ",
      nk = "BABYLON~@ ",
      Kk = "BABYLON+ ";

    function ak(kk) {
      return Ik(dk + kk)
    }

    function pk(kk) {
      return Ik(qk + kk)
    }

    function zk(kk, Rk) {
      return Ik(Sk + kk + " " + Rk)
    }

    function Fk(kk, Rk) {
      return Ik(nk + kk + " " + Rk)
    }

    function Hk(kk) {
      return Ik(lk + kk)
    }
    const Zk = ["1", "2+", "10+", "100+", "1000+"];

    function tk(kk, Rk) {
      return Ik(Kk + kk + " " + function(kk) {
        return Zk[kk >= 1e3 ? 4 : kk >= 100 ? 3 : kk >= 10 ? 2 : kk >= 2 ? 1 : 0]
      }(Rk))
    }
  },
  44154: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44138: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44147: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44130: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44152: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);