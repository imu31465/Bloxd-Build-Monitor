export const id = 103;
export const ids = [103];
export const modules = {
  7270: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => pY
    });
    var lY = bY(16),
      HY = bY(18),
      vY = bY(1626),
      qY = bY(1688);
    const BY = 3e4,
      VY = 1e3;

    function yY() {
      return "visible" === document.visibilityState && "inGame" === lY.d.get("gameState") && (0, vY.x)()
    }

    function pY(YY, QY) {
      (0, qY.r)() || function(YY, QY, bY) {
        let lY = 0;
        const HY = setInterval((() => {
          QY() && (lY += VY, lY >= YY && (clearInterval(HY), bY()))
        }), VY)
      }(BY, yY, (() => {
        QY().then((() => {
          YY(`saved for the player after ${BY/1e3} s of play`), (0, qY.C)(), HY.n.Rp("chat", {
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
  43452: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY,
      g: () => xY,
      j: () => PY,
      k: () => mY
    });
    var lY = bY(7270),
      HY = bY(11968),
      vY = bY(1688),
      qY = bY(7463);
    const BY = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function VY(YY) {
      return Math.round(YY / 100) / 10
    }

    function yY(YY) {
      return YY === qY.Lb.Waiting ? 3e4 : 5e3
    }
    class pY {
      constructor(YY, QY) {
        this.line = YY, this.maxLines = QY, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(YY) {
        this.lines < this.maxLines && (this.lines++, this.line(YY))
      }
      jobSent(YY, QY, bY) {
        if (this.lastJobs.delete(YY), this.lastJobs.set(YY, {
            jobId: QY,
            sentAt: bY,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const lY of this.lastJobs.keys())
            if (!this.staleChunks.has(lY)) {
              this.lastJobs.delete(lY);
              break
            }
      }
      emptied(YY, QY) {
        const bY = this.staleChunks.get(YY);
        void 0 !== bY && (bY.emptiedAt = QY)
      }
      jobBack(YY, QY, bY) {
        const lY = this.lastJobs.get(YY);
        (null === lY || void 0 === lY ? void 0 : lY.jobId) === QY && (lY.receivedAt = bY)
      }
      jobEnded(YY, QY, bY, lY) {
        const HY = this.lastJobs.get(YY);
        (null === HY || void 0 === HY ? void 0 : HY.jobId) === QY && (HY.end = bY, HY.endedAt = lY)
      }
      stale(YY, QY, bY, lY, HY) {
        this.staleSeen++;
        const vY = this.staleChunks.get(YY);
        if (void 0 !== vY && vY.version === QY) return vY.shown = bY, vY.flags = lY, vY.audit = this.audits, void(vY.leftAt = 0);
        void 0 === vY && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(YY, {
          version: QY,
          shown: bY,
          flags: lY,
          since: HY,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(YY, QY, bY, lY) {
        this.lastAudit = {
          checked: YY,
          stale: QY,
          due: bY
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const HY = this.staleSeen === QY && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let vY = 0;
        for (const [qY, BY] of this.staleChunks) BY.audit === this.audits ? BY.reported || lY - BY.since < yY(BY.flags) || vY >= 5 || (vY++, BY.reported = !0, this.staleLine(this.foundLine(qY, BY, lY))) : HY && this.left(qY, BY, lY);
        this.audits++
      }
      left(YY, QY, bY) {
        if (!QY.reported) return void this.staleChunks.delete(YY);
        const lY = this.lastJobs.get(YY);
        return "shown" === (null === lY || void 0 === lY ? void 0 : lY.end) && lY.endedAt >= QY.since ? (this.staleChunks.delete(YY), void this.staleLine(`stale mesh (${YY}) fixed after ${VY(bY-QY.since)} s: job ${lY.jobId} shown`)) : QY.emptiedAt > 0 ? (this.staleChunks.delete(YY), void this.staleLine(`stale mesh (${YY}) fixed after ${VY(bY-QY.since)} s: its old mesh went (all air)`)) : (0 === QY.leftAt && (QY.leftAt = bY), void(bY - QY.leftAt >= 1e4 && (this.staleChunks.delete(YY), this.staleLine(`stale mesh (${YY}) no longer audited for ${VY(bY-QY.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${VY(bY-QY.since)} s ago`))))
      }
      makeRoom() {
        let YY = null,
          QY = 1 / 0;
        for (const [bY, lY] of this.staleChunks) {
          if (lY.audit === this.audits) continue;
          const HY = lY.audit + (lY.reported ? 30 : 0);
          HY < QY && (YY = bY, QY = HY)
        }
        return null !== YY && (this.staleChunks.delete(YY), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(YY) {
        const QY = this.lastAudit;
        if (null === QY) return "";
        let bY = 0;
        for (const HY of this.staleChunks.values()) !HY.reported && YY - HY.since >= yY(HY.flags) && bY++;
        const lY = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${QY.stale} stale, ${QY.due} due of ${QY.checked} chunks${bY>0?`, ${bY} stale unlisted`:""}${lY}`
      }
      foundLine(YY, QY, bY) {
        const lY = Object.keys(BY).filter((YY => 0 !== (QY.flags & qY.Lb[YY]))).map((YY => `, ${BY[YY]}`)),
          HY = QY.shown < 0 ? "no mesh on screen" : `mesh on screen v${QY.shown}`,
          vY = this.lastJobs.get(YY),
          yY = YY => `${VY(bY-YY)} s ago`,
          pY = void 0 === vY ? "no job seen" : `last job ${vY.jobId} sent ${yY(vY.sentAt)}` + (vY.receivedAt > 0 ? `, back ${yY(vY.receivedAt)}` : ", not back") + (null !== vY.end ? `, ${vY.end} ${yY(vY.endedAt)}` : "");
        return `stale mesh (${YY}) for ${VY(bY-QY.since)} s: voxels v${QY.version}, ${HY}${lY.join("")} | ${pY}`
      }
    }
    const ZY = 20,
      fY = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let CY = 0;

    function oY(YY) {
      return [...YY].sort(((YY, QY) => YY - QY))
    }
    const FY = [];

    function xY(YY, QY, bY) {
      return `${YY},${QY},${bY}`
    }
    class KY {
      constructor() {
        this.remote = (0, vY.r)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new pY((YY => {
          this.line(YY)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(YY, QY) {
        var bY;
        const lY = null !== (bY = this.pending.get(YY)) && void 0 !== bY ? bY : [];
        lY.push({
          editAt: QY,
          meshJobId: 0
        }), this.pending.set(YY, lY)
      }
      frame(YY) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, YY - this.lastFrameAt)), this.lastFrameAt = YY, this.frames++, YY - this.windowStart >= this.summaryMs && this.summarise(YY)
      }
      sent(YY, QY, bY, lY, HY, vY, qY) {
        this.jobs.set(QY, {
          key: YY,
          sentAt: qY,
          receivedAt: 0,
          ahead: bY,
          inFlight: lY,
          capacity: HY,
          jobMs: 0
        }), this.staleMeshes.jobSent(YY, QY, qY), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, bY), this.maxCapacity = Math.max(this.maxCapacity, HY);
        for (const VY of null !== (BY = this.pending.get(YY)) && void 0 !== BY ? BY : []) {
          var BY;
          vY.includes(VY.meshJobId) || (VY.meshJobId = QY)
        }
      }
      received(YY, QY, bY) {
        const lY = this.jobs.get(YY);
        void 0 !== lY && (this.roundTrips.push(bY - lY.sentAt), lY.receivedAt = bY, lY.jobMs = QY, this.staleMeshes.jobBack(lY.key, YY, bY))
      }
      failed(YY, QY) {
        const bY = this.jobs.get(YY);
        void 0 !== bY && this.staleMeshes.jobEnded(bY.key, YY, "failed", QY), this.jobs.delete(YY)
      }
      reassign(YY, QY, bY, lY) {
        this.staleMeshes.jobEnded(YY, QY, "replaced", lY), this.jobs.delete(QY);
        for (const vY of null !== (HY = this.pending.get(YY)) && void 0 !== HY ? HY : []) {
          var HY;
          vY.meshJobId === QY && (vY.meshJobId = bY)
        }
      }
      applied(YY, QY, bY) {
        this.staleMeshes.jobEnded(YY, QY, "shown", bY);
        const lY = this.jobs.get(QY);
        this.jobs.delete(QY), void 0 !== lY && this.show(YY, lY, bY, (YY => YY.meshJobId === QY))
      }
      emptied(YY, QY, bY) {
        if (this.staleMeshes.emptied(YY, bY), !QY) return;
        const lY = {
          key: YY,
          sentAt: bY,
          receivedAt: bY,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(YY, lY, bY, (() => !0))
      }
      stale(YY, QY, bY, lY, HY) {
        this.staleMeshes.stale(YY, QY, bY, lY, HY)
      }
      audited(YY, QY, bY, lY) {
        this.staleMeshes.audited(YY, QY, bY, lY)
      }
      recordsLost(YY) {
        this.staleMeshes.recordsLost(), this.line(`${YY} core records lost to a full log`)
      }
      line(YY) {
        if (this.remote) {
          if (200 === CY && (CY++, (0, vY.j)("remesh", "line cap (200) reached: no more remesh lines this page")), CY > 200) return;
          CY++
        }(0, vY.j)("remesh", YY)
      }
      show(YY, QY, bY, lY) {
        const HY = this.pending.get(YY);
        if (!HY) return;
        const vY = HY.filter((HY => !lY(HY) || (this.record(YY, HY.editAt, QY, bY), !1)));
        vY.length > 0 ? this.pending.set(YY, vY) : this.pending.delete(YY)
      }
      HZ(YY) {
        this.reported += YY, this === eY && this.reported >= ZY && null !== DY && (DY(), DY = null)
      }
      record(YY, QY, bY, lY) {
        const HY = {
          totalMs: lY - QY,
          slotMs: bY.sentAt - QY,
          workerMs: bY.receivedAt - bY.sentAt,
          applyMs: lY - bY.receivedAt,
          ahead: bY.ahead,
          inFlight: bY.inFlight,
          capacity: bY.capacity,
          jobMs: bY.jobMs
        };
        if (this.edits[this.nextEdit] = HY, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(HY.totalMs), this.HZ(1), HY.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const vY = YY => Math.round(YY);
        this.line(`slow edit (${YY}) shown in ${vY(HY.totalMs)} ms: slot ${vY(HY.slotMs)}, worker ${vY(HY.workerMs)} (${HY.ahead} ahead, ${HY.inFlight}/${HY.capacity} in flight; job ${vY(HY.jobMs)}), apply ${vY(HY.applyMs)}`)
      }
      summarise(YY) {
        const QY = (YY - this.windowStart) / 1e3;
        for (const [bY, lY] of this.pending) {
          const QY = lY.filter((QY => YY - QY.editAt <= 1e4));
          this.gaveUp += lY.length - QY.length, this.HZ(lY.length - QY.length), QY.length > 0 ? this.pending.set(bY, QY) : this.pending.delete(bY)
        }
        for (const [bY, lY] of this.jobs) YY - lY.sentAt > (lY.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(bY);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const bY = oY(this.roundTrips),
            lY = oY(this.windowEdits),
            vY = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/QY)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,HY.e)(bY,.5))} max ${Math.round((0,HY.e)(bY,1))} ms | ${lY.length} edits shown, p50 ${Math.round((0,HY.e)(lY,.5))} max ${Math.round((0,HY.e)(lY,1))} ms${vY>0?`, ${vY} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(YY)}`)
        }
        this.windowStart = YY, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const YY = fY.map((YY => {
          const QY = oY(this.edits.map((QY => QY[YY])));
          return `${YY}: p50 ${Math.round((0,HY.e)(QY,.5))} p90 ${Math.round((0,HY.e)(QY,.9))} max ${Math.round((0,HY.e)(QY,1))}`
        }));
        return [`${this.edits.length} edits`, ...YY].join("\n")
      }
      dump() {
        const YY = this.edits.map((YY => fY.map((QY => Math.round(10 * YY[QY]) / 10)).join(",")));
        return [this.stats(), fY.join(","), ...YY].join("\n")
      }
    }
    let eY = null,
      DY = null,
      GY = !1,
      AY = null;

    function LY() {
      return new Promise((YY => {
        null !== eY && eY.reported >= ZY ? YY() : DY = YY
      }))
    }

    function mY() {
      const YY = new KY;
      return eY = YY, (0, vY.r)() || ((0, vY.i)("remesh", (() => YY.dump())), (0, vY.b)("remeshStats", (() => {
        console.log(YY.stats())
      })), GY || (GY = !0, (0, lY.e)((QY => {
        YY.line(QY)
      }), LY))), YY
    }

    function PY(YY, QY, bY) {
      var lY;
      null === (lY = AY) || void 0 === lY || lY.edit(YY, QY, bY)
    }
  },
  43461: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => zY,
      i: () => iY,
      k: () => cY,
      m: () => uY,
      p: () => tY,
      s: () => EY,
      v: () => jY
    });
    var lY = bY(43464),
      HY = bY(50),
      vY = bY(4);

    function qY(YY, QY) {
      for (let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; bY + QY.length <= YY.length; bY++) {
        let lY = 0;
        for (; lY < QY.length && YY[bY + lY] === QY[lY];) lY++;
        if (lY === QY.length) return bY
      }
      return -1
    }
    const BY = ["chrome-extension", "extension"],
      VY = ["http", "https", "ws", "wss", "ftp"],
      yY = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      pY = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function ZY(YY) {
      const QY = qY("ABCDEFGHIJKLMNOPQRSTUVWXYZ", YY);
      return -1 === QY ? YY : "abcdefghijklmnopqrstuvwxyz" [QY]
    }

    function fY(YY, QY, bY, lY) {
      for (let HY = 0; HY < lY.length; HY++)
        if (bY - QY === lY[HY].length && qY(YY, lY[HY], QY) === QY) return !0;
      return !1
    }

    function CY(YY, QY) {
      const bY = qY(YY, "://");
      if (-1 === bY) return YY;
      let lY = "";
      for (let qY = 0; qY < bY; qY++) lY += ZY(YY[qY]);
      const HY = lY + "://";
      let vY = "";
      for (let qY = bY + 3; qY < YY.length && (":" !== YY[qY] || "[" === vY[0]); qY++) vY += ZY(YY[qY]);
      if ("" === vY) return HY;
      if (function(YY, QY) {
          for (let bY = qY(YY, QY); - 1 !== bY; bY = qY(YY, QY, bY + 1))
            for (let lY = bY + QY.length; lY < YY.length; lY++) {
              const QY = YY[lY];
              if ("@" === QY) return !0;
              if ("/" === QY || "\n" === QY || " " === QY || "?" === QY || "#" === QY) break
            }
          return !1
        }(QY, YY)) return HY + "-";
      const CY = fY(lY, 0, lY.length, VY);
      if (CY && "[" === vY[0]) return HY + "ip";
      for (let qY = 0; qY < vY.length; qY++)
        if (!((oY = vY[qY]) >= "a" && oY <= "z" || oY >= "0" && oY <= "9" || "." === oY || "-" === oY || "_" === oY)) return HY + "-";
      var oY;
      return fY(lY, 0, lY.length, BY) ? HY + vY : HY + (CY ? function(YY) {
        let QY = YY.length;
        QY > 0 && "." === YY[QY - 1] && QY--;
        let bY = 0,
          lY = -1,
          HY = -1;
        for (let BY = 0; BY < QY; BY++) "." === YY[BY] && (HY = lY, lY = bY, bY = BY + 1);
        let vY = bY < QY;
        for (let BY = bY; BY < QY; BY++) vY = vY && YY[BY] >= "0" && YY[BY] <= "9";
        if (vY || QY - bY > 2 && "0" === YY[bY] && "x" === YY[bY + 1]) return "ip";
        if (-1 === lY || fY(YY, bY, QY, yY)) return "local";
        let qY = "";
        for (let BY = QY - bY === 2 && fY(YY, lY, bY - 1, pY) && -1 !== HY ? HY : lY; BY < QY; BY++) qY += YY[BY];
        return qY
      }(vY) : "-")
    }
    const oY = /[(@\s]([^\s(@]+)$/,
      FY = /:\d/;

    function xY(YY) {
      return "(" === YY || ")" === YY || "@" === YY || "," === YY || " " === YY || "\t" === YY
    }

    function KY(YY, QY) {
      let bY = QY;
      for (; bY > 0 && !xY(YY[bY - 1]);) bY--;
      let lY = QY;
      for (; lY < YY.length && !xY(YY[lY]);) lY++;
      let HY = "";
      for (let vY = bY; vY < lY; vY++) HY += YY[vY];
      return HY
    }
    const eY = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      DY = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      GY = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      AY = ".user.js";
    const LY = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function mY(YY, QY) {
      let bY = "";
      for (let lY = QY.index + QY[0].length; lY < YY.length; lY++) bY += YY[lY];
      return bY
    }

    function PY(YY, QY) {
      return 0 === qY(QY[0], HY.d) ? function(YY, QY) {
        if (function(YY, QY) {
            const bY = "blob:",
              lY = QY.index - 5;
            let HY = 0;
            for (; lY >= 0 && HY < 5 && YY[lY + HY] === bY[HY];) HY++;
            return 5 === HY
          }(YY, QY)) return "blob:" + HY.d;
        const bY = (0, vY.m)(vY.W, LY, [mY(YY, QY)]);
        return HY.d + (null === bY ? "" : bY[1])
      }(YY, QY) : CY(QY[0], YY)
    }

    function rY(YY, QY) {
      let bY = 0;
      for (; bY < eY.length && eY[bY].origin !== QY[0];) bY++;
      if (bY === eY.length) return PY(YY, QY);
      const lY = (0, vY.m)(vY.W, DY, [mY(YY, QY)]),
        HY = null === lY ? "" : function(YY) {
          let QY = YY.length,
            bY = 0;
          for (; bY < AY.length && QY > AY.length && YY[QY - AY.length + bY] === AY[bY];) bY++;
          bY === AY.length && (QY -= AY.length);
          let lY = "",
            HY = !1;
          for (let vY = 0; vY < QY; vY++) {
            let QY = YY[vY];
            "+" === QY ? QY = " " : "%" === QY && (QY = "2" === YY[vY + 1] && "0" === YY[vY + 2] ? " " : "_", vY += 2), -1 !== qY(GY, QY) ? (lY += QY, HY = !1) : HY || (lY += "_", HY = !0)
          }
          return lY
        }(lY[1]);
      return "" === HY ? QY[0] : eY[bY].tag + " " + HY
    }

    function jY(YY, QY) {
      return (0, lY.F)(hY(YY, QY))
    }

    function cY(YY, QY, bY) {
      const vY = (0, HY.e)(YY);
      let BY = 0;
      for (; BY < bY && -1 === qY(vY, QY[BY]);) BY++;
      return (0, lY.m)(hY(vY, BY < bY ? QY[BY] : null))
    }

    function hY(YY, QY) {
      var bY;
      const lY = /[^\n]+/g,
        HY = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        BY = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let VY = null,
        yY = null,
        pY = (0, vY.m)(vY.W, lY, [YY]);
      for (; null !== pY;) {
        const bY = (0, vY.m)(vY.W, HY, [pY[0]]),
          ZY = null === QY ? -1 : qY(pY[0], QY);
        if (-1 !== ZY) {
          if (null !== bY) return rY(pY[0], bY);
          const YY = KY(pY[0], ZY),
            QY = (0, vY.m)(vY.W, oY, [pY[0]]),
            lY = null !== (0, vY.m)(vY.W, FY, [YY]) ? YY : null === QY ? null : QY[1],
            HY = null === lY ? null : (0, vY.m)(vY.W, BY, [lY]);
          if (null !== HY && "" !== HY[1]) return HY[1]
        }
        null !== bY && (null === VY ? VY = bY[0] : null === yY && bY[0] !== VY && (yY = PY(pY[0], bY))), pY = (0, vY.m)(vY.W, lY, [YY])
      }
      return null !== (bY = yY) && void 0 !== bY ? bY : null === VY ? "none" : "own"
    }
    const wY = /:(\d+):(\d+)\)?$/;

    function dY(YY, QY) {
      const bY = (0, vY.m)(vY.W, wY, [QY]);
      return null === bY ? YY : YY + ":" + bY[1] + ":" + bY[2]
    }

    function gY(YY) {
      const QY = /[^\n]+/g,
        bY = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let lY = null,
        HY = "",
        BY = !1,
        VY = (0, vY.m)(vY.W, QY, [YY]);
      for (; null !== VY;) {
        const yY = (0, vY.m)(vY.W, bY, [VY[0]]),
          pY = null === yY ? (0, vY.m)(vY.W, oY, [VY[0]]) : null,
          ZY = null !== pY && null !== (0, vY.m)(vY.W, FY, [pY[1]]) && 0 !== qY(pY[1], "wasm:") ? pY[1] : null;
        if (null === lY) null !== yY ? (lY = yY[2], HY = yY[4]) : null !== ZY && (lY = "");
        else if (null !== yY) {
          if (BY = !0, "" !== yY[1]) return {
            reader: "inline",
            frame: dY("blob", VY[0])
          };
          if (yY[2] !== lY) {
            const YY = "moz-extension" === yY[3] || "safari-web-extension" === yY[3];
            let QY = "";
            for (let bY = 0; bY < yY[5].length && bY < 20; bY++) QY += yY[5][bY];
            return {
              reader: YY ? yY[3] : yY[2],
              frame: dY("" === QY ? "-" : QY, VY[0])
            }
          }
          if (yY[4] !== HY) return {
            reader: "inline",
            frame: dY("inline", VY[0])
          }
        } else if (null !== ZY) {
          const YY = -1 !== qY(VY[0], "userscript") || -1 !== qY(VY[0], ".user.js");
          return {
            reader: YY ? "userscript" : "inline",
            frame: dY(YY ? "userscript" : "eval", VY[0])
          }
        }
        VY = (0, vY.m)(vY.W, QY, [YY])
      }
      const yY = BY ? "own" : "unknown";
      return {
        reader: yY,
        frame: yY
      }
    }

    function zY(YY) {
      return (0, lY.k)(CY(gY(YY).reader, YY))
    }

    function iY(YY, QY) {
      return (0, lY.g)(UY(QY), gY(YY).frame)
    }

    function uY(YY, QY) {
      if (null === YY) return null;
      let bY = "";
      for (let lY = qY(YY, "://") + 3; lY < YY.length && "/" !== YY[lY]; lY++) bY += YY[lY];
      return (0, lY.q)(bY, QY)
    }
    const OY = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function WY(YY) {
      let QY = "",
        bY = 0,
        lY = 0;
      for (let HY = 0; HY <= YY.length; HY++)
        if (HY === YY.length || "\n" === YY[HY]) {
          let BY = "";
          for (let QY = lY; QY < HY; QY++) BY += YY[QY];
          if (1 === bY && null !== (0, vY.m)(vY.W, OY, [BY])) {
            lY = HY + 1;
            continue
          }
          1 === bY ? bY = 2 : 0 === bY && -1 !== qY(BY, "://") && (bY = 1), QY += BY + "\n", lY = HY + 1
        } return QY
    }

    function tY(YY) {
      const QY = WY(YY);
      return (0, lY.A)(CY(gY(QY).reader, QY))
    }

    function EY(YY, QY) {
      return (0, lY.w)(UY(QY), gY(WY(YY)).frame)
    }

    function UY(YY) {
      if ("string" !== typeof YY || 0 === YY.length) return "-";
      let QY = 2166136261;
      const bY = YY.length < 4096 ? YY.length : 4096;
      for (let HY = 0; HY <= bY; HY++) QY ^= HY === bY ? YY.length : (0, vY.m)(vY.eb, YY, [HY]), QY = QY + (QY << 1) + (QY << 4) + (QY << 7) + (QY << 8) + (QY << 24) >>> 0;
      let lY = "";
      for (let HY = 28; HY >= 0; HY -= 4) lY += "0123456789abcdef" [QY >>> HY & 15];
      return lY
    }
  },
  43464: (YY, QY, bY) => {
    function lY(YY) {
      return "string" !== typeof YY || 2 !== YY.length && ":" !== YY[2] ? null : YY[0] + YY[1]
    }
    bY.d(QY, {
      A: () => cY,
      B: () => VY,
      F: () => DY,
      H: () => KY,
      c: () => eY,
      g: () => hY,
      k: () => jY,
      m: () => dY,
      q: () => zY,
      r: () => BY,
      u: () => qY,
      v: () => vY,
      w: () => wY
    });
    const HY = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function vY(YY) {
      if (function(YY) {
          for (let QY = 0; QY < HY.length; QY++)
            if (YY === HY[QY]) return !0;
          return !1
        }(YY)) return !1;
      const QY = lY(YY);
      return "op" === QY || "ep" === QY || "wi" === QY || "pp" === QY || "fp:call" === YY || "fp:t" === YY
    }

    function qY(YY) {
      return "fp" === lY(YY) && !vY(YY)
    }

    function BY(YY) {
      if ("string" !== typeof YY) return !1;
      return "o" === YY[0] && "p" === YY[1] && (2 === YY.length || ":" === YY[2]) || "fp:call" === YY || "2" === YY || "t" === YY || "a" === YY
    }

    function VY(YY, QY) {
      return `~${function(YY){return YY.length<2?YY:":"===YY[1]?YY[0]:YY[0]+YY[1]}(QY)}~${YY}`
    }
    const yY = 200;

    function pY(YY) {
      let QY = YY.length - 1;
      for (let bY = 0; bY < 2; bY++) {
        const bY = QY;
        for (; QY >= 0 && YY[QY] >= "0" && YY[QY] <= "9";) QY--;
        if (QY < 0 || QY === bY || ":" !== YY[QY]) return -1;
        QY--
      }
      return QY + 1
    }

    function ZY(YY) {
      return "unknown" === YY || pY(YY) >= 0
    }

    function fY(YY, QY) {
      return YY[QY] >= "\ud800" && YY[QY] <= "\udbff" && QY + 1 < YY.length && YY[QY + 1] >= "\udc00" && YY[QY + 1] <= "\udfff" ? 2 : 1
    }

    function CY(YY, QY, bY) {
      return 2 === bY ? 4 : YY[QY] <= "\x7f" ? 1 : YY[QY] <= "\u07ff" ? 2 : 3
    }

    function oY(YY, QY, bY) {
      let lY = 0;
      for (; lY < QY;) {
        const QY = fY(YY, lY),
          HY = CY(YY, lY, QY);
        if (HY > bY) break;
        bY -= HY, lY += QY
      }
      return lY
    }

    function FY(YY, QY) {
      let bY = QY + 8;
      if (QY < YY.length && "-" === YY[QY]) bY = QY + 1;
      else
        for (let lY = QY; lY < bY; lY++)
          if (lY >= YY.length || !(YY[lY] >= "0" && YY[lY] <= "9" || YY[lY] >= "a" && YY[lY] <= "f")) return -1;
      return bY < YY.length && " " === YY[bY] ? bY + 1 : -1
    }

    function xY(YY, QY) {
      const bY = FY(YY, QY),
        lY = bY < 0 ? -1 : FY(YY, bY);
      return lY < 0 ? null : {
        script: bY,
        where: lY
      }
    }

    function KY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof YY) return "t";
      const bY = xY(YY, 0);
      if (null === bY || YY.length - bY.where > yY) return "t";
      let lY = "";
      for (let yY = bY.where; yY < YY.length; yY++) lY += YY[yY];
      if (!ZY(lY)) return "t";
      let HY = 2;
      for (let yY = 0; yY < YY.length;) {
        const QY = fY(YY, yY);
        HY += CY(YY, yY, QY), yY += QY
      }
      if (HY <= QY) return `t ${YY}`;
      const vY = pY(YY),
        qY = QY - 2 - (YY.length - vY);
      if (qY < bY.where) return "t";
      const BY = oY(YY, vY, qY);
      let VY = "t ";
      for (let yY = 0; yY < BY; yY++) VY += YY[yY];
      for (let yY = vY; yY < YY.length; yY++) VY += YY[yY];
      return VY
    }
    const eY = 62;

    function DY(YY) {
      let QY = "so:";
      const bY = oY(YY, YY.length, eY - QY.length);
      for (let lY = 0; lY < bY; lY++) QY += YY[lY];
      return QY
    }
    const GY = "BABYLON ",
      AY = "DECODE ",
      LY = "BABYLON@ ",
      mY = "BABYLON~ ",
      PY = "BABYLON~@ ",
      rY = "BABYLON+ ";

    function jY(YY) {
      return DY(GY + YY)
    }

    function cY(YY) {
      return DY(mY + YY)
    }

    function hY(YY, QY) {
      return DY(LY + YY + " " + QY)
    }

    function wY(YY, QY) {
      return DY(PY + YY + " " + QY)
    }

    function dY(YY) {
      return DY(AY + YY)
    }
    const gY = ["1", "2+", "10+", "100+", "1000+"];

    function zY(YY, QY) {
      return DY(rY + YY + " " + function(YY) {
        return gY[YY >= 1e3 ? 4 : YY >= 100 ? 3 : YY >= 10 ? 2 : YY >= 2 ? 1 : 0]
      }(QY))
    }
  },
  43413: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43394: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43399: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43392: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43404: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);