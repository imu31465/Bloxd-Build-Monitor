export const id = 103;
export const ids = [103];
export const modules = {
  6980: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Tx
    });
    var Kx = Hx(25),
      rx = Hx(30),
      vx = Hx(1513),
      Bx = Hx(2888);
    const ox = 3e4,
      fx = 1e3;

    function cx() {
      return "visible" === document.visibilityState && "inGame" === Kx.d.get("gameState") && (0, vx.r)()
    }

    function Tx(xx, Ex) {
      (0, Bx.s)() || function(xx, Ex, Hx) {
        let Kx = 0;
        const rx = setInterval((() => {
          Ex() && (Kx += fx, Kx >= xx && (clearInterval(rx), Hx()))
        }), fx)
      }(ox, cx, (() => {
        Ex().then((() => {
          xx(`saved for the player after ${ox/1e3} s of play`), (0, Bx.G)(), rx.l.ap("chat", {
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
  42384: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => jx,
      d: () => Yx,
      f: () => Ax,
      g: () => tx
    });
    var Kx = Hx(6980),
      rx = Hx(11533),
      vx = Hx(2888),
      Bx = Hx(7158);
    const ox = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function fx(xx) {
      return Math.round(xx / 100) / 10
    }

    function cx(xx) {
      return xx === Bx.Lb.Waiting ? 3e4 : 5e3
    }
    class Tx {
      constructor(xx, Ex) {
        this.line = xx, this.maxLines = Ex, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(xx) {
        this.lines < this.maxLines && (this.lines++, this.line(xx))
      }
      jobSent(xx, Ex, Hx) {
        if (this.lastJobs.delete(xx), this.lastJobs.set(xx, {
            jobId: Ex,
            sentAt: Hx,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const Kx of this.lastJobs.keys())
            if (!this.staleChunks.has(Kx)) {
              this.lastJobs.delete(Kx);
              break
            }
      }
      emptied(xx, Ex) {
        const Hx = this.staleChunks.get(xx);
        void 0 !== Hx && (Hx.emptiedAt = Ex)
      }
      jobBack(xx, Ex, Hx) {
        const Kx = this.lastJobs.get(xx);
        (null === Kx || void 0 === Kx ? void 0 : Kx.jobId) === Ex && (Kx.receivedAt = Hx)
      }
      jobEnded(xx, Ex, Hx, Kx) {
        const rx = this.lastJobs.get(xx);
        (null === rx || void 0 === rx ? void 0 : rx.jobId) === Ex && (rx.end = Hx, rx.endedAt = Kx)
      }
      stale(xx, Ex, Hx, Kx, rx) {
        this.staleSeen++;
        const vx = this.staleChunks.get(xx);
        if (void 0 !== vx && vx.version === Ex) return vx.shown = Hx, vx.flags = Kx, vx.audit = this.audits, void(vx.leftAt = 0);
        void 0 === vx && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(xx, {
          version: Ex,
          shown: Hx,
          flags: Kx,
          since: rx,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(xx, Ex, Hx, Kx) {
        this.lastAudit = {
          checked: xx,
          stale: Ex,
          due: Hx
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const rx = this.staleSeen === Ex && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let vx = 0;
        for (const [Bx, ox] of this.staleChunks) ox.audit === this.audits ? ox.reported || Kx - ox.since < cx(ox.flags) || vx >= 5 || (vx++, ox.reported = !0, this.staleLine(this.foundLine(Bx, ox, Kx))) : rx && this.left(Bx, ox, Kx);
        this.audits++
      }
      left(xx, Ex, Hx) {
        if (!Ex.reported) return void this.staleChunks.delete(xx);
        const Kx = this.lastJobs.get(xx);
        return "shown" === (null === Kx || void 0 === Kx ? void 0 : Kx.end) && Kx.endedAt >= Ex.since ? (this.staleChunks.delete(xx), void this.staleLine(`stale mesh (${xx}) fixed after ${fx(Hx-Ex.since)} s: job ${Kx.jobId} shown`)) : Ex.emptiedAt > 0 ? (this.staleChunks.delete(xx), void this.staleLine(`stale mesh (${xx}) fixed after ${fx(Hx-Ex.since)} s: its old mesh went (all air)`)) : (0 === Ex.leftAt && (Ex.leftAt = Hx), void(Hx - Ex.leftAt >= 1e4 && (this.staleChunks.delete(xx), this.staleLine(`stale mesh (${xx}) no longer audited for ${fx(Hx-Ex.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${fx(Hx-Ex.since)} s ago`))))
      }
      makeRoom() {
        let xx = null,
          Ex = 1 / 0;
        for (const [Hx, Kx] of this.staleChunks) {
          if (Kx.audit === this.audits) continue;
          const rx = Kx.audit + (Kx.reported ? 30 : 0);
          rx < Ex && (xx = Hx, Ex = rx)
        }
        return null !== xx && (this.staleChunks.delete(xx), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(xx) {
        const Ex = this.lastAudit;
        if (null === Ex) return "";
        let Hx = 0;
        for (const rx of this.staleChunks.values()) !rx.reported && xx - rx.since >= cx(rx.flags) && Hx++;
        const Kx = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${Ex.stale} stale, ${Ex.due} due of ${Ex.checked} chunks${Hx>0?`, ${Hx} stale unlisted`:""}${Kx}`
      }
      foundLine(xx, Ex, Hx) {
        const Kx = Object.keys(ox).filter((xx => 0 !== (Ex.flags & Bx.Lb[xx]))).map((xx => `, ${ox[xx]}`)),
          rx = Ex.shown < 0 ? "no mesh on screen" : `mesh on screen v${Ex.shown}`,
          vx = this.lastJobs.get(xx),
          cx = xx => `${fx(Hx-xx)} s ago`,
          Tx = void 0 === vx ? "no job seen" : `last job ${vx.jobId} sent ${cx(vx.sentAt)}` + (vx.receivedAt > 0 ? `, back ${cx(vx.receivedAt)}` : ", not back") + (null !== vx.end ? `, ${vx.end} ${cx(vx.endedAt)}` : "");
        return `stale mesh (${xx}) for ${fx(Hx-Ex.since)} s: voxels v${Ex.version}, ${rx}${Kx.join("")} | ${Tx}`
      }
    }
    const px = 20,
      hx = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Px = 0;

    function Zx(xx) {
      return [...xx].sort(((xx, Ex) => xx - Ex))
    }
    const jx = [];

    function Yx(xx, Ex, Hx) {
      return `${xx},${Ex},${Hx}`
    }
    class Sx {
      constructor() {
        this.remote = (0, vx.s)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Tx((xx => {
          this.line(xx)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(xx, Ex) {
        var Hx;
        const Kx = null !== (Hx = this.pending.get(xx)) && void 0 !== Hx ? Hx : [];
        Kx.push({
          editAt: Ex,
          meshJobId: 0
        }), this.pending.set(xx, Kx)
      }
      frame(xx) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, xx - this.lastFrameAt)), this.lastFrameAt = xx, this.frames++, xx - this.windowStart >= this.summaryMs && this.summarise(xx)
      }
      sent(xx, Ex, Hx, Kx, rx, vx, Bx) {
        this.jobs.set(Ex, {
          key: xx,
          sentAt: Bx,
          receivedAt: 0,
          ahead: Hx,
          inFlight: Kx,
          capacity: rx,
          jobMs: 0
        }), this.staleMeshes.jobSent(xx, Ex, Bx), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Hx), this.maxCapacity = Math.max(this.maxCapacity, rx);
        for (const fx of null !== (ox = this.pending.get(xx)) && void 0 !== ox ? ox : []) {
          var ox;
          vx.includes(fx.meshJobId) || (fx.meshJobId = Ex)
        }
      }
      received(xx, Ex, Hx) {
        const Kx = this.jobs.get(xx);
        void 0 !== Kx && (this.roundTrips.push(Hx - Kx.sentAt), Kx.receivedAt = Hx, Kx.jobMs = Ex, this.staleMeshes.jobBack(Kx.key, xx, Hx))
      }
      failed(xx, Ex) {
        const Hx = this.jobs.get(xx);
        void 0 !== Hx && this.staleMeshes.jobEnded(Hx.key, xx, "failed", Ex), this.jobs.delete(xx)
      }
      reassign(xx, Ex, Hx, Kx) {
        this.staleMeshes.jobEnded(xx, Ex, "replaced", Kx), this.jobs.delete(Ex);
        for (const vx of null !== (rx = this.pending.get(xx)) && void 0 !== rx ? rx : []) {
          var rx;
          vx.meshJobId === Ex && (vx.meshJobId = Hx)
        }
      }
      applied(xx, Ex, Hx) {
        this.staleMeshes.jobEnded(xx, Ex, "shown", Hx);
        const Kx = this.jobs.get(Ex);
        this.jobs.delete(Ex), void 0 !== Kx && this.show(xx, Kx, Hx, (xx => xx.meshJobId === Ex))
      }
      emptied(xx, Ex, Hx) {
        if (this.staleMeshes.emptied(xx, Hx), !Ex) return;
        const Kx = {
          key: xx,
          sentAt: Hx,
          receivedAt: Hx,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(xx, Kx, Hx, (() => !0))
      }
      stale(xx, Ex, Hx, Kx, rx) {
        this.staleMeshes.stale(xx, Ex, Hx, Kx, rx)
      }
      audited(xx, Ex, Hx, Kx) {
        this.staleMeshes.audited(xx, Ex, Hx, Kx)
      }
      recordsLost(xx) {
        this.staleMeshes.recordsLost(), this.line(`${xx} core records lost to a full log`)
      }
      line(xx) {
        if (this.remote) {
          if (200 === Px && (Px++, (0, vx.m)("remesh", "line cap (200) reached: no more remesh lines this page")), Px > 200) return;
          Px++
        }(0, vx.m)("remesh", xx)
      }
      show(xx, Ex, Hx, Kx) {
        const rx = this.pending.get(xx);
        if (!rx) return;
        const vx = rx.filter((rx => !Kx(rx) || (this.record(xx, rx.editAt, Ex, Hx), !1)));
        vx.length > 0 ? this.pending.set(xx, vx) : this.pending.delete(xx)
      }
      Dp(xx) {
        this.reported += xx, this === dx && this.reported >= px && null !== Gx && (Gx(), Gx = null)
      }
      record(xx, Ex, Hx, Kx) {
        const rx = {
          totalMs: Kx - Ex,
          slotMs: Hx.sentAt - Ex,
          workerMs: Hx.receivedAt - Hx.sentAt,
          applyMs: Kx - Hx.receivedAt,
          ahead: Hx.ahead,
          inFlight: Hx.inFlight,
          capacity: Hx.capacity,
          jobMs: Hx.jobMs
        };
        if (this.edits[this.nextEdit] = rx, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(rx.totalMs), this.Dp(1), rx.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const vx = xx => Math.round(xx);
        this.line(`slow edit (${xx}) shown in ${vx(rx.totalMs)} ms: slot ${vx(rx.slotMs)}, worker ${vx(rx.workerMs)} (${rx.ahead} ahead, ${rx.inFlight}/${rx.capacity} in flight; job ${vx(rx.jobMs)}), apply ${vx(rx.applyMs)}`)
      }
      summarise(xx) {
        const Ex = (xx - this.windowStart) / 1e3;
        for (const [Hx, Kx] of this.pending) {
          const Ex = Kx.filter((Ex => xx - Ex.editAt <= 1e4));
          this.gaveUp += Kx.length - Ex.length, this.Dp(Kx.length - Ex.length), Ex.length > 0 ? this.pending.set(Hx, Ex) : this.pending.delete(Hx)
        }
        for (const [Hx, Kx] of this.jobs) xx - Kx.sentAt > (Kx.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Hx);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Hx = Zx(this.roundTrips),
            Kx = Zx(this.windowEdits),
            vx = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/Ex)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,rx.f)(Hx,.5))} max ${Math.round((0,rx.f)(Hx,1))} ms | ${Kx.length} edits shown, p50 ${Math.round((0,rx.f)(Kx,.5))} max ${Math.round((0,rx.f)(Kx,1))} ms${vx>0?`, ${vx} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(xx)}`)
        }
        this.windowStart = xx, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const xx = hx.map((xx => {
          const Ex = Zx(this.edits.map((Ex => Ex[xx])));
          return `${xx}: p50 ${Math.round((0,rx.f)(Ex,.5))} p90 ${Math.round((0,rx.f)(Ex,.9))} max ${Math.round((0,rx.f)(Ex,1))}`
        }));
        return [`${this.edits.length} edits`, ...xx].join("\n")
      }
      dump() {
        const xx = this.edits.map((xx => hx.map((Ex => Math.round(10 * xx[Ex]) / 10)).join(",")));
        return [this.stats(), hx.join(","), ...xx].join("\n")
      }
    }
    let dx = null,
      Gx = null,
      ux = !1,
      ax = null;

    function Rx() {
      return new Promise((xx => {
        null !== dx && dx.reported >= px ? xx() : Gx = xx
      }))
    }

    function tx() {
      const xx = new Sx;
      return dx = xx, (0, vx.s)() || ((0, vx.i)("remesh", (() => xx.dump())), (0, vx.d)("remeshStats", (() => {
        console.log(xx.stats())
      })), ux || (ux = !0, (0, Kx.c)((Ex => {
        xx.line(Ex)
      }), Rx))), xx
    }

    function Ax(xx, Ex, Hx) {
      var Kx;
      null === (Kx = ax) || void 0 === Kx || Kx.edit(xx, Ex, Hx)
    }
  },
  42390: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => qx,
      e: () => gx,
      f: () => nx,
      j: () => Vx,
      n: () => yx,
      p: () => Ux,
      r: () => Qx
    });
    var Kx = Hx(42396),
      rx = Hx(63),
      vx = Hx(16);

    function Bx(xx, Ex) {
      for (let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Hx + Ex.length <= xx.length; Hx++) {
        let Kx = 0;
        for (; Kx < Ex.length && xx[Hx + Kx] === Ex[Kx];) Kx++;
        if (Kx === Ex.length) return Hx
      }
      return -1
    }
    const ox = ["chrome-extension", "extension"],
      fx = ["http", "https", "ws", "wss", "ftp"],
      cx = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Tx = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function px(xx) {
      const Ex = Bx("ABCDEFGHIJKLMNOPQRSTUVWXYZ", xx);
      return -1 === Ex ? xx : "abcdefghijklmnopqrstuvwxyz" [Ex]
    }

    function hx(xx, Ex, Hx, Kx) {
      for (let rx = 0; rx < Kx.length; rx++)
        if (Hx - Ex === Kx[rx].length && Bx(xx, Kx[rx], Ex) === Ex) return !0;
      return !1
    }

    function Px(xx, Ex) {
      const Hx = Bx(xx, "://");
      if (-1 === Hx) return xx;
      let Kx = "";
      for (let Bx = 0; Bx < Hx; Bx++) Kx += px(xx[Bx]);
      const rx = Kx + "://";
      let vx = "";
      for (let Bx = Hx + 3; Bx < xx.length && (":" !== xx[Bx] || "[" === vx[0]); Bx++) vx += px(xx[Bx]);
      if ("" === vx) return rx;
      if (function(xx, Ex) {
          for (let Hx = Bx(xx, Ex); - 1 !== Hx; Hx = Bx(xx, Ex, Hx + 1))
            for (let Kx = Hx + Ex.length; Kx < xx.length; Kx++) {
              const Ex = xx[Kx];
              if ("@" === Ex) return !0;
              if ("/" === Ex || "\n" === Ex || " " === Ex || "?" === Ex || "#" === Ex) break
            }
          return !1
        }(Ex, xx)) return rx + "-";
      const Px = hx(Kx, 0, Kx.length, fx);
      if (Px && "[" === vx[0]) return rx + "ip";
      for (let Bx = 0; Bx < vx.length; Bx++)
        if (!((Zx = vx[Bx]) >= "a" && Zx <= "z" || Zx >= "0" && Zx <= "9" || "." === Zx || "-" === Zx || "_" === Zx)) return rx + "-";
      var Zx;
      return hx(Kx, 0, Kx.length, ox) ? rx + vx : rx + (Px ? function(xx) {
        let Ex = xx.length;
        Ex > 0 && "." === xx[Ex - 1] && Ex--;
        let Hx = 0,
          Kx = -1,
          rx = -1;
        for (let ox = 0; ox < Ex; ox++) "." === xx[ox] && (rx = Kx, Kx = Hx, Hx = ox + 1);
        let vx = Hx < Ex;
        for (let ox = Hx; ox < Ex; ox++) vx = vx && xx[ox] >= "0" && xx[ox] <= "9";
        if (vx || Ex - Hx > 2 && "0" === xx[Hx] && "x" === xx[Hx + 1]) return "ip";
        if (-1 === Kx || hx(xx, Hx, Ex, cx)) return "local";
        let Bx = "";
        for (let ox = Ex - Hx === 2 && hx(xx, Kx, Hx - 1, Tx) && -1 !== rx ? rx : Kx; ox < Ex; ox++) Bx += xx[ox];
        return Bx
      }(vx) : "-")
    }
    const Zx = /[(@\s]([^\s(@]+)$/,
      jx = /:\d/;

    function Yx(xx) {
      return "(" === xx || ")" === xx || "@" === xx || "," === xx || " " === xx || "\t" === xx
    }

    function Sx(xx, Ex) {
      let Hx = Ex;
      for (; Hx > 0 && !Yx(xx[Hx - 1]);) Hx--;
      let Kx = Ex;
      for (; Kx < xx.length && !Yx(xx[Kx]);) Kx++;
      let rx = "";
      for (let vx = Hx; vx < Kx; vx++) rx += xx[vx];
      return rx
    }
    const dx = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Gx = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      ux = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      ax = ".user.js";
    const Rx = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function tx(xx, Ex) {
      let Hx = "";
      for (let Kx = Ex.index + Ex[0].length; Kx < xx.length; Kx++) Hx += xx[Kx];
      return Hx
    }

    function Ax(xx, Ex) {
      return 0 === Bx(Ex[0], rx.c) ? function(xx, Ex) {
        if (function(xx, Ex) {
            const Hx = "blob:",
              Kx = Ex.index - 5;
            let rx = 0;
            for (; Kx >= 0 && rx < 5 && xx[Kx + rx] === Hx[rx];) rx++;
            return 5 === rx
          }(xx, Ex)) return "blob:" + rx.c;
        const Hx = (0, vx.m)(vx.Z, Rx, [tx(xx, Ex)]);
        return rx.c + (null === Hx ? "" : Hx[1])
      }(xx, Ex) : Px(Ex[0], xx)
    }

    function bx(xx, Ex) {
      let Hx = 0;
      for (; Hx < dx.length && dx[Hx].origin !== Ex[0];) Hx++;
      if (Hx === dx.length) return Ax(xx, Ex);
      const Kx = (0, vx.m)(vx.Z, Gx, [tx(xx, Ex)]),
        rx = null === Kx ? "" : function(xx) {
          let Ex = xx.length,
            Hx = 0;
          for (; Hx < ax.length && Ex > ax.length && xx[Ex - ax.length + Hx] === ax[Hx];) Hx++;
          Hx === ax.length && (Ex -= ax.length);
          let Kx = "",
            rx = !1;
          for (let vx = 0; vx < Ex; vx++) {
            let Ex = xx[vx];
            "+" === Ex ? Ex = " " : "%" === Ex && (Ex = "2" === xx[vx + 1] && "0" === xx[vx + 2] ? " " : "_", vx += 2), -1 !== Bx(ux, Ex) ? (Kx += Ex, rx = !1) : rx || (Kx += "_", rx = !0)
          }
          return Kx
        }(Kx[1]);
      return "" === rx ? Ex[0] : dx[Hx].tag + " " + rx
    }

    function Qx(xx, Ex) {
      return (0, Kx.C)(wx(xx, Ex))
    }

    function nx(xx, Ex, Hx) {
      const vx = (0, rx.e)(xx);
      let ox = 0;
      for (; ox < Hx && -1 === Bx(vx, Ex[ox]);) ox++;
      return (0, Kx.k)(wx(vx, ox < Hx ? Ex[ox] : null))
    }

    function wx(xx, Ex) {
      var Hx;
      const Kx = /[^\n]+/g,
        rx = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        ox = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let fx = null,
        cx = null,
        Tx = (0, vx.m)(vx.Z, Kx, [xx]);
      for (; null !== Tx;) {
        const Hx = (0, vx.m)(vx.Z, rx, [Tx[0]]),
          px = null === Ex ? -1 : Bx(Tx[0], Ex);
        if (-1 !== px) {
          if (null !== Hx) return bx(Tx[0], Hx);
          const xx = Sx(Tx[0], px),
            Ex = (0, vx.m)(vx.Z, Zx, [Tx[0]]),
            Kx = null !== (0, vx.m)(vx.Z, jx, [xx]) ? xx : null === Ex ? null : Ex[1],
            rx = null === Kx ? null : (0, vx.m)(vx.Z, ox, [Kx]);
          if (null !== rx && "" !== rx[1]) return rx[1]
        }
        null !== Hx && (null === fx ? fx = Hx[0] : null === cx && Hx[0] !== fx && (cx = Ax(Tx[0], Hx))), Tx = (0, vx.m)(vx.Z, Kx, [xx])
      }
      return null !== (Hx = cx) && void 0 !== Hx ? Hx : null === fx ? "none" : "own"
    }
    const Dx = /:(\d+):(\d+)\)?$/;

    function Fx(xx, Ex) {
      const Hx = (0, vx.m)(vx.Z, Dx, [Ex]);
      return null === Hx ? xx : xx + ":" + Hx[1] + ":" + Hx[2]
    }

    function Xx(xx) {
      const Ex = /[^\n]+/g,
        Hx = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Kx = null,
        rx = "",
        ox = !1,
        fx = (0, vx.m)(vx.Z, Ex, [xx]);
      for (; null !== fx;) {
        const cx = (0, vx.m)(vx.Z, Hx, [fx[0]]),
          Tx = null === cx ? (0, vx.m)(vx.Z, Zx, [fx[0]]) : null,
          px = null !== Tx && null !== (0, vx.m)(vx.Z, jx, [Tx[1]]) && 0 !== Bx(Tx[1], "wasm:") ? Tx[1] : null;
        if (null === Kx) null !== cx ? (Kx = cx[2], rx = cx[4]) : null !== px && (Kx = "");
        else if (null !== cx) {
          if (ox = !0, "" !== cx[1]) return {
            reader: "inline",
            frame: Fx("blob", fx[0])
          };
          if (cx[2] !== Kx) {
            const xx = "moz-extension" === cx[3] || "safari-web-extension" === cx[3];
            let Ex = "";
            for (let Hx = 0; Hx < cx[5].length && Hx < 20; Hx++) Ex += cx[5][Hx];
            return {
              reader: xx ? cx[3] : cx[2],
              frame: Fx("" === Ex ? "-" : Ex, fx[0])
            }
          }
          if (cx[4] !== rx) return {
            reader: "inline",
            frame: Fx("inline", fx[0])
          }
        } else if (null !== px) {
          const xx = -1 !== Bx(fx[0], "userscript") || -1 !== Bx(fx[0], ".user.js");
          return {
            reader: xx ? "userscript" : "inline",
            frame: Fx(xx ? "userscript" : "eval", fx[0])
          }
        }
        fx = (0, vx.m)(vx.Z, Ex, [xx])
      }
      const cx = ox ? "own" : "unknown";
      return {
        reader: cx,
        frame: cx
      }
    }

    function qx(xx) {
      return (0, Kx.g)(Px(Xx(xx).reader, xx))
    }

    function gx(xx, Ex) {
      return (0, Kx.e)(kx(Ex), Xx(xx).frame)
    }

    function Vx(xx, Ex) {
      if (null === xx) return null;
      let Hx = "";
      for (let Kx = Bx(xx, "://") + 3; Kx < xx.length && "/" !== xx[Kx]; Kx++) Hx += xx[Kx];
      return (0, Kx.m)(Hx, Ex)
    }
    const Ix = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function lx(xx) {
      let Ex = "",
        Hx = 0,
        Kx = 0;
      for (let rx = 0; rx <= xx.length; rx++)
        if (rx === xx.length || "\n" === xx[rx]) {
          let ox = "";
          for (let Ex = Kx; Ex < rx; Ex++) ox += xx[Ex];
          if (1 === Hx && null !== (0, vx.m)(vx.Z, Ix, [ox])) {
            Kx = rx + 1;
            continue
          }
          1 === Hx ? Hx = 2 : 0 === Hx && -1 !== Bx(ox, "://") && (Hx = 1), Ex += ox + "\n", Kx = rx + 1
        } return Ex
    }

    function yx(xx) {
      const Ex = lx(xx);
      return (0, Kx.y)(Px(Xx(Ex).reader, Ex))
    }

    function Ux(xx, Ex) {
      return (0, Kx.u)(kx(Ex), Xx(lx(xx)).frame)
    }

    function kx(xx) {
      if ("string" !== typeof xx || 0 === xx.length) return "-";
      let Ex = 2166136261;
      const Hx = xx.length < 4096 ? xx.length : 4096;
      for (let rx = 0; rx <= Hx; rx++) Ex ^= rx === Hx ? xx.length : (0, vx.m)(vx.gb, xx, [rx]), Ex = Ex + (Ex << 1) + (Ex << 4) + (Ex << 7) + (Ex << 8) + (Ex << 24) >>> 0;
      let Kx = "";
      for (let rx = 28; rx >= 0; rx -= 4) Kx += "0123456789abcdef" [Ex >>> rx & 15];
      return Kx
    }
  },
  42396: (xx, Ex, Hx) => {
    function Kx(xx) {
      return "string" !== typeof xx || 2 !== xx.length && ":" !== xx[2] ? null : xx[0] + xx[1]
    }
    Hx.d(Ex, {
      C: () => Gx,
      E: () => Sx,
      d: () => dx,
      e: () => wx,
      g: () => Qx,
      k: () => Fx,
      m: () => qx,
      o: () => ox,
      q: () => Bx,
      t: () => vx,
      u: () => Dx,
      y: () => nx,
      z: () => fx
    });
    const rx = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function vx(xx) {
      if (function(xx) {
          for (let Ex = 0; Ex < rx.length; Ex++)
            if (xx === rx[Ex]) return !0;
          return !1
        }(xx)) return !1;
      const Ex = Kx(xx);
      return "op" === Ex || "ep" === Ex || "wi" === Ex || "pp" === Ex || "fp:call" === xx || "fp:t" === xx
    }

    function Bx(xx) {
      return "fp" === Kx(xx) && !vx(xx)
    }

    function ox(xx) {
      if ("string" !== typeof xx) return !1;
      return "o" === xx[0] && "p" === xx[1] && (2 === xx.length || ":" === xx[2]) || "fp:call" === xx || "2" === xx || "t" === xx || "a" === xx
    }

    function fx(xx, Ex) {
      return `~${function(xx){return xx.length<2?xx:":"===xx[1]?xx[0]:xx[0]+xx[1]}(Ex)}~${xx}`
    }
    const cx = 200;

    function Tx(xx) {
      let Ex = xx.length - 1;
      for (let Hx = 0; Hx < 2; Hx++) {
        const Hx = Ex;
        for (; Ex >= 0 && xx[Ex] >= "0" && xx[Ex] <= "9";) Ex--;
        if (Ex < 0 || Ex === Hx || ":" !== xx[Ex]) return -1;
        Ex--
      }
      return Ex + 1
    }

    function px(xx) {
      return "unknown" === xx || Tx(xx) >= 0
    }

    function hx(xx, Ex) {
      return xx[Ex] >= "\ud800" && xx[Ex] <= "\udbff" && Ex + 1 < xx.length && xx[Ex + 1] >= "\udc00" && xx[Ex + 1] <= "\udfff" ? 2 : 1
    }

    function Px(xx, Ex, Hx) {
      return 2 === Hx ? 4 : xx[Ex] <= "\x7f" ? 1 : xx[Ex] <= "\u07ff" ? 2 : 3
    }

    function Zx(xx, Ex, Hx) {
      let Kx = 0;
      for (; Kx < Ex;) {
        const Ex = hx(xx, Kx),
          rx = Px(xx, Kx, Ex);
        if (rx > Hx) break;
        Hx -= rx, Kx += Ex
      }
      return Kx
    }

    function jx(xx, Ex) {
      let Hx = Ex + 8;
      if (Ex < xx.length && "-" === xx[Ex]) Hx = Ex + 1;
      else
        for (let Kx = Ex; Kx < Hx; Kx++)
          if (Kx >= xx.length || !(xx[Kx] >= "0" && xx[Kx] <= "9" || xx[Kx] >= "a" && xx[Kx] <= "f")) return -1;
      return Hx < xx.length && " " === xx[Hx] ? Hx + 1 : -1
    }

    function Yx(xx, Ex) {
      const Hx = jx(xx, Ex),
        Kx = Hx < 0 ? -1 : jx(xx, Hx);
      return Kx < 0 ? null : {
        script: Hx,
        where: Kx
      }
    }

    function Sx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof xx) return "t";
      const Hx = Yx(xx, 0);
      if (null === Hx || xx.length - Hx.where > cx) return "t";
      let Kx = "";
      for (let cx = Hx.where; cx < xx.length; cx++) Kx += xx[cx];
      if (!px(Kx)) return "t";
      let rx = 2;
      for (let cx = 0; cx < xx.length;) {
        const Ex = hx(xx, cx);
        rx += Px(xx, cx, Ex), cx += Ex
      }
      if (rx <= Ex) return `t ${xx}`;
      const vx = Tx(xx),
        Bx = Ex - 2 - (xx.length - vx);
      if (Bx < Hx.where) return "t";
      const ox = Zx(xx, vx, Bx);
      let fx = "t ";
      for (let cx = 0; cx < ox; cx++) fx += xx[cx];
      for (let cx = vx; cx < xx.length; cx++) fx += xx[cx];
      return fx
    }
    const dx = 62;

    function Gx(xx) {
      let Ex = "so:";
      const Hx = Zx(xx, xx.length, dx - Ex.length);
      for (let Kx = 0; Kx < Hx; Kx++) Ex += xx[Kx];
      return Ex
    }
    const ux = "BABYLON ",
      ax = "DECODE ",
      Rx = "BABYLON@ ",
      tx = "BABYLON~ ",
      Ax = "BABYLON~@ ",
      bx = "BABYLON+ ";

    function Qx(xx) {
      return Gx(ux + xx)
    }

    function nx(xx) {
      return Gx(tx + xx)
    }

    function wx(xx, Ex) {
      return Gx(Rx + xx + " " + Ex)
    }

    function Dx(xx, Ex) {
      return Gx(Ax + xx + " " + Ex)
    }

    function Fx(xx) {
      return Gx(ax + xx)
    }
    const Xx = ["1", "2+", "10+", "100+", "1000+"];

    function qx(xx, Ex) {
      return Gx(bx + xx + " " + function(xx) {
        return Xx[xx >= 1e3 ? 4 : xx >= 100 ? 3 : xx >= 10 ? 2 : xx >= 2 ? 1 : 0]
      }(Ex))
    }
  },
  42350: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42335: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42343: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42326: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42345: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);