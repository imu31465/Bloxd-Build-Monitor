export const id = 109;
export const ids = [109];
export const modules = {
  7573: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw
    });
    var Fw = Uw(18),
      Dw = Uw(25),
      uw = Uw(1632),
      jw = Uw(1691);
    const pw = 3e4,
      ow = 1e3;

    function Lw() {
      return "visible" === document.visibilityState && "inGame" === Fw.d.get("gameState") && (0, uw.A)()
    }

    function Kw(ww, Pw) {
      (0, jw.n)() || function(ww, Pw, Uw) {
        let Fw = 0;
        const Dw = setInterval((() => {
          Pw() && (Fw += ow, Fw >= ww && (clearInterval(Dw), Uw()))
        }), ow)
      }(pw, Lw, (() => {
        Pw().then((() => {
          ww(`saved for the player after ${pw/1e3} s of play`), (0, jw.A)(), Dw.l.Kt("chat", {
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
  44005: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ew,
      f: () => Zw,
      g: () => dw,
      k: () => lw
    });
    var Fw = Uw(7573),
      Dw = Uw(12205),
      uw = Uw(1691),
      jw = Uw(7782);
    const pw = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function ow(ww) {
      return Math.round(ww / 100) / 10
    }

    function Lw(ww) {
      return ww === jw.Tb.Waiting ? 3e4 : 5e3
    }
    class Kw {
      constructor(ww, Pw) {
        this.line = ww, this.maxLines = Pw, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(ww) {
        this.lines < this.maxLines && (this.lines++, this.line(ww))
      }
      jobSent(ww, Pw, Uw) {
        if (this.lastJobs.delete(ww), this.lastJobs.set(ww, {
            jobId: Pw,
            sentAt: Uw,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const Fw of this.lastJobs.keys())
            if (!this.staleChunks.has(Fw)) {
              this.lastJobs.delete(Fw);
              break
            }
      }
      emptied(ww, Pw) {
        const Uw = this.staleChunks.get(ww);
        void 0 !== Uw && (Uw.emptiedAt = Pw)
      }
      jobBack(ww, Pw, Uw) {
        const Fw = this.lastJobs.get(ww);
        (null === Fw || void 0 === Fw ? void 0 : Fw.jobId) === Pw && (Fw.receivedAt = Uw)
      }
      jobEnded(ww, Pw, Uw, Fw) {
        const Dw = this.lastJobs.get(ww);
        (null === Dw || void 0 === Dw ? void 0 : Dw.jobId) === Pw && (Dw.end = Uw, Dw.endedAt = Fw)
      }
      stale(ww, Pw, Uw, Fw, Dw) {
        this.staleSeen++;
        const uw = this.staleChunks.get(ww);
        if (void 0 !== uw && uw.version === Pw) return uw.shown = Uw, uw.flags = Fw, uw.audit = this.audits, void(uw.leftAt = 0);
        void 0 === uw && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(ww, {
          version: Pw,
          shown: Uw,
          flags: Fw,
          since: Dw,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(ww, Pw, Uw, Fw) {
        this.lastAudit = {
          checked: ww,
          stale: Pw,
          due: Uw
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const Dw = this.staleSeen === Pw && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let uw = 0;
        for (const [jw, pw] of this.staleChunks) pw.audit === this.audits ? pw.reported || Fw - pw.since < Lw(pw.flags) || uw >= 5 || (uw++, pw.reported = !0, this.staleLine(this.foundLine(jw, pw, Fw))) : Dw && this.left(jw, pw, Fw);
        this.audits++
      }
      left(ww, Pw, Uw) {
        if (!Pw.reported) return void this.staleChunks.delete(ww);
        const Fw = this.lastJobs.get(ww);
        return "shown" === (null === Fw || void 0 === Fw ? void 0 : Fw.end) && Fw.endedAt >= Pw.since ? (this.staleChunks.delete(ww), void this.staleLine(`stale mesh (${ww}) fixed after ${ow(Uw-Pw.since)} s: job ${Fw.jobId} shown`)) : Pw.emptiedAt > 0 ? (this.staleChunks.delete(ww), void this.staleLine(`stale mesh (${ww}) fixed after ${ow(Uw-Pw.since)} s: its old mesh went (all air)`)) : (0 === Pw.leftAt && (Pw.leftAt = Uw), void(Uw - Pw.leftAt >= 1e4 && (this.staleChunks.delete(ww), this.staleLine(`stale mesh (${ww}) no longer audited for ${ow(Uw-Pw.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${ow(Uw-Pw.since)} s ago`))))
      }
      makeRoom() {
        let ww = null,
          Pw = 1 / 0;
        for (const [Uw, Fw] of this.staleChunks) {
          if (Fw.audit === this.audits) continue;
          const Dw = Fw.audit + (Fw.reported ? 30 : 0);
          Dw < Pw && (ww = Uw, Pw = Dw)
        }
        return null !== ww && (this.staleChunks.delete(ww), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(ww) {
        const Pw = this.lastAudit;
        if (null === Pw) return "";
        let Uw = 0;
        for (const Dw of this.staleChunks.values()) !Dw.reported && ww - Dw.since >= Lw(Dw.flags) && Uw++;
        const Fw = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${Pw.stale} stale, ${Pw.due} due of ${Pw.checked} chunks${Uw>0?`, ${Uw} stale unlisted`:""}${Fw}`
      }
      foundLine(ww, Pw, Uw) {
        const Fw = Object.keys(pw).filter((ww => 0 !== (Pw.flags & jw.Tb[ww]))).map((ww => `, ${pw[ww]}`)),
          Dw = Pw.shown < 0 ? "no mesh on screen" : `mesh on screen v${Pw.shown}`,
          uw = this.lastJobs.get(ww),
          Lw = ww => `${ow(Uw-ww)} s ago`,
          Kw = void 0 === uw ? "no job seen" : `last job ${uw.jobId} sent ${Lw(uw.sentAt)}` + (uw.receivedAt > 0 ? `, back ${Lw(uw.receivedAt)}` : ", not back") + (null !== uw.end ? `, ${uw.end} ${Lw(uw.endedAt)}` : "");
        return `stale mesh (${ww}) for ${ow(Uw-Pw.since)} s: voxels v${Pw.version}, ${Dw}${Fw.join("")} | ${Kw}`
      }
    }
    const tw = 20,
      ew = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Qw = 0;

    function hw(ww) {
      return [...ww].sort(((ww, Pw) => ww - Pw))
    }
    const Ew = [];

    function Zw(ww, Pw, Uw) {
      return `${ww},${Pw},${Uw}`
    }
    class gw {
      constructor() {
        this.remote = (0, uw.n)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Kw((ww => {
          this.line(ww)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ww, Pw) {
        var Uw;
        const Fw = null !== (Uw = this.pending.get(ww)) && void 0 !== Uw ? Uw : [];
        Fw.push({
          editAt: Pw,
          meshJobId: 0
        }), this.pending.set(ww, Fw)
      }
      frame(ww) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ww - this.lastFrameAt)), this.lastFrameAt = ww, this.frames++, ww - this.windowStart >= this.summaryMs && this.summarise(ww)
      }
      sent(ww, Pw, Uw, Fw, Dw, uw, jw) {
        this.jobs.set(Pw, {
          key: ww,
          sentAt: jw,
          receivedAt: 0,
          ahead: Uw,
          inFlight: Fw,
          capacity: Dw,
          jobMs: 0
        }), this.staleMeshes.jobSent(ww, Pw, jw), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Uw), this.maxCapacity = Math.max(this.maxCapacity, Dw);
        for (const ow of null !== (pw = this.pending.get(ww)) && void 0 !== pw ? pw : []) {
          var pw;
          uw.includes(ow.meshJobId) || (ow.meshJobId = Pw)
        }
      }
      received(ww, Pw, Uw) {
        const Fw = this.jobs.get(ww);
        void 0 !== Fw && (this.roundTrips.push(Uw - Fw.sentAt), Fw.receivedAt = Uw, Fw.jobMs = Pw, this.staleMeshes.jobBack(Fw.key, ww, Uw))
      }
      failed(ww, Pw) {
        const Uw = this.jobs.get(ww);
        void 0 !== Uw && this.staleMeshes.jobEnded(Uw.key, ww, "failed", Pw), this.jobs.delete(ww)
      }
      reassign(ww, Pw, Uw, Fw) {
        this.staleMeshes.jobEnded(ww, Pw, "replaced", Fw), this.jobs.delete(Pw);
        for (const uw of null !== (Dw = this.pending.get(ww)) && void 0 !== Dw ? Dw : []) {
          var Dw;
          uw.meshJobId === Pw && (uw.meshJobId = Uw)
        }
      }
      applied(ww, Pw, Uw) {
        this.staleMeshes.jobEnded(ww, Pw, "shown", Uw);
        const Fw = this.jobs.get(Pw);
        this.jobs.delete(Pw), void 0 !== Fw && this.show(ww, Fw, Uw, (ww => ww.meshJobId === Pw))
      }
      emptied(ww, Pw, Uw) {
        if (this.staleMeshes.emptied(ww, Uw), !Pw) return;
        const Fw = {
          key: ww,
          sentAt: Uw,
          receivedAt: Uw,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ww, Fw, Uw, (() => !0))
      }
      stale(ww, Pw, Uw, Fw, Dw) {
        this.staleMeshes.stale(ww, Pw, Uw, Fw, Dw)
      }
      audited(ww, Pw, Uw, Fw) {
        this.staleMeshes.audited(ww, Pw, Uw, Fw)
      }
      recordsLost(ww) {
        this.staleMeshes.recordsLost(), this.line(`${ww} core records lost to a full log`)
      }
      line(ww) {
        if (this.remote) {
          if (200 === Qw && (Qw++, (0, uw.i)("remesh", "line cap (200) reached: no more remesh lines this page")), Qw > 200) return;
          Qw++
        }(0, uw.i)("remesh", ww)
      }
      show(ww, Pw, Uw, Fw) {
        const Dw = this.pending.get(ww);
        if (!Dw) return;
        const uw = Dw.filter((Dw => !Fw(Dw) || (this.record(ww, Dw.editAt, Pw, Uw), !1)));
        uw.length > 0 ? this.pending.set(ww, uw) : this.pending.delete(ww)
      }
      Wt(ww) {
        this.reported += ww, this === Ww && this.reported >= tw && null !== nw && (nw(), nw = null)
      }
      record(ww, Pw, Uw, Fw) {
        const Dw = {
          totalMs: Fw - Pw,
          slotMs: Uw.sentAt - Pw,
          workerMs: Uw.receivedAt - Uw.sentAt,
          applyMs: Fw - Uw.receivedAt,
          ahead: Uw.ahead,
          inFlight: Uw.inFlight,
          capacity: Uw.capacity,
          jobMs: Uw.jobMs
        };
        if (this.edits[this.nextEdit] = Dw, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Dw.totalMs), this.Wt(1), Dw.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const uw = ww => Math.round(ww);
        this.line(`slow edit (${ww}) shown in ${uw(Dw.totalMs)} ms: slot ${uw(Dw.slotMs)}, worker ${uw(Dw.workerMs)} (${Dw.ahead} ahead, ${Dw.inFlight}/${Dw.capacity} in flight; job ${uw(Dw.jobMs)}), apply ${uw(Dw.applyMs)}`)
      }
      summarise(ww) {
        const Pw = (ww - this.windowStart) / 1e3;
        for (const [Uw, Fw] of this.pending) {
          const Pw = Fw.filter((Pw => ww - Pw.editAt <= 1e4));
          this.gaveUp += Fw.length - Pw.length, this.Wt(Fw.length - Pw.length), Pw.length > 0 ? this.pending.set(Uw, Pw) : this.pending.delete(Uw)
        }
        for (const [Uw, Fw] of this.jobs) ww - Fw.sentAt > (Fw.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Uw);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Uw = hw(this.roundTrips),
            Fw = hw(this.windowEdits),
            uw = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/Pw)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Dw.e)(Uw,.5))} max ${Math.round((0,Dw.e)(Uw,1))} ms | ${Fw.length} edits shown, p50 ${Math.round((0,Dw.e)(Fw,.5))} max ${Math.round((0,Dw.e)(Fw,1))} ms${uw>0?`, ${uw} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(ww)}`)
        }
        this.windowStart = ww, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ww = ew.map((ww => {
          const Pw = hw(this.edits.map((Pw => Pw[ww])));
          return `${ww}: p50 ${Math.round((0,Dw.e)(Pw,.5))} p90 ${Math.round((0,Dw.e)(Pw,.9))} max ${Math.round((0,Dw.e)(Pw,1))}`
        }));
        return [`${this.edits.length} edits`, ...ww].join("\n")
      }
      dump() {
        const ww = this.edits.map((ww => ew.map((Pw => Math.round(10 * ww[Pw]) / 10)).join(",")));
        return [this.stats(), ew.join(","), ...ww].join("\n")
      }
    }
    let Ww = null,
      nw = null,
      sw = !1,
      aw = null;

    function Aw() {
      return new Promise((ww => {
        null !== Ww && Ww.reported >= tw ? ww() : nw = ww
      }))
    }

    function lw() {
      const ww = new gw;
      return Ww = ww, (0, uw.n)() || ((0, uw.h)("remesh", (() => ww.dump())), (0, uw.c)("remeshStats", (() => {
        console.log(ww.stats())
      })), sw || (sw = !0, (0, Fw.d)((Pw => {
        ww.line(Pw)
      }), Aw))), ww
    }

    function dw(ww, Pw, Uw) {
      var Fw;
      null === (Fw = aw) || void 0 === Fw || Fw.edit(ww, Pw, Uw)
    }
  },
  44015: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Yw,
      g: () => Sw,
      i: () => Mw,
      j: () => iw,
      l: () => Gw,
      o: () => vw,
      q: () => qw
    });
    var Fw = Uw(44019),
      Dw = Uw(55),
      uw = Uw(3);

    function jw(ww, Pw) {
      for (let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Uw + Pw.length <= ww.length; Uw++) {
        let Fw = 0;
        for (; Fw < Pw.length && ww[Uw + Fw] === Pw[Fw];) Fw++;
        if (Fw === Pw.length) return Uw
      }
      return -1
    }
    const pw = ["chrome-extension", "extension"],
      ow = ["http", "https", "ws", "wss", "ftp"],
      Lw = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Kw = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function tw(ww) {
      const Pw = jw("ABCDEFGHIJKLMNOPQRSTUVWXYZ", ww);
      return -1 === Pw ? ww : "abcdefghijklmnopqrstuvwxyz" [Pw]
    }

    function ew(ww, Pw, Uw, Fw) {
      for (let Dw = 0; Dw < Fw.length; Dw++)
        if (Uw - Pw === Fw[Dw].length && jw(ww, Fw[Dw], Pw) === Pw) return !0;
      return !1
    }

    function Qw(ww, Pw) {
      const Uw = jw(ww, "://");
      if (-1 === Uw) return ww;
      let Fw = "";
      for (let jw = 0; jw < Uw; jw++) Fw += tw(ww[jw]);
      const Dw = Fw + "://";
      let uw = "";
      for (let jw = Uw + 3; jw < ww.length && (":" !== ww[jw] || "[" === uw[0]); jw++) uw += tw(ww[jw]);
      if ("" === uw) return Dw;
      if (function(ww, Pw) {
          for (let Uw = jw(ww, Pw); - 1 !== Uw; Uw = jw(ww, Pw, Uw + 1))
            for (let Fw = Uw + Pw.length; Fw < ww.length; Fw++) {
              const Pw = ww[Fw];
              if ("@" === Pw) return !0;
              if ("/" === Pw || "\n" === Pw || " " === Pw || "?" === Pw || "#" === Pw) break
            }
          return !1
        }(Pw, ww)) return Dw + "-";
      const Qw = ew(Fw, 0, Fw.length, ow);
      if (Qw && "[" === uw[0]) return Dw + "ip";
      for (let jw = 0; jw < uw.length; jw++)
        if (!((hw = uw[jw]) >= "a" && hw <= "z" || hw >= "0" && hw <= "9" || "." === hw || "-" === hw || "_" === hw)) return Dw + "-";
      var hw;
      return ew(Fw, 0, Fw.length, pw) ? Dw + uw : Dw + (Qw ? function(ww) {
        let Pw = ww.length;
        Pw > 0 && "." === ww[Pw - 1] && Pw--;
        let Uw = 0,
          Fw = -1,
          Dw = -1;
        for (let pw = 0; pw < Pw; pw++) "." === ww[pw] && (Dw = Fw, Fw = Uw, Uw = pw + 1);
        let uw = Uw < Pw;
        for (let pw = Uw; pw < Pw; pw++) uw = uw && ww[pw] >= "0" && ww[pw] <= "9";
        if (uw || Pw - Uw > 2 && "0" === ww[Uw] && "x" === ww[Uw + 1]) return "ip";
        if (-1 === Fw || ew(ww, Uw, Pw, Lw)) return "local";
        let jw = "";
        for (let pw = Pw - Uw === 2 && ew(ww, Fw, Uw - 1, Kw) && -1 !== Dw ? Dw : Fw; pw < Pw; pw++) jw += ww[pw];
        return jw
      }(uw) : "-")
    }
    const hw = /[(@\s]([^\s(@]+)$/,
      Ew = /:\d/;

    function Zw(ww) {
      return "(" === ww || ")" === ww || "@" === ww || "," === ww || " " === ww || "\t" === ww
    }

    function gw(ww, Pw) {
      let Uw = Pw;
      for (; Uw > 0 && !Zw(ww[Uw - 1]);) Uw--;
      let Fw = Pw;
      for (; Fw < ww.length && !Zw(ww[Fw]);) Fw++;
      let Dw = "";
      for (let uw = Uw; uw < Fw; uw++) Dw += ww[uw];
      return Dw
    }
    const Ww = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      nw = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      sw = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      aw = ".user.js";
    const Aw = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function lw(ww, Pw) {
      let Uw = "";
      for (let Fw = Pw.index + Pw[0].length; Fw < ww.length; Fw++) Uw += ww[Fw];
      return Uw
    }

    function dw(ww, Pw) {
      return 0 === jw(Pw[0], Dw.c) ? function(ww, Pw) {
        if (function(ww, Pw) {
            const Uw = "blob:",
              Fw = Pw.index - 5;
            let Dw = 0;
            for (; Fw >= 0 && Dw < 5 && ww[Fw + Dw] === Uw[Dw];) Dw++;
            return 5 === Dw
          }(ww, Pw)) return "blob:" + Dw.c;
        const Uw = (0, uw.m)(uw.R, Aw, [lw(ww, Pw)]);
        return Dw.c + (null === Uw ? "" : Uw[1])
      }(ww, Pw) : Qw(Pw[0], ww)
    }

    function Hw(ww, Pw) {
      let Uw = 0;
      for (; Uw < Ww.length && Ww[Uw].origin !== Pw[0];) Uw++;
      if (Uw === Ww.length) return dw(ww, Pw);
      const Fw = (0, uw.m)(uw.R, nw, [lw(ww, Pw)]),
        Dw = null === Fw ? "" : function(ww) {
          let Pw = ww.length,
            Uw = 0;
          for (; Uw < aw.length && Pw > aw.length && ww[Pw - aw.length + Uw] === aw[Uw];) Uw++;
          Uw === aw.length && (Pw -= aw.length);
          let Fw = "",
            Dw = !1;
          for (let uw = 0; uw < Pw; uw++) {
            let Pw = ww[uw];
            "+" === Pw ? Pw = " " : "%" === Pw && (Pw = "2" === ww[uw + 1] && "0" === ww[uw + 2] ? " " : "_", uw += 2), -1 !== jw(sw, Pw) ? (Fw += Pw, Dw = !1) : Dw || (Fw += "_", Dw = !0)
          }
          return Fw
        }(Fw[1]);
      return "" === Dw ? Pw[0] : Ww[Uw].tag + " " + Dw
    }

    function qw(ww, Pw) {
      return (0, Fw.B)(mw(ww, Pw))
    }

    function Mw(ww, Pw, Uw) {
      const uw = (0, Dw.f)(ww);
      let pw = 0;
      for (; pw < Uw && -1 === jw(uw, Pw[pw]);) pw++;
      return (0, Fw.h)(mw(uw, pw < Uw ? Pw[pw] : null))
    }

    function mw(ww, Pw) {
      var Uw;
      const Fw = /[^\n]+/g,
        Dw = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        pw = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let ow = null,
        Lw = null,
        Kw = (0, uw.m)(uw.R, Fw, [ww]);
      for (; null !== Kw;) {
        const Uw = (0, uw.m)(uw.R, Dw, [Kw[0]]),
          tw = null === Pw ? -1 : jw(Kw[0], Pw);
        if (-1 !== tw) {
          if (null !== Uw) return Hw(Kw[0], Uw);
          const ww = gw(Kw[0], tw),
            Pw = (0, uw.m)(uw.R, hw, [Kw[0]]),
            Fw = null !== (0, uw.m)(uw.R, Ew, [ww]) ? ww : null === Pw ? null : Pw[1],
            Dw = null === Fw ? null : (0, uw.m)(uw.R, pw, [Fw]);
          if (null !== Dw && "" !== Dw[1]) return Dw[1]
        }
        null !== Uw && (null === ow ? ow = Uw[0] : null === Lw && Uw[0] !== ow && (Lw = dw(Kw[0], Uw))), Kw = (0, uw.m)(uw.R, Fw, [ww])
      }
      return null !== (Uw = Lw) && void 0 !== Uw ? Uw : null === ow ? "none" : "own"
    }
    const fw = /:(\d+):(\d+)\)?$/;

    function Bw(ww, Pw) {
      const Uw = (0, uw.m)(uw.R, fw, [Pw]);
      return null === Uw ? ww : ww + ":" + Uw[1] + ":" + Uw[2]
    }

    function zw(ww) {
      const Pw = /[^\n]+/g,
        Uw = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Fw = null,
        Dw = "",
        pw = !1,
        ow = (0, uw.m)(uw.R, Pw, [ww]);
      for (; null !== ow;) {
        const Lw = (0, uw.m)(uw.R, Uw, [ow[0]]),
          Kw = null === Lw ? (0, uw.m)(uw.R, hw, [ow[0]]) : null,
          tw = null !== Kw && null !== (0, uw.m)(uw.R, Ew, [Kw[1]]) && 0 !== jw(Kw[1], "wasm:") ? Kw[1] : null;
        if (null === Fw) null !== Lw ? (Fw = Lw[2], Dw = Lw[4]) : null !== tw && (Fw = "");
        else if (null !== Lw) {
          if (pw = !0, "" !== Lw[1]) return {
            reader: "inline",
            frame: Bw("blob", ow[0])
          };
          if (Lw[2] !== Fw) {
            const ww = "moz-extension" === Lw[3] || "safari-web-extension" === Lw[3];
            let Pw = "";
            for (let Uw = 0; Uw < Lw[5].length && Uw < 20; Uw++) Pw += Lw[5][Uw];
            return {
              reader: ww ? Lw[3] : Lw[2],
              frame: Bw("" === Pw ? "-" : Pw, ow[0])
            }
          }
          if (Lw[4] !== Dw) return {
            reader: "inline",
            frame: Bw("inline", ow[0])
          }
        } else if (null !== tw) {
          const ww = -1 !== jw(ow[0], "userscript") || -1 !== jw(ow[0], ".user.js");
          return {
            reader: ww ? "userscript" : "inline",
            frame: Bw(ww ? "userscript" : "eval", ow[0])
          }
        }
        ow = (0, uw.m)(uw.R, Pw, [ww])
      }
      const Lw = pw ? "own" : "unknown";
      return {
        reader: Lw,
        frame: Lw
      }
    }

    function Yw(ww) {
      return (0, Fw.g)(Qw(zw(ww).reader, ww))
    }

    function Sw(ww, Pw) {
      return (0, Fw.f)(Cw(Pw), zw(ww).frame)
    }

    function iw(ww, Pw) {
      if (null === ww) return null;
      let Uw = "";
      for (let Fw = jw(ww, "://") + 3; Fw < ww.length && "/" !== ww[Fw]; Fw++) Uw += ww[Fw];
      return (0, Fw.j)(Uw, Pw)
    }
    const kw = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function xw(ww) {
      let Pw = "",
        Uw = 0,
        Fw = 0;
      for (let Dw = 0; Dw <= ww.length; Dw++)
        if (Dw === ww.length || "\n" === ww[Dw]) {
          let pw = "";
          for (let Pw = Fw; Pw < Dw; Pw++) pw += ww[Pw];
          if (1 === Uw && null !== (0, uw.m)(uw.R, kw, [pw])) {
            Fw = Dw + 1;
            continue
          }
          1 === Uw ? Uw = 2 : 0 === Uw && -1 !== jw(pw, "://") && (Uw = 1), Pw += pw + "\n", Fw = Dw + 1
        } return Pw
    }

    function Gw(ww) {
      const Pw = xw(ww);
      return (0, Fw.w)(Qw(zw(Pw).reader, Pw))
    }

    function vw(ww, Pw) {
      return (0, Fw.s)(Cw(Pw), zw(xw(ww)).frame)
    }

    function Cw(ww) {
      if ("string" !== typeof ww || 0 === ww.length) return "-";
      let Pw = 2166136261;
      const Uw = ww.length < 4096 ? ww.length : 4096;
      for (let Dw = 0; Dw <= Uw; Dw++) Pw ^= Dw === Uw ? ww.length : (0, uw.m)(uw.ab, ww, [Dw]), Pw = Pw + (Pw << 1) + (Pw << 4) + (Pw << 7) + (Pw << 8) + (Pw << 24) >>> 0;
      let Fw = "";
      for (let Dw = 28; Dw >= 0; Dw -= 4) Fw += "0123456789abcdef" [Pw >>> Dw & 15];
      return Fw
    }
  },
  44019: (ww, Pw, Uw) => {
    function Fw(ww) {
      return "string" !== typeof ww || 2 !== ww.length && ":" !== ww[2] ? null : ww[0] + ww[1]
    }
    Uw.d(Pw, {
      B: () => nw,
      C: () => gw,
      b: () => Ww,
      f: () => mw,
      g: () => qw,
      h: () => Bw,
      j: () => Yw,
      k: () => pw,
      o: () => jw,
      q: () => uw,
      s: () => fw,
      w: () => Mw,
      x: () => ow
    });
    const Dw = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function uw(ww) {
      if (function(ww) {
          for (let Pw = 0; Pw < Dw.length; Pw++)
            if (ww === Dw[Pw]) return !0;
          return !1
        }(ww)) return !1;
      const Pw = Fw(ww);
      return "op" === Pw || "ep" === Pw || "wi" === Pw || "pp" === Pw || "fp:call" === ww || "fp:t" === ww
    }

    function jw(ww) {
      return "fp" === Fw(ww) && !uw(ww)
    }

    function pw(ww) {
      if ("string" !== typeof ww) return !1;
      return "o" === ww[0] && "p" === ww[1] && (2 === ww.length || ":" === ww[2]) || "fp:call" === ww || "2" === ww || "t" === ww || "a" === ww
    }

    function ow(ww, Pw) {
      return `~${function(ww){return ww.length<2?ww:":"===ww[1]?ww[0]:ww[0]+ww[1]}(Pw)}~${ww}`
    }
    const Lw = 200;

    function Kw(ww) {
      let Pw = ww.length - 1;
      for (let Uw = 0; Uw < 2; Uw++) {
        const Uw = Pw;
        for (; Pw >= 0 && ww[Pw] >= "0" && ww[Pw] <= "9";) Pw--;
        if (Pw < 0 || Pw === Uw || ":" !== ww[Pw]) return -1;
        Pw--
      }
      return Pw + 1
    }

    function tw(ww) {
      return "unknown" === ww || Kw(ww) >= 0
    }

    function ew(ww, Pw) {
      return ww[Pw] >= "\ud800" && ww[Pw] <= "\udbff" && Pw + 1 < ww.length && ww[Pw + 1] >= "\udc00" && ww[Pw + 1] <= "\udfff" ? 2 : 1
    }

    function Qw(ww, Pw, Uw) {
      return 2 === Uw ? 4 : ww[Pw] <= "\x7f" ? 1 : ww[Pw] <= "\u07ff" ? 2 : 3
    }

    function hw(ww, Pw, Uw) {
      let Fw = 0;
      for (; Fw < Pw;) {
        const Pw = ew(ww, Fw),
          Dw = Qw(ww, Fw, Pw);
        if (Dw > Uw) break;
        Uw -= Dw, Fw += Pw
      }
      return Fw
    }

    function Ew(ww, Pw) {
      let Uw = Pw + 8;
      if (Pw < ww.length && "-" === ww[Pw]) Uw = Pw + 1;
      else
        for (let Fw = Pw; Fw < Uw; Fw++)
          if (Fw >= ww.length || !(ww[Fw] >= "0" && ww[Fw] <= "9" || ww[Fw] >= "a" && ww[Fw] <= "f")) return -1;
      return Uw < ww.length && " " === ww[Uw] ? Uw + 1 : -1
    }

    function Zw(ww, Pw) {
      const Uw = Ew(ww, Pw),
        Fw = Uw < 0 ? -1 : Ew(ww, Uw);
      return Fw < 0 ? null : {
        script: Uw,
        where: Fw
      }
    }

    function gw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ww) return "t";
      const Uw = Zw(ww, 0);
      if (null === Uw || ww.length - Uw.where > Lw) return "t";
      let Fw = "";
      for (let Lw = Uw.where; Lw < ww.length; Lw++) Fw += ww[Lw];
      if (!tw(Fw)) return "t";
      let Dw = 2;
      for (let Lw = 0; Lw < ww.length;) {
        const Pw = ew(ww, Lw);
        Dw += Qw(ww, Lw, Pw), Lw += Pw
      }
      if (Dw <= Pw) return `t ${ww}`;
      const uw = Kw(ww),
        jw = Pw - 2 - (ww.length - uw);
      if (jw < Uw.where) return "t";
      const pw = hw(ww, uw, jw);
      let ow = "t ";
      for (let Lw = 0; Lw < pw; Lw++) ow += ww[Lw];
      for (let Lw = uw; Lw < ww.length; Lw++) ow += ww[Lw];
      return ow
    }
    const Ww = 62;

    function nw(ww) {
      let Pw = "so:";
      const Uw = hw(ww, ww.length, Ww - Pw.length);
      for (let Fw = 0; Fw < Uw; Fw++) Pw += ww[Fw];
      return Pw
    }
    const sw = "BABYLON ",
      aw = "DECODE ",
      Aw = "BABYLON@ ",
      lw = "BABYLON~ ",
      dw = "BABYLON~@ ",
      Hw = "BABYLON+ ";

    function qw(ww) {
      return nw(sw + ww)
    }

    function Mw(ww) {
      return nw(lw + ww)
    }

    function mw(ww, Pw) {
      return nw(Aw + ww + " " + Pw)
    }

    function fw(ww, Pw) {
      return nw(dw + ww + " " + Pw)
    }

    function Bw(ww) {
      return nw(aw + ww)
    }
    const zw = ["1", "2+", "10+", "100+", "1000+"];

    function Yw(ww, Pw) {
      return nw(Hw + ww + " " + function(ww) {
        return zw[ww >= 1e3 ? 4 : ww >= 100 ? 3 : ww >= 10 ? 2 : ww >= 2 ? 1 : 0]
      }(Pw))
    }
  },
  43962: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43940: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43948: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43934: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43956: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);