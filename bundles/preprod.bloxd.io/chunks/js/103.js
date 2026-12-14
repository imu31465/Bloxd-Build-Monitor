export const id = 103;
export const ids = [103];
export const modules = {
  7227: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip
    });
    var Zp = gp(18),
      Tp = gp(20),
      zp = gp(1662),
      Op = gp(1735);
    const Dp = 3e4,
      ap = 1e3;

    function Bp() {
      return "visible" === document.visibilityState && "inGame" === Zp.b.get("gameState") && (0, zp.B)()
    }

    function Ip(pp, op) {
      (0, Op.p)() || function(pp, op, gp) {
        let Zp = 0;
        const Tp = setInterval((() => {
          op() && (Zp += ap, Zp >= pp && (clearInterval(Tp), gp()))
        }), ap)
      }(Dp, Bp, (() => {
        op().then((() => {
          pp(`saved for the player after ${Dp/1e3} s of play`), (0, Op.A)(), Tp.e.Zl("chat", {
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
  43198: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      g: () => ip,
      k: () => Fp,
      m: () => Rp
    });
    var Zp = gp(7227),
      Tp = gp(11797),
      zp = gp(1735),
      Op = gp(7419);
    const Dp = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function ap(pp) {
      return Math.round(pp / 100) / 10
    }

    function Bp(pp) {
      return pp === Op.Qb.Waiting ? 3e4 : 5e3
    }
    class Ip {
      constructor(pp, op) {
        this.line = pp, this.maxLines = op, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(pp) {
        this.lines < this.maxLines && (this.lines++, this.line(pp))
      }
      jobSent(pp, op, gp) {
        if (this.lastJobs.delete(pp), this.lastJobs.set(pp, {
            jobId: op,
            sentAt: gp,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const Zp of this.lastJobs.keys())
            if (!this.staleChunks.has(Zp)) {
              this.lastJobs.delete(Zp);
              break
            }
      }
      emptied(pp, op) {
        const gp = this.staleChunks.get(pp);
        void 0 !== gp && (gp.emptiedAt = op)
      }
      jobBack(pp, op, gp) {
        const Zp = this.lastJobs.get(pp);
        (null === Zp || void 0 === Zp ? void 0 : Zp.jobId) === op && (Zp.receivedAt = gp)
      }
      jobEnded(pp, op, gp, Zp) {
        const Tp = this.lastJobs.get(pp);
        (null === Tp || void 0 === Tp ? void 0 : Tp.jobId) === op && (Tp.end = gp, Tp.endedAt = Zp)
      }
      stale(pp, op, gp, Zp, Tp) {
        this.staleSeen++;
        const zp = this.staleChunks.get(pp);
        if (void 0 !== zp && zp.version === op) return zp.shown = gp, zp.flags = Zp, zp.audit = this.audits, void(zp.leftAt = 0);
        void 0 === zp && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(pp, {
          version: op,
          shown: gp,
          flags: Zp,
          since: Tp,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(pp, op, gp, Zp) {
        this.lastAudit = {
          checked: pp,
          stale: op,
          due: gp
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const Tp = this.staleSeen === op && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let zp = 0;
        for (const [Op, Dp] of this.staleChunks) Dp.audit === this.audits ? Dp.reported || Zp - Dp.since < Bp(Dp.flags) || zp >= 5 || (zp++, Dp.reported = !0, this.staleLine(this.foundLine(Op, Dp, Zp))) : Tp && this.left(Op, Dp, Zp);
        this.audits++
      }
      left(pp, op, gp) {
        if (!op.reported) return void this.staleChunks.delete(pp);
        const Zp = this.lastJobs.get(pp);
        return "shown" === (null === Zp || void 0 === Zp ? void 0 : Zp.end) && Zp.endedAt >= op.since ? (this.staleChunks.delete(pp), void this.staleLine(`stale mesh (${pp}) fixed after ${ap(gp-op.since)} s: job ${Zp.jobId} shown`)) : op.emptiedAt > 0 ? (this.staleChunks.delete(pp), void this.staleLine(`stale mesh (${pp}) fixed after ${ap(gp-op.since)} s: its old mesh went (all air)`)) : (0 === op.leftAt && (op.leftAt = gp), void(gp - op.leftAt >= 1e4 && (this.staleChunks.delete(pp), this.staleLine(`stale mesh (${pp}) no longer audited for ${ap(gp-op.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${ap(gp-op.since)} s ago`))))
      }
      makeRoom() {
        let pp = null,
          op = 1 / 0;
        for (const [gp, Zp] of this.staleChunks) {
          if (Zp.audit === this.audits) continue;
          const Tp = Zp.audit + (Zp.reported ? 30 : 0);
          Tp < op && (pp = gp, op = Tp)
        }
        return null !== pp && (this.staleChunks.delete(pp), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(pp) {
        const op = this.lastAudit;
        if (null === op) return "";
        let gp = 0;
        for (const Tp of this.staleChunks.values()) !Tp.reported && pp - Tp.since >= Bp(Tp.flags) && gp++;
        const Zp = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${op.stale} stale, ${op.due} due of ${op.checked} chunks${gp>0?`, ${gp} stale unlisted`:""}${Zp}`
      }
      foundLine(pp, op, gp) {
        const Zp = Object.keys(Dp).filter((pp => 0 !== (op.flags & Op.Qb[pp]))).map((pp => `, ${Dp[pp]}`)),
          Tp = op.shown < 0 ? "no mesh on screen" : `mesh on screen v${op.shown}`,
          zp = this.lastJobs.get(pp),
          Bp = pp => `${ap(gp-pp)} s ago`,
          Ip = void 0 === zp ? "no job seen" : `last job ${zp.jobId} sent ${Bp(zp.sentAt)}` + (zp.receivedAt > 0 ? `, back ${Bp(zp.receivedAt)}` : ", not back") + (null !== zp.end ? `, ${zp.end} ${Bp(zp.endedAt)}` : "");
        return `stale mesh (${pp}) for ${ap(gp-op.since)} s: voxels v${op.version}, ${Tp}${Zp.join("")} | ${Ip}`
      }
    }
    const lp = 20,
      bp = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let jp = 0;

    function qp(pp) {
      return [...pp].sort(((pp, op) => pp - op))
    }
    const Cp = [];

    function ip(pp, op, gp) {
      return `${pp},${op},${gp}`
    }
    class Up {
      constructor() {
        this.remote = (0, zp.p)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Ip((pp => {
          this.line(pp)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(pp, op) {
        var gp;
        const Zp = null !== (gp = this.pending.get(pp)) && void 0 !== gp ? gp : [];
        Zp.push({
          editAt: op,
          meshJobId: 0
        }), this.pending.set(pp, Zp)
      }
      frame(pp) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, pp - this.lastFrameAt)), this.lastFrameAt = pp, this.frames++, pp - this.windowStart >= this.summaryMs && this.summarise(pp)
      }
      sent(pp, op, gp, Zp, Tp, zp, Op) {
        this.jobs.set(op, {
          key: pp,
          sentAt: Op,
          receivedAt: 0,
          ahead: gp,
          inFlight: Zp,
          capacity: Tp,
          jobMs: 0
        }), this.staleMeshes.jobSent(pp, op, Op), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, gp), this.maxCapacity = Math.max(this.maxCapacity, Tp);
        for (const ap of null !== (Dp = this.pending.get(pp)) && void 0 !== Dp ? Dp : []) {
          var Dp;
          zp.includes(ap.meshJobId) || (ap.meshJobId = op)
        }
      }
      received(pp, op, gp) {
        const Zp = this.jobs.get(pp);
        void 0 !== Zp && (this.roundTrips.push(gp - Zp.sentAt), Zp.receivedAt = gp, Zp.jobMs = op, this.staleMeshes.jobBack(Zp.key, pp, gp))
      }
      failed(pp, op) {
        const gp = this.jobs.get(pp);
        void 0 !== gp && this.staleMeshes.jobEnded(gp.key, pp, "failed", op), this.jobs.delete(pp)
      }
      reassign(pp, op, gp, Zp) {
        this.staleMeshes.jobEnded(pp, op, "replaced", Zp), this.jobs.delete(op);
        for (const zp of null !== (Tp = this.pending.get(pp)) && void 0 !== Tp ? Tp : []) {
          var Tp;
          zp.meshJobId === op && (zp.meshJobId = gp)
        }
      }
      applied(pp, op, gp) {
        this.staleMeshes.jobEnded(pp, op, "shown", gp);
        const Zp = this.jobs.get(op);
        this.jobs.delete(op), void 0 !== Zp && this.show(pp, Zp, gp, (pp => pp.meshJobId === op))
      }
      emptied(pp, op, gp) {
        if (this.staleMeshes.emptied(pp, gp), !op) return;
        const Zp = {
          key: pp,
          sentAt: gp,
          receivedAt: gp,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(pp, Zp, gp, (() => !0))
      }
      stale(pp, op, gp, Zp, Tp) {
        this.staleMeshes.stale(pp, op, gp, Zp, Tp)
      }
      audited(pp, op, gp, Zp) {
        this.staleMeshes.audited(pp, op, gp, Zp)
      }
      recordsLost(pp) {
        this.staleMeshes.recordsLost(), this.line(`${pp} core records lost to a full log`)
      }
      line(pp) {
        if (this.remote) {
          if (200 === jp && (jp++, (0, zp.l)("remesh", "line cap (200) reached: no more remesh lines this page")), jp > 200) return;
          jp++
        }(0, zp.l)("remesh", pp)
      }
      show(pp, op, gp, Zp) {
        const Tp = this.pending.get(pp);
        if (!Tp) return;
        const zp = Tp.filter((Tp => !Zp(Tp) || (this.record(pp, Tp.editAt, op, gp), !1)));
        zp.length > 0 ? this.pending.set(pp, zp) : this.pending.delete(pp)
      }
      bl(pp) {
        this.reported += pp, this === rp && this.reported >= lp && null !== dp && (dp(), dp = null)
      }
      record(pp, op, gp, Zp) {
        const Tp = {
          totalMs: Zp - op,
          slotMs: gp.sentAt - op,
          workerMs: gp.receivedAt - gp.sentAt,
          applyMs: Zp - gp.receivedAt,
          ahead: gp.ahead,
          inFlight: gp.inFlight,
          capacity: gp.capacity,
          jobMs: gp.jobMs
        };
        if (this.edits[this.nextEdit] = Tp, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Tp.totalMs), this.bl(1), Tp.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const zp = pp => Math.round(pp);
        this.line(`slow edit (${pp}) shown in ${zp(Tp.totalMs)} ms: slot ${zp(Tp.slotMs)}, worker ${zp(Tp.workerMs)} (${Tp.ahead} ahead, ${Tp.inFlight}/${Tp.capacity} in flight; job ${zp(Tp.jobMs)}), apply ${zp(Tp.applyMs)}`)
      }
      summarise(pp) {
        const op = (pp - this.windowStart) / 1e3;
        for (const [gp, Zp] of this.pending) {
          const op = Zp.filter((op => pp - op.editAt <= 1e4));
          this.gaveUp += Zp.length - op.length, this.bl(Zp.length - op.length), op.length > 0 ? this.pending.set(gp, op) : this.pending.delete(gp)
        }
        for (const [gp, Zp] of this.jobs) pp - Zp.sentAt > (Zp.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(gp);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const gp = qp(this.roundTrips),
            Zp = qp(this.windowEdits),
            zp = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/op)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Tp.e)(gp,.5))} max ${Math.round((0,Tp.e)(gp,1))} ms | ${Zp.length} edits shown, p50 ${Math.round((0,Tp.e)(Zp,.5))} max ${Math.round((0,Tp.e)(Zp,1))} ms${zp>0?`, ${zp} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(pp)}`)
        }
        this.windowStart = pp, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const pp = bp.map((pp => {
          const op = qp(this.edits.map((op => op[pp])));
          return `${pp}: p50 ${Math.round((0,Tp.e)(op,.5))} p90 ${Math.round((0,Tp.e)(op,.9))} max ${Math.round((0,Tp.e)(op,1))}`
        }));
        return [`${this.edits.length} edits`, ...pp].join("\n")
      }
      dump() {
        const pp = this.edits.map((pp => bp.map((op => Math.round(10 * pp[op]) / 10)).join(",")));
        return [this.stats(), bp.join(","), ...pp].join("\n")
      }
    }
    let rp = null,
      dp = null,
      Vp = !1,
      vp = null;

    function Sp() {
      return new Promise((pp => {
        null !== rp && rp.reported >= lp ? pp() : dp = pp
      }))
    }

    function Rp() {
      const pp = new Up;
      return rp = pp, (0, zp.p)() || ((0, zp.j)("remesh", (() => pp.dump())), (0, zp.c)("remeshStats", (() => {
        console.log(pp.stats())
      })), Vp || (Vp = !0, (0, Zp.e)((op => {
        pp.line(op)
      }), Sp))), pp
    }

    function Fp(pp, op, gp) {
      var Zp;
      null === (Zp = vp) || void 0 === Zp || Zp.edit(pp, op, gp)
    }
  },
  43204: (pp, op, gp) => {
    gp.d(op, {
      b: () => np,
      e: () => Xp,
      h: () => sp,
      i: () => mp,
      m: () => Gp,
      p: () => wp,
      s: () => yp
    });
    var Zp = gp(43208),
      Tp = gp(47),
      zp = gp(8);

    function Op(pp, op) {
      for (let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; gp + op.length <= pp.length; gp++) {
        let Zp = 0;
        for (; Zp < op.length && pp[gp + Zp] === op[Zp];) Zp++;
        if (Zp === op.length) return gp
      }
      return -1
    }
    const Dp = ["chrome-extension", "extension"],
      ap = ["http", "https", "ws", "wss", "ftp"],
      Bp = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Ip = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function lp(pp) {
      const op = Op("ABCDEFGHIJKLMNOPQRSTUVWXYZ", pp);
      return -1 === op ? pp : "abcdefghijklmnopqrstuvwxyz" [op]
    }

    function bp(pp, op, gp, Zp) {
      for (let Tp = 0; Tp < Zp.length; Tp++)
        if (gp - op === Zp[Tp].length && Op(pp, Zp[Tp], op) === op) return !0;
      return !1
    }

    function jp(pp, op) {
      const gp = Op(pp, "://");
      if (-1 === gp) return pp;
      let Zp = "";
      for (let Op = 0; Op < gp; Op++) Zp += lp(pp[Op]);
      const Tp = Zp + "://";
      let zp = "";
      for (let Op = gp + 3; Op < pp.length && (":" !== pp[Op] || "[" === zp[0]); Op++) zp += lp(pp[Op]);
      if ("" === zp) return Tp;
      if (function(pp, op) {
          for (let gp = Op(pp, op); - 1 !== gp; gp = Op(pp, op, gp + 1))
            for (let Zp = gp + op.length; Zp < pp.length; Zp++) {
              const op = pp[Zp];
              if ("@" === op) return !0;
              if ("/" === op || "\n" === op || " " === op || "?" === op || "#" === op) break
            }
          return !1
        }(op, pp)) return Tp + "-";
      const jp = bp(Zp, 0, Zp.length, ap);
      if (jp && "[" === zp[0]) return Tp + "ip";
      for (let Op = 0; Op < zp.length; Op++)
        if (!((qp = zp[Op]) >= "a" && qp <= "z" || qp >= "0" && qp <= "9" || "." === qp || "-" === qp || "_" === qp)) return Tp + "-";
      var qp;
      return bp(Zp, 0, Zp.length, Dp) ? Tp + zp : Tp + (jp ? function(pp) {
        let op = pp.length;
        op > 0 && "." === pp[op - 1] && op--;
        let gp = 0,
          Zp = -1,
          Tp = -1;
        for (let Dp = 0; Dp < op; Dp++) "." === pp[Dp] && (Tp = Zp, Zp = gp, gp = Dp + 1);
        let zp = gp < op;
        for (let Dp = gp; Dp < op; Dp++) zp = zp && pp[Dp] >= "0" && pp[Dp] <= "9";
        if (zp || op - gp > 2 && "0" === pp[gp] && "x" === pp[gp + 1]) return "ip";
        if (-1 === Zp || bp(pp, gp, op, Bp)) return "local";
        let Op = "";
        for (let Dp = op - gp === 2 && bp(pp, Zp, gp - 1, Ip) && -1 !== Tp ? Tp : Zp; Dp < op; Dp++) Op += pp[Dp];
        return Op
      }(zp) : "-")
    }
    const qp = /[(@\s]([^\s(@]+)$/,
      Cp = /:\d/;

    function ip(pp) {
      return "(" === pp || ")" === pp || "@" === pp || "," === pp || " " === pp || "\t" === pp
    }

    function Up(pp, op) {
      let gp = op;
      for (; gp > 0 && !ip(pp[gp - 1]);) gp--;
      let Zp = op;
      for (; Zp < pp.length && !ip(pp[Zp]);) Zp++;
      let Tp = "";
      for (let zp = gp; zp < Zp; zp++) Tp += pp[zp];
      return Tp
    }
    const rp = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      dp = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Vp = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      vp = ".user.js";
    const Sp = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Rp(pp, op) {
      let gp = "";
      for (let Zp = op.index + op[0].length; Zp < pp.length; Zp++) gp += pp[Zp];
      return gp
    }

    function Fp(pp, op) {
      return 0 === Op(op[0], Tp.b) ? function(pp, op) {
        if (function(pp, op) {
            const gp = "blob:",
              Zp = op.index - 5;
            let Tp = 0;
            for (; Zp >= 0 && Tp < 5 && pp[Zp + Tp] === gp[Tp];) Tp++;
            return 5 === Tp
          }(pp, op)) return "blob:" + Tp.b;
        const gp = (0, zp.m)(zp.T, Sp, [Rp(pp, op)]);
        return Tp.b + (null === gp ? "" : gp[1])
      }(pp, op) : jp(op[0], pp)
    }

    function Ap(pp, op) {
      let gp = 0;
      for (; gp < rp.length && rp[gp].origin !== op[0];) gp++;
      if (gp === rp.length) return Fp(pp, op);
      const Zp = (0, zp.m)(zp.T, dp, [Rp(pp, op)]),
        Tp = null === Zp ? "" : function(pp) {
          let op = pp.length,
            gp = 0;
          for (; gp < vp.length && op > vp.length && pp[op - vp.length + gp] === vp[gp];) gp++;
          gp === vp.length && (op -= vp.length);
          let Zp = "",
            Tp = !1;
          for (let zp = 0; zp < op; zp++) {
            let op = pp[zp];
            "+" === op ? op = " " : "%" === op && (op = "2" === pp[zp + 1] && "0" === pp[zp + 2] ? " " : "_", zp += 2), -1 !== Op(Vp, op) ? (Zp += op, Tp = !1) : Tp || (Zp += "_", Tp = !0)
          }
          return Zp
        }(Zp[1]);
      return "" === Tp ? op[0] : rp[gp].tag + " " + Tp
    }

    function yp(pp, op) {
      return (0, Zp.L)(Jp(pp, op))
    }

    function sp(pp, op, gp) {
      const zp = (0, Tp.e)(pp);
      let Dp = 0;
      for (; Dp < gp && -1 === Op(zp, op[Dp]);) Dp++;
      return (0, Zp.o)(Jp(zp, Dp < gp ? op[Dp] : null))
    }

    function Jp(pp, op) {
      var gp;
      const Zp = /[^\n]+/g,
        Tp = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Dp = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let ap = null,
        Bp = null,
        Ip = (0, zp.m)(zp.T, Zp, [pp]);
      for (; null !== Ip;) {
        const gp = (0, zp.m)(zp.T, Tp, [Ip[0]]),
          lp = null === op ? -1 : Op(Ip[0], op);
        if (-1 !== lp) {
          if (null !== gp) return Ap(Ip[0], gp);
          const pp = Up(Ip[0], lp),
            op = (0, zp.m)(zp.T, qp, [Ip[0]]),
            Zp = null !== (0, zp.m)(zp.T, Cp, [pp]) ? pp : null === op ? null : op[1],
            Tp = null === Zp ? null : (0, zp.m)(zp.T, Dp, [Zp]);
          if (null !== Tp && "" !== Tp[1]) return Tp[1]
        }
        null !== gp && (null === ap ? ap = gp[0] : null === Bp && gp[0] !== ap && (Bp = Fp(Ip[0], gp))), Ip = (0, zp.m)(zp.T, Zp, [pp])
      }
      return null !== (gp = Bp) && void 0 !== gp ? gp : null === ap ? "none" : "own"
    }
    const Lp = /:(\d+):(\d+)\)?$/;

    function kp(pp, op) {
      const gp = (0, zp.m)(zp.T, Lp, [op]);
      return null === gp ? pp : pp + ":" + gp[1] + ":" + gp[2]
    }

    function Mp(pp) {
      const op = /[^\n]+/g,
        gp = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Zp = null,
        Tp = "",
        Dp = !1,
        ap = (0, zp.m)(zp.T, op, [pp]);
      for (; null !== ap;) {
        const Bp = (0, zp.m)(zp.T, gp, [ap[0]]),
          Ip = null === Bp ? (0, zp.m)(zp.T, qp, [ap[0]]) : null,
          lp = null !== Ip && null !== (0, zp.m)(zp.T, Cp, [Ip[1]]) && 0 !== Op(Ip[1], "wasm:") ? Ip[1] : null;
        if (null === Zp) null !== Bp ? (Zp = Bp[2], Tp = Bp[4]) : null !== lp && (Zp = "");
        else if (null !== Bp) {
          if (Dp = !0, "" !== Bp[1]) return {
            reader: "inline",
            frame: kp("blob", ap[0])
          };
          if (Bp[2] !== Zp) {
            const pp = "moz-extension" === Bp[3] || "safari-web-extension" === Bp[3];
            let op = "";
            for (let gp = 0; gp < Bp[5].length && gp < 20; gp++) op += Bp[5][gp];
            return {
              reader: pp ? Bp[3] : Bp[2],
              frame: kp("" === op ? "-" : op, ap[0])
            }
          }
          if (Bp[4] !== Tp) return {
            reader: "inline",
            frame: kp("inline", ap[0])
          }
        } else if (null !== lp) {
          const pp = -1 !== Op(ap[0], "userscript") || -1 !== Op(ap[0], ".user.js");
          return {
            reader: pp ? "userscript" : "inline",
            frame: kp(pp ? "userscript" : "eval", ap[0])
          }
        }
        ap = (0, zp.m)(zp.T, op, [pp])
      }
      const Bp = Dp ? "own" : "unknown";
      return {
        reader: Bp,
        frame: Bp
      }
    }

    function np(pp) {
      return (0, Zp.l)(jp(Mp(pp).reader, pp))
    }

    function Xp(pp, op) {
      return (0, Zp.h)(Pp(op), Mp(pp).frame)
    }

    function mp(pp, op) {
      if (null === pp) return null;
      let gp = "";
      for (let Zp = Op(pp, "://") + 3; Zp < pp.length && "/" !== pp[Zp]; Zp++) gp += pp[Zp];
      return (0, Zp.q)(gp, op)
    }
    const Wp = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function cp(pp) {
      let op = "",
        gp = 0,
        Zp = 0;
      for (let Tp = 0; Tp <= pp.length; Tp++)
        if (Tp === pp.length || "\n" === pp[Tp]) {
          let Dp = "";
          for (let op = Zp; op < Tp; op++) Dp += pp[op];
          if (1 === gp && null !== (0, zp.m)(zp.T, Wp, [Dp])) {
            Zp = Tp + 1;
            continue
          }
          1 === gp ? gp = 2 : 0 === gp && -1 !== Op(Dp, "://") && (gp = 1), op += Dp + "\n", Zp = Tp + 1
        } return op
    }

    function Gp(pp) {
      const op = cp(pp);
      return (0, Zp.F)(jp(Mp(op).reader, op))
    }

    function wp(pp, op) {
      return (0, Zp.D)(Pp(op), Mp(cp(pp)).frame)
    }

    function Pp(pp) {
      if ("string" !== typeof pp || 0 === pp.length) return "-";
      let op = 2166136261;
      const gp = pp.length < 4096 ? pp.length : 4096;
      for (let Tp = 0; Tp <= gp; Tp++) op ^= Tp === gp ? pp.length : (0, zp.m)(zp.eb, pp, [Tp]), op = op + (op << 1) + (op << 4) + (op << 7) + (op << 8) + (op << 24) >>> 0;
      let Zp = "";
      for (let Tp = 28; Tp >= 0; Tp -= 4) Zp += "0123456789abcdef" [op >>> Tp & 15];
      return Zp
    }
  },
  43208: (pp, op, gp) => {
    function Zp(pp) {
      return "string" !== typeof pp || 2 !== pp.length && ":" !== pp[2] ? null : pp[0] + pp[1]
    }
    gp.d(op, {
      D: () => Lp,
      F: () => sp,
      H: () => ap,
      L: () => dp,
      P: () => Up,
      e: () => rp,
      h: () => Jp,
      l: () => yp,
      o: () => kp,
      q: () => np,
      t: () => Dp,
      x: () => Op,
      z: () => zp
    });
    const Tp = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function zp(pp) {
      if (function(pp) {
          for (let op = 0; op < Tp.length; op++)
            if (pp === Tp[op]) return !0;
          return !1
        }(pp)) return !1;
      const op = Zp(pp);
      return "op" === op || "ep" === op || "wi" === op || "pp" === op || "fp:call" === pp || "fp:t" === pp
    }

    function Op(pp) {
      return "fp" === Zp(pp) && !zp(pp)
    }

    function Dp(pp) {
      if ("string" !== typeof pp) return !1;
      return "o" === pp[0] && "p" === pp[1] && (2 === pp.length || ":" === pp[2]) || "fp:call" === pp || "2" === pp || "t" === pp || "a" === pp
    }

    function ap(pp, op) {
      return `~${function(pp){return pp.length<2?pp:":"===pp[1]?pp[0]:pp[0]+pp[1]}(op)}~${pp}`
    }
    const Bp = 200;

    function Ip(pp) {
      let op = pp.length - 1;
      for (let gp = 0; gp < 2; gp++) {
        const gp = op;
        for (; op >= 0 && pp[op] >= "0" && pp[op] <= "9";) op--;
        if (op < 0 || op === gp || ":" !== pp[op]) return -1;
        op--
      }
      return op + 1
    }

    function lp(pp) {
      return "unknown" === pp || Ip(pp) >= 0
    }

    function bp(pp, op) {
      return pp[op] >= "\ud800" && pp[op] <= "\udbff" && op + 1 < pp.length && pp[op + 1] >= "\udc00" && pp[op + 1] <= "\udfff" ? 2 : 1
    }

    function jp(pp, op, gp) {
      return 2 === gp ? 4 : pp[op] <= "\x7f" ? 1 : pp[op] <= "\u07ff" ? 2 : 3
    }

    function qp(pp, op, gp) {
      let Zp = 0;
      for (; Zp < op;) {
        const op = bp(pp, Zp),
          Tp = jp(pp, Zp, op);
        if (Tp > gp) break;
        gp -= Tp, Zp += op
      }
      return Zp
    }

    function Cp(pp, op) {
      let gp = op + 8;
      if (op < pp.length && "-" === pp[op]) gp = op + 1;
      else
        for (let Zp = op; Zp < gp; Zp++)
          if (Zp >= pp.length || !(pp[Zp] >= "0" && pp[Zp] <= "9" || pp[Zp] >= "a" && pp[Zp] <= "f")) return -1;
      return gp < pp.length && " " === pp[gp] ? gp + 1 : -1
    }

    function ip(pp, op) {
      const gp = Cp(pp, op),
        Zp = gp < 0 ? -1 : Cp(pp, gp);
      return Zp < 0 ? null : {
        script: gp,
        where: Zp
      }
    }

    function Up(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof pp) return "t";
      const gp = ip(pp, 0);
      if (null === gp || pp.length - gp.where > Bp) return "t";
      let Zp = "";
      for (let Bp = gp.where; Bp < pp.length; Bp++) Zp += pp[Bp];
      if (!lp(Zp)) return "t";
      let Tp = 2;
      for (let Bp = 0; Bp < pp.length;) {
        const op = bp(pp, Bp);
        Tp += jp(pp, Bp, op), Bp += op
      }
      if (Tp <= op) return `t ${pp}`;
      const zp = Ip(pp),
        Op = op - 2 - (pp.length - zp);
      if (Op < gp.where) return "t";
      const Dp = qp(pp, zp, Op);
      let ap = "t ";
      for (let Bp = 0; Bp < Dp; Bp++) ap += pp[Bp];
      for (let Bp = zp; Bp < pp.length; Bp++) ap += pp[Bp];
      return ap
    }
    const rp = 62;

    function dp(pp) {
      let op = "so:";
      const gp = qp(pp, pp.length, rp - op.length);
      for (let Zp = 0; Zp < gp; Zp++) op += pp[Zp];
      return op
    }
    const Vp = "BABYLON ",
      vp = "DECODE ",
      Sp = "BABYLON@ ",
      Rp = "BABYLON~ ",
      Fp = "BABYLON~@ ",
      Ap = "BABYLON+ ";

    function yp(pp) {
      return dp(Vp + pp)
    }

    function sp(pp) {
      return dp(Rp + pp)
    }

    function Jp(pp, op) {
      return dp(Sp + pp + " " + op)
    }

    function Lp(pp, op) {
      return dp(Fp + pp + " " + op)
    }

    function kp(pp) {
      return dp(vp + pp)
    }
    const Mp = ["1", "2+", "10+", "100+", "1000+"];

    function np(pp, op) {
      return dp(Ap + pp + " " + function(pp) {
        return Mp[pp >= 1e3 ? 4 : pp >= 100 ? 3 : pp >= 10 ? 2 : pp >= 2 ? 1 : 0]
      }(op))
    }
  },
  43169: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43143: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43152: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43141: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43161: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);