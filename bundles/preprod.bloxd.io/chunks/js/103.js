export const id = 103;
export const ids = [103];
export const modules = {
  6801: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Xr
    });
    var mr = or(20),
      xr = or(25),
      Vr = or(1432),
      Zr = or(2763);
    const dr = 3e4,
      Rr = 1e3;

    function gr() {
      return "visible" === document.visibilityState && "inGame" === mr.d.get("gameState") && (0, Vr.x)()
    }

    function Xr(rr, Wr) {
      (0, Zr.s)() || function(rr, Wr, or) {
        let mr = 0;
        const xr = setInterval((() => {
          Wr() && (mr += Rr, mr >= rr && (clearInterval(xr), or()))
        }), Rr)
      }(dr, gr, (() => {
        Wr().then((() => {
          rr(`saved for the player after ${dr/1e3} s of play`), (0, Zr.E)(), xr.l.Un("chat", {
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
  42217: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Nr,
      e: () => Ur,
      g: () => Fr,
      j: () => Qr
    });
    var mr = or(6801),
      xr = or(11352),
      Vr = or(2763),
      Zr = or(7003);
    const dr = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function Rr(rr) {
      return Math.round(rr / 100) / 10
    }

    function gr(rr) {
      return rr === Zr.Lb.Waiting ? 3e4 : 5e3
    }
    class Xr {
      constructor(rr, Wr) {
        this.line = rr, this.maxLines = Wr, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(rr) {
        this.lines < this.maxLines && (this.lines++, this.line(rr))
      }
      jobSent(rr, Wr, or) {
        if (this.lastJobs.delete(rr), this.lastJobs.set(rr, {
            jobId: Wr,
            sentAt: or,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const mr of this.lastJobs.keys())
            if (!this.staleChunks.has(mr)) {
              this.lastJobs.delete(mr);
              break
            }
      }
      emptied(rr, Wr) {
        const or = this.staleChunks.get(rr);
        void 0 !== or && (or.emptiedAt = Wr)
      }
      jobBack(rr, Wr, or) {
        const mr = this.lastJobs.get(rr);
        (null === mr || void 0 === mr ? void 0 : mr.jobId) === Wr && (mr.receivedAt = or)
      }
      jobEnded(rr, Wr, or, mr) {
        const xr = this.lastJobs.get(rr);
        (null === xr || void 0 === xr ? void 0 : xr.jobId) === Wr && (xr.end = or, xr.endedAt = mr)
      }
      stale(rr, Wr, or, mr, xr) {
        this.staleSeen++;
        const Vr = this.staleChunks.get(rr);
        if (void 0 !== Vr && Vr.version === Wr) return Vr.shown = or, Vr.flags = mr, Vr.audit = this.audits, void(Vr.leftAt = 0);
        void 0 === Vr && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(rr, {
          version: Wr,
          shown: or,
          flags: mr,
          since: xr,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(rr, Wr, or, mr) {
        this.lastAudit = {
          checked: rr,
          stale: Wr,
          due: or
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const xr = this.staleSeen === Wr && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let Vr = 0;
        for (const [Zr, dr] of this.staleChunks) dr.audit === this.audits ? dr.reported || mr - dr.since < gr(dr.flags) || Vr >= 5 || (Vr++, dr.reported = !0, this.staleLine(this.foundLine(Zr, dr, mr))) : xr && this.left(Zr, dr, mr);
        this.audits++
      }
      left(rr, Wr, or) {
        if (!Wr.reported) return void this.staleChunks.delete(rr);
        const mr = this.lastJobs.get(rr);
        return "shown" === (null === mr || void 0 === mr ? void 0 : mr.end) && mr.endedAt >= Wr.since ? (this.staleChunks.delete(rr), void this.staleLine(`stale mesh (${rr}) fixed after ${Rr(or-Wr.since)} s: job ${mr.jobId} shown`)) : Wr.emptiedAt > 0 ? (this.staleChunks.delete(rr), void this.staleLine(`stale mesh (${rr}) fixed after ${Rr(or-Wr.since)} s: its old mesh went (all air)`)) : (0 === Wr.leftAt && (Wr.leftAt = or), void(or - Wr.leftAt >= 1e4 && (this.staleChunks.delete(rr), this.staleLine(`stale mesh (${rr}) no longer audited for ${Rr(or-Wr.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${Rr(or-Wr.since)} s ago`))))
      }
      makeRoom() {
        let rr = null,
          Wr = 1 / 0;
        for (const [or, mr] of this.staleChunks) {
          if (mr.audit === this.audits) continue;
          const xr = mr.audit + (mr.reported ? 30 : 0);
          xr < Wr && (rr = or, Wr = xr)
        }
        return null !== rr && (this.staleChunks.delete(rr), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(rr) {
        const Wr = this.lastAudit;
        if (null === Wr) return "";
        let or = 0;
        for (const xr of this.staleChunks.values()) !xr.reported && rr - xr.since >= gr(xr.flags) && or++;
        const mr = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${Wr.stale} stale, ${Wr.due} due of ${Wr.checked} chunks${or>0?`, ${or} stale unlisted`:""}${mr}`
      }
      foundLine(rr, Wr, or) {
        const mr = Object.keys(dr).filter((rr => 0 !== (Wr.flags & Zr.Lb[rr]))).map((rr => `, ${dr[rr]}`)),
          xr = Wr.shown < 0 ? "no mesh on screen" : `mesh on screen v${Wr.shown}`,
          Vr = this.lastJobs.get(rr),
          gr = rr => `${Rr(or-rr)} s ago`,
          Xr = void 0 === Vr ? "no job seen" : `last job ${Vr.jobId} sent ${gr(Vr.sentAt)}` + (Vr.receivedAt > 0 ? `, back ${gr(Vr.receivedAt)}` : ", not back") + (null !== Vr.end ? `, ${Vr.end} ${gr(Vr.endedAt)}` : "");
        return `stale mesh (${rr}) for ${Rr(or-Wr.since)} s: voxels v${Wr.version}, ${xr}${mr.join("")} | ${Xr}`
      }
    }
    const nr = 20,
      Sr = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Er = 0;

    function Br(rr) {
      return [...rr].sort(((rr, Wr) => rr - Wr))
    }
    const Nr = [];

    function Ur(rr, Wr, or) {
      return `${rr},${Wr},${or}`
    }
    class zr {
      constructor() {
        this.remote = (0, Vr.s)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Xr((rr => {
          this.line(rr)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(rr, Wr) {
        var or;
        const mr = null !== (or = this.pending.get(rr)) && void 0 !== or ? or : [];
        mr.push({
          editAt: Wr,
          meshJobId: 0
        }), this.pending.set(rr, mr)
      }
      frame(rr) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, rr - this.lastFrameAt)), this.lastFrameAt = rr, this.frames++, rr - this.windowStart >= this.summaryMs && this.summarise(rr)
      }
      sent(rr, Wr, or, mr, xr, Vr, Zr) {
        this.jobs.set(Wr, {
          key: rr,
          sentAt: Zr,
          receivedAt: 0,
          ahead: or,
          inFlight: mr,
          capacity: xr,
          jobMs: 0
        }), this.staleMeshes.jobSent(rr, Wr, Zr), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, or), this.maxCapacity = Math.max(this.maxCapacity, xr);
        for (const Rr of null !== (dr = this.pending.get(rr)) && void 0 !== dr ? dr : []) {
          var dr;
          Vr.includes(Rr.meshJobId) || (Rr.meshJobId = Wr)
        }
      }
      received(rr, Wr, or) {
        const mr = this.jobs.get(rr);
        void 0 !== mr && (this.roundTrips.push(or - mr.sentAt), mr.receivedAt = or, mr.jobMs = Wr, this.staleMeshes.jobBack(mr.key, rr, or))
      }
      failed(rr, Wr) {
        const or = this.jobs.get(rr);
        void 0 !== or && this.staleMeshes.jobEnded(or.key, rr, "failed", Wr), this.jobs.delete(rr)
      }
      reassign(rr, Wr, or, mr) {
        this.staleMeshes.jobEnded(rr, Wr, "replaced", mr), this.jobs.delete(Wr);
        for (const Vr of null !== (xr = this.pending.get(rr)) && void 0 !== xr ? xr : []) {
          var xr;
          Vr.meshJobId === Wr && (Vr.meshJobId = or)
        }
      }
      applied(rr, Wr, or) {
        this.staleMeshes.jobEnded(rr, Wr, "shown", or);
        const mr = this.jobs.get(Wr);
        this.jobs.delete(Wr), void 0 !== mr && this.show(rr, mr, or, (rr => rr.meshJobId === Wr))
      }
      emptied(rr, Wr, or) {
        if (this.staleMeshes.emptied(rr, or), !Wr) return;
        const mr = {
          key: rr,
          sentAt: or,
          receivedAt: or,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(rr, mr, or, (() => !0))
      }
      stale(rr, Wr, or, mr, xr) {
        this.staleMeshes.stale(rr, Wr, or, mr, xr)
      }
      audited(rr, Wr, or, mr) {
        this.staleMeshes.audited(rr, Wr, or, mr)
      }
      recordsLost(rr) {
        this.staleMeshes.recordsLost(), this.line(`${rr} core records lost to a full log`)
      }
      line(rr) {
        if (this.remote) {
          if (200 === Er && (Er++, (0, Vr.k)("remesh", "line cap (200) reached: no more remesh lines this page")), Er > 200) return;
          Er++
        }(0, Vr.k)("remesh", rr)
      }
      show(rr, Wr, or, mr) {
        const xr = this.pending.get(rr);
        if (!xr) return;
        const Vr = xr.filter((xr => !mr(xr) || (this.record(rr, xr.editAt, Wr, or), !1)));
        Vr.length > 0 ? this.pending.set(rr, Vr) : this.pending.delete(rr)
      }
      Cn(rr) {
        this.reported += rr, this === Dr && this.reported >= nr && null !== pr && (pr(), pr = null)
      }
      record(rr, Wr, or, mr) {
        const xr = {
          totalMs: mr - Wr,
          slotMs: or.sentAt - Wr,
          workerMs: or.receivedAt - or.sentAt,
          applyMs: mr - or.receivedAt,
          ahead: or.ahead,
          inFlight: or.inFlight,
          capacity: or.capacity,
          jobMs: or.jobMs
        };
        if (this.edits[this.nextEdit] = xr, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(xr.totalMs), this.Cn(1), xr.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const Vr = rr => Math.round(rr);
        this.line(`slow edit (${rr}) shown in ${Vr(xr.totalMs)} ms: slot ${Vr(xr.slotMs)}, worker ${Vr(xr.workerMs)} (${xr.ahead} ahead, ${xr.inFlight}/${xr.capacity} in flight; job ${Vr(xr.jobMs)}), apply ${Vr(xr.applyMs)}`)
      }
      summarise(rr) {
        const Wr = (rr - this.windowStart) / 1e3;
        for (const [or, mr] of this.pending) {
          const Wr = mr.filter((Wr => rr - Wr.editAt <= 1e4));
          this.gaveUp += mr.length - Wr.length, this.Cn(mr.length - Wr.length), Wr.length > 0 ? this.pending.set(or, Wr) : this.pending.delete(or)
        }
        for (const [or, mr] of this.jobs) rr - mr.sentAt > (mr.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(or);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const or = Br(this.roundTrips),
            mr = Br(this.windowEdits),
            Vr = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/Wr)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,xr.f)(or,.5))} max ${Math.round((0,xr.f)(or,1))} ms | ${mr.length} edits shown, p50 ${Math.round((0,xr.f)(mr,.5))} max ${Math.round((0,xr.f)(mr,1))} ms${Vr>0?`, ${Vr} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(rr)}`)
        }
        this.windowStart = rr, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const rr = Sr.map((rr => {
          const Wr = Br(this.edits.map((Wr => Wr[rr])));
          return `${rr}: p50 ${Math.round((0,xr.f)(Wr,.5))} p90 ${Math.round((0,xr.f)(Wr,.9))} max ${Math.round((0,xr.f)(Wr,1))}`
        }));
        return [`${this.edits.length} edits`, ...rr].join("\n")
      }
      dump() {
        const rr = this.edits.map((rr => Sr.map((Wr => Math.round(10 * rr[Wr]) / 10)).join(",")));
        return [this.stats(), Sr.join(","), ...rr].join("\n")
      }
    }
    let Dr = null,
      pr = null,
      Kr = !1,
      Lr = null;

    function lr() {
      return new Promise((rr => {
        null !== Dr && Dr.reported >= nr ? rr() : pr = rr
      }))
    }

    function Qr() {
      const rr = new zr;
      return Dr = rr, (0, Vr.s)() || ((0, Vr.i)("remesh", (() => rr.dump())), (0, Vr.e)("remeshStats", (() => {
        console.log(rr.stats())
      })), Kr || (Kr = !0, (0, mr.d)((Wr => {
        rr.line(Wr)
      }), lr))), rr
    }

    function Fr(rr, Wr, or) {
      var mr;
      null === (mr = Lr) || void 0 === mr || mr.edit(rr, Wr, or)
    }
  },
  42225: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => hr,
      e: () => cr,
      g: () => Ar,
      k: () => br,
      l: () => er,
      n: () => Ir,
      r: () => Cr
    });
    var mr = or(42230),
      xr = or(55),
      Vr = or(8);

    function Zr(rr, Wr) {
      for (let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; or + Wr.length <= rr.length; or++) {
        let mr = 0;
        for (; mr < Wr.length && rr[or + mr] === Wr[mr];) mr++;
        if (mr === Wr.length) return or
      }
      return -1
    }
    const dr = ["chrome-extension", "extension"],
      Rr = ["http", "https", "ws", "wss", "ftp"],
      gr = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Xr = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function nr(rr) {
      const Wr = Zr("ABCDEFGHIJKLMNOPQRSTUVWXYZ", rr);
      return -1 === Wr ? rr : "abcdefghijklmnopqrstuvwxyz" [Wr]
    }

    function Sr(rr, Wr, or, mr) {
      for (let xr = 0; xr < mr.length; xr++)
        if (or - Wr === mr[xr].length && Zr(rr, mr[xr], Wr) === Wr) return !0;
      return !1
    }

    function Er(rr, Wr) {
      const or = Zr(rr, "://");
      if (-1 === or) return rr;
      let mr = "";
      for (let Zr = 0; Zr < or; Zr++) mr += nr(rr[Zr]);
      const xr = mr + "://";
      let Vr = "";
      for (let Zr = or + 3; Zr < rr.length && (":" !== rr[Zr] || "[" === Vr[0]); Zr++) Vr += nr(rr[Zr]);
      if ("" === Vr) return xr;
      if (function(rr, Wr) {
          for (let or = Zr(rr, Wr); - 1 !== or; or = Zr(rr, Wr, or + 1))
            for (let mr = or + Wr.length; mr < rr.length; mr++) {
              const Wr = rr[mr];
              if ("@" === Wr) return !0;
              if ("/" === Wr || "\n" === Wr || " " === Wr || "?" === Wr || "#" === Wr) break
            }
          return !1
        }(Wr, rr)) return xr + "-";
      const Er = Sr(mr, 0, mr.length, Rr);
      if (Er && "[" === Vr[0]) return xr + "ip";
      for (let Zr = 0; Zr < Vr.length; Zr++)
        if (!((Br = Vr[Zr]) >= "a" && Br <= "z" || Br >= "0" && Br <= "9" || "." === Br || "-" === Br || "_" === Br)) return xr + "-";
      var Br;
      return Sr(mr, 0, mr.length, dr) ? xr + Vr : xr + (Er ? function(rr) {
        let Wr = rr.length;
        Wr > 0 && "." === rr[Wr - 1] && Wr--;
        let or = 0,
          mr = -1,
          xr = -1;
        for (let dr = 0; dr < Wr; dr++) "." === rr[dr] && (xr = mr, mr = or, or = dr + 1);
        let Vr = or < Wr;
        for (let dr = or; dr < Wr; dr++) Vr = Vr && rr[dr] >= "0" && rr[dr] <= "9";
        if (Vr || Wr - or > 2 && "0" === rr[or] && "x" === rr[or + 1]) return "ip";
        if (-1 === mr || Sr(rr, or, Wr, gr)) return "local";
        let Zr = "";
        for (let dr = Wr - or === 2 && Sr(rr, mr, or - 1, Xr) && -1 !== xr ? xr : mr; dr < Wr; dr++) Zr += rr[dr];
        return Zr
      }(Vr) : "-")
    }
    const Br = /[(@\s]([^\s(@]+)$/,
      Nr = /:\d/;

    function Ur(rr) {
      return "(" === rr || ")" === rr || "@" === rr || "," === rr || " " === rr || "\t" === rr
    }

    function zr(rr, Wr) {
      let or = Wr;
      for (; or > 0 && !Ur(rr[or - 1]);) or--;
      let mr = Wr;
      for (; mr < rr.length && !Ur(rr[mr]);) mr++;
      let xr = "";
      for (let Vr = or; Vr < mr; Vr++) xr += rr[Vr];
      return xr
    }
    const Dr = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      pr = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Kr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      Lr = ".user.js";
    const lr = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Qr(rr, Wr) {
      let or = "";
      for (let mr = Wr.index + Wr[0].length; mr < rr.length; mr++) or += rr[mr];
      return or
    }

    function Fr(rr, Wr) {
      return 0 === Zr(Wr[0], xr.e) ? function(rr, Wr) {
        if (function(rr, Wr) {
            const or = "blob:",
              mr = Wr.index - 5;
            let xr = 0;
            for (; mr >= 0 && xr < 5 && rr[mr + xr] === or[xr];) xr++;
            return 5 === xr
          }(rr, Wr)) return "blob:" + xr.e;
        const or = (0, Vr.m)(Vr.U, lr, [Qr(rr, Wr)]);
        return xr.e + (null === or ? "" : or[1])
      }(rr, Wr) : Er(Wr[0], rr)
    }

    function ar(rr, Wr) {
      let or = 0;
      for (; or < Dr.length && Dr[or].origin !== Wr[0];) or++;
      if (or === Dr.length) return Fr(rr, Wr);
      const mr = (0, Vr.m)(Vr.U, pr, [Qr(rr, Wr)]),
        xr = null === mr ? "" : function(rr) {
          let Wr = rr.length,
            or = 0;
          for (; or < Lr.length && Wr > Lr.length && rr[Wr - Lr.length + or] === Lr[or];) or++;
          or === Lr.length && (Wr -= Lr.length);
          let mr = "",
            xr = !1;
          for (let Vr = 0; Vr < Wr; Vr++) {
            let Wr = rr[Vr];
            "+" === Wr ? Wr = " " : "%" === Wr && (Wr = "2" === rr[Vr + 1] && "0" === rr[Vr + 2] ? " " : "_", Vr += 2), -1 !== Zr(Kr, Wr) ? (mr += Wr, xr = !1) : xr || (mr += "_", xr = !0)
          }
          return mr
        }(mr[1]);
      return "" === xr ? Wr[0] : Dr[or].tag + " " + xr
    }

    function Cr(rr, Wr) {
      return (0, mr.z)(fr(rr, Wr))
    }

    function Ar(rr, Wr, or) {
      const Vr = (0, xr.i)(rr);
      let dr = 0;
      for (; dr < or && -1 === Zr(Vr, Wr[dr]);) dr++;
      return (0, mr.k)(fr(Vr, dr < or ? Wr[dr] : null))
    }

    function fr(rr, Wr) {
      var or;
      const mr = /[^\n]+/g,
        xr = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        dr = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Rr = null,
        gr = null,
        Xr = (0, Vr.m)(Vr.U, mr, [rr]);
      for (; null !== Xr;) {
        const or = (0, Vr.m)(Vr.U, xr, [Xr[0]]),
          nr = null === Wr ? -1 : Zr(Xr[0], Wr);
        if (-1 !== nr) {
          if (null !== or) return ar(Xr[0], or);
          const rr = zr(Xr[0], nr),
            Wr = (0, Vr.m)(Vr.U, Br, [Xr[0]]),
            mr = null !== (0, Vr.m)(Vr.U, Nr, [rr]) ? rr : null === Wr ? null : Wr[1],
            xr = null === mr ? null : (0, Vr.m)(Vr.U, dr, [mr]);
          if (null !== xr && "" !== xr[1]) return xr[1]
        }
        null !== or && (null === Rr ? Rr = or[0] : null === gr && or[0] !== Rr && (gr = Fr(Xr[0], or))), Xr = (0, Vr.m)(Vr.U, mr, [rr])
      }
      return null !== (or = gr) && void 0 !== or ? or : null === Rr ? "none" : "own"
    }
    const wr = /:(\d+):(\d+)\)?$/;

    function Or(rr, Wr) {
      const or = (0, Vr.m)(Vr.U, wr, [Wr]);
      return null === or ? rr : rr + ":" + or[1] + ":" + or[2]
    }

    function kr(rr) {
      const Wr = /[^\n]+/g,
        or = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let mr = null,
        xr = "",
        dr = !1,
        Rr = (0, Vr.m)(Vr.U, Wr, [rr]);
      for (; null !== Rr;) {
        const gr = (0, Vr.m)(Vr.U, or, [Rr[0]]),
          Xr = null === gr ? (0, Vr.m)(Vr.U, Br, [Rr[0]]) : null,
          nr = null !== Xr && null !== (0, Vr.m)(Vr.U, Nr, [Xr[1]]) && 0 !== Zr(Xr[1], "wasm:") ? Xr[1] : null;
        if (null === mr) null !== gr ? (mr = gr[2], xr = gr[4]) : null !== nr && (mr = "");
        else if (null !== gr) {
          if (dr = !0, "" !== gr[1]) return {
            reader: "inline",
            frame: Or("blob", Rr[0])
          };
          if (gr[2] !== mr) {
            const rr = "moz-extension" === gr[3] || "safari-web-extension" === gr[3];
            let Wr = "";
            for (let or = 0; or < gr[5].length && or < 20; or++) Wr += gr[5][or];
            return {
              reader: rr ? gr[3] : gr[2],
              frame: Or("" === Wr ? "-" : Wr, Rr[0])
            }
          }
          if (gr[4] !== xr) return {
            reader: "inline",
            frame: Or("inline", Rr[0])
          }
        } else if (null !== nr) {
          const rr = -1 !== Zr(Rr[0], "userscript") || -1 !== Zr(Rr[0], ".user.js");
          return {
            reader: rr ? "userscript" : "inline",
            frame: Or(rr ? "userscript" : "eval", Rr[0])
          }
        }
        Rr = (0, Vr.m)(Vr.U, Wr, [rr])
      }
      const gr = dr ? "own" : "unknown";
      return {
        reader: gr,
        frame: gr
      }
    }

    function hr(rr) {
      return (0, mr.j)(Er(kr(rr).reader, rr))
    }

    function cr(rr, Wr) {
      return (0, mr.g)(vr(Wr), kr(rr).frame)
    }

    function br(rr, Wr) {
      if (null === rr) return null;
      let or = "";
      for (let mr = Zr(rr, "://") + 3; mr < rr.length && "/" !== rr[mr]; mr++) or += rr[mr];
      return (0, mr.l)(or, Wr)
    }
    const Gr = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function tr(rr) {
      let Wr = "",
        or = 0,
        mr = 0;
      for (let xr = 0; xr <= rr.length; xr++)
        if (xr === rr.length || "\n" === rr[xr]) {
          let dr = "";
          for (let Wr = mr; Wr < xr; Wr++) dr += rr[Wr];
          if (1 === or && null !== (0, Vr.m)(Vr.U, Gr, [dr])) {
            mr = xr + 1;
            continue
          }
          1 === or ? or = 2 : 0 === or && -1 !== Zr(dr, "://") && (or = 1), Wr += dr + "\n", mr = xr + 1
        } return Wr
    }

    function er(rr) {
      const Wr = tr(rr);
      return (0, mr.v)(Er(kr(Wr).reader, Wr))
    }

    function Ir(rr, Wr) {
      return (0, mr.t)(vr(Wr), kr(tr(rr)).frame)
    }

    function vr(rr) {
      if ("string" !== typeof rr || 0 === rr.length) return "-";
      let Wr = 2166136261;
      const or = rr.length < 4096 ? rr.length : 4096;
      for (let xr = 0; xr <= or; xr++) Wr ^= xr === or ? rr.length : (0, Vr.m)(Vr.cb, rr, [xr]), Wr = Wr + (Wr << 1) + (Wr << 4) + (Wr << 7) + (Wr << 8) + (Wr << 24) >>> 0;
      let mr = "";
      for (let xr = 28; xr >= 0; xr -= 4) mr += "0123456789abcdef" [Wr >>> xr & 15];
      return mr
    }
  },
  42230: (rr, Wr, or) => {
    function mr(rr) {
      return "string" !== typeof rr || 2 !== rr.length && ":" !== rr[2] ? null : rr[0] + rr[1]
    }
    or.d(Wr, {
      B: () => zr,
      e: () => Dr,
      g: () => fr,
      j: () => Cr,
      k: () => Or,
      l: () => hr,
      m: () => dr,
      n: () => Zr,
      r: () => Vr,
      t: () => wr,
      v: () => Ar,
      w: () => Rr,
      z: () => pr
    });
    const xr = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Vr(rr) {
      if (function(rr) {
          for (let Wr = 0; Wr < xr.length; Wr++)
            if (rr === xr[Wr]) return !0;
          return !1
        }(rr)) return !1;
      const Wr = mr(rr);
      return "op" === Wr || "ep" === Wr || "wi" === Wr || "pp" === Wr || "fp:call" === rr || "fp:t" === rr
    }

    function Zr(rr) {
      return "fp" === mr(rr) && !Vr(rr)
    }

    function dr(rr) {
      if ("string" !== typeof rr) return !1;
      return "o" === rr[0] && "p" === rr[1] && (2 === rr.length || ":" === rr[2]) || "fp:call" === rr || "2" === rr || "t" === rr || "a" === rr
    }

    function Rr(rr, Wr) {
      return `~${function(rr){return rr.length<2?rr:":"===rr[1]?rr[0]:rr[0]+rr[1]}(Wr)}~${rr}`
    }
    const gr = 200;

    function Xr(rr) {
      let Wr = rr.length - 1;
      for (let or = 0; or < 2; or++) {
        const or = Wr;
        for (; Wr >= 0 && rr[Wr] >= "0" && rr[Wr] <= "9";) Wr--;
        if (Wr < 0 || Wr === or || ":" !== rr[Wr]) return -1;
        Wr--
      }
      return Wr + 1
    }

    function nr(rr) {
      return "unknown" === rr || Xr(rr) >= 0
    }

    function Sr(rr, Wr) {
      return rr[Wr] >= "\ud800" && rr[Wr] <= "\udbff" && Wr + 1 < rr.length && rr[Wr + 1] >= "\udc00" && rr[Wr + 1] <= "\udfff" ? 2 : 1
    }

    function Er(rr, Wr, or) {
      return 2 === or ? 4 : rr[Wr] <= "\x7f" ? 1 : rr[Wr] <= "\u07ff" ? 2 : 3
    }

    function Br(rr, Wr, or) {
      let mr = 0;
      for (; mr < Wr;) {
        const Wr = Sr(rr, mr),
          xr = Er(rr, mr, Wr);
        if (xr > or) break;
        or -= xr, mr += Wr
      }
      return mr
    }

    function Nr(rr, Wr) {
      let or = Wr + 8;
      if (Wr < rr.length && "-" === rr[Wr]) or = Wr + 1;
      else
        for (let mr = Wr; mr < or; mr++)
          if (mr >= rr.length || !(rr[mr] >= "0" && rr[mr] <= "9" || rr[mr] >= "a" && rr[mr] <= "f")) return -1;
      return or < rr.length && " " === rr[or] ? or + 1 : -1
    }

    function Ur(rr, Wr) {
      const or = Nr(rr, Wr),
        mr = or < 0 ? -1 : Nr(rr, or);
      return mr < 0 ? null : {
        script: or,
        where: mr
      }
    }

    function zr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof rr) return "t";
      const or = Ur(rr, 0);
      if (null === or || rr.length - or.where > gr) return "t";
      let mr = "";
      for (let gr = or.where; gr < rr.length; gr++) mr += rr[gr];
      if (!nr(mr)) return "t";
      let xr = 2;
      for (let gr = 0; gr < rr.length;) {
        const Wr = Sr(rr, gr);
        xr += Er(rr, gr, Wr), gr += Wr
      }
      if (xr <= Wr) return `t ${rr}`;
      const Vr = Xr(rr),
        Zr = Wr - 2 - (rr.length - Vr);
      if (Zr < or.where) return "t";
      const dr = Br(rr, Vr, Zr);
      let Rr = "t ";
      for (let gr = 0; gr < dr; gr++) Rr += rr[gr];
      for (let gr = Vr; gr < rr.length; gr++) Rr += rr[gr];
      return Rr
    }
    const Dr = 62;

    function pr(rr) {
      let Wr = "so:";
      const or = Br(rr, rr.length, Dr - Wr.length);
      for (let mr = 0; mr < or; mr++) Wr += rr[mr];
      return Wr
    }
    const Kr = "BABYLON ",
      Lr = "DECODE ",
      lr = "BABYLON@ ",
      Qr = "BABYLON~ ",
      Fr = "BABYLON~@ ",
      ar = "BABYLON+ ";

    function Cr(rr) {
      return pr(Kr + rr)
    }

    function Ar(rr) {
      return pr(Qr + rr)
    }

    function fr(rr, Wr) {
      return pr(lr + rr + " " + Wr)
    }

    function wr(rr, Wr) {
      return pr(Fr + rr + " " + Wr)
    }

    function Or(rr) {
      return pr(Lr + rr)
    }
    const kr = ["1", "2+", "10+", "100+", "1000+"];

    function hr(rr, Wr) {
      return pr(ar + rr + " " + function(rr) {
        return kr[rr >= 1e3 ? 4 : rr >= 100 ? 3 : rr >= 10 ? 2 : rr >= 2 ? 1 : 0]
      }(Wr))
    }
  },
  42184: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42164: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42169: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42162: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42175: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);