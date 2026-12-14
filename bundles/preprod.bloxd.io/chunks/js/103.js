export const id = 103;
export const ids = [103];
export const modules = {
  7068: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT
    });
    var dT = NT(26),
      yT = NT(32),
      rT = NT(1538),
      xT = NT(1608);
    const YT = 3e4,
      GT = 1e3;

    function oT() {
      return "visible" === document.visibilityState && "inGame" === dT.b.get("gameState") && (0, rT.r)()
    }

    function VT(TT, wT) {
      (0, xT.p)() || function(TT, wT, NT) {
        let dT = 0;
        const yT = setInterval((() => {
          wT() && (dT += GT, dT >= TT && (clearInterval(yT), NT()))
        }), GT)
      }(YT, oT, (() => {
        wT().then((() => {
          TT(`saved for the player after ${YT/1e3} s of play`), (0, xT.J)(), yT.h.Xh("chat", {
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
  42143: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => FT,
      c: () => RT,
      g: () => XT,
      j: () => kT
    });
    var dT = NT(7068),
      yT = NT(11539),
      rT = NT(1608),
      xT = NT(7252);
    const YT = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function GT(TT) {
      return Math.round(TT / 100) / 10
    }

    function oT(TT) {
      return TT === xT.Rb.Waiting ? 3e4 : 5e3
    }
    class VT {
      constructor(TT, wT) {
        this.line = TT, this.maxLines = wT, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(TT) {
        this.lines < this.maxLines && (this.lines++, this.line(TT))
      }
      jobSent(TT, wT, NT) {
        if (this.lastJobs.delete(TT), this.lastJobs.set(TT, {
            jobId: wT,
            sentAt: NT,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const dT of this.lastJobs.keys())
            if (!this.staleChunks.has(dT)) {
              this.lastJobs.delete(dT);
              break
            }
      }
      emptied(TT, wT) {
        const NT = this.staleChunks.get(TT);
        void 0 !== NT && (NT.emptiedAt = wT)
      }
      jobBack(TT, wT, NT) {
        const dT = this.lastJobs.get(TT);
        (null === dT || void 0 === dT ? void 0 : dT.jobId) === wT && (dT.receivedAt = NT)
      }
      jobEnded(TT, wT, NT, dT) {
        const yT = this.lastJobs.get(TT);
        (null === yT || void 0 === yT ? void 0 : yT.jobId) === wT && (yT.end = NT, yT.endedAt = dT)
      }
      stale(TT, wT, NT, dT, yT) {
        this.staleSeen++;
        const rT = this.staleChunks.get(TT);
        if (void 0 !== rT && rT.version === wT) return rT.shown = NT, rT.flags = dT, rT.audit = this.audits, void(rT.leftAt = 0);
        void 0 === rT && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(TT, {
          version: wT,
          shown: NT,
          flags: dT,
          since: yT,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(TT, wT, NT, dT) {
        this.lastAudit = {
          checked: TT,
          stale: wT,
          due: NT
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const yT = this.staleSeen === wT && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let rT = 0;
        for (const [xT, YT] of this.staleChunks) YT.audit === this.audits ? YT.reported || dT - YT.since < oT(YT.flags) || rT >= 5 || (rT++, YT.reported = !0, this.staleLine(this.foundLine(xT, YT, dT))) : yT && this.left(xT, YT, dT);
        this.audits++
      }
      left(TT, wT, NT) {
        if (!wT.reported) return void this.staleChunks.delete(TT);
        const dT = this.lastJobs.get(TT);
        return "shown" === (null === dT || void 0 === dT ? void 0 : dT.end) && dT.endedAt >= wT.since ? (this.staleChunks.delete(TT), void this.staleLine(`stale mesh (${TT}) fixed after ${GT(NT-wT.since)} s: job ${dT.jobId} shown`)) : wT.emptiedAt > 0 ? (this.staleChunks.delete(TT), void this.staleLine(`stale mesh (${TT}) fixed after ${GT(NT-wT.since)} s: its old mesh went (all air)`)) : (0 === wT.leftAt && (wT.leftAt = NT), void(NT - wT.leftAt >= 1e4 && (this.staleChunks.delete(TT), this.staleLine(`stale mesh (${TT}) no longer audited for ${GT(NT-wT.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${GT(NT-wT.since)} s ago`))))
      }
      makeRoom() {
        let TT = null,
          wT = 1 / 0;
        for (const [NT, dT] of this.staleChunks) {
          if (dT.audit === this.audits) continue;
          const yT = dT.audit + (dT.reported ? 30 : 0);
          yT < wT && (TT = NT, wT = yT)
        }
        return null !== TT && (this.staleChunks.delete(TT), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(TT) {
        const wT = this.lastAudit;
        if (null === wT) return "";
        let NT = 0;
        for (const yT of this.staleChunks.values()) !yT.reported && TT - yT.since >= oT(yT.flags) && NT++;
        const dT = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${wT.stale} stale, ${wT.due} due of ${wT.checked} chunks${NT>0?`, ${NT} stale unlisted`:""}${dT}`
      }
      foundLine(TT, wT, NT) {
        const dT = Object.keys(YT).filter((TT => 0 !== (wT.flags & xT.Rb[TT]))).map((TT => `, ${YT[TT]}`)),
          yT = wT.shown < 0 ? "no mesh on screen" : `mesh on screen v${wT.shown}`,
          rT = this.lastJobs.get(TT),
          oT = TT => `${GT(NT-TT)} s ago`,
          VT = void 0 === rT ? "no job seen" : `last job ${rT.jobId} sent ${oT(rT.sentAt)}` + (rT.receivedAt > 0 ? `, back ${oT(rT.receivedAt)}` : ", not back") + (null !== rT.end ? `, ${rT.end} ${oT(rT.endedAt)}` : "");
        return `stale mesh (${TT}) for ${GT(NT-wT.since)} s: voxels v${wT.version}, ${yT}${dT.join("")} | ${VT}`
      }
    }
    const hT = 20,
      mT = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let WT = 0;

    function BT(TT) {
      return [...TT].sort(((TT, wT) => TT - wT))
    }
    const FT = [];

    function RT(TT, wT, NT) {
      return `${TT},${wT},${NT}`
    }
    class ST {
      constructor() {
        this.remote = (0, rT.p)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new VT((TT => {
          this.line(TT)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(TT, wT) {
        var NT;
        const dT = null !== (NT = this.pending.get(TT)) && void 0 !== NT ? NT : [];
        dT.push({
          editAt: wT,
          meshJobId: 0
        }), this.pending.set(TT, dT)
      }
      frame(TT) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, TT - this.lastFrameAt)), this.lastFrameAt = TT, this.frames++, TT - this.windowStart >= this.summaryMs && this.summarise(TT)
      }
      sent(TT, wT, NT, dT, yT, rT, xT) {
        this.jobs.set(wT, {
          key: TT,
          sentAt: xT,
          receivedAt: 0,
          ahead: NT,
          inFlight: dT,
          capacity: yT,
          jobMs: 0
        }), this.staleMeshes.jobSent(TT, wT, xT), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, NT), this.maxCapacity = Math.max(this.maxCapacity, yT);
        for (const GT of null !== (YT = this.pending.get(TT)) && void 0 !== YT ? YT : []) {
          var YT;
          rT.includes(GT.meshJobId) || (GT.meshJobId = wT)
        }
      }
      received(TT, wT, NT) {
        const dT = this.jobs.get(TT);
        void 0 !== dT && (this.roundTrips.push(NT - dT.sentAt), dT.receivedAt = NT, dT.jobMs = wT, this.staleMeshes.jobBack(dT.key, TT, NT))
      }
      failed(TT, wT) {
        const NT = this.jobs.get(TT);
        void 0 !== NT && this.staleMeshes.jobEnded(NT.key, TT, "failed", wT), this.jobs.delete(TT)
      }
      reassign(TT, wT, NT, dT) {
        this.staleMeshes.jobEnded(TT, wT, "replaced", dT), this.jobs.delete(wT);
        for (const rT of null !== (yT = this.pending.get(TT)) && void 0 !== yT ? yT : []) {
          var yT;
          rT.meshJobId === wT && (rT.meshJobId = NT)
        }
      }
      applied(TT, wT, NT) {
        this.staleMeshes.jobEnded(TT, wT, "shown", NT);
        const dT = this.jobs.get(wT);
        this.jobs.delete(wT), void 0 !== dT && this.show(TT, dT, NT, (TT => TT.meshJobId === wT))
      }
      emptied(TT, wT, NT) {
        if (this.staleMeshes.emptied(TT, NT), !wT) return;
        const dT = {
          key: TT,
          sentAt: NT,
          receivedAt: NT,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(TT, dT, NT, (() => !0))
      }
      stale(TT, wT, NT, dT, yT) {
        this.staleMeshes.stale(TT, wT, NT, dT, yT)
      }
      audited(TT, wT, NT, dT) {
        this.staleMeshes.audited(TT, wT, NT, dT)
      }
      recordsLost(TT) {
        this.staleMeshes.recordsLost(), this.line(`${TT} core records lost to a full log`)
      }
      line(TT) {
        if (this.remote) {
          if (200 === WT && (WT++, (0, rT.h)("remesh", "line cap (200) reached: no more remesh lines this page")), WT > 200) return;
          WT++
        }(0, rT.h)("remesh", TT)
      }
      show(TT, wT, NT, dT) {
        const yT = this.pending.get(TT);
        if (!yT) return;
        const rT = yT.filter((yT => !dT(yT) || (this.record(TT, yT.editAt, wT, NT), !1)));
        rT.length > 0 ? this.pending.set(TT, rT) : this.pending.delete(TT)
      }
      Kh(TT) {
        this.reported += TT, this === AT && this.reported >= hT && null !== DT && (DT(), DT = null)
      }
      record(TT, wT, NT, dT) {
        const yT = {
          totalMs: dT - wT,
          slotMs: NT.sentAt - wT,
          workerMs: NT.receivedAt - NT.sentAt,
          applyMs: dT - NT.receivedAt,
          ahead: NT.ahead,
          inFlight: NT.inFlight,
          capacity: NT.capacity,
          jobMs: NT.jobMs
        };
        if (this.edits[this.nextEdit] = yT, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(yT.totalMs), this.Kh(1), yT.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const rT = TT => Math.round(TT);
        this.line(`slow edit (${TT}) shown in ${rT(yT.totalMs)} ms: slot ${rT(yT.slotMs)}, worker ${rT(yT.workerMs)} (${yT.ahead} ahead, ${yT.inFlight}/${yT.capacity} in flight; job ${rT(yT.jobMs)}), apply ${rT(yT.applyMs)}`)
      }
      summarise(TT) {
        const wT = (TT - this.windowStart) / 1e3;
        for (const [NT, dT] of this.pending) {
          const wT = dT.filter((wT => TT - wT.editAt <= 1e4));
          this.gaveUp += dT.length - wT.length, this.Kh(dT.length - wT.length), wT.length > 0 ? this.pending.set(NT, wT) : this.pending.delete(NT)
        }
        for (const [NT, dT] of this.jobs) TT - dT.sentAt > (dT.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(NT);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const NT = BT(this.roundTrips),
            dT = BT(this.windowEdits),
            rT = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/wT)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,yT.e)(NT,.5))} max ${Math.round((0,yT.e)(NT,1))} ms | ${dT.length} edits shown, p50 ${Math.round((0,yT.e)(dT,.5))} max ${Math.round((0,yT.e)(dT,1))} ms${rT>0?`, ${rT} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(TT)}`)
        }
        this.windowStart = TT, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const TT = mT.map((TT => {
          const wT = BT(this.edits.map((wT => wT[TT])));
          return `${TT}: p50 ${Math.round((0,yT.e)(wT,.5))} p90 ${Math.round((0,yT.e)(wT,.9))} max ${Math.round((0,yT.e)(wT,1))}`
        }));
        return [`${this.edits.length} edits`, ...TT].join("\n")
      }
      dump() {
        const TT = this.edits.map((TT => mT.map((wT => Math.round(10 * TT[wT]) / 10)).join(",")));
        return [this.stats(), mT.join(","), ...TT].join("\n")
      }
    }
    let AT = null,
      DT = null,
      MT = !1,
      uT = null;

    function fT() {
      return new Promise((TT => {
        null !== AT && AT.reported >= hT ? TT() : DT = TT
      }))
    }

    function kT() {
      const TT = new ST;
      return AT = TT, (0, rT.p)() || ((0, rT.g)("remesh", (() => TT.dump())), (0, rT.b)("remeshStats", (() => {
        console.log(TT.stats())
      })), MT || (MT = !0, (0, dT.c)((wT => {
        TT.line(wT)
      }), fT))), TT
    }

    function XT(TT, wT, NT) {
      var dT;
      null === (dT = uT) || void 0 === dT || dT.edit(TT, wT, NT)
    }
  },
  42156: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => iT,
      f: () => cT,
      h: () => bT,
      i: () => KT,
      m: () => qT,
      o: () => zT,
      s: () => lT
    });
    var dT = NT(42161),
      yT = NT(60),
      rT = NT(13);

    function xT(TT, wT) {
      for (let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; NT + wT.length <= TT.length; NT++) {
        let dT = 0;
        for (; dT < wT.length && TT[NT + dT] === wT[dT];) dT++;
        if (dT === wT.length) return NT
      }
      return -1
    }
    const YT = ["chrome-extension", "extension"],
      GT = ["http", "https", "ws", "wss", "ftp"],
      oT = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      VT = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function hT(TT) {
      const wT = xT("ABCDEFGHIJKLMNOPQRSTUVWXYZ", TT);
      return -1 === wT ? TT : "abcdefghijklmnopqrstuvwxyz" [wT]
    }

    function mT(TT, wT, NT, dT) {
      for (let yT = 0; yT < dT.length; yT++)
        if (NT - wT === dT[yT].length && xT(TT, dT[yT], wT) === wT) return !0;
      return !1
    }

    function WT(TT, wT) {
      const NT = xT(TT, "://");
      if (-1 === NT) return TT;
      let dT = "";
      for (let xT = 0; xT < NT; xT++) dT += hT(TT[xT]);
      const yT = dT + "://";
      let rT = "";
      for (let xT = NT + 3; xT < TT.length && (":" !== TT[xT] || "[" === rT[0]); xT++) rT += hT(TT[xT]);
      if ("" === rT) return yT;
      if (function(TT, wT) {
          for (let NT = xT(TT, wT); - 1 !== NT; NT = xT(TT, wT, NT + 1))
            for (let dT = NT + wT.length; dT < TT.length; dT++) {
              const wT = TT[dT];
              if ("@" === wT) return !0;
              if ("/" === wT || "\n" === wT || " " === wT || "?" === wT || "#" === wT) break
            }
          return !1
        }(wT, TT)) return yT + "-";
      const WT = mT(dT, 0, dT.length, GT);
      if (WT && "[" === rT[0]) return yT + "ip";
      for (let xT = 0; xT < rT.length; xT++)
        if (!((BT = rT[xT]) >= "a" && BT <= "z" || BT >= "0" && BT <= "9" || "." === BT || "-" === BT || "_" === BT)) return yT + "-";
      var BT;
      return mT(dT, 0, dT.length, YT) ? yT + rT : yT + (WT ? function(TT) {
        let wT = TT.length;
        wT > 0 && "." === TT[wT - 1] && wT--;
        let NT = 0,
          dT = -1,
          yT = -1;
        for (let YT = 0; YT < wT; YT++) "." === TT[YT] && (yT = dT, dT = NT, NT = YT + 1);
        let rT = NT < wT;
        for (let YT = NT; YT < wT; YT++) rT = rT && TT[YT] >= "0" && TT[YT] <= "9";
        if (rT || wT - NT > 2 && "0" === TT[NT] && "x" === TT[NT + 1]) return "ip";
        if (-1 === dT || mT(TT, NT, wT, oT)) return "local";
        let xT = "";
        for (let YT = wT - NT === 2 && mT(TT, dT, NT - 1, VT) && -1 !== yT ? yT : dT; YT < wT; YT++) xT += TT[YT];
        return xT
      }(rT) : "-")
    }
    const BT = /[(@\s]([^\s(@]+)$/,
      FT = /:\d/;

    function RT(TT) {
      return "(" === TT || ")" === TT || "@" === TT || "," === TT || " " === TT || "\t" === TT
    }

    function ST(TT, wT) {
      let NT = wT;
      for (; NT > 0 && !RT(TT[NT - 1]);) NT--;
      let dT = wT;
      for (; dT < TT.length && !RT(TT[dT]);) dT++;
      let yT = "";
      for (let rT = NT; rT < dT; rT++) yT += TT[rT];
      return yT
    }
    const AT = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      DT = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      MT = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      uT = ".user.js";
    const fT = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function kT(TT, wT) {
      let NT = "";
      for (let dT = wT.index + wT[0].length; dT < TT.length; dT++) NT += TT[dT];
      return NT
    }

    function XT(TT, wT) {
      return 0 === xT(wT[0], yT.e) ? function(TT, wT) {
        if (function(TT, wT) {
            const NT = "blob:",
              dT = wT.index - 5;
            let yT = 0;
            for (; dT >= 0 && yT < 5 && TT[dT + yT] === NT[yT];) yT++;
            return 5 === yT
          }(TT, wT)) return "blob:" + yT.e;
        const NT = (0, rT.p)(rT.U, fT, [kT(TT, wT)]);
        return yT.e + (null === NT ? "" : NT[1])
      }(TT, wT) : WT(wT[0], TT)
    }

    function UT(TT, wT) {
      let NT = 0;
      for (; NT < AT.length && AT[NT].origin !== wT[0];) NT++;
      if (NT === AT.length) return XT(TT, wT);
      const dT = (0, rT.p)(rT.U, DT, [kT(TT, wT)]),
        yT = null === dT ? "" : function(TT) {
          let wT = TT.length,
            NT = 0;
          for (; NT < uT.length && wT > uT.length && TT[wT - uT.length + NT] === uT[NT];) NT++;
          NT === uT.length && (wT -= uT.length);
          let dT = "",
            yT = !1;
          for (let rT = 0; rT < wT; rT++) {
            let wT = TT[rT];
            "+" === wT ? wT = " " : "%" === wT && (wT = "2" === TT[rT + 1] && "0" === TT[rT + 2] ? " " : "_", rT += 2), -1 !== xT(MT, wT) ? (dT += wT, yT = !1) : yT || (dT += "_", yT = !0)
          }
          return dT
        }(dT[1]);
      return "" === yT ? wT[0] : AT[NT].tag + " " + yT
    }

    function lT(TT, wT) {
      return (0, dT.A)(gT(TT, wT))
    }

    function bT(TT, wT, NT) {
      const rT = (0, yT.g)(TT);
      let YT = 0;
      for (; YT < NT && -1 === xT(rT, wT[YT]);) YT++;
      return (0, dT.k)(gT(rT, YT < NT ? wT[YT] : null))
    }

    function gT(TT, wT) {
      var NT;
      const dT = /[^\n]+/g,
        yT = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        YT = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let GT = null,
        oT = null,
        VT = (0, rT.p)(rT.U, dT, [TT]);
      for (; null !== VT;) {
        const NT = (0, rT.p)(rT.U, yT, [VT[0]]),
          hT = null === wT ? -1 : xT(VT[0], wT);
        if (-1 !== hT) {
          if (null !== NT) return UT(VT[0], NT);
          const TT = ST(VT[0], hT),
            wT = (0, rT.p)(rT.U, BT, [VT[0]]),
            dT = null !== (0, rT.p)(rT.U, FT, [TT]) ? TT : null === wT ? null : wT[1],
            yT = null === dT ? null : (0, rT.p)(rT.U, YT, [dT]);
          if (null !== yT && "" !== yT[1]) return yT[1]
        }
        null !== NT && (null === GT ? GT = NT[0] : null === oT && NT[0] !== GT && (oT = XT(VT[0], NT))), VT = (0, rT.p)(rT.U, dT, [TT])
      }
      return null !== (NT = oT) && void 0 !== NT ? NT : null === GT ? "none" : "own"
    }
    const eT = /:(\d+):(\d+)\)?$/;

    function LT(TT, wT) {
      const NT = (0, rT.p)(rT.U, eT, [wT]);
      return null === NT ? TT : TT + ":" + NT[1] + ":" + NT[2]
    }

    function ET(TT) {
      const wT = /[^\n]+/g,
        NT = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let dT = null,
        yT = "",
        YT = !1,
        GT = (0, rT.p)(rT.U, wT, [TT]);
      for (; null !== GT;) {
        const oT = (0, rT.p)(rT.U, NT, [GT[0]]),
          VT = null === oT ? (0, rT.p)(rT.U, BT, [GT[0]]) : null,
          hT = null !== VT && null !== (0, rT.p)(rT.U, FT, [VT[1]]) && 0 !== xT(VT[1], "wasm:") ? VT[1] : null;
        if (null === dT) null !== oT ? (dT = oT[2], yT = oT[4]) : null !== hT && (dT = "");
        else if (null !== oT) {
          if (YT = !0, "" !== oT[1]) return {
            reader: "inline",
            frame: LT("blob", GT[0])
          };
          if (oT[2] !== dT) {
            const TT = "moz-extension" === oT[3] || "safari-web-extension" === oT[3];
            let wT = "";
            for (let NT = 0; NT < oT[5].length && NT < 20; NT++) wT += oT[5][NT];
            return {
              reader: TT ? oT[3] : oT[2],
              frame: LT("" === wT ? "-" : wT, GT[0])
            }
          }
          if (oT[4] !== yT) return {
            reader: "inline",
            frame: LT("inline", GT[0])
          }
        } else if (null !== hT) {
          const TT = -1 !== xT(GT[0], "userscript") || -1 !== xT(GT[0], ".user.js");
          return {
            reader: TT ? "userscript" : "inline",
            frame: LT(TT ? "userscript" : "eval", GT[0])
          }
        }
        GT = (0, rT.p)(rT.U, wT, [TT])
      }
      const oT = YT ? "own" : "unknown";
      return {
        reader: oT,
        frame: oT
      }
    }

    function iT(TT) {
      return (0, dT.j)(WT(ET(TT).reader, TT))
    }

    function cT(TT, wT) {
      return (0, dT.h)(sT(wT), ET(TT).frame)
    }

    function KT(TT, wT) {
      if (null === TT) return null;
      let NT = "";
      for (let dT = xT(TT, "://") + 3; dT < TT.length && "/" !== TT[dT]; dT++) NT += TT[dT];
      return (0, dT.n)(NT, wT)
    }
    const jT = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function PT(TT) {
      let wT = "",
        NT = 0,
        dT = 0;
      for (let yT = 0; yT <= TT.length; yT++)
        if (yT === TT.length || "\n" === TT[yT]) {
          let YT = "";
          for (let wT = dT; wT < yT; wT++) YT += TT[wT];
          if (1 === NT && null !== (0, rT.p)(rT.U, jT, [YT])) {
            dT = yT + 1;
            continue
          }
          1 === NT ? NT = 2 : 0 === NT && -1 !== xT(YT, "://") && (NT = 1), wT += YT + "\n", dT = yT + 1
        } return wT
    }

    function qT(TT) {
      const wT = PT(TT);
      return (0, dT.v)(WT(ET(wT).reader, wT))
    }

    function zT(TT, wT) {
      return (0, dT.u)(sT(wT), ET(PT(TT)).frame)
    }

    function sT(TT) {
      if ("string" !== typeof TT || 0 === TT.length) return "-";
      let wT = 2166136261;
      const NT = TT.length < 4096 ? TT.length : 4096;
      for (let yT = 0; yT <= NT; yT++) wT ^= yT === NT ? TT.length : (0, rT.p)(rT.bb, TT, [yT]), wT = wT + (wT << 1) + (wT << 4) + (wT << 7) + (wT << 8) + (wT << 24) >>> 0;
      let dT = "";
      for (let yT = 28; yT >= 0; yT -= 4) dT += "0123456789abcdef" [wT >>> yT & 15];
      return dT
    }
  },
  42161: (TT, wT, NT) => {
    function dT(TT) {
      return "string" !== typeof TT || 2 !== TT.length && ":" !== TT[2] ? null : TT[0] + TT[1]
    }
    NT.d(wT, {
      A: () => DT,
      C: () => ST,
      e: () => AT,
      h: () => gT,
      j: () => lT,
      k: () => LT,
      n: () => iT,
      p: () => YT,
      q: () => xT,
      r: () => rT,
      u: () => eT,
      v: () => bT,
      w: () => GT
    });
    const yT = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function rT(TT) {
      if (function(TT) {
          for (let wT = 0; wT < yT.length; wT++)
            if (TT === yT[wT]) return !0;
          return !1
        }(TT)) return !1;
      const wT = dT(TT);
      return "op" === wT || "ep" === wT || "wi" === wT || "pp" === wT || "fp:call" === TT || "fp:t" === TT
    }

    function xT(TT) {
      return "fp" === dT(TT) && !rT(TT)
    }

    function YT(TT) {
      if ("string" !== typeof TT) return !1;
      return "o" === TT[0] && "p" === TT[1] && (2 === TT.length || ":" === TT[2]) || "fp:call" === TT || "2" === TT || "t" === TT || "a" === TT
    }

    function GT(TT, wT) {
      return `~${function(TT){return TT.length<2?TT:":"===TT[1]?TT[0]:TT[0]+TT[1]}(wT)}~${TT}`
    }
    const oT = 200;

    function VT(TT) {
      let wT = TT.length - 1;
      for (let NT = 0; NT < 2; NT++) {
        const NT = wT;
        for (; wT >= 0 && TT[wT] >= "0" && TT[wT] <= "9";) wT--;
        if (wT < 0 || wT === NT || ":" !== TT[wT]) return -1;
        wT--
      }
      return wT + 1
    }

    function hT(TT) {
      return "unknown" === TT || VT(TT) >= 0
    }

    function mT(TT, wT) {
      return TT[wT] >= "\ud800" && TT[wT] <= "\udbff" && wT + 1 < TT.length && TT[wT + 1] >= "\udc00" && TT[wT + 1] <= "\udfff" ? 2 : 1
    }

    function WT(TT, wT, NT) {
      return 2 === NT ? 4 : TT[wT] <= "\x7f" ? 1 : TT[wT] <= "\u07ff" ? 2 : 3
    }

    function BT(TT, wT, NT) {
      let dT = 0;
      for (; dT < wT;) {
        const wT = mT(TT, dT),
          yT = WT(TT, dT, wT);
        if (yT > NT) break;
        NT -= yT, dT += wT
      }
      return dT
    }

    function FT(TT, wT) {
      let NT = wT + 8;
      if (wT < TT.length && "-" === TT[wT]) NT = wT + 1;
      else
        for (let dT = wT; dT < NT; dT++)
          if (dT >= TT.length || !(TT[dT] >= "0" && TT[dT] <= "9" || TT[dT] >= "a" && TT[dT] <= "f")) return -1;
      return NT < TT.length && " " === TT[NT] ? NT + 1 : -1
    }

    function RT(TT, wT) {
      const NT = FT(TT, wT),
        dT = NT < 0 ? -1 : FT(TT, NT);
      return dT < 0 ? null : {
        script: NT,
        where: dT
      }
    }

    function ST(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof TT) return "t";
      const NT = RT(TT, 0);
      if (null === NT || TT.length - NT.where > oT) return "t";
      let dT = "";
      for (let oT = NT.where; oT < TT.length; oT++) dT += TT[oT];
      if (!hT(dT)) return "t";
      let yT = 2;
      for (let oT = 0; oT < TT.length;) {
        const wT = mT(TT, oT);
        yT += WT(TT, oT, wT), oT += wT
      }
      if (yT <= wT) return `t ${TT}`;
      const rT = VT(TT),
        xT = wT - 2 - (TT.length - rT);
      if (xT < NT.where) return "t";
      const YT = BT(TT, rT, xT);
      let GT = "t ";
      for (let oT = 0; oT < YT; oT++) GT += TT[oT];
      for (let oT = rT; oT < TT.length; oT++) GT += TT[oT];
      return GT
    }
    const AT = 62;

    function DT(TT) {
      let wT = "so:";
      const NT = BT(TT, TT.length, AT - wT.length);
      for (let dT = 0; dT < NT; dT++) wT += TT[dT];
      return wT
    }
    const MT = "BABYLON ",
      uT = "DECODE ",
      fT = "BABYLON@ ",
      kT = "BABYLON~ ",
      XT = "BABYLON~@ ",
      UT = "BABYLON+ ";

    function lT(TT) {
      return DT(MT + TT)
    }

    function bT(TT) {
      return DT(kT + TT)
    }

    function gT(TT, wT) {
      return DT(fT + TT + " " + wT)
    }

    function eT(TT, wT) {
      return DT(XT + TT + " " + wT)
    }

    function LT(TT) {
      return DT(uT + TT)
    }
    const ET = ["1", "2+", "10+", "100+", "1000+"];

    function iT(TT, wT) {
      return DT(UT + TT + " " + function(TT) {
        return ET[TT >= 1e3 ? 4 : TT >= 100 ? 3 : TT >= 10 ? 2 : TT >= 2 ? 1 : 0]
      }(wT))
    }
  },
  42110: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42097: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42100: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42090: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42106: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);