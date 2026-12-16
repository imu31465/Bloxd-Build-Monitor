export const id = 109;
export const ids = [109];
export const modules = {
  7657: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI
    });
    var pI = iI(12),
      rI = iI(19),
      mI = iI(1680),
      EI = iI(1746);
    const gI = 3e4,
      wI = 1e3;

    function MI() {
      return "visible" === document.visibilityState && "inGame" === pI.d.get("gameState") && (0, mI.y)()
    }

    function uI(II, JI) {
      (0, EI.u)() || function(II, JI, iI) {
        let pI = 0;
        const rI = setInterval((() => {
          JI() && (pI += wI, pI >= II && (clearInterval(rI), iI()))
        }), wI)
      }(gI, MI, (() => {
        JI().then((() => {
          II(`saved for the player after ${gI/1e3} s of play`), (0, EI.H)(), rI.p.Mx("chat", {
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
  44497: (II, JI, iI) => {
    iI.d(JI, {
      b: () => DI,
      f: () => LI,
      j: () => cI,
      m: () => yI
    });
    var pI = iI(7657),
      rI = iI(12418),
      mI = iI(1746),
      EI = iI(7864);
    const gI = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function wI(II) {
      return Math.round(II / 100) / 10
    }

    function MI(II) {
      return II === EI.Jb.Waiting ? 3e4 : 5e3
    }
    class uI {
      constructor(II, JI) {
        this.line = II, this.maxLines = JI, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(II) {
        this.lines < this.maxLines && (this.lines++, this.line(II))
      }
      jobSent(II, JI, iI) {
        if (this.lastJobs.delete(II), this.lastJobs.set(II, {
            jobId: JI,
            sentAt: iI,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const pI of this.lastJobs.keys())
            if (!this.staleChunks.has(pI)) {
              this.lastJobs.delete(pI);
              break
            }
      }
      emptied(II, JI) {
        const iI = this.staleChunks.get(II);
        void 0 !== iI && (iI.emptiedAt = JI)
      }
      jobBack(II, JI, iI) {
        const pI = this.lastJobs.get(II);
        (null === pI || void 0 === pI ? void 0 : pI.jobId) === JI && (pI.receivedAt = iI)
      }
      jobEnded(II, JI, iI, pI) {
        const rI = this.lastJobs.get(II);
        (null === rI || void 0 === rI ? void 0 : rI.jobId) === JI && (rI.end = iI, rI.endedAt = pI)
      }
      stale(II, JI, iI, pI, rI) {
        this.staleSeen++;
        const mI = this.staleChunks.get(II);
        if (void 0 !== mI && mI.version === JI) return mI.shown = iI, mI.flags = pI, mI.audit = this.audits, void(mI.leftAt = 0);
        void 0 === mI && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(II, {
          version: JI,
          shown: iI,
          flags: pI,
          since: rI,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(II, JI, iI, pI) {
        this.lastAudit = {
          checked: II,
          stale: JI,
          due: iI
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const rI = this.staleSeen === JI && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let mI = 0;
        for (const [EI, gI] of this.staleChunks) gI.audit === this.audits ? gI.reported || pI - gI.since < MI(gI.flags) || mI >= 5 || (mI++, gI.reported = !0, this.staleLine(this.foundLine(EI, gI, pI))) : rI && this.left(EI, gI, pI);
        this.audits++
      }
      left(II, JI, iI) {
        if (!JI.reported) return void this.staleChunks.delete(II);
        const pI = this.lastJobs.get(II);
        return "shown" === (null === pI || void 0 === pI ? void 0 : pI.end) && pI.endedAt >= JI.since ? (this.staleChunks.delete(II), void this.staleLine(`stale mesh (${II}) fixed after ${wI(iI-JI.since)} s: job ${pI.jobId} shown`)) : JI.emptiedAt > 0 ? (this.staleChunks.delete(II), void this.staleLine(`stale mesh (${II}) fixed after ${wI(iI-JI.since)} s: its old mesh went (all air)`)) : (0 === JI.leftAt && (JI.leftAt = iI), void(iI - JI.leftAt >= 1e4 && (this.staleChunks.delete(II), this.staleLine(`stale mesh (${II}) no longer audited for ${wI(iI-JI.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${wI(iI-JI.since)} s ago`))))
      }
      makeRoom() {
        let II = null,
          JI = 1 / 0;
        for (const [iI, pI] of this.staleChunks) {
          if (pI.audit === this.audits) continue;
          const rI = pI.audit + (pI.reported ? 30 : 0);
          rI < JI && (II = iI, JI = rI)
        }
        return null !== II && (this.staleChunks.delete(II), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(II) {
        const JI = this.lastAudit;
        if (null === JI) return "";
        let iI = 0;
        for (const rI of this.staleChunks.values()) !rI.reported && II - rI.since >= MI(rI.flags) && iI++;
        const pI = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${JI.stale} stale, ${JI.due} due of ${JI.checked} chunks${iI>0?`, ${iI} stale unlisted`:""}${pI}`
      }
      foundLine(II, JI, iI) {
        const pI = Object.keys(gI).filter((II => 0 !== (JI.flags & EI.Jb[II]))).map((II => `, ${gI[II]}`)),
          rI = JI.shown < 0 ? "no mesh on screen" : `mesh on screen v${JI.shown}`,
          mI = this.lastJobs.get(II),
          MI = II => `${wI(iI-II)} s ago`,
          uI = void 0 === mI ? "no job seen" : `last job ${mI.jobId} sent ${MI(mI.sentAt)}` + (mI.receivedAt > 0 ? `, back ${MI(mI.receivedAt)}` : ", not back") + (null !== mI.end ? `, ${mI.end} ${MI(mI.endedAt)}` : "");
        return `stale mesh (${II}) for ${wI(iI-JI.since)} s: voxels v${JI.version}, ${rI}${pI.join("")} | ${uI}`
      }
    }
    const xI = 20,
      kI = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let eI = 0;

    function PI(II) {
      return [...II].sort(((II, JI) => II - JI))
    }
    const DI = [];

    function LI(II, JI, iI) {
      return `${II},${JI},${iI}`
    }
    class XI {
      constructor() {
        this.remote = (0, mI.u)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new uI((II => {
          this.line(II)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(II, JI) {
        var iI;
        const pI = null !== (iI = this.pending.get(II)) && void 0 !== iI ? iI : [];
        pI.push({
          editAt: JI,
          meshJobId: 0
        }), this.pending.set(II, pI)
      }
      frame(II) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, II - this.lastFrameAt)), this.lastFrameAt = II, this.frames++, II - this.windowStart >= this.summaryMs && this.summarise(II)
      }
      sent(II, JI, iI, pI, rI, mI, EI) {
        this.jobs.set(JI, {
          key: II,
          sentAt: EI,
          receivedAt: 0,
          ahead: iI,
          inFlight: pI,
          capacity: rI,
          jobMs: 0
        }), this.staleMeshes.jobSent(II, JI, EI), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, iI), this.maxCapacity = Math.max(this.maxCapacity, rI);
        for (const wI of null !== (gI = this.pending.get(II)) && void 0 !== gI ? gI : []) {
          var gI;
          mI.includes(wI.meshJobId) || (wI.meshJobId = JI)
        }
      }
      received(II, JI, iI) {
        const pI = this.jobs.get(II);
        void 0 !== pI && (this.roundTrips.push(iI - pI.sentAt), pI.receivedAt = iI, pI.jobMs = JI, this.staleMeshes.jobBack(pI.key, II, iI))
      }
      failed(II, JI) {
        const iI = this.jobs.get(II);
        void 0 !== iI && this.staleMeshes.jobEnded(iI.key, II, "failed", JI), this.jobs.delete(II)
      }
      reassign(II, JI, iI, pI) {
        this.staleMeshes.jobEnded(II, JI, "replaced", pI), this.jobs.delete(JI);
        for (const mI of null !== (rI = this.pending.get(II)) && void 0 !== rI ? rI : []) {
          var rI;
          mI.meshJobId === JI && (mI.meshJobId = iI)
        }
      }
      applied(II, JI, iI) {
        this.staleMeshes.jobEnded(II, JI, "shown", iI);
        const pI = this.jobs.get(JI);
        this.jobs.delete(JI), void 0 !== pI && this.show(II, pI, iI, (II => II.meshJobId === JI))
      }
      emptied(II, JI, iI) {
        if (this.staleMeshes.emptied(II, iI), !JI) return;
        const pI = {
          key: II,
          sentAt: iI,
          receivedAt: iI,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(II, pI, iI, (() => !0))
      }
      stale(II, JI, iI, pI, rI) {
        this.staleMeshes.stale(II, JI, iI, pI, rI)
      }
      audited(II, JI, iI, pI) {
        this.staleMeshes.audited(II, JI, iI, pI)
      }
      recordsLost(II) {
        this.staleMeshes.recordsLost(), this.line(`${II} core records lost to a full log`)
      }
      line(II) {
        if (this.remote) {
          if (200 === eI && (eI++, (0, mI.k)("remesh", "line cap (200) reached: no more remesh lines this page")), eI > 200) return;
          eI++
        }(0, mI.k)("remesh", II)
      }
      show(II, JI, iI, pI) {
        const rI = this.pending.get(II);
        if (!rI) return;
        const mI = rI.filter((rI => !pI(rI) || (this.record(II, rI.editAt, JI, iI), !1)));
        mI.length > 0 ? this.pending.set(II, mI) : this.pending.delete(II)
      }
      qx(II) {
        this.reported += II, this === HI && this.reported >= xI && null !== qI && (qI(), qI = null)
      }
      record(II, JI, iI, pI) {
        const rI = {
          totalMs: pI - JI,
          slotMs: iI.sentAt - JI,
          workerMs: iI.receivedAt - iI.sentAt,
          applyMs: pI - iI.receivedAt,
          ahead: iI.ahead,
          inFlight: iI.inFlight,
          capacity: iI.capacity,
          jobMs: iI.jobMs
        };
        if (this.edits[this.nextEdit] = rI, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(rI.totalMs), this.qx(1), rI.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const mI = II => Math.round(II);
        this.line(`slow edit (${II}) shown in ${mI(rI.totalMs)} ms: slot ${mI(rI.slotMs)}, worker ${mI(rI.workerMs)} (${rI.ahead} ahead, ${rI.inFlight}/${rI.capacity} in flight; job ${mI(rI.jobMs)}), apply ${mI(rI.applyMs)}`)
      }
      summarise(II) {
        const JI = (II - this.windowStart) / 1e3;
        for (const [iI, pI] of this.pending) {
          const JI = pI.filter((JI => II - JI.editAt <= 1e4));
          this.gaveUp += pI.length - JI.length, this.qx(pI.length - JI.length), JI.length > 0 ? this.pending.set(iI, JI) : this.pending.delete(iI)
        }
        for (const [iI, pI] of this.jobs) II - pI.sentAt > (pI.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(iI);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const iI = PI(this.roundTrips),
            pI = PI(this.windowEdits),
            mI = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/JI)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,rI.f)(iI,.5))} max ${Math.round((0,rI.f)(iI,1))} ms | ${pI.length} edits shown, p50 ${Math.round((0,rI.f)(pI,.5))} max ${Math.round((0,rI.f)(pI,1))} ms${mI>0?`, ${mI} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(II)}`)
        }
        this.windowStart = II, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const II = kI.map((II => {
          const JI = PI(this.edits.map((JI => JI[II])));
          return `${II}: p50 ${Math.round((0,rI.f)(JI,.5))} p90 ${Math.round((0,rI.f)(JI,.9))} max ${Math.round((0,rI.f)(JI,1))}`
        }));
        return [`${this.edits.length} edits`, ...II].join("\n")
      }
      dump() {
        const II = this.edits.map((II => kI.map((JI => Math.round(10 * II[JI]) / 10)).join(",")));
        return [this.stats(), kI.join(","), ...II].join("\n")
      }
    }
    let HI = null,
      qI = null,
      hI = !1,
      ZI = null;

    function KI() {
      return new Promise((II => {
        null !== HI && HI.reported >= xI ? II() : qI = II
      }))
    }

    function yI() {
      const II = new XI;
      return HI = II, (0, mI.u)() || ((0, mI.g)("remesh", (() => II.dump())), (0, mI.b)("remeshStats", (() => {
        console.log(II.stats())
      })), hI || (hI = !0, (0, pI.d)((JI => {
        II.line(JI)
      }), KI))), II
    }

    function cI(II, JI, iI) {
      var pI;
      null === (pI = ZI) || void 0 === pI || pI.edit(II, JI, iI)
    }
  },
  44504: (II, JI, iI) => {
    iI.d(JI, {
      c: () => WI,
      e: () => GI,
      f: () => FI,
      j: () => jI,
      n: () => sI,
      p: () => tI,
      r: () => CI
    });
    var pI = iI(44512),
      rI = iI(51),
      mI = iI(4);

    function EI(II, JI) {
      for (let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; iI + JI.length <= II.length; iI++) {
        let pI = 0;
        for (; pI < JI.length && II[iI + pI] === JI[pI];) pI++;
        if (pI === JI.length) return iI
      }
      return -1
    }
    const gI = ["chrome-extension", "extension"],
      wI = ["http", "https", "ws", "wss", "ftp"],
      MI = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      uI = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function xI(II) {
      const JI = EI("ABCDEFGHIJKLMNOPQRSTUVWXYZ", II);
      return -1 === JI ? II : "abcdefghijklmnopqrstuvwxyz" [JI]
    }

    function kI(II, JI, iI, pI) {
      for (let rI = 0; rI < pI.length; rI++)
        if (iI - JI === pI[rI].length && EI(II, pI[rI], JI) === JI) return !0;
      return !1
    }

    function eI(II, JI) {
      const iI = EI(II, "://");
      if (-1 === iI) return II;
      let pI = "";
      for (let EI = 0; EI < iI; EI++) pI += xI(II[EI]);
      const rI = pI + "://";
      let mI = "";
      for (let EI = iI + 3; EI < II.length && (":" !== II[EI] || "[" === mI[0]); EI++) mI += xI(II[EI]);
      if ("" === mI) return rI;
      if (function(II, JI) {
          for (let iI = EI(II, JI); - 1 !== iI; iI = EI(II, JI, iI + 1))
            for (let pI = iI + JI.length; pI < II.length; pI++) {
              const JI = II[pI];
              if ("@" === JI) return !0;
              if ("/" === JI || "\n" === JI || " " === JI || "?" === JI || "#" === JI) break
            }
          return !1
        }(JI, II)) return rI + "-";
      const eI = kI(pI, 0, pI.length, wI);
      if (eI && "[" === mI[0]) return rI + "ip";
      for (let EI = 0; EI < mI.length; EI++)
        if (!((PI = mI[EI]) >= "a" && PI <= "z" || PI >= "0" && PI <= "9" || "." === PI || "-" === PI || "_" === PI)) return rI + "-";
      var PI;
      return kI(pI, 0, pI.length, gI) ? rI + mI : rI + (eI ? function(II) {
        let JI = II.length;
        JI > 0 && "." === II[JI - 1] && JI--;
        let iI = 0,
          pI = -1,
          rI = -1;
        for (let gI = 0; gI < JI; gI++) "." === II[gI] && (rI = pI, pI = iI, iI = gI + 1);
        let mI = iI < JI;
        for (let gI = iI; gI < JI; gI++) mI = mI && II[gI] >= "0" && II[gI] <= "9";
        if (mI || JI - iI > 2 && "0" === II[iI] && "x" === II[iI + 1]) return "ip";
        if (-1 === pI || kI(II, iI, JI, MI)) return "local";
        let EI = "";
        for (let gI = JI - iI === 2 && kI(II, pI, iI - 1, uI) && -1 !== rI ? rI : pI; gI < JI; gI++) EI += II[gI];
        return EI
      }(mI) : "-")
    }
    const PI = /[(@\s]([^\s(@]+)$/,
      DI = /:\d/;

    function LI(II) {
      return "(" === II || ")" === II || "@" === II || "," === II || " " === II || "\t" === II
    }

    function XI(II, JI) {
      let iI = JI;
      for (; iI > 0 && !LI(II[iI - 1]);) iI--;
      let pI = JI;
      for (; pI < II.length && !LI(II[pI]);) pI++;
      let rI = "";
      for (let mI = iI; mI < pI; mI++) rI += II[mI];
      return rI
    }
    const HI = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      qI = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      hI = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      ZI = ".user.js";
    const KI = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function yI(II, JI) {
      let iI = "";
      for (let pI = JI.index + JI[0].length; pI < II.length; pI++) iI += II[pI];
      return iI
    }

    function cI(II, JI) {
      return 0 === EI(JI[0], rI.c) ? function(II, JI) {
        if (function(II, JI) {
            const iI = "blob:",
              pI = JI.index - 5;
            let rI = 0;
            for (; pI >= 0 && rI < 5 && II[pI + rI] === iI[rI];) rI++;
            return 5 === rI
          }(II, JI)) return "blob:" + rI.c;
        const iI = (0, mI.k)(mI.$, KI, [yI(II, JI)]);
        return rI.c + (null === iI ? "" : iI[1])
      }(II, JI) : eI(JI[0], II)
    }

    function nI(II, JI) {
      let iI = 0;
      for (; iI < HI.length && HI[iI].origin !== JI[0];) iI++;
      if (iI === HI.length) return cI(II, JI);
      const pI = (0, mI.k)(mI.$, qI, [yI(II, JI)]),
        rI = null === pI ? "" : function(II) {
          let JI = II.length,
            iI = 0;
          for (; iI < ZI.length && JI > ZI.length && II[JI - ZI.length + iI] === ZI[iI];) iI++;
          iI === ZI.length && (JI -= ZI.length);
          let pI = "",
            rI = !1;
          for (let mI = 0; mI < JI; mI++) {
            let JI = II[mI];
            "+" === JI ? JI = " " : "%" === JI && (JI = "2" === II[mI + 1] && "0" === II[mI + 2] ? " " : "_", mI += 2), -1 !== EI(hI, JI) ? (pI += JI, rI = !1) : rI || (pI += "_", rI = !0)
          }
          return pI
        }(pI[1]);
      return "" === rI ? JI[0] : HI[iI].tag + " " + rI
    }

    function CI(II, JI) {
      return (0, pI.F)(NI(II, JI))
    }

    function FI(II, JI, iI) {
      const mI = (0, rI.e)(II);
      let gI = 0;
      for (; gI < iI && -1 === EI(mI, JI[gI]);) gI++;
      return (0, pI.l)(NI(mI, gI < iI ? JI[gI] : null))
    }

    function NI(II, JI) {
      var iI;
      const pI = /[^\n]+/g,
        rI = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        gI = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let wI = null,
        MI = null,
        uI = (0, mI.k)(mI.$, pI, [II]);
      for (; null !== uI;) {
        const iI = (0, mI.k)(mI.$, rI, [uI[0]]),
          xI = null === JI ? -1 : EI(uI[0], JI);
        if (-1 !== xI) {
          if (null !== iI) return nI(uI[0], iI);
          const II = XI(uI[0], xI),
            JI = (0, mI.k)(mI.$, PI, [uI[0]]),
            pI = null !== (0, mI.k)(mI.$, DI, [II]) ? II : null === JI ? null : JI[1],
            rI = null === pI ? null : (0, mI.k)(mI.$, gI, [pI]);
          if (null !== rI && "" !== rI[1]) return rI[1]
        }
        null !== iI && (null === wI ? wI = iI[0] : null === MI && iI[0] !== wI && (MI = cI(uI[0], iI))), uI = (0, mI.k)(mI.$, pI, [II])
      }
      return null !== (iI = MI) && void 0 !== iI ? iI : null === wI ? "none" : "own"
    }
    const AI = /:(\d+):(\d+)\)?$/;

    function VI(II, JI) {
      const iI = (0, mI.k)(mI.$, AI, [JI]);
      return null === iI ? II : II + ":" + iI[1] + ":" + iI[2]
    }

    function bI(II) {
      const JI = /[^\n]+/g,
        iI = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let pI = null,
        rI = "",
        gI = !1,
        wI = (0, mI.k)(mI.$, JI, [II]);
      for (; null !== wI;) {
        const MI = (0, mI.k)(mI.$, iI, [wI[0]]),
          uI = null === MI ? (0, mI.k)(mI.$, PI, [wI[0]]) : null,
          xI = null !== uI && null !== (0, mI.k)(mI.$, DI, [uI[1]]) && 0 !== EI(uI[1], "wasm:") ? uI[1] : null;
        if (null === pI) null !== MI ? (pI = MI[2], rI = MI[4]) : null !== xI && (pI = "");
        else if (null !== MI) {
          if (gI = !0, "" !== MI[1]) return {
            reader: "inline",
            frame: VI("blob", wI[0])
          };
          if (MI[2] !== pI) {
            const II = "moz-extension" === MI[3] || "safari-web-extension" === MI[3];
            let JI = "";
            for (let iI = 0; iI < MI[5].length && iI < 20; iI++) JI += MI[5][iI];
            return {
              reader: II ? MI[3] : MI[2],
              frame: VI("" === JI ? "-" : JI, wI[0])
            }
          }
          if (MI[4] !== rI) return {
            reader: "inline",
            frame: VI("inline", wI[0])
          }
        } else if (null !== xI) {
          const II = -1 !== EI(wI[0], "userscript") || -1 !== EI(wI[0], ".user.js");
          return {
            reader: II ? "userscript" : "inline",
            frame: VI(II ? "userscript" : "eval", wI[0])
          }
        }
        wI = (0, mI.k)(mI.$, JI, [II])
      }
      const MI = gI ? "own" : "unknown";
      return {
        reader: MI,
        frame: MI
      }
    }

    function WI(II) {
      return (0, pI.j)(eI(bI(II).reader, II))
    }

    function GI(II, JI) {
      return (0, pI.h)(SI(JI), bI(II).frame)
    }

    function jI(II, JI) {
      if (null === II) return null;
      let iI = "";
      for (let pI = EI(II, "://") + 3; pI < II.length && "/" !== II[pI]; pI++) iI += II[pI];
      return (0, pI.m)(iI, JI)
    }
    const oI = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function fI(II) {
      let JI = "",
        iI = 0,
        pI = 0;
      for (let rI = 0; rI <= II.length; rI++)
        if (rI === II.length || "\n" === II[rI]) {
          let gI = "";
          for (let JI = pI; JI < rI; JI++) gI += II[JI];
          if (1 === iI && null !== (0, mI.k)(mI.$, oI, [gI])) {
            pI = rI + 1;
            continue
          }
          1 === iI ? iI = 2 : 0 === iI && -1 !== EI(gI, "://") && (iI = 1), JI += gI + "\n", pI = rI + 1
        } return JI
    }

    function sI(II) {
      const JI = fI(II);
      return (0, pI.A)(eI(bI(JI).reader, JI))
    }

    function tI(II, JI) {
      return (0, pI.z)(SI(JI), bI(fI(II)).frame)
    }

    function SI(II) {
      if ("string" !== typeof II || 0 === II.length) return "-";
      let JI = 2166136261;
      const iI = II.length < 4096 ? II.length : 4096;
      for (let rI = 0; rI <= iI; rI++) JI ^= rI === iI ? II.length : (0, mI.k)(mI.ib, II, [rI]), JI = JI + (JI << 1) + (JI << 4) + (JI << 7) + (JI << 8) + (JI << 24) >>> 0;
      let pI = "";
      for (let rI = 28; rI >= 0; rI -= 4) pI += "0123456789abcdef" [JI >>> rI & 15];
      return pI
    }
  },
  44512: (II, JI, iI) => {
    function pI(II) {
      return "string" !== typeof II || 2 !== II.length && ":" !== II[2] ? null : II[0] + II[1]
    }
    iI.d(JI, {
      A: () => FI,
      E: () => wI,
      F: () => qI,
      J: () => XI,
      e: () => HI,
      h: () => NI,
      j: () => CI,
      l: () => VI,
      m: () => WI,
      p: () => gI,
      s: () => EI,
      w: () => mI,
      z: () => AI
    });
    const rI = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function mI(II) {
      if (function(II) {
          for (let JI = 0; JI < rI.length; JI++)
            if (II === rI[JI]) return !0;
          return !1
        }(II)) return !1;
      const JI = pI(II);
      return "op" === JI || "ep" === JI || "wi" === JI || "pp" === JI || "fp:call" === II || "fp:t" === II
    }

    function EI(II) {
      return "fp" === pI(II) && !mI(II)
    }

    function gI(II) {
      if ("string" !== typeof II) return !1;
      return "o" === II[0] && "p" === II[1] && (2 === II.length || ":" === II[2]) || "fp:call" === II || "2" === II || "t" === II || "a" === II
    }

    function wI(II, JI) {
      return `~${function(II){return II.length<2?II:":"===II[1]?II[0]:II[0]+II[1]}(JI)}~${II}`
    }
    const MI = 200;

    function uI(II) {
      let JI = II.length - 1;
      for (let iI = 0; iI < 2; iI++) {
        const iI = JI;
        for (; JI >= 0 && II[JI] >= "0" && II[JI] <= "9";) JI--;
        if (JI < 0 || JI === iI || ":" !== II[JI]) return -1;
        JI--
      }
      return JI + 1
    }

    function xI(II) {
      return "unknown" === II || uI(II) >= 0
    }

    function kI(II, JI) {
      return II[JI] >= "\ud800" && II[JI] <= "\udbff" && JI + 1 < II.length && II[JI + 1] >= "\udc00" && II[JI + 1] <= "\udfff" ? 2 : 1
    }

    function eI(II, JI, iI) {
      return 2 === iI ? 4 : II[JI] <= "\x7f" ? 1 : II[JI] <= "\u07ff" ? 2 : 3
    }

    function PI(II, JI, iI) {
      let pI = 0;
      for (; pI < JI;) {
        const JI = kI(II, pI),
          rI = eI(II, pI, JI);
        if (rI > iI) break;
        iI -= rI, pI += JI
      }
      return pI
    }

    function DI(II, JI) {
      let iI = JI + 8;
      if (JI < II.length && "-" === II[JI]) iI = JI + 1;
      else
        for (let pI = JI; pI < iI; pI++)
          if (pI >= II.length || !(II[pI] >= "0" && II[pI] <= "9" || II[pI] >= "a" && II[pI] <= "f")) return -1;
      return iI < II.length && " " === II[iI] ? iI + 1 : -1
    }

    function LI(II, JI) {
      const iI = DI(II, JI),
        pI = iI < 0 ? -1 : DI(II, iI);
      return pI < 0 ? null : {
        script: iI,
        where: pI
      }
    }

    function XI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof II) return "t";
      const iI = LI(II, 0);
      if (null === iI || II.length - iI.where > MI) return "t";
      let pI = "";
      for (let MI = iI.where; MI < II.length; MI++) pI += II[MI];
      if (!xI(pI)) return "t";
      let rI = 2;
      for (let MI = 0; MI < II.length;) {
        const JI = kI(II, MI);
        rI += eI(II, MI, JI), MI += JI
      }
      if (rI <= JI) return `t ${II}`;
      const mI = uI(II),
        EI = JI - 2 - (II.length - mI);
      if (EI < iI.where) return "t";
      const gI = PI(II, mI, EI);
      let wI = "t ";
      for (let MI = 0; MI < gI; MI++) wI += II[MI];
      for (let MI = mI; MI < II.length; MI++) wI += II[MI];
      return wI
    }
    const HI = 62;

    function qI(II) {
      let JI = "so:";
      const iI = PI(II, II.length, HI - JI.length);
      for (let pI = 0; pI < iI; pI++) JI += II[pI];
      return JI
    }
    const hI = "BABYLON ",
      ZI = "DECODE ",
      KI = "BABYLON@ ",
      yI = "BABYLON~ ",
      cI = "BABYLON~@ ",
      nI = "BABYLON+ ";

    function CI(II) {
      return qI(hI + II)
    }

    function FI(II) {
      return qI(yI + II)
    }

    function NI(II, JI) {
      return qI(KI + II + " " + JI)
    }

    function AI(II, JI) {
      return qI(cI + II + " " + JI)
    }

    function VI(II) {
      return qI(ZI + II)
    }
    const bI = ["1", "2+", "10+", "100+", "1000+"];

    function WI(II, JI) {
      return qI(nI + II + " " + function(II) {
        return bI[II >= 1e3 ? 4 : II >= 100 ? 3 : II >= 10 ? 2 : II >= 2 ? 1 : 0]
      }(JI))
    }
  },
  44462: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44446: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44453: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44443: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44457: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);